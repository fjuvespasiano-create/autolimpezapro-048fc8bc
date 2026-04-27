import { createClient } from "https://esm.sh/@supabase/supabase-js@2.104.1";

const SITE_URL = "https://autolimpezapro.lovable.app";

const staticPages = [
  { slug: "", changefreq: "daily", priority: "1.0" },
  { slug: "higienizacao-estofados-sao-jose-da-lapa", changefreq: "weekly", priority: "0.9" },
  { slug: "higienizacao-estofados-vespasiano", changefreq: "weekly", priority: "0.9" },
  { slug: "higienizacao-sofa-centro-sao-jose-da-lapa", changefreq: "weekly", priority: "0.8" },
  { slug: "higienizacao-sofa-dom-pedro-i", changefreq: "weekly", priority: "0.8" },
  { slug: "higienizacao-sofa-dom-pedro-ii", changefreq: "weekly", priority: "0.8" },
  { slug: "higienizacao-sofa-nova-granja", changefreq: "weekly", priority: "0.8" },
  { slug: "higienizacao-sofa-cachoeira", changefreq: "weekly", priority: "0.8" },
  { slug: "higienizacao-sofa-jardim-encantado", changefreq: "weekly", priority: "0.8" },
  { slug: "higienizacao-sofa-centro-vespasiano", changefreq: "weekly", priority: "0.8" },
  { slug: "higienizacao-sofa-morro-alto", changefreq: "weekly", priority: "0.8" },
  { slug: "higienizacao-sofa-jardim-da-gloria", changefreq: "weekly", priority: "0.8" },
  { slug: "higienizacao-sofa-caieiras", changefreq: "weekly", priority: "0.8" },
  { slug: "higienizacao-sofa-santa-clara", changefreq: "weekly", priority: "0.8" },
  { slug: "higienizacao-sofa-nova-pampulha", changefreq: "weekly", priority: "0.8" },
  { slug: "higienizacao-de-sofa", changefreq: "monthly", priority: "0.7" },
  { slug: "limpeza-de-colchao", changefreq: "monthly", priority: "0.7" },
  { slug: "limpeza-de-cadeiras", changefreq: "monthly", priority: "0.7" },
  { slug: "higienizacao-automotiva", changefreq: "monthly", priority: "0.7" },
  { slug: "impermeabilizacao-de-estofados", changefreq: "monthly", priority: "0.7" },
  { slug: "limpeza-pos-obra", changefreq: "weekly", priority: "0.9" },
  { slug: "limpeza-pos-obra-sao-jose-da-lapa", changefreq: "weekly", priority: "0.8" },
  { slug: "limpeza-pos-obra-vespasiano", changefreq: "weekly", priority: "0.8" },
  { slug: "quanto-custa-higienizacao-de-sofa", changefreq: "weekly", priority: "0.6" },
  { slug: "preco-limpeza-estofados-vespasiano", changefreq: "weekly", priority: "0.6" },
  { slug: "empresa-de-higienizacao-sao-jose-da-lapa", changefreq: "weekly", priority: "0.6" },
  { slug: "melhor-higienizacao-de-sofa-na-regiao", changefreq: "weekly", priority: "0.6" },
  { slug: "mapa-do-site", changefreq: "monthly", priority: "0.6" },
  { slug: "sobre", changefreq: "monthly", priority: "0.5" },
  { slug: "contato", changefreq: "monthly", priority: "0.5" },
  { slug: "avaliacoes", changefreq: "monthly", priority: "0.5" },
  { slug: "antes-e-depois", changefreq: "monthly", priority: "0.5" },
];

const xmlEscape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const dateOnly = (value?: string) => (value ? value.slice(0, 10) : new Date().toISOString().slice(0, 10));

Deno.serve(async () => {
  const supabase = createClient(Deno.env.get("SUPABASE_URL") || "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "");
  const { data } = await supabase.rpc("get_published_local_sitemap");
  const urls = new Map<string, { lastmod: string; changefreq: string; priority: string }>();

  staticPages.forEach((page) => {
    urls.set(`${SITE_URL}${page.slug ? `/${page.slug}` : ""}`, { lastmod: dateOnly(), changefreq: page.changefreq, priority: page.priority });
  });

  (data || []).forEach((page: { slug: string; updated_at: string; published_at: string }) => {
    urls.set(`${SITE_URL}/${page.slug}`, { lastmod: dateOnly(page.published_at || page.updated_at), changefreq: "weekly", priority: "0.8" });
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Array.from(urls.entries()).map(([loc, meta]) => `  <url>\n    <loc>${xmlEscape(loc)}</loc>\n    <lastmod>${meta.lastmod}</lastmod>\n    <changefreq>${meta.changefreq}</changefreq>\n    <priority>${meta.priority}</priority>\n  </url>`).join("\n")}\n</urlset>`;

  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
});
