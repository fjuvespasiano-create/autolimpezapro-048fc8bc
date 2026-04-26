import heroBg from "@/assets/hero-car-sofa.jpg";
import logo from "@/assets/logo.jpeg";
import { ArrowRight, MapPin, MessageCircle, ShieldCheck, Star } from "lucide-react";

interface HeroSectionProps {
  onStart: () => void;
}

const reviews = [
  { name: "Mariana S.", text: "Meu sofá ficou com cheiro de novo. Atendimento rápido em Vespasiano." },
  { name: "Carlos R.", text: "Agendei pelo WhatsApp e resolveram tudo no mesmo dia." },
  { name: "Patrícia M.", text: "Equipe cuidadosa, pontual e preço justo em São José da Lapa." },
];

const faqs = [
  { q: "Quanto custa higienização de sofá?", a: "O valor depende do tamanho, tecido e estado do estofado. Você seleciona os itens e recebe o orçamento direto no WhatsApp." },
  { q: "Vocês atendem São José da Lapa e Vespasiano?", a: "Sim. Atendemos São José da Lapa, Vespasiano e bairros próximos com agendamento rápido." },
  { q: "A impermeabilização protege contra líquidos?", a: "Sim. A aplicação cria uma camada protetora que ajuda a reduzir absorção de líquidos e manchas." },
];

const HeroSection = ({ onStart }: HeroSectionProps) => {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Auto Limpeza Pro",
    image: "https://carefree-appointments.lovable.app/placeholder.svg",
    telephone: "+55 31 98025-2882",
    areaServed: ["São José da Lapa", "Vespasiano"],
    address: { "@type": "PostalAddress", addressRegion: "MG", addressCountry: "BR" },
    serviceType: ["Higienização de sofá", "Impermeabilização", "Higienização automotiva", "Higienização de colchão"],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <main className="bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="relative min-h-[92svh] overflow-hidden px-4 py-8 sm:py-10">
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt="Higienização profissional de sofá e interior de carro em São José da Lapa e Vespasiano"
            className="h-full w-full object-cover object-[44%_center] sm:object-center"
            width={1600}
            height={1000}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/55 to-background" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[82svh] max-w-5xl flex-col justify-center text-center animate-fade-in">
          <img src={logo} alt="Auto Limpeza Pro" className="mx-auto mb-5 w-36 mix-blend-lighten sm:w-44 md:w-56" />
          <p className="mx-auto mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-2 text-xs font-bold text-primary">
            <MapPin className="h-4 w-4" /> São José da Lapa • Vespasiano
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-black leading-tight text-foreground sm:text-5xl md:text-6xl">
            Higienização de Sofás em São José da Lapa e Vespasiano
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Limpeza profunda, impermeabilização e higienização automotiva com orçamento rápido, atendimento local e envio direto pelo WhatsApp.
          </p>
          <div className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <button
              onClick={onStart}
              className="inline-flex items-center justify-center gap-2 rounded-xl gradient-primary px-8 py-4 text-base font-black text-primary-foreground glow-green transition-transform hover:scale-105 active:scale-95"
            >
              Solicitar orçamento agora <ArrowRight className="h-5 w-5" />
            </button>
            <a
              href="https://wa.me/5531980252882?text=Olá,%20gostaria%20de%20um%20orçamento%20para%20higienização."
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card/80 px-8 py-4 text-base font-bold text-foreground backdrop-blur transition-colors hover:bg-secondary"
            >
              <MessageCircle className="h-5 w-5 text-primary" /> WhatsApp direto
            </a>
          </div>
          <div className="mx-auto mt-8 grid w-full max-w-2xl grid-cols-3 gap-2 sm:gap-4">
            {[
              { value: "500+", label: "Clientes" },
              { value: "4.9", label: "Avaliação" },
              { value: "24h", label: "Agendamento" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border bg-card/70 p-3 backdrop-blur">
                <p className="text-lg font-black text-foreground sm:text-xl">{stat.value}</p>
                <p className="text-[11px] font-semibold text-muted-foreground sm:text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-5 text-2xl font-black text-foreground">Mais agendados</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {["Sofá", "Colchão", "Automóvel", "Impermeabilização"].map((item, index) => (
              <button key={item} onClick={onStart} className="rounded-xl border border-border bg-card p-5 text-left transition-all hover:border-primary/50 hover:bg-secondary/50">
                <span className="text-4xl">{["🛋️", "🛏️", "🚗", "🛡️"][index]}</span>
                <strong className="mt-4 block text-sm text-foreground">{item}</strong>
                <span className="mt-1 block text-xs text-muted-foreground">Orçamento em 1 clique</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Limpeza segura", text: "Produtos profissionais para estofados, colchões e veículos." },
            { icon: MessageCircle, title: "Sem cadastro", text: "Escolha os itens e envie o pedido direto para o WhatsApp." },
            { icon: Star, title: "Alta conversão", text: "Fluxo rápido para orçamento, ideal para anúncios locais." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-5">
              <Icon className="mb-4 h-8 w-8 text-primary" />
              <h3 className="font-black text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-5 text-2xl font-black text-foreground">Avaliações de clientes</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.name} className="rounded-xl border border-border bg-card p-5">
                <p className="mb-3 text-primary">★★★★★</p>
                <p className="text-sm text-muted-foreground">“{review.text}”</p>
                <strong className="mt-4 block text-sm text-foreground">{review.name}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-2xl font-black text-foreground">Região atendida</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Atendemos São José da Lapa, Vespasiano e bairros próximos com foco em agendamento rápido para higienização de sofá, colchão, tapete, cadeiras e automóveis.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Centro', 'Dom Pedro I', 'Morro Alto', 'Angicos', 'Caieiras', 'Jardim Encantado', 'Gávea', 'Nova Pampulha'].map((place) => (
                <span key={place} className="rounded-full bg-primary/10 px-3 py-2 text-xs font-bold text-primary">{place}</span>
              ))}
            </div>
          </div>
          <iframe
            title="Mapa de atendimento em São José da Lapa e Vespasiano"
            className="h-72 w-full rounded-xl border border-border"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=S%C3%A3o%20Jos%C3%A9%20da%20Lapa%20Vespasiano%20MG&output=embed"
          />
        </div>
      </section>

      <section className="px-4 py-10 pb-28">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-5 text-2xl font-black text-foreground">Perguntas frequentes</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="rounded-xl border border-border bg-card p-5">
                <summary className="cursor-pointer text-sm font-black text-foreground">{faq.q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <a
        href="https://wa.me/5531980252882?text=Olá,%20gostaria%20de%20um%20orçamento%20para%20higienização."
        className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full gradient-primary text-primary-foreground glow-green transition-transform hover:scale-105"
        aria-label="Chamar no WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </main>
  );
};

export default HeroSection;
