import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Home, MapPin, MessageCircle, ShieldCheck, Sparkles, Star } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { openBookingCalculator, type BookingCalculatorPreset } from "@/data/bookingCalculator";
import { findSeoPageBySlug, SEO_LOCATION_PAGES } from "@/data/seoLocations";
import { WHATSAPP_NUMBER } from "@/data/services";
import { getPublishedLocalSeoPage, type DynamicSeoLocationPage } from "@/lib/localSeoAutomation";

const SITE_URL = "https://autolimpezapro.lovable.app";
const PHONE_DISPLAY = "(31) 98025-2882";
const BUSINESS_NAME = "Auto Limpeza Pro";
const SERVICES: Array<{ label: string; preset: BookingCalculatorPreset }> = [
  { label: "sofá", preset: { service: "Sofá" } },
  { label: "colchão", preset: { service: "Colchão" } },
  { label: "tapete", preset: { service: "Outro", variation: "Tapete" } },
  { label: "cadeiras", preset: { service: "Cadeiras" } },
  { label: "bancos automotivos", preset: { service: "Banco de carro" } },
  { label: "impermeabilização", preset: { service: "Impermeabilização" } },
  { label: "limpeza pós-obra", preset: { service: "Pós-obra" } },
];

const buildWhatsApp = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const setMetaTag = (selector: string, attr: "content" | "href", value: string) => {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute(attr, value);
};

const LocalSeoPage = () => {
  const { slug } = useParams();
  const staticPage = findSeoPageBySlug(slug);
  const [dynamicPage, setDynamicPage] = useState<DynamicSeoLocationPage | null>(null);
  const [checkingDynamicPage, setCheckingDynamicPage] = useState(!staticPage);
  const page: DynamicSeoLocationPage | null = staticPage || dynamicPage;
  const canonical = page ? `${SITE_URL}/${page.slug}` : SITE_URL;

  useEffect(() => {
    let active = true;
    if (staticPage) {
      setCheckingDynamicPage(false);
      return () => {
        active = false;
      };
    }

    setCheckingDynamicPage(true);
    getPublishedLocalSeoPage(slug).then((result) => {
      if (!active) return;
      setDynamicPage(result);
      setCheckingDynamicPage(false);
    });

    return () => {
      active = false;
    };
  }, [slug, staticPage]);

  useEffect(() => {
    if (!page) return;
    document.title = page.metaTitle;
    setMetaTag('meta[name="description"]', "content", page.metaDescription);
    setMetaTag('link[rel="canonical"]', "href", canonical);
    setMetaTag('meta[property="og:title"]', "content", page.metaTitle);
    setMetaTag('meta[property="og:description"]', "content", page.metaDescription);
    setMetaTag('meta[name="twitter:title"]', "content", page.metaTitle);
    setMetaTag('meta[name="twitter:description"]', "content", page.metaDescription);
  }, [canonical, page]);

  if (checkingDynamicPage) {
    return <main className="min-h-screen bg-background px-4 py-12 text-center text-foreground"><h1 className="text-2xl font-black">Carregando página local...</h1></main>;
  }

  if (!page) {
    return (
      <main className="min-h-screen w-full max-w-full overflow-hidden bg-background px-4 py-12 text-foreground">
        <div className="mx-auto w-full max-w-3xl text-center">
          <h1 className="text-3xl font-black">Página não encontrada</h1>
          <Link to="/" className="mt-6 inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 font-black text-primary-foreground">
            Voltar para o início
          </Link>
        </div>
      </main>
    );
  }

  const locationName = page.neighborhood ? `${page.neighborhood}, ${page.city}` : page.city;
  const keyword = page.neighborhood ? `higienização de sofá em ${page.neighborhood}` : `limpeza de estofados em ${page.city}`;
  const whatsappText = `Olá, gostaria de agendar um orçamento de higienização de estofados em ${locationName}.`;
  const relatedPages = SEO_LOCATION_PAGES.filter((item) => item.city === page.city && item.slug !== page.slug).slice(0, 6);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_NAME,
    url: canonical,
    telephone: "+55 31 98025-2882",
    image: `${SITE_URL}/placeholder.svg`,
    address: { "@type": "PostalAddress", addressRegion: "MG", addressCountry: "BR", addressLocality: page.city },
    areaServed: page.neighborhood ? [page.neighborhood, page.city, "Minas Gerais"] : [page.city, "Minas Gerais"],
    serviceType: ["Higienização de estofados", "Higienização de sofá", "Impermeabilização de estofados"],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Quanto custa higienização de sofá em ${locationName}?`,
        acceptedAnswer: { "@type": "Answer", text: "O preço depende do tamanho do sofá, tecido, nível de sujeira e necessidade de impermeabilização. Envie uma mensagem pelo WhatsApp para receber um orçamento rápido." },
      },
      {
        "@type": "Question",
        name: `Vocês atendem ${locationName}?`,
        acceptedAnswer: { "@type": "Answer", text: `Sim. A Auto Limpeza Pro atende ${locationName} e regiões próximas com agendamento pelo WhatsApp.` },
      },
      {
        "@type": "Question",
        name: "A higienização remove mau cheiro e ácaros?",
        acceptedAnswer: { "@type": "Answer", text: "A limpeza profissional ajuda a remover sujeira acumulada, odores, resíduos, ácaros e impurezas do uso diário, melhorando conforto e higiene." },
      },
    ],
  };

  return (
    <main className="min-h-screen w-full max-w-full overflow-hidden bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="w-full max-w-full px-3 pb-8 pt-5 sm:px-4 sm:pb-10 sm:pt-8">
        <div className="mx-auto w-full max-w-5xl">
          <nav className="mb-6 grid w-full grid-cols-1 gap-3 min-[380px]:flex min-[380px]:items-center min-[380px]:justify-between sm:mb-8" aria-label="Navegação principal">
            <Link to="/" className="flex min-w-0 items-center gap-3">
              <img src={logo} alt="Auto Limpeza Pro" className="h-12 w-12 max-w-full rounded-xl object-cover" loading="eager" />
              <span className="text-sm font-black leading-tight text-primary">Auto Limpeza<br />Pro</span>
            </Link>
            <div className="grid w-full grid-cols-2 gap-2 min-[380px]:flex min-[380px]:w-auto min-[380px]:shrink-0">
              <Link to="/" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-3 py-3 text-sm font-black text-foreground transition-colors hover:bg-secondary sm:px-4">
                <Home className="h-4 w-4 text-primary" /> <span>Home</span>
              </Link>
              <a href={buildWhatsApp(whatsappText)} onClick={(event) => { event.preventDefault(); openBookingCalculator(); }} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-3 py-3 text-sm font-black text-primary-foreground sm:px-4">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </nav>

          <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Voltar para Home
          </Link>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-bold text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" /> Atendimento local em {locationName}
              </p>
              <h1 className="w-full max-w-3xl text-2xl font-black leading-tight text-foreground min-[360px]:text-3xl sm:text-4xl lg:text-5xl">{page.title}</h1>
              <p className="mt-5 text-sm font-medium leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
                Referência em higienização de estofados em {page.city}, a {BUSINESS_NAME} realiza {keyword} com foco em limpeza profunda, secagem eficiente e atendimento rápido via WhatsApp. Especialistas na sua região para sofá, colchão, tapete e estofado automotivo.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={buildWhatsApp(whatsappText)} onClick={(event) => { event.preventDefault(); openBookingCalculator(); }} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl gradient-primary px-7 py-4 font-black text-primary-foreground glow-green sm:w-auto">
                  Fazer orçamento <ArrowRight className="h-5 w-5" />
                </a>
                <a href={`tel:+5531980252882`} className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-border bg-card px-7 py-4 font-bold text-foreground sm:w-auto">
                  Ligar {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="text-xl font-black">Serviços mais buscados</h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-2">
                {SERVICES.map((service) => (
                  <a key={service.label} href={buildWhatsApp(`Olá, gostaria de orçamento de ${service.label} em ${locationName}.`)} onClick={(event) => { event.preventDefault(); openBookingCalculator(service.preset); }} className="rounded-xl bg-secondary p-4 text-left transition-colors hover:bg-muted">
                    <CheckCircle2 className="mb-3 h-5 w-5 text-primary" />
                    <h3 className="text-sm font-black capitalize">{service.label}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">Orçamento pelo WhatsApp</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full max-w-full px-3 py-8 sm:px-4 sm:py-10">
        <article className="mx-auto w-full max-w-4xl space-y-5 text-sm leading-7 text-muted-foreground sm:text-base">
          <h2 className="text-2xl font-black text-foreground">Limpeza profissional para estofados na sua região</h2>
          <p>
            A higienização de estofados é um serviço essencial para residências, apartamentos, escritórios, clínicas, lojas e veículos que precisam manter um ambiente mais saudável e agradável. Com o uso diário, o tecido do sofá acumula poeira, suor, pelos, resíduos de alimentos, odores, manchas leves e microrganismos que não saem completamente com aspiração comum. Por isso, quem busca {keyword} precisa de um atendimento técnico, cuidadoso e adaptado ao tipo de tecido.
          </p>
          <p>
            Em {locationName}, a procura por limpeza de estofados cresce porque muitas famílias querem conservar melhor seus móveis, evitar troca prematura e melhorar a sensação de limpeza dentro de casa. Nosso processo combina avaliação inicial, aplicação de produtos adequados, escovação controlada, extração da sujeira e orientação sobre tempo de uso após o serviço. Também realizamos impermeabilização para ajudar a proteger contra líquidos e manchas do dia a dia.
          </p>
          <p>
            A {BUSINESS_NAME} atende com comunicação simples: você escolhe o serviço, informa o endereço, envia fotos se desejar e recebe uma estimativa pelo WhatsApp. Esse formato evita cadastro, reduz espera e facilita o agendamento. Para quem pesquisa limpeza de estofados em {page.city}, a prioridade é encontrar uma empresa próxima, pontual e transparente; por isso, mantemos dados consistentes, atendimento direto e foco nas cidades de São José da Lapa e Vespasiano.
          </p>
          <p>
            O atendimento em {locationName} foi pensado para buscas locais de alta intenção, como {page.neighborhood ? `higienização de sofá em ${page.neighborhood}` : `limpeza de estofados em ${page.city}`}, higienização de colchão, lavagem de sofá, limpeza de cadeiras e impermeabilização residencial. Quem chega por uma pesquisa no Google normalmente precisa resolver o problema com rapidez: sofá com cheiro forte, manchas recentes, poeira acumulada, estofado usado por pets ou necessidade de deixar o ambiente mais apresentável para visitas, clientes ou família.
          </p>
          <p>
            Por isso, esta página reúne informações locais, telefone, mapa, perguntas frequentes e chamada direta para WhatsApp. A proposta é reduzir dúvidas antes do contato e permitir que o orçamento comece em poucos cliques. Ao enviar a mensagem, você pode informar o bairro, tipo de estofado, quantidade de lugares, fotos e se deseja apenas higienização ou também impermeabilização. Com esses dados, a equipe consegue orientar melhor sobre valores, disponibilidade e cuidados antes do serviço.
          </p>
          <h2 className="text-2xl font-black text-foreground">Benefícios da higienização e impermeabilização</h2>
          <p>
            A limpeza profissional melhora a aparência do sofá, reduz odores, ajuda no controle de ácaros e remove sujeiras profundas que ficam presas nas fibras. Em casas com crianças, pets ou pessoas alérgicas, a manutenção periódica faz diferença na rotina. A impermeabilização, quando indicada, cria uma camada protetora que dificulta a absorção imediata de líquidos, oferecendo mais tempo para limpeza em caso de acidentes.
          </p>
          <p>
            Além do sofá, também atendemos colchões, cabeceiras, tapetes, cadeiras, poltronas, bancos de carro e estofados corporativos. Cada item recebe uma análise para definir produto e técnica. Nosso objetivo é entregar um resultado visualmente melhor, com toque agradável e sem promessas exageradas. Manchas antigas, tingimentos e desgaste natural podem variar, mas sempre explicamos as possibilidades antes de iniciar.
          </p>
          <h2 className="text-2xl font-black text-foreground">Atendimento local, confiança e conversão rápida</h2>
          <p>
            Para facilitar sua decisão, mantemos botão de WhatsApp em todas as páginas, mapa incorporado e informações claras de contato. Se você está em {locationName} e precisa de higienização de sofá, limpeza de estofados ou impermeabilização, chame agora e solicite um orçamento. O atendimento local permite organizar melhor os horários de expediente, reduzir deslocamentos e oferecer uma experiência mais ágil para bairros próximos.
          </p>
          <p>
            Clientes de São José da Lapa, Vespasiano e bairros próximos valorizam um atendimento direto, sem formulários longos e sem necessidade de login. A navegação mobile-first deixa os botões de ação visíveis, facilita o toque no celular e mantém o foco no agendamento. Essa estrutura ajuda tanto na experiência do visitante quanto na leitura do Google, combinando conteúdo útil, dados locais consistentes e páginas específicas para cada região atendida.
          </p>
          {page.content && <p>{page.content}</p>}
        </article>
      </section>

      <section className="w-full max-w-full px-3 py-8 sm:px-4 sm:py-10">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Técnica segura", text: "Produtos adequados para sofá, colchão, tapete e estofados automotivos." },
            { icon: Star, title: "Prova social", text: "Clientes atendidos em São José da Lapa, Vespasiano e bairros próximos." },
            { icon: Sparkles, title: "Orçamento rápido", text: "Envie seu pedido pelo WhatsApp sem cadastro e com resposta objetiva." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-5">
              <Icon className="mb-4 h-8 w-8 text-primary" />
              <h2 className="text-lg font-black">{title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full max-w-full px-3 py-8 sm:px-4 sm:py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2 className="mb-5 text-2xl font-black">Por que somos especialistas na região?</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {["Atendimento local em bairros próximos", "Orçamento direto no WhatsApp", "Foco em sofá, colchão e impermeabilização"].map((item) => (
              <div key={item} className="rounded-xl border border-border bg-card p-5 text-sm font-bold text-foreground">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full max-w-full px-3 py-8 sm:px-4 sm:py-10">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-5 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-2xl font-black">Região atendida</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              NAP: {BUSINESS_NAME}, atendimento em Minas Gerais, telefone {PHONE_DISPLAY}. Principais áreas: {page.relatedNeighborhoods.join(", ")}.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {page.relatedNeighborhoods.map((item) => (
                <span key={item} className="rounded-full bg-primary/10 px-3 py-2 text-xs font-bold text-primary">{item}</span>
              ))}
            </div>
          </div>
          <iframe
            title={`Mapa de atendimento em ${locationName}`}
            className="h-72 w-full rounded-xl border border-border"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent(page.mapQuery)}&output=embed`}
          />
        </div>
      </section>

      <section className="w-full max-w-full px-3 py-8 sm:px-4 sm:py-10">
        <div className="mx-auto w-full max-w-4xl">
          <h2 className="mb-5 text-2xl font-black">Perguntas frequentes</h2>
          <div className="space-y-3">
            {faqSchema.mainEntity.map((faq) => (
              <details key={faq.name} className="rounded-xl border border-border bg-card p-5">
                <summary className="cursor-pointer text-sm font-black text-foreground">{faq.name}</summary>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{faq.acceptedAnswer.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full max-w-full px-3 py-8 pb-28 sm:px-4 sm:py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2 className="mb-5 text-2xl font-black">Páginas locais relacionadas</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPages.map((item) => (
              <Link key={item.slug} to={`/${item.slug}`} className="rounded-xl border border-border bg-card p-4 text-sm font-bold text-foreground transition-colors hover:bg-secondary">
                {item.neighborhood ? `Higienização de sofá em ${item.neighborhood}` : item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
};

export default LocalSeoPage;
