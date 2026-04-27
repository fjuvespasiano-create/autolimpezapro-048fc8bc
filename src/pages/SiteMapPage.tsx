import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Home, MapPinned, MessageCircle } from "lucide-react";
import { CITY_SEO_PAGES, NEIGHBORHOOD_SEO_PAGES } from "@/data/seoLocations";
import { WHATSAPP_NUMBER } from "@/data/services";

const POST_CONSTRUCTION_PAGES = [
  { slug: "limpeza-pos-obra", title: "Limpeza Pós-Obra em São José da Lapa e Vespasiano" },
  { slug: "limpeza-pos-obra-sao-jose-da-lapa", title: "Limpeza Pós-Obra em São José da Lapa" },
  { slug: "limpeza-pos-obra-vespasiano", title: "Limpeza Pós-Obra em Vespasiano" },
];

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá, gostaria de agendar um orçamento de higienização.")}`;

const SiteMapPage = () => {
  useEffect(() => {
    document.title = "Mapa do Site | Auto Limpeza Pro";
    document.head.querySelector('meta[name="description"]')?.setAttribute(
      "content",
      "Mapa do site Auto Limpeza Pro com páginas de higienização de estofados em São José da Lapa, Vespasiano e bairros atendidos."
    );
  }, []);

  return (
    <main className="min-h-screen w-full max-w-full overflow-hidden bg-background px-3 py-5 text-foreground sm:px-4 sm:py-8">
      <div className="mx-auto w-full max-w-5xl">
        <nav className="mb-8 grid w-full grid-cols-2 gap-2 sm:flex sm:items-center sm:justify-between sm:gap-3" aria-label="Navegação principal">
          <Link to="/" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-black text-foreground transition-colors hover:bg-secondary sm:w-auto">
            <ArrowLeft className="h-4 w-4 text-primary" /> Home
          </Link>
          <a href={whatsappLink} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-black text-primary-foreground sm:w-auto">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </nav>

        <header className="mb-8">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-bold text-muted-foreground">
            <MapPinned className="h-4 w-4 text-primary" /> Navegação completa
          </p>
          <h1 className="text-3xl font-black leading-tight text-foreground sm:text-4xl">Mapa do site</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Acesse rapidamente a página inicial, as páginas de cidade e as páginas locais por bairro para serviços de higienização e impermeabilização de estofados.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <article className="rounded-xl border border-border bg-card p-5">
            <Home className="mb-4 h-7 w-7 text-primary" />
            <h2 className="text-lg font-black">Principal</h2>
            <Link to="/" className="mt-4 block rounded-xl bg-secondary p-4 text-sm font-bold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
              Home / Agendamento
            </Link>
            {POST_CONSTRUCTION_PAGES.map((page) => (
              <Link key={page.slug} to={`/${page.slug}`} className="mt-3 block rounded-xl bg-secondary p-4 text-sm font-bold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                {page.title}
              </Link>
            ))}
          </article>

          <article className="rounded-xl border border-border bg-card p-5 lg:col-span-2">
            <h2 className="text-lg font-black">Páginas por cidade</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CITY_SEO_PAGES.map((page) => (
                <Link key={page.slug} to={`/${page.slug}`} className="rounded-xl bg-secondary p-4 text-sm font-bold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                  {page.title}
                </Link>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-4 rounded-xl border border-border bg-card p-5">
          <h2 className="text-lg font-black">Páginas por bairro</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {NEIGHBORHOOD_SEO_PAGES.map((page) => (
              <Link key={page.slug} to={`/${page.slug}`} className="rounded-xl bg-secondary p-4 text-sm font-bold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                {page.neighborhood} - {page.city}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default SiteMapPage;