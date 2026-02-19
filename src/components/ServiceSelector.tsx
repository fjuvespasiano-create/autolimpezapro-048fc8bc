import { useState } from "react";
import { SERVICES, CATEGORY_LABELS, type SelectedService, type Service } from "@/data/services";
import { Check, Minus, Plus } from "lucide-react";

interface ServiceSelectorProps {
  selected: SelectedService[];
  onUpdate: (services: SelectedService[]) => void;
  onNext: () => void;
  onBack: () => void;
}

const ServiceSelector = ({ selected, onUpdate, onNext, onBack }: ServiceSelectorProps) => {
  const [activeCategory, setActiveCategory] = useState<string>("sofas");
  const categories = Object.keys(CATEGORY_LABELS);

  const isSelected = (id: string) => selected.some((s) => s.id === id);
  const getQty = (id: string) => selected.find((s) => s.id === id)?.quantity || 0;

  const toggleService = (service: Service) => {
    if (isSelected(service.id)) {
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

  const total = selected.reduce((sum, s) => sum + s.price * s.quantity, 0);
  const filtered = SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section className="min-h-screen px-4 py-8 max-w-2xl mx-auto animate-fade-in">
      <h2 className="text-2xl font-bold mb-1 text-foreground">Escolha os Serviços</h2>
      <p className="text-muted-foreground text-sm mb-6">Selecione os itens que deseja higienizar</p>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeCategory === cat
                ? "gradient-primary text-primary-foreground glow-green-sm"
                : "bg-card text-muted-foreground hover:bg-secondary"
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Service Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-24">
        {filtered.map((service) => {
          const active = isSelected(service.id);
          const qty = getQty(service.id);
          return (
            <div
              key={service.id}
              className={`relative rounded-xl p-4 border transition-all cursor-pointer ${
                active
                  ? "border-primary bg-primary/10 glow-green-sm"
                  : "border-border bg-card hover:border-primary/40"
              }`}
              onClick={() => !active && toggleService(service)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <span className="text-2xl">{service.icon}</span>
                  <h3 className="font-semibold text-foreground text-sm mt-1">{service.name}</h3>
                  <p className="text-primary font-bold mt-1">
                    R$ {service.price.toFixed(2).replace(".", ",")}
                  </p>
                </div>
                {active && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); updateQty(service.id, -1); }}
                      className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-foreground"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-foreground w-6 text-center">{qty}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); updateQty(service.id, 1); }}
                      className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
              {active && (
                <div className="absolute top-2 right-2">
                  <Check className="w-5 h-5 text-primary" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border p-4 z-50">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">{selected.length} serviço(s)</p>
            <p className="text-xl font-bold text-primary">
              R$ {total.toFixed(2).replace(".", ",")}
            </p>
          </div>
          <div className="flex gap-3">
            <button onClick={onBack} className="px-5 py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold">
              Voltar
            </button>
            <button
              onClick={onNext}
              disabled={selected.length === 0}
              className="px-6 py-3 rounded-xl gradient-primary text-primary-foreground font-bold disabled:opacity-40 transition-transform hover:scale-105 active:scale-95"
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
