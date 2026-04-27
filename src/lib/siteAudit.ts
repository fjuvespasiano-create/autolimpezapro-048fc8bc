import { CALCULATOR_CATEGORIES, CALCULATOR_VARIATIONS } from "@/data/bookingCalculator";

export type AuditStatus = "corrigido" | "ok" | "pendente";
export type AuditSeverity = "info" | "warning" | "error";

export type AuditItem = {
  area: "Fluxo" | "Formulários" | "WhatsApp" | "UI/UX" | "Performance" | "SEO" | "Conversão";
  title: string;
  status: AuditStatus;
  severity: AuditSeverity;
  details: string;
  suggestion?: string;
};

export type AuditReport = {
  createdAt: string;
  path: string;
  score: number;
  items: AuditItem[];
};

const hasText = (text: string) => document.body.innerText.toLowerCase().includes(text.toLowerCase());

const add = (items: AuditItem[], item: AuditItem) => items.push(item);

const checkPublicFile = async (path: string, includes: string) => {
  try {
    const response = await fetch(path, { cache: "no-store" });
    if (!response.ok) return false;
    return (await response.text()).includes(includes);
  } catch {
    return false;
  }
};

export const runSiteAudit = async (): Promise<AuditReport> => {
  const items: AuditItem[] = [];
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement | HTMLAnchorElement>("button, a"));
  const inputs = Array.from(document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea"));
  const ctas = buttons.filter((button) => /fazer orçamento|agendar agora|whatsapp|usar minha localização/i.test(button.textContent || ""));

  const brokenSmallButtons = buttons.filter((button) => {
    const rect = button.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && (rect.width < 44 || rect.height < 44);
  });

  const missingAutocomplete = ["name", "tel", "email", "street-address", "address-level2", "address-level1"].filter(
    (token) => !inputs.some((input) => input.getAttribute("autocomplete") === token),
  );

  const completeCalculator = CALCULATOR_CATEGORIES.every((category) => CALCULATOR_VARIATIONS[category]?.length > 0);
  add(items, {
    area: "Fluxo",
    title: "Categorias e variações da calculadora",
    status: completeCalculator ? "ok" : "pendente",
    severity: completeCalculator ? "info" : "error",
    details: completeCalculator ? "Todas as categorias possuem variações para iniciar o orçamento." : "Há categoria sem variações configuradas.",
    suggestion: completeCalculator ? undefined : "Adicionar variações e preço base para todas as categorias.",
  });

  add(items, {
    area: "Formulários",
    title: "Autopreenchimento do navegador",
    status: missingAutocomplete.length === 0 ? "ok" : "pendente",
    severity: missingAutocomplete.length === 0 ? "info" : "warning",
    details: missingAutocomplete.length === 0 ? "Campos essenciais com autocomplete encontrados." : `Faltando autocomplete: ${missingAutocomplete.join(", ")}.`,
    suggestion: missingAutocomplete.length ? "Garantir que os campos estejam renderizados no fluxo final antes do envio." : undefined,
  });

  const whatsappLinks = buttons.filter((button): button is HTMLAnchorElement => button instanceof HTMLAnchorElement && /wa\.me|api\.whatsapp/i.test(button.href));
  const invalidWhatsapp = whatsappLinks.filter((link) => !link.href.includes("text="));
  add(items, {
    area: "WhatsApp",
    title: "Links e mensagens do WhatsApp",
    status: invalidWhatsapp.length === 0 ? "ok" : "pendente",
    severity: invalidWhatsapp.length === 0 ? "info" : "warning",
    details: invalidWhatsapp.length === 0 ? "Links diretos visíveis incluem mensagem ou o fluxo usa envio montado automaticamente." : `${invalidWhatsapp.length} link(s) sem mensagem pré-montada.`,
    suggestion: invalidWhatsapp.length ? "Adicionar parâmetro text= com dados do orçamento." : undefined,
  });

  add(items, {
    area: "UI/UX",
    title: "Overflow horizontal",
    status: document.documentElement.scrollWidth <= window.innerWidth + 1 ? "ok" : "pendente",
    severity: document.documentElement.scrollWidth <= window.innerWidth + 1 ? "info" : "error",
    details: document.documentElement.scrollWidth <= window.innerWidth + 1 ? "Nenhuma rolagem horizontal detectada." : "A página está maior que a largura da tela.",
    suggestion: "Revisar elementos com largura fixa e grids em mobile.",
  });

  add(items, {
    area: "UI/UX",
    title: "Tamanho mínimo de toque",
    status: brokenSmallButtons.length === 0 ? "ok" : "pendente",
    severity: brokenSmallButtons.length === 0 ? "info" : "warning",
    details: brokenSmallButtons.length === 0 ? "Botões visíveis respeitam área de toque confortável." : `${brokenSmallButtons.length} botão(ões) visíveis abaixo de 44px.`,
    suggestion: brokenSmallButtons.length ? "Aumentar min-height/min-width dos botões indicados." : undefined,
  });

  const navEntry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  const loadTime = navEntry ? Math.round(navEntry.loadEventEnd || navEntry.domContentLoadedEventEnd) : 0;
  add(items, {
    area: "Performance",
    title: "Tempo de carregamento",
    status: !loadTime || loadTime < 3000 ? "ok" : "pendente",
    severity: !loadTime || loadTime < 3000 ? "info" : "warning",
    details: loadTime ? `Carregamento aproximado: ${loadTime}ms.` : "Métrica ainda indisponível.",
    suggestion: loadTime >= 3000 ? "Revisar imagens acima da dobra e scripts de terceiros." : undefined,
  });

  const h1Count = document.querySelectorAll("h1").length;
  const metaDescription = document.querySelector('meta[name="description"]')?.getAttribute("content") || "";
  add(items, {
    area: "SEO",
    title: "Estrutura básica de SEO",
    status: h1Count === 1 && metaDescription.length >= 80 && document.querySelectorAll("h2").length > 0 ? "ok" : "pendente",
    severity: h1Count === 1 && metaDescription.length >= 80 ? "info" : "warning",
    details: `H1: ${h1Count}. Meta description: ${metaDescription.length} caracteres.`,
    suggestion: "Manter um H1 único, H2s por seção e meta description entre 80 e 160 caracteres.",
  });

  add(items, {
    area: "SEO",
    title: "Palavras-chave locais",
    status: hasText("São José da Lapa") && hasText("Vespasiano") ? "ok" : "pendente",
    severity: hasText("São José da Lapa") && hasText("Vespasiano") ? "info" : "warning",
    details: "Verificação de menções locais principais na página atual.",
    suggestion: "Incluir cidade/bairro no H1, introdução e CTA quando relevante.",
  });

  const [robotsOk, sitemapOk] = await Promise.all([checkPublicFile("/robots.txt", "Sitemap:"), checkPublicFile("/sitemap.xml", "<urlset")]);
  add(items, {
    area: "SEO",
    title: "Robots e sitemap",
    status: robotsOk && sitemapOk ? "ok" : "pendente",
    severity: robotsOk && sitemapOk ? "info" : "warning",
    details: robotsOk && sitemapOk ? "robots.txt e sitemap.xml acessíveis." : "Não foi possível validar robots.txt ou sitemap.xml.",
    suggestion: "Garantir sitemap público e referenciado no robots.txt.",
  });

  add(items, {
    area: "Conversão",
    title: "CTAs visíveis",
    status: ctas.length >= 2 ? "ok" : "pendente",
    severity: ctas.length >= 2 ? "info" : "error",
    details: `${ctas.length} CTA(s) de conversão encontrados na página atual.`,
    suggestion: ctas.length < 2 ? "Adicionar botão fixo e CTA no topo da página." : undefined,
  });

  const fixedCta = buttons.some((button) => {
    const style = window.getComputedStyle(button);
    return style.position === "fixed" && /orçamento|agendar/i.test(button.textContent || "");
  });
  add(items, {
    area: "Conversão",
    title: "Botão fixo global",
    status: fixedCta ? "ok" : "pendente",
    severity: fixedCta ? "info" : "error",
    details: fixedCta ? "Botão fixo de orçamento detectado." : "Botão fixo não detectado na página atual.",
    suggestion: "Renderizar o botão global fora das rotas para aparecer em todas as páginas.",
  });

  const penalties = items.reduce((sum, item) => sum + (item.severity === "error" && item.status === "pendente" ? 18 : item.severity === "warning" && item.status === "pendente" ? 8 : 0), 0);
  const report = { createdAt: new Date().toISOString(), path: window.location.pathname, score: Math.max(0, 100 - penalties), items };
  localStorage.setItem("auto-limpeza-pro-audit-report", JSON.stringify(report));
  return report;
};