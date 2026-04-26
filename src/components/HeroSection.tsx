import heroBg from "@/assets/hero-car-sofa.jpg";
import logo from "@/assets/logo.jpeg";

interface HeroSectionProps {
  onStart: () => void;
}

const HeroSection = ({ onStart }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen min-h-[100svh] flex items-center justify-center overflow-hidden px-4 py-10">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Higienização profissional de sofá e interior de carro"
          className="w-full h-full object-cover object-[44%_center] sm:object-center"
          width={1600}
          height={1000}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/55 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center w-full max-w-2xl mx-auto animate-fade-in">
        <img src={logo} alt="Auto Limpeza Pro" className="w-40 sm:w-48 md:w-64 mx-auto mb-5 sm:mb-6 mix-blend-lighten" />

        <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-7 sm:mb-8 leading-relaxed max-w-xl mx-auto">
          Agendamento online rápido e fácil para higienização de estofados e veículos
        </p>

        <button
          onClick={onStart}
          className="gradient-primary text-primary-foreground font-bold text-base sm:text-lg w-full max-w-xs sm:w-auto px-8 sm:px-10 py-4 rounded-xl glow-green animate-pulse-glow transition-transform hover:scale-105 active:scale-95"
        >
          Agendar Serviço
        </button>

        <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-2 sm:gap-4 text-center">
          {[
            { value: "500+", label: "Clientes" },
            { value: "⭐ 4.9", label: "Avaliação" },
            { value: "24h", label: "Agendamento" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-lg sm:text-xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
