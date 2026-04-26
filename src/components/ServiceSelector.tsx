import { useMemo, useState } from "react";
import { SERVICES, CATEGORY_LABELS, type SelectedService, type Service, type ServiceCategory } from "@/data/services";
import { Check, Minus, Plus, Sparkles } from "lucide-react";

interface ServiceSelectorProps {
  selected: SelectedService[];
  onUpdate: (services: SelectedService[]) => void;
  onNext: () => void;
  onBack: () => void;
}

const categoryOrder = Object.keys(CATEGORY_LABELS) as ServiceCategory[];

const formatCurrency = (value: number) => `R$ ${value.toFixed(2).replace(".", ",")}`;

const ServiceSelector = ({ selected, onUpdate, onNext, onBack }: ServiceSelectorProps) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("mais-agendados");

  const selectedById = useMemo(
    () => new Map(selected.map((service) => [service.id, service])),
    [selected]
  );

  const total = useMemo(
    () => selected.reduce((sum, service) => sum + service.price * service.quantity, 0),
    [selected]
  );

  const filteredServices = useMemo(
    () => SERVICES.filter((service) => activeCategory === "mais-agendados" ? service.popular : service.category === activeCategory),
    [activeCategory]
  );

  const suggestedServices = useMemo(() => {
    const relatedIds = new Set(selected.flatMap((service) => service.related || []));
    return SERVICES.filter((service) => relatedIds.has(service.id) && !selectedById.has(service.id)).slice(0, 4);
  }, [selected, selectedById]);

  const toggleService = (service: Service) => {
    if (selectedById.has(service.id)) {
      onUpdate(selected.filter((s) => s.id !== service.id));
    } else {
      onUpdate([...selected, { ...service, quantity: 1 }]);
    }
  };

  const updateQty = (id: string, delta: number) => {
    onUpdate(
      selected
        .map((s) => (s.id === id ? { ...s, quantity: Math.max(0, s.quantity + delta) } : s))
        .filter((s) => s.quantity > 0)
    );
  };

  const renderServiceCard = (service: Service, compact = false) => {
    const selectedService = selectedById.get(service.id);
    const active = Boolean(selectedService);
    const quantity = selectedService?.quantity || 0;

    return (
      <button
        key={service.id}
        type="button"
        onClick={() => toggleService(service)}
        className={`relative min-h-36 w-full rounded-xl border p-4 text-left transition-all active:scale-[0.98] ${
          active
            ? "border-primary bg-primary/10 glow-green-sm"
            : "border-border bg-card hover:border-primary/50 hover:bg-secondary/50"
        } ${compact ? "min-h-28" : ""}`}
      >
        {service.popular && (
          <span className="absolute left-3 top-3 rounded-full bg-primary/15 px-2 py-1 text-[10px] font-bold uppercase text-primary">
            Top
          </span>
        )}
        {active && <Check className="absolute right-3 top-3 h-5 w-5 text-primary" />}
        <div className="mt-6 text-4xl leading-none" aria-hidden="true">{service.icon}</div>
        <h3 className="mt-3 text-sm font-extrabold text-foreground">{service.name}</h3>
        {service.description && <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{service.description}</p>}
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-xs font-bold text-primary">{service.price > 0 ? `a partir de ${formatCurrency(service.price)}` : "sob orçamento"}</span>
          {active && (
            <span className="flex items-center gap-2 rounded-lg bg-secondary p-1" onClick={(e) => e.stopPropagation()}>
              <span
                role="button"
                tabIndex={0}
                onClick={() => updateQty(service.id, -1)}
                className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-foreground"
              >
                <Minus className="h-4 w-4" />
              </span>
              <span className="w-5 text-center text-sm font-black text-foreground">{quantity}</span>
              <span
                role="button"
                tabIndex={0}
                onClick={() => updateQty(service.id, 1)}
                className="flex h-7 w-7 items-center justify-center rounded-md gradient-primary text-primary-foreground"
              >
                <Plus className="h-4 w-4" />
              </span>
            </span>
          )}
        </div>
      </button>
    );
  };

  return (
    <section className="mx-auto min-h-screen w-full max-w-full px-4 py-6 pb-40 sm:max-w-5xl sm:py-8 sm:pb-32 animate-fade-in">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
            <Sparkles className="h-3.5 w-3.5" /> Orçamento rápido pelo WhatsApp
          </p>
          <h2 className="text-2xl font-black text-foreground sm:text-3xl">Escolha os itens</h2>
          <p className="text-sm text-muted-foreground">Selecione um ou mais serviços e ajuste as quantidades.</p>
        </div>
        <div className="rounded-xl border border-border bg-card px-4 py-3">
          <p className="text-xs text-muted-foreground">Selecionados</p>
          <p className="text-xl font-black text-primary">{selected.reduce((sum, service) => sum + service.quantity, 0)} item(ns)</p>
        </div>
      </div>

       <div className="mb-6 flex max-w-full gap-2 overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch]">
        {categoryOrder.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap rounded-xl px-4 py-3 text-sm font-bold transition-all ${
              activeCategory === cat
                ? "gradient-primary text-primary-foreground glow-green-sm"
                : "bg-card text-muted-foreground hover:bg-secondary"
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {suggestedServices.length > 0 && (
        <div className="mb-6 rounded-xl border border-primary/30 bg-primary/5 p-4">
          <h3 className="mb-3 text-sm font-black text-foreground">Também recomendado</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {suggestedServices.map((service) => renderServiceCard(service, true))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredServices.map((service) => renderServiceCard(service))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 p-4 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 min-[460px]:flex-row min-[460px]:items-center min-[460px]:justify-between">
          <div>
            <p className="text-xs text-muted-foreground">{selected.length} serviço(s) no carrinho</p>
            <p className="text-xl font-black text-primary">{total > 0 ? `${formatCurrency(total)} estimado` : "Orçamento por WhatsApp"}</p>
          </div>
          <div className="grid w-full grid-cols-2 gap-3 min-[460px]:flex min-[460px]:w-auto">
            <button onClick={onBack} className="min-h-12 w-full rounded-xl bg-secondary px-5 py-3 font-bold text-secondary-foreground min-[460px]:w-auto">
              Voltar
            </button>
            <button
              onClick={onNext}
              disabled={selected.length === 0}
              className="min-h-12 w-full rounded-xl gradient-primary px-6 py-3 font-black text-primary-foreground transition-transform hover:scale-105 active:scale-95 disabled:opacity-40 min-[460px]:w-auto"
            >
              Continuar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSelector;
