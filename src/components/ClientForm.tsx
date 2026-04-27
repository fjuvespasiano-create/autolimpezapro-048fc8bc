import { useEffect, useState } from "react";
import { SCHEDULE_SLOTS, type ClientData } from "@/data/services";
import { Calendar, Clock, LocateFixed, Mail, MapPin, User, Phone, MessageSquare } from "lucide-react";
import { fetchCepAddress, formatZipCode, getBrowserPosition, getSavedCustomerData, reverseGeocodePosition, saveCustomerData } from "@/lib/autofill";

interface ClientFormProps {
  data: ClientData;
  onUpdate: (data: ClientData) => void;
  onNext: () => void;
  onBack: () => void;
}

const ClientForm = ({ data, onUpdate, onNext, onBack }: ClientFormProps) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [autofilled, setAutofilled] = useState<Partial<Record<keyof ClientData, boolean>>>({});
  const [loadingCep, setLoadingCep] = useState(false);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");

  useEffect(() => {
    const saved = getSavedCustomerData();
    const nextData = { ...data };
    const filled: Partial<Record<keyof ClientData, boolean>> = {};
    (["name", "phone", "email", "zipCode", "address", "neighborhood", "city", "state"] as const).forEach((field) => {
      if (!nextData[field] && saved[field]) {
        nextData[field] = saved[field] || "";
        filled[field] = true;
      }
    });
    if (Object.keys(filled).length) {
      onUpdate(nextData);
      setAutofilled(filled);
    }
  }, []);

  const set = (field: keyof ClientData, value: string) => {
    const nextData = { ...data, [field]: value };
    onUpdate(nextData);
    if (["name", "phone", "email", "zipCode", "address", "neighborhood", "city", "state"].includes(field)) {
      saveCustomerData(nextData);
    }
    setAutofilled((current) => ({ ...current, [field]: false }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: "" }));
  };

  const handleZipCode = async (value: string) => {
    const zipCode = formatZipCode(value);
    set("zipCode", zipCode);
    if (zipCode.replace(/\D/g, "").length !== 8) return;
    setLoadingCep(true);
    const address = await fetchCepAddress(zipCode).catch(() => null);
    setLoadingCep(false);
    if (!address) return;
    const nextData = { ...data, zipCode, ...address };
    onUpdate(nextData);
    saveCustomerData(nextData);
    setAutofilled((current) => ({ ...current, address: true, neighborhood: true, city: true, state: true }));
  };

  const useCurrentLocation = async () => {
    setLocationMessage("");
    setLoadingLocation(true);
    try {
      const position = await getBrowserPosition();
      const detected = await reverseGeocodePosition(position.coords.latitude, position.coords.longitude);
      if (!detected) throw new Error("Endereço não encontrado");
      const nextData = { ...data, address: detected.address || data.address, neighborhood: detected.neighborhood || data.neighborhood, city: detected.city || data.city, state: detected.state || data.state };
      onUpdate(nextData);
      setAutofilled((current) => ({ ...current, address: true, neighborhood: true, city: true, state: true }));
      setLocationMessage(`Localização detectada automaticamente${detected.regionSuggestion ? `: ${detected.regionSuggestion}` : ""}`);
    } catch {
      setLocationMessage("Permissão negada ou localização indisponível. Preencha manualmente.");
    } finally {
      setLoadingLocation(false);
    }
  };

  const formatPhone = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!data.name.trim()) e.name = "Nome obrigatório";
    if (data.phone.replace(/\D/g, "").length < 10) e.phone = "Telefone inválido";
    if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) e.email = "Email inválido";
    if (!data.address.trim()) e.address = "Endereço obrigatório";
    if (!data.city.trim()) e.city = "Cidade obrigatória";
    if (!data.date) e.date = "Selecione uma data";
    if (!data.time) e.time = "Selecione um período";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) onNext();
  };

  // Get min date (tomorrow)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  const inputClass = (field: string) =>
    `w-full px-4 py-3 rounded-xl bg-muted border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all ${
      errors[field] ? "border-destructive" : autofilled[field as keyof ClientData] ? "border-primary bg-primary/10" : "border-border"
    }`;

  const AutoBadge = ({ field }: { field: keyof ClientData }) => autofilled[field] ? <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">autopreenchido</span> : null;

  return (
    <section className="mx-auto min-h-screen w-full max-w-full px-4 py-6 sm:max-w-lg sm:py-8 animate-fade-in">
      <h2 className="text-2xl font-bold mb-1 text-foreground">Seus Dados</h2>
      <p className="text-muted-foreground text-sm mb-6">Informe seus dados para receber o orçamento pelo WhatsApp</p>

      <div className="space-y-4 mb-32 sm:mb-24">
        {/* Name */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1">
            <User className="w-4 h-4 text-primary" /> Nome Completo <AutoBadge field="name" />
          </label>
          <input
            className={inputClass("name")}
            placeholder="Seu nome"
            value={data.name}
            onChange={(e) => set("name", e.target.value)}
            autoComplete="name"
            maxLength={100}
          />
          {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1">
            <Phone className="w-4 h-4 text-primary" /> WhatsApp
          </label>
          <input
            className={inputClass("phone")}
            placeholder="(00) 00000-0000"
            value={data.phone}
            onChange={(e) => set("phone", formatPhone(e.target.value))}
            autoComplete="tel"
            inputMode="tel"
          />
          {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1">
            <Mail className="w-4 h-4 text-primary" /> Email <AutoBadge field="email" />
          </label>
          <input className={inputClass("email")} placeholder="seu@email.com" value={data.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" inputMode="email" maxLength={120} />
          {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1">
            <MapPin className="w-4 h-4 text-primary" /> CEP <AutoBadge field="zipCode" />
          </label>
          <button type="button" onClick={useCurrentLocation} disabled={loadingLocation} className="mb-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm font-black text-secondary-foreground transition-colors hover:bg-muted disabled:opacity-60">
            <LocateFixed className="h-4 w-4 text-primary" /> {loadingLocation ? "Detectando localização..." : "Usar minha localização atual"}
          </button>
          {locationMessage && <p className="mb-2 rounded-xl bg-primary/10 px-3 py-2 text-xs font-bold text-primary">{locationMessage}</p>}
          <input className={inputClass("zipCode")} placeholder="00000-000" value={data.zipCode} onChange={(e) => handleZipCode(e.target.value)} autoComplete="postal-code" inputMode="numeric" maxLength={9} />
          {loadingCep && <p className="text-primary text-xs mt-1">Buscando endereço...</p>}
        </div>

        {/* Address */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1">
            <MapPin className="w-4 h-4 text-primary" /> Endereço <AutoBadge field="address" />
          </label>
          <input
            className={inputClass("address")}
            placeholder="Rua, número"
            value={data.address}
            onChange={(e) => set("address", e.target.value)}
            autoComplete="street-address"
            maxLength={200}
          />
          {errors.address && <p className="text-destructive text-xs mt-1">{errors.address}</p>}
        </div>

        {/* Neighborhood + City */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Bairro <AutoBadge field="neighborhood" /></label>
            <input
              className={inputClass("neighborhood")}
              placeholder="Bairro"
              value={data.neighborhood}
              onChange={(e) => set("neighborhood", e.target.value)}
              autoComplete="address-level3"
              maxLength={100}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Cidade <AutoBadge field="city" /></label>
            <input
              className={inputClass("city")}
              placeholder="São José da Lapa ou Vespasiano"
              value={data.city}
              onChange={(e) => set("city", e.target.value)}
              autoComplete="address-level2"
              maxLength={100}
            />
            {errors.city && <p className="text-destructive text-xs mt-1">{errors.city}</p>}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-1 block">Estado <AutoBadge field="state" /></label>
          <input className={inputClass("state")} placeholder="MG" value={data.state} onChange={(e) => set("state", e.target.value.toUpperCase().slice(0, 2))} autoComplete="address-level1" maxLength={2} />
        </div>

        {/* Date */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1">
            <Calendar className="w-4 h-4 text-primary" /> Data
          </label>
          <input
            type="date"
            className={inputClass("date")}
            value={data.date}
            min={minDate}
            onChange={(e) => set("date", e.target.value)}
          />
          {errors.date && <p className="text-destructive text-xs mt-1">{errors.date}</p>}
        </div>

        {/* Time */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1">
            <Clock className="w-4 h-4 text-primary" /> Período de atendimento
          </label>
          <p className="text-xs text-muted-foreground mb-2">Horários divididos pelo expediente, com intervalo médio de 3 horas entre agendamentos.</p>
          <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2">
            {SCHEDULE_SLOTS.map((slot) => (
              <button
                key={slot.start}
                onClick={() => set("time", slot.label)}
                className={`min-h-14 px-3 py-3 rounded-xl text-sm font-semibold transition-all ${
                  data.time === slot.label
                    ? "gradient-primary text-primary-foreground glow-green-sm"
                    : "bg-muted text-muted-foreground border border-border hover:border-primary/40"
                }`}
              >
                {slot.label}
              </button>
            ))}
          </div>
          {errors.time && <p className="text-destructive text-xs mt-1">{errors.time}</p>}
        </div>

        {/* Notes */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1">
            <MessageSquare className="w-4 h-4 text-primary" /> Observações
          </label>
          <textarea
            className={inputClass("notes") + " resize-none h-24"}
            placeholder="Algo que devemos saber? (manchas, pets, etc.)"
            value={data.notes}
            onChange={(e) => set("notes", e.target.value)}
            maxLength={500}
          />
        </div>
      </div>

      {/* Bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-50 max-w-full border-t border-border bg-card/95 p-4 backdrop-blur-md">
        <div className="mx-auto grid w-full max-w-lg grid-cols-1 gap-3 min-[360px]:grid-cols-2">
          <button onClick={onBack} className="min-h-12 w-full rounded-xl bg-secondary px-5 py-3 font-semibold text-secondary-foreground">
            Voltar
          </button>
          <button
            onClick={handleSubmit}
            className="min-h-12 w-full rounded-xl gradient-primary px-6 py-3 font-bold text-primary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            Revisar orçamento
          </button>
        </div>
      </div>
    </section>
  );
};

export default ClientForm;
