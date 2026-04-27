import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, CheckCircle2, Home, MapPin, MessageCircle, ShieldCheck, Sparkles, Star } from "lucide-react";
import { openBookingCalculator } from "@/data/bookingCalculator";
import { WHATSAPP_NUMBER } from "@/data/services";
import { NEIGHBORHOOD_SEO_PAGES } from "@/data/seoLocations";

const SITE_URL = "https://autolimpezapro.lovable.app";
const PHONE_DISPLAY = "(31) 98025-2882";
const MAIN_TITLE = "Limpeza Pós-Obra em São José da Lapa e Vespasiano";
const MAIN_DESCRIPTION = "Limpeza pós-obra profissional em São José da Lapa e Vespasiano. Remoção de sujeira pesada, poeira e resíduos. Solicite seu orçamento agora.";

const whatsAppText = (location: string) =>
  `Olá, gostaria de fazer orçamento de limpeza pós-obra em ${location}.\nTipo de imóvel: \nNível de sujeira: \nBairro/Cidade: \nNome: \nTelefone: `;

const buildWhatsApp = (location: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsAppText(location))}`;

const includedItems = [
  "Remoção de cimento, gesso e tinta",
  "Limpeza de pisos e revestimentos",
  "Limpeza de vidros e janelas",
  "Limpeza de portas e rodapés",
  "Higienização de cozinha e banheiro",
  "Aspiração de poeira fina",
  "Limpeza de detalhes e acabamentos",
];

const benefits = ["Ambiente pronto para uso", "Mais saúde e segurança", "Economia de tempo", "Resultado profissional"];

const reviews = [
  { name: "Renata C.", city: "Vespasiano", text: "A casa ficou pronta para mudar no mesmo dia. Tiraram poeira fina dos cantos, vidros e banheiro." },
  { name: "João P.", city: "São José da Lapa", text: "Serviço caprichado depois da reforma. Atendimento rápido pelo WhatsApp e equipe cuidadosa." },
  { name: "Marta L.", city: "Morro Alto", text: "Gostei do acabamento nos rodapés e janelas. A limpeza pós-obra fez muita diferença." },
];

const cityPages = [
  { slug: "limpeza-pos-obra-sao-jose-da-lapa", city: "São José da Lapa" },
  { slug: "limpeza-pos-obra-vespasiano", city: "Vespasiano" },
];

const neighborhoodPages = [
  ...NEIGHBORHOOD_SEO_PAGES.filter((page) => page.neighborhood).map((page) => ({
    slug: `limpeza-pos-obra-${page.slug.replace("higienizacao-sofa-", "")}`,
    city: page.city,
    neighborhood: page.neighborhood || "",
  })),
];

const normalizeLocation = (slug?: string) => {
  if (!slug || slug === "limpeza-pos-obra") return { title: MAIN_TITLE, location: "São José da Lapa e Vespasiano", city: "São José da Lapa e Vespasiano", neighborhood: "", canonicalSlug: "limpeza-pos-obra" };
  const dynamicMatch = slug.match(/^limpeza-pos-obra-(.+)-(sao-jose-da-lapa|vespasiano)$/);
  if (dynamicMatch) {
    const city = dynamicMatch[2] === "vespasiano" ? "Vespasiano" : "São José da Lapa";
    const neighborhood = dynamicMatch[1].replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
    return { title: `Limpeza Pós-Obra em ${neighborhood}, ${city}`, location: `${neighborhood}, ${city}`, city, neighborhood, canonicalSlug: slug };
  }
  const city = cityPages.find((page) => page.slug === slug);
  if (city) return { title: `Limpeza Pós-Obra em ${city.city}`, location: city.city, city: city.city, neighborhood: "", canonicalSlug: city.slug };
  const neighborhood = neighborhoodPages.find((page) => page.slug === slug);
  if (neighborhood) return { title: `Limpeza Pós-Obra em ${neighborhood.neighborhood}, ${neighborhood.city}`, location: `${neighborhood.neighborhood}, ${neighborhood.city}`, city: neighborhood.city, neighborhood: neighborhood.neighborhood, canonicalSlug: neighborhood.slug };
  return { title: MAIN_TITLE, location: "São José da Lapa e Vespasiano", city: "São José da Lapa e Vespasiano", neighborhood: "", canonicalSlug: "limpeza-pos-obra" };
};

const setMetaTag = (selector: string, attr: "content" | "href", value: string) => {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute(attr, value);
};

const PostConstructionCleaningPage = () => {
  const { pathname } = useLocation();
  const page = normalizeLocation(pathname.replace(/^\//, ""));
  const canonical = `${SITE_URL}/${page.canonicalSlug}`;
  const metaTitle = page.canonicalSlug === "limpeza-pos-obra" ? "Limpeza Pós-Obra em São José da Lapa e Vespasiano | Orçamento Rápido" : `${page.title} | Orçamento Rápido`;
  const metaDescription = page.canonicalSlug === "limpeza-pos-obra" ? MAIN_DESCRIPTION : `Limpeza pós-obra profissional em ${page.location}. Remoção de poeira fina, cimento, gesso e resíduos. Solicite orçamento pelo WhatsApp.`;

  useEffect(() => {
    document.title = metaTitle;
    setMetaTag('meta[name="description"]', "content", metaDescription);
    setMetaTag('link[rel="canonical"]', "href", canonical);
    setMetaTag('meta[property="og:title"]', "content", metaTitle);
    setMetaTag('meta[property="og:description"]', "content", metaDescription);
    setMetaTag('meta[name="twitter:title"]', "content", metaTitle);
    setMetaTag('meta[name="twitter:description"]', "content", metaDescription);
  }, [canonical, metaDescription, metaTitle]);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Auto Limpeza Pro",
    url: canonical,
    telephone: "+55 31 98025-2882",
    image: `${SITE_URL}/placeholder.svg`,
    address: { "@type": "PostalAddress", addressRegion: "MG", addressCountry: "BR" },
    areaServed: [page.location, "São José da Lapa", "Vespasiano"],
    serviceType: "Limpeza pós-obra profissional",
  };

  return (
    <main className="min-h-screen w-full max-w-full overflow-hidden bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />

      <section className="px-3 pb-8 pt-5 sm:px-4 sm:pb-12 sm:pt-8">
        <div className="mx-auto w-full max-w-5xl">
          <nav className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" aria-label="Navegação principal">
            <Link to="/" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-black text-foreground transition-colors hover:bg-secondary sm:w-auto">
              <Home className="h-4 w-4 text-primary" /> Home
            </Link>
            <a href={buildWhatsApp(page.location)} onClick={(event) => { event.preventDefault(); openBookingCalculator({ service: "Pós-obra" }); }} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-black text-primary-foreground sm:w-auto">
              <MessageCircle className="h-4 w-4" /> Agende agora pelo WhatsApp
            </a>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-bold text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" /> Atendimento local em {page.location}
              </p>
              <h1 className="max-w-4xl text-3xl font-black leading-tight text-foreground sm:text-4xl lg:text-5xl">{page.title}</h1>
              <p className="mt-5 text-sm font-medium leading-7 text-muted-foreground sm:text-base lg:text-lg">
                Removemos sujeira pesada, poeira fina, respingos de cimento, gesso e resíduos da obra para deixar casas, apartamentos e pontos comerciais prontos para uso em {page.location}.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={buildWhatsApp(page.location)} onClick={(event) => { event.preventDefault(); openBookingCalculator({ service: "Pós-obra" }); }} className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl gradient-primary px-7 py-4 font-black text-primary-foreground glow-green sm:w-auto">
                  Fazer orçamento de limpeza pós-obra <ArrowRight className="h-5 w-5" />
                </a>
                <a href={`tel:+5531980252882`} className="inline-flex min-h-14 w-full items-center justify-center rounded-xl border border-border bg-card px-7 py-4 font-bold text-foreground sm:w-auto">
                  Ligar {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="text-xl font-black text-foreground">Orçamento rápido</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">Informe tipo de imóvel, nível de sujeira, cidade, bairro, nome e telefone. A equipe recebe tudo organizado no WhatsApp para responder mais rápido.</p>
              <div className="mt-5 grid grid-cols-1 gap-2">
                {["Casa pequena", "Casa média", "Casa grande", "Apartamento", "Comercial"].map((item) => (
                  <a key={item} href={buildWhatsApp(page.location)} onClick={(event) => { event.preventDefault(); openBookingCalculator({ service: "Pós-obra", variation: item }); }} className="min-h-12 rounded-xl bg-secondary px-4 py-3 text-left text-sm font-black text-foreground transition-colors hover:bg-muted">
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-3 py-8 sm:px-4 sm:py-10">
        <article className="mx-auto w-full max-w-4xl space-y-5 text-sm leading-7 text-muted-foreground sm:text-base">
          <h2 className="text-2xl font-black text-foreground">Serviço completo de limpeza pós-obra</h2>
          <p>A limpeza pós-obra é o serviço indicado para imóveis que passaram por construção, reforma, pintura, troca de revestimentos, instalação de gesso, manutenção elétrica, hidráulica ou qualquer intervenção que deixe resíduos difíceis de remover com uma faxina comum. Depois que pedreiros, pintores, gesseiros e instaladores finalizam o trabalho, é normal que o ambiente fique com poeira fina espalhada, marcas de cimento, respingos de tinta, rejunte, massa corrida, resíduos em rodapés, janelas, portas, pisos, bancadas, banheiros e cozinha. A Auto Limpeza Pro realiza limpeza pós-obra em São José da Lapa e Vespasiano com foco em acabamento, segurança e agilidade para que o imóvel fique pronto para morar, alugar, vender ou receber clientes.</p>
          <p>Diferente de uma limpeza residencial simples, a limpeza pós-obra exige técnica, sequência correta e atenção aos materiais. Cada superfície precisa ser avaliada para evitar riscos, manchas, desgaste ou uso inadequado de produtos. Pisos, porcelanatos, cerâmicas, vidros, metais, granitos, mármores, portas e revestimentos podem reagir de formas diferentes. Por isso, nosso processo começa com entendimento do tipo de imóvel, tamanho aproximado, nível de sujeira e principais pontos críticos. Esse cuidado permite orientar melhor o orçamento, prever tempo de execução e entregar um resultado mais profissional.</p>
          <p>Atendemos casas pequenas, casas médias, casas grandes, apartamentos e imóveis comerciais em São José da Lapa, Vespasiano e bairros próximos. O serviço é ideal para quem acabou de reformar uma cozinha, banheiro, área gourmet, fachada, sala, quarto, loja, escritório ou imóvel inteiro. Também é indicado para construtoras, arquitetos, corretores, proprietários de imóveis para locação e famílias que querem entrar no imóvel com tudo limpo, organizado e seguro. A sujeira de obra pode causar alergias, desconforto respiratório e sensação constante de pó no ambiente; remover essa poeira fina de forma adequada melhora a saúde, o conforto e a apresentação do espaço.</p>
          <p>Nosso atendimento foi pensado para gerar orçamento rápido pelo WhatsApp. Você clica em “Fazer orçamento de limpeza pós-obra”, escolhe o tipo de imóvel, informa a metragem aproximada ou quantidade de cômodos, seleciona o nível de sujeira, adiciona cidade e bairro, nome e telefone. A mensagem chega estruturada para a equipe avaliar melhor. Se necessário, você pode enviar fotos dos cômodos, pisos, vidros, janelas, banheiros e pontos com resíduos de cimento, gesso ou tinta. Esse fluxo reduz perguntas repetidas, economiza tempo e aumenta a precisão do atendimento.</p>
          <p>Em São José da Lapa, realizamos atendimento em regiões como Centro, Dom Pedro I, Dom Pedro II, Nova Granja, Cachoeira, Parque Jardim Encantado, Angicos, Caieiras, Inácia de Carvalho, Bela Vista e Granjas Reunidas. Em Vespasiano, atendemos Centro, Morro Alto, Jardim da Glória, Caieiras, Santa Clara, Nova Pampulha, Célvia, Serra Dourada, Jardim Encantado, Gávea e Nova York. Essa atuação local facilita agendamento, deslocamento e comunicação, além de reforçar a confiança de quem procura uma empresa próxima para resolver a etapa final da obra.</p>
          <p>Os benefícios aparecem logo no primeiro uso do imóvel. Um ambiente limpo após a obra transmite cuidado, evita sujeira grudada no piso, reduz poeira suspensa, melhora a aparência de vidros e revestimentos e libera o espaço para mudança, montagem de móveis, entrega das chaves ou inauguração. Para empresas, a limpeza pós-obra ajuda a abrir as portas com imagem profissional. Para residências, torna o momento de mudança mais leve, sem a necessidade de passar dias removendo resíduos difíceis. A economia de tempo é um dos maiores diferenciais, pois nossa equipe trabalha com método e foco nos detalhes.</p>
          <p>A Auto Limpeza Pro também se diferencia pela linguagem direta, atendimento mobile-first e chamadas claras para WhatsApp. O visitante não precisa criar conta, preencher formulários longos ou aguardar retorno indefinido. A página foi estruturada para SEO local, com conteúdo específico para limpeza pós-obra em São José da Lapa e Vespasiano, URLs amigáveis, links internos para cidades e bairros, dados estruturados LocalBusiness e CTAs em pontos estratégicos. Isso ajuda o Google a entender a área atendida e facilita que clientes locais encontrem o serviço no momento em que estão pesquisando.</p>
          <p>Se a sua obra terminou, se a reforma deixou o imóvel com resíduos ou se você precisa entregar um espaço pronto para uso, solicite agora seu orçamento. A limpeza pós-obra profissional reduz retrabalho, evita improvisos e entrega um resultado mais completo. Chame a Auto Limpeza Pro pelo WhatsApp, informe o tipo de imóvel, o nível de sujeira, cidade, bairro, nome e telefone. Nossa equipe vai orientar os próximos passos e buscar a melhor opção de atendimento para sua necessidade.</p>
        </article>
      </section>

      <section className="px-3 py-8 sm:px-4 sm:py-10">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="text-2xl font-black text-foreground">O que está incluso</h2>
            <div className="mt-5 grid grid-cols-1 gap-3">
              {includedItems.map((item) => <div key={item} className="flex gap-3 rounded-xl bg-secondary p-4 text-sm font-bold text-foreground"><CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />{item}</div>)}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="text-2xl font-black text-foreground">Benefícios</h2>
            <div className="mt-5 grid grid-cols-1 gap-3">
              {benefits.map((item) => <div key={item} className="flex gap-3 rounded-xl bg-secondary p-4 text-sm font-bold text-foreground"><ShieldCheck className="h-5 w-5 shrink-0 text-primary" />{item}</div>)}
            </div>
            <a href={buildWhatsApp(page.location)} onClick={(event) => { event.preventDefault(); openBookingCalculator({ service: "Pós-obra" }); }} className="mt-5 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl gradient-primary px-5 py-3 font-black text-primary-foreground">Agende agora pelo WhatsApp <ArrowRight className="h-5 w-5" /></a>
          </div>
        </div>
      </section>

      <section className="px-3 py-8 sm:px-4 sm:py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2 className="mb-5 text-2xl font-black text-foreground">Antes e depois da limpeza pós-obra</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[{ label: "Antes", icon: "🏗️", text: "Poeira fina, respingos, resíduos de obra e sujeira acumulada nos detalhes." }, { label: "Depois", icon: "✨", text: "Ambiente limpo, organizado, seguro e pronto para mudança ou uso comercial." }].map((item) => (
              <article key={item.label} className="rounded-xl border border-border bg-card p-5">
                <div className="mb-4 flex h-48 items-center justify-center rounded-xl bg-secondary text-6xl" aria-hidden="true">{item.icon}</div>
                <h3 className="text-xl font-black text-foreground">{item.label}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-3 py-8 sm:px-4 sm:py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2 className="mb-5 text-2xl font-black text-foreground">Avaliações de clientes</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.name} className="rounded-xl border border-border bg-card p-5">
                <p className="mb-3 text-primary">★★★★★</p>
                <p className="text-sm leading-7 text-muted-foreground">“{review.text}”</p>
                <strong className="mt-4 block text-sm text-foreground">{review.name} — {review.city}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-3 py-8 pb-28 sm:px-4 sm:py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2 className="mb-5 text-2xl font-black text-foreground">Atendimento local para limpeza pós-obra</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {cityPages.map((city) => <Link key={city.slug} to={`/${city.slug}`} className="rounded-xl border border-border bg-card p-5 text-sm font-black text-foreground transition-colors hover:bg-secondary">Limpeza pós-obra em {city.city}</Link>)}
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {neighborhoodPages.slice(0, 12).map((item) => <Link key={item.slug} to={`/${item.slug}`} className="rounded-xl bg-secondary p-4 text-sm font-bold text-foreground transition-colors hover:bg-muted">{item.neighborhood} - {item.city}</Link>)}
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link to="/higienizacao-de-sofa" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border bg-card px-5 py-3 text-sm font-black text-foreground transition-colors hover:bg-secondary">Ver serviços de estofados</Link>
            <a
              href={buildWhatsApp(page.location)}
              onClick={(event) => {
                event.preventDefault();
                openBookingCalculator({ service: "Pós-obra" });
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-black text-primary-foreground"
            >
              <Sparkles className="h-4 w-4" /> Agende agora pelo WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PostConstructionCleaningPage;
export { cityPages as POST_CONSTRUCTION_CITY_PAGES, neighborhoodPages as POST_CONSTRUCTION_NEIGHBORHOOD_PAGES };
