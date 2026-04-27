import heroBg from "@/assets/hero-car-sofa.jpg";
import logo from "@/assets/logo.jpeg";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Car, MapPin, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { openBookingCalculator, type BookingCalculatorPreset } from "@/data/bookingCalculator";
import { CITY_SEO_PAGES, NEIGHBORHOOD_SEO_PAGES } from "@/data/seoLocations";

interface HeroSectionProps {
  onStart: (preset?: BookingCalculatorPreset) => void;
}

const featuredServices: Array<{ item: string; icon: string; preset: BookingCalculatorPreset }> = [
  { item: "Sofá", icon: "🛋️", preset: { service: "Sofá" } },
  { item: "Colchão", icon: "🛏️", preset: { service: "Colchão" } },
  { item: "Automóvel", icon: "🚗", preset: { service: "Banco de carro" } },
  { item: "Pós-obra", icon: "🏗️", preset: { service: "Pós-obra" } },
];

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
  const bookingFallback = (preset?: BookingCalculatorPreset) => {
    const service = preset?.service ? ` para ${preset.service}` : "";
    return `https://wa.me/5531980252882?text=${encodeURIComponent(`Olá, gostaria de agendar um orçamento${service}.`)}`;
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Auto Limpeza Pro",
    image: "https://autolimpezapro.lovable.app/placeholder.svg",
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
    <main className="w-full max-w-full overflow-hidden bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="relative w-full max-w-full overflow-hidden px-3 py-5 sm:px-4 sm:py-8 xl:pl-72">
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt="Higienização profissional de sofá e interior de carro em São José da Lapa e Vespasiano"
            className="h-full w-full object-cover object-[44%_center] sm:object-center"
            width={1600}
            height={1000}
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/25" />
        </div>

        <aside className="relative z-20 hidden xl:fixed xl:left-0 xl:top-0 xl:flex xl:h-svh xl:w-60 xl:flex-col xl:border-r xl:border-border xl:bg-card/95 xl:p-5 xl:backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <Car className="h-6 w-6 text-primary" />
            <strong className="text-xl font-black leading-tight text-primary">Auto Limpeza<br />Pro</strong>
          </div>
          <p className="mt-4 text-sm font-medium leading-relaxed text-muted-foreground">Higienização • Estética • Marido de Aluguel</p>
          <nav className="mt-9 space-y-3 text-sm font-semibold text-foreground">
            {[
              ["Início", Sparkles],
              ["Serviços", ShieldCheck],
              ["Agendar", Calendar],
              ["WhatsApp", MessageCircle],
            ].map(([label, Icon]) => (
              <a key={label as string} href={bookingFallback()} onClick={(event) => { event.preventDefault(); onStart(); }} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors hover:bg-secondary first:bg-primary first:text-primary-foreground">
                <Icon className="h-4 w-4" /> {label as string}
              </a>
            ))}
            <Link to="/mapa-do-site" className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors hover:bg-secondary">
              <MapPin className="h-4 w-4" /> Mapa do site
            </Link>
          </nav>
        </aside>

        <div className="relative z-10 mx-auto flex min-h-[72svh] w-full max-w-5xl flex-col justify-center text-center animate-fade-in xl:items-start xl:text-left">
          <img src={logo} alt="Auto Limpeza Pro" className="mx-auto mb-4 h-auto w-24 max-w-full mix-blend-lighten sm:w-28 xl:hidden" />
          <div className="mb-3 flex flex-wrap justify-center gap-2 xl:justify-start">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-bold text-foreground backdrop-blur">
              <MapPin className="h-4 w-4 text-primary" /> São José da Lapa - MG e Região
            </p>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-bold text-foreground backdrop-blur">
              <Sparkles className="h-4 w-4 text-primary" /> Higienização • Impermeabilização
            </p>
          </div>
          <h1 className="w-full max-w-3xl text-2xl font-black leading-tight text-foreground min-[360px]:text-3xl sm:text-4xl lg:text-5xl">
            <span className="text-primary">Referência em Higienização</span> de Estofados na sua região
          </h1>
          <p className="mt-4 max-w-2xl text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
            Especialistas em limpeza profunda de sofás, colchões, tapetes e estofados automotivos em São José da Lapa e Vespasiano. Solicite orçamento rápido pelo WhatsApp e fale com uma equipe local.
          </p>
          <div className="mt-6 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row lg:justify-start">
            <a
              href={bookingFallback()}
              onClick={(event) => {
                event.preventDefault();
                onStart();
              }}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl gradient-primary px-6 py-3 text-sm font-black text-primary-foreground glow-green transition-transform hover:scale-105 active:scale-95 sm:w-auto sm:text-base"
            >
              Agende agora pelo WhatsApp <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href={bookingFallback()}
              onClick={(event) => {
                event.preventDefault();
                onStart();
              }}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card/80 px-6 py-3 text-sm font-bold text-foreground backdrop-blur transition-colors hover:bg-secondary sm:w-auto sm:text-base"
            >
              <Calendar className="h-5 w-5 text-primary" /> Agendar agora
            </a>
          </div>
          <div className="mt-6 grid w-full max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {[
              { value: "2.500+", label: "Clientes" },
              { value: "8+", label: "Anos" },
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

      <section className="px-4 py-8 sm:py-10">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 rounded-xl border border-border bg-card p-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-2xl font-black text-foreground">Limpeza pós-obra em São José da Lapa e Vespasiano</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Remoção de poeira fina, cimento, gesso, tinta e resíduos para entregar o imóvel pronto para uso.</p>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:flex">
            <Link to="/limpeza-pos-obra" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border bg-secondary px-5 py-3 text-sm font-black text-foreground transition-colors hover:bg-muted">Ver serviço</Link>
            <a href={bookingFallback({ service: "Pós-obra" })} onClick={(event) => { event.preventDefault(); openBookingCalculator({ service: "Pós-obra" }); }} className="inline-flex min-h-12 items-center justify-center rounded-xl gradient-primary px-5 py-3 text-sm font-black text-primary-foreground">Fazer orçamento</a>
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2 className="mb-5 text-2xl font-black text-foreground">Mais agendados</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service) => (
              <a key={service.item} href={bookingFallback(service.preset)} onClick={(event) => { event.preventDefault(); openBookingCalculator(service.preset); }} className="min-h-12 w-full rounded-xl border border-border bg-card p-5 text-left transition-all hover:border-primary/50 hover:bg-secondary/50">
                <span className="text-4xl">{service.icon}</span>
                <strong className="mt-4 block text-sm text-foreground">{service.item}</strong>
                <span className="mt-1 block text-xs text-muted-foreground">Orçamento em 1 clique</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2 className="mb-5 text-2xl font-black text-foreground">Por que escolher a Auto Limpeza Pro?</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Especialistas locais", text: "Atendimento focado em São José da Lapa, Vespasiano e bairros próximos." },
              { title: "Orçamento rápido", text: "Fluxo direto pelo WhatsApp, sem cadastro e com poucos cliques." },
              { title: "Serviço completo", text: "Higienização, impermeabilização, remoção de odores e limpeza automotiva." },
            ].map((item) => (
              <article key={item.title} className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-black text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:py-10">
        <div className="mx-auto w-full max-w-5xl">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-black text-foreground">Catálogo de colchões</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Higienização profunda para colchões residenciais, pillow top e itens de cama.</p>
            </div>
            <a href={bookingFallback({ service: "Colchão" })} onClick={(event) => { event.preventDefault(); onStart({ service: "Colchão" }); }} className="inline-flex min-h-12 w-full items-center justify-center rounded-xl gradient-primary px-5 py-3 text-sm font-black text-primary-foreground sm:w-auto">
              Fazer orçamento
            </a>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { item: "Colchão solteiro", icon: "🛏️", text: "Limpeza contra poeira, odores e ácaros.", preset: { service: "Colchão" as const } },
              { item: "Colchão casal", icon: "🛏️", text: "Ideal para manutenção periódica do quarto.", preset: { service: "Colchão" as const } },
              { item: "Queen ou King", icon: "🛌", text: "Atendimento para colchões maiores sob orçamento.", preset: { service: "Colchão" as const } },
              { item: "Pillow top", icon: "✨", text: "Higienização de camada extra acolchoada.", preset: { service: "Colchão" as const } },
              { item: "Cabeceira estofada", icon: "🧼", text: "Limpeza combinada com colchão e cama.", preset: { service: "Outro" as const } },
              { item: "Impermeabilização", icon: "🛡️", text: "Proteção para reduzir absorção de líquidos.", preset: { service: "Impermeabilização" as const } },
            ].map((service) => (
              <a key={service.item} href={bookingFallback(service.preset)} onClick={(event) => { event.preventDefault(); openBookingCalculator(service.preset); }} className="min-h-12 w-full rounded-xl border border-border bg-card p-5 text-left transition-colors hover:bg-secondary">
                <span className="text-4xl" aria-hidden="true">{service.icon}</span>
                <strong className="mt-4 block text-sm text-foreground">{service.item}</strong>
                <span className="mt-2 block text-xs leading-relaxed text-muted-foreground">{service.text}</span>
              </a>
            ))}
          </div>
        </div>
      </section>


      <section className="px-4 py-8 sm:py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2 className="mb-5 text-2xl font-black text-foreground">Atendimento local</h2>
           <div className="grid gap-3 md:grid-cols-2">
            {CITY_SEO_PAGES.map((page) => (
              <Link key={page.slug} to={`/${page.slug}`} className="rounded-xl border border-border bg-card p-5 transition-colors hover:bg-secondary">
                <strong className="block text-base text-foreground">{page.title}</strong>
                <span className="mt-2 block text-sm text-muted-foreground">Limpeza de estofados, sofá e impermeabilização com orçamento via WhatsApp.</span>
              </Link>
            ))}
          </div>
           <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {NEIGHBORHOOD_SEO_PAGES.map((page) => (
              <Link key={page.slug} to={`/${page.slug}`} className="rounded-xl border border-border bg-card p-4 text-sm font-bold text-foreground transition-colors hover:bg-secondary">
                {page.neighborhood} - {page.city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:py-10">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Limpeza segura", text: "Produtos profissionais para estofados, colchões e veículos." },
            { icon: MessageCircle, title: "Sem cadastro", text: "Escolha os itens e envie o pedido direto para o WhatsApp." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-5">
              <Icon className="mb-4 h-8 w-8 text-primary" />
              <h3 className="font-black text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-8 sm:py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2 className="mb-5 text-2xl font-black text-foreground">Avaliações de clientes</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

      <section className="px-4 py-8 sm:py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2 className="mb-5 text-2xl font-black text-foreground">Antes e depois</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { label: "Antes", text: "Estofado com marcas de uso, poeira acumulada e odor." },
              { label: "Depois", text: "Sofá higienizado, mais limpo, cheiroso e pronto para uso." },
            ].map((item) => (
              <article key={item.label} className="rounded-xl border border-border bg-card p-5">
                <div className="mb-4 flex h-44 items-center justify-center rounded-xl bg-secondary text-5xl" aria-hidden="true">
                  {item.label === "Antes" ? "🛋️" : "✨"}
                </div>
                <h3 className="font-black text-foreground">{item.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:py-10">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 lg:grid-cols-[1fr_1.1fr]">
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

      <section className="px-4 py-8 pb-28 sm:py-10">
        <div className="mx-auto w-full max-w-3xl">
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

      <section className="px-4 pb-28">
        <div className="mx-auto w-full max-w-5xl">
          <Link to="/mapa-do-site" className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-border bg-card px-5 py-3 text-sm font-black text-foreground transition-colors hover:bg-secondary sm:w-auto">
            Ver mapa do site
          </Link>
        </div>
      </section>

    </main>
  );
};

export default HeroSection;
