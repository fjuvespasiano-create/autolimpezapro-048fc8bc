import { Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

interface HeroSectionProps {
  onStart: () => void;
}

const HeroSection = ({ onStart }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Higienização profissional" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-6">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Higienização Profissional</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-black mb-4 text-gradient leading-tight">
          Auto Limpeza Pro
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
          Agendamento online rápido e fácil para higienização de estofados e veículos
        </p>

        <button
          onClick={onStart}
          className="gradient-primary text-primary-foreground font-bold text-lg px-10 py-4 rounded-xl glow-green animate-pulse-glow transition-transform hover:scale-105 active:scale-95"
        >
          Agendar Serviço
        </button>

        <div className="mt-10 grid grid-cols-3 gap-4 text-center">
          {[
            { value: "500+", label: "Clientes" },
            { value: "⭐ 4.9", label: "Avaliação" },
            { value: "24h", label: "Agendamento" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
