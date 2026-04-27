import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { z } from "zod";
import { ArrowLeft, ArrowRight, CalendarIcon, LocateFixed, MessageCircle, Send } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { CALCULATOR_CATEGORIES, CALCULATOR_VARIATIONS, type BookingCalculatorPreset, type CalculatorCategory } from "@/data/bookingCalculator";
import { WHATSAPP_NUMBER } from "@/data/services";
import { fetchCepAddress, formatZipCode, getBrowserPosition, getSavedCustomerData, reverseGeocodePosition, saveCustomerData } from "@/lib/autofill";
import { cn } from "@/lib/utils";

type WizardData = {
  service: string;
  variation: string;
  quantity: string;
  dirtLevel: string;
  location: string;
  zipCode: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  date?: Date;
  name: string;
  phone: string;
  email: string;
};

const steps = ["Serviço", "Variação", "Quantidade", "Sujeira", "Endereço", "Data", "Dados", "WhatsApp"];
const dirtOptions = ["Leve", "Médio", "Muito sujo"];

const bookingSchema = z.object({
  service: z.enum(CALCULATOR_CATEGORIES, { required_error: "Escolha um serviço" }),
  variation: z.string().trim().min(1, "Escolha uma variação").max(80, "Variação muito longa"),
  quantity: z.string().trim().min(1, "Informe a quantidade").max(60, "Quantidade muito longa"),
  dirtLevel: z.enum(["Leve", "Médio", "Muito sujo"], { required_error: "Escolha o nível de sujeira" }),
  location: z.string().trim().max(160, "Local muito longo").optional(),
  zipCode: z.string().trim().max(9).optional(),
  address: z.string().trim().min(2, "Informe o endereço").max(160, "Endereço muito longo"),
  neighborhood: z.string().trim().min(2, "Informe o bairro").max(100, "Bairro muito longo"),
  city: z.string().trim().min(2, "Informe a cidade").max(100, "Cidade muito longa"),
  state: z.string().trim().min(2, "Informe o estado").max(2, "Use a sigla do estado"),
  date: z.date().optional(),
  name: z.string().trim().min(2, "Informe seu nome").max(100, "Nome muito longo"),
  phone: z.string().trim().regex(/^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/, "Informe um WhatsApp válido"),
  email: z.string().trim().email("Informe um email válido").optional().or(z.literal("")),
});

const initialData: WizardData = {
  service: "",
  variation: "",
  quantity: "",
  dirtLevel: "",
  location: "",
  zipCode: "",
  address: "",
  neighborhood: "",
  city: "",
  state: "MG",
  name: "",
  phone: "",
  email: "",
};

const sanitize = (value: string) => value.replace(/[<>]/g, "").slice(0, 140);

const formatPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits ? `(${digits}` : "";
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

const GlobalBookingWizard = () => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardData>(initialData);
  const [error, setError] = useState("");
  const [autofilled, setAutofilled] = useState<Partial<Record<keyof WizardData, boolean>>>({});
  const [loadingCep, setLoadingCep] = useState(false);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");

  const progress = useMemo(() => ((step + 1) / steps.length) * 100, [step]);
  const selectedCategory = data.service as CalculatorCategory;
  const variations = CALCULATOR_VARIATIONS[selectedCategory] || [];

  const openWizard = (preset: BookingCalculatorPreset = {}) => {
    const saved = getSavedCustomerData();
    setData({ ...initialData, ...saved, service: preset.service || "", variation: preset.variation || "" });
    setAutofilled({ name: Boolean(saved.name), phone: Boolean(saved.phone), email: Boolean(saved.email), zipCode: Boolean(saved.zipCode), address: Boolean(saved.address), neighborhood: Boolean(saved.neighborhood), city: Boolean(saved.city), state: Boolean(saved.state) });
    setStep(preset.service ? 1 : 0);
    setError("");
    setOpen(true);
  };

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const preset = (event as CustomEvent<BookingCalculatorPreset>).detail || {};
      openWizard(preset);
    };

    window.addEventListener("booking-calculator:open", handleOpen);
    return () => window.removeEventListener("booking-calculator:open", handleOpen);
  }, []);

  const update = (field: keyof WizardData, value: string | Date | undefined) => {
    setData((current) => {
      const next = { ...current, [field]: typeof value === "string" ? sanitize(value) : value };
      if (["name", "phone", "email", "zipCode", "address", "neighborhood", "city", "state"].includes(field)) saveCustomerData(next);
      return next;
    });
    setAutofilled((current) => ({ ...current, [field]: false }));
    setError("");
  };

  const handleZipCode = async (value: string) => {
    const zipCode = formatZipCode(value);
    update("zipCode", zipCode);
    if (zipCode.replace(/\D/g, "").length !== 8) return;
    setLoadingCep(true);
    const address = await fetchCepAddress(zipCode).catch(() => null);
    setLoadingCep(false);
    if (!address) return;
    setData((current) => {
      const next = { ...current, zipCode, ...address };
      saveCustomerData(next);
      return next;
    });
    setAutofilled((current) => ({ ...current, address: true, neighborhood: true, city: true, state: true }));
  };

  const useCurrentLocation = async () => {
    setLocationMessage("");
    setLoadingLocation(true);
    try {
      const position = await getBrowserPosition();
      const detected = await reverseGeocodePosition(position.coords.latitude, position.coords.longitude);
      if (!detected) throw new Error("Endereço não encontrado");
      setData((current) => ({ ...current, address: detected.address || current.address, neighborhood: detected.neighborhood || current.neighborhood, city: detected.city || current.city, state: detected.state || current.state }));
      setAutofilled((current) => ({ ...current, address: true, neighborhood: true, city: true, state: true }));
      setLocationMessage(`Localização detectada automaticamente${detected.regionSuggestion ? `: ${detected.regionSuggestion}` : ""}`);
    } catch {
      setLocationMessage("Permissão negada ou localização indisponível. Preencha manualmente.");
    } finally {
      setLoadingLocation(false);
    }
  };

  const validateStep = () => {
    const fields: (keyof WizardData)[] = ["service", "variation", "quantity", "dirtLevel", "address", "date", "name", "phone"];
    const field = fields[step];
    if (field === "date") return true;
    const values = field === "address" ? { address: data.address, neighborhood: data.neighborhood, city: data.city, state: data.state } : { [field]: data[field] };
    const shape = field === "address" ? { address: true, neighborhood: true, city: true, state: true } : { [field]: true };
    const result = bookingSchema.pick(shape as Record<keyof WizardData, true>).safeParse(values);
    if (!result.success) setError(result.error.issues[0]?.message || "Preencha este campo");
    return result.success;
  };

  const next = () => {
    if (!validateStep()) return;
    if (step === 0 && variations.length > 0) {
      setStep(1);
      return;
    }
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const back = () => {
    setError("");
    setStep((current) => Math.max(current - 1, 0));
  };

  const submit = () => {
    const result = bookingSchema.safeParse(data);
    if (!result.success) {
      setError(result.error.issues[0]?.message || "Confira os dados");
      return;
    }

    const payload = result.data;
    const variation = CALCULATOR_VARIATIONS[payload.service].find((item) => item.label === payload.variation);
    const priceText = variation?.basePrice ? `\nPreço base: R$ ${variation.basePrice.toFixed(2).replace(".", ",")}` : "\nPreço base: sob orçamento";
    const message = `Olá, gostaria de agendar um serviço:\nServiço: ${payload.service}\nVariação: ${payload.variation}${priceText}\nQuantidade: ${payload.quantity}\nSujeira: ${payload.dirtLevel}\nEndereço: ${payload.address}, ${payload.neighborhood} - ${payload.city}/${payload.state}\nCEP: ${payload.zipCode || "Não informado"}\nRegião sugerida: ${/vespasiano/i.test(payload.city) ? "Vespasiano" : /são josé da lapa|sao jose da lapa/i.test(payload.city) ? "São José da Lapa" : payload.city}\nData: ${payload.date ? format(payload.date, "dd/MM/yyyy", { locale: ptBR }) : "A combinar"}\nNome: ${payload.name}\nContato: ${payload.phone}\nEmail: ${payload.email || "Não informado"}`;
    window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setOpen(false);
  };

  const optionButton = (value: string, active: boolean, onClick: () => void) => (
    <button
      key={value}
      type="button"
      onClick={onClick}
      className={cn(
        "min-h-14 w-full rounded-xl border px-4 py-3 text-left text-base font-black transition-all",
        active ? "border-primary gradient-primary text-primary-foreground glow-green-sm" : "border-border bg-card text-foreground hover:bg-secondary"
      )}
    >
      {value}
    </button>
  );

  const autoBadge = (field: keyof WizardData) => autofilled[field] ? <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">autopreenchido</span> : null;

  return (
    <>
      <button
        type="button"
        onClick={() => openWizard()}
        className="fixed bottom-4 right-4 z-50 inline-flex min-h-14 max-w-[calc(100vw-2rem)] items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-black text-accent-foreground shadow-lg transition-transform hover:scale-105 active:scale-95 sm:px-5"
      >
        <MessageCircle className="h-5 w-5" /> Fazer orçamento
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92svh] w-[calc(100vw-1rem)] max-w-md overflow-y-auto rounded-2xl border-border bg-background p-3 sm:w-[calc(100vw-1.5rem)] sm:p-5">
          <DialogHeader className="pr-8 text-left">
            <DialogTitle className="text-xl font-black text-foreground">Agendar orçamento</DialogTitle>
            <DialogDescription>Passo {step + 1} de {steps.length}: {steps[step]}</DialogDescription>
          </DialogHeader>

          <Progress value={progress} className="h-2" />

          <div className="min-h-56 animate-fade-in space-y-3 py-2 sm:min-h-64">
            {step === 0 && CALCULATOR_CATEGORIES.map((item) => optionButton(item, data.service === item, () => {
              setData((current) => ({ ...current, service: item, variation: "" }));
              setStep(CALCULATOR_VARIATIONS[item].length > 0 ? 1 : 2);
            }))}

            {step === 1 && (
              <div className="space-y-3">
                {variations.map((item) => optionButton(
                  item.label,
                  data.variation === item.label,
                  () => update("variation", item.label)
                ))}
              </div>
            )}

            {step === 2 && (
              <label className="block space-y-2">
                <span className="text-sm font-bold text-foreground">Quantidade</span>
                <input
                  value={data.quantity}
                  onChange={(event) => update("quantity", event.target.value)}
                  placeholder="Ex: 1 sofá de 3 lugares"
                  maxLength={60}
                  className="min-h-14 w-full rounded-xl border border-border bg-muted px-4 py-3 text-base font-semibold text-foreground outline-none focus:ring-2 focus:ring-primary"
                />
              </label>
            )}

            {step === 3 && dirtOptions.map((item) => optionButton(item, data.dirtLevel === item, () => update("dirtLevel", item)))}

            {step === 4 && (
              <div className="space-y-3">
                <label className="block space-y-2">
                  <span className="text-sm font-bold text-foreground">CEP {autoBadge("zipCode")}</span>
                  <button type="button" onClick={useCurrentLocation} disabled={loadingLocation} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm font-black text-secondary-foreground transition-colors hover:bg-muted disabled:opacity-60">
                    <LocateFixed className="h-4 w-4 text-primary" /> {loadingLocation ? "Detectando localização..." : "Usar minha localização atual"}
                  </button>
                  {locationMessage && <span className="rounded-xl bg-primary/10 px-3 py-2 text-xs font-bold text-primary">{locationMessage}</span>}
                  <input value={data.zipCode} onChange={(event) => handleZipCode(event.target.value)} placeholder="00000-000" autoComplete="postal-code" inputMode="numeric" maxLength={9} className="min-h-14 w-full rounded-xl border border-border bg-muted px-4 py-3 text-base font-semibold text-foreground outline-none focus:ring-2 focus:ring-primary" />
                  {loadingCep && <span className="text-xs font-bold text-primary">Buscando endereço...</span>}
                </label>
                <input value={data.address} onChange={(event) => update("address", event.target.value)} placeholder="Rua, número" autoComplete="street-address" maxLength={160} className="min-h-14 w-full rounded-xl border border-border bg-muted px-4 py-3 text-base font-semibold text-foreground outline-none focus:ring-2 focus:ring-primary" />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_4rem]">
                  <input value={data.neighborhood} onChange={(event) => update("neighborhood", event.target.value)} placeholder="Bairro" autoComplete="address-level3" maxLength={100} className="min-h-14 w-full rounded-xl border border-border bg-muted px-4 py-3 text-base font-semibold text-foreground outline-none focus:ring-2 focus:ring-primary" />
                  <input value={data.state} onChange={(event) => update("state", event.target.value.toUpperCase().slice(0, 2))} placeholder="UF" autoComplete="address-level1" maxLength={2} className="min-h-14 w-full rounded-xl border border-border bg-muted px-4 py-3 text-base font-semibold text-foreground outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <input value={data.city} onChange={(event) => update("city", event.target.value)} placeholder="Cidade" autoComplete="address-level2" maxLength={100} className="min-h-14 w-full rounded-xl border border-border bg-muted px-4 py-3 text-base font-semibold text-foreground outline-none focus:ring-2 focus:ring-primary" />
              </div>
            )}

            {step === 5 && (
              <div className="space-y-3">
                <Popover>
                  <PopoverTrigger asChild>
                    <button type="button" className="flex min-h-14 w-full items-center justify-between rounded-xl border border-border bg-muted px-4 py-3 text-left font-bold text-foreground">
                      {data.date ? format(data.date, "dd/MM/yyyy", { locale: ptBR }) : "Escolher data opcional"}
                      <CalendarIcon className="h-5 w-5 text-primary" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto max-w-[calc(100vw-2rem)] p-0" align="center">
                    <Calendar mode="single" selected={data.date} onSelect={(date) => update("date", date)} disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))} initialFocus />
                  </PopoverContent>
                </Popover>
                <button type="button" onClick={() => update("date", undefined)} className="min-h-12 w-full rounded-xl bg-secondary px-4 py-3 text-sm font-bold text-secondary-foreground">
                  Deixar para combinar no WhatsApp
                </button>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-3">
                <label className="block space-y-2">
                  <span className="text-sm font-bold text-foreground">Nome {autoBadge("name")}</span>
                  <input value={data.name} onChange={(event) => update("name", event.target.value)} placeholder="Seu nome" autoComplete="name" maxLength={100} className="min-h-14 w-full rounded-xl border border-border bg-muted px-4 py-3 text-base font-semibold text-foreground outline-none focus:ring-2 focus:ring-primary" />
                </label>
                <label className="block space-y-2">
                  <span className="text-sm font-bold text-foreground">Email {autoBadge("email")}</span>
                  <input value={data.email} onChange={(event) => update("email", event.target.value)} placeholder="seu@email.com" autoComplete="email" inputMode="email" maxLength={120} className="min-h-14 w-full rounded-xl border border-border bg-muted px-4 py-3 text-base font-semibold text-foreground outline-none focus:ring-2 focus:ring-primary" />
                </label>
              </div>
            )}

            {step === 7 && (
              <label className="block space-y-2">
                <span className="text-sm font-bold text-foreground">WhatsApp</span>
                <input value={data.phone} onChange={(event) => update("phone", formatPhone(event.target.value))} placeholder="(31) 99999-9999" autoComplete="tel" inputMode="tel" maxLength={16} className="min-h-14 w-full rounded-xl border border-border bg-muted px-4 py-3 text-base font-semibold text-foreground outline-none focus:ring-2 focus:ring-primary" />
              </label>
            )}

            {error && <p className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-bold text-destructive">{error}</p>}
          </div>

          <div className="grid grid-cols-[3.5rem_1fr] gap-3">
            <button type="button" onClick={back} disabled={step === 0} className="flex min-h-12 w-full items-center justify-center rounded-xl bg-secondary px-4 py-3 font-bold text-secondary-foreground disabled:opacity-40">
              <ArrowLeft className="h-5 w-5" />
            </button>
            {step < steps.length - 1 ? (
              <button type="button" onClick={next} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl gradient-primary px-5 py-3 font-black text-primary-foreground">
                Continuar <ArrowRight className="h-5 w-5" />
              </button>
            ) : (
              <button type="button" onClick={submit} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-black text-accent-foreground">
                Enviar orçamento <Send className="h-5 w-5" />
              </button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default GlobalBookingWizard;