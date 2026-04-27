import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const siteUrl = 'https://autolimpezapro.lovable.app';
const today = new Date().toISOString().slice(0, 10);
const shell = readFileSync('dist/index.html', 'utf8');

const cities = [
  ['higienizacao-estofados-sao-jose-da-lapa', 'São José da Lapa', null],
  ['higienizacao-estofados-vespasiano', 'Vespasiano', null],
];
const neighborhoods = [
  ['higienizacao-sofa-centro-sao-jose-da-lapa', 'São José da Lapa', 'Centro'],
  ['higienizacao-sofa-dom-pedro-i', 'São José da Lapa', 'Dom Pedro I'],
  ['higienizacao-sofa-dom-pedro-ii', 'São José da Lapa', 'Dom Pedro II'],
  ['higienizacao-sofa-nova-granja', 'São José da Lapa', 'Nova Granja'],
  ['higienizacao-sofa-cachoeira', 'São José da Lapa', 'Cachoeira'],
  ['higienizacao-sofa-jardim-encantado', 'São José da Lapa', 'Jardim Encantado'],
  ['higienizacao-sofa-centro-vespasiano', 'Vespasiano', 'Centro'],
  ['higienizacao-sofa-morro-alto', 'Vespasiano', 'Morro Alto'],
  ['higienizacao-sofa-jardim-da-gloria', 'Vespasiano', 'Jardim da Glória'],
  ['higienizacao-sofa-caieiras', 'Vespasiano', 'Caieiras'],
  ['higienizacao-sofa-santa-clara', 'Vespasiano', 'Santa Clara'],
  ['higienizacao-sofa-nova-pampulha', 'Vespasiano', 'Nova Pampulha'],
];
const services = [
  ['higienizacao-de-sofa', 'Higienização de Sofá', 'Serviço profissional para remover sujeira profunda, odores, poeira e impurezas do sofá com orçamento rápido pelo WhatsApp.'],
  ['limpeza-de-colchao', 'Limpeza de Colchão', 'Higienização de colchões em São José da Lapa e Vespasiano para reduzir odores, poeira, ácaros e sujeiras do uso diário.'],
  ['limpeza-de-cadeiras', 'Limpeza de Cadeiras', 'Limpeza profissional de cadeiras residenciais, escritórios, igrejas e empresas com atendimento local e orçamento pelo WhatsApp.'],
  ['higienizacao-automotiva', 'Higienização Automotiva', 'Higienização de bancos, carpetes e estofados automotivos com atendimento em São José da Lapa e Vespasiano.'],
  ['impermeabilizacao-de-estofados', 'Impermeabilização de Estofados', 'Proteção profissional para sofás, cadeiras, colchões e estofados contra líquidos e manchas do dia a dia.'],
  ['limpeza-pos-obra', 'Limpeza Pós-Obra em São José da Lapa e Vespasiano', 'Limpeza pós-obra profissional em São José da Lapa e Vespasiano. Remoção de sujeira pesada, poeira e resíduos. Solicite seu orçamento agora.'],
  ['limpeza-pos-obra-sao-jose-da-lapa', 'Limpeza Pós-Obra em São José da Lapa', 'Limpeza pós-obra em São José da Lapa com remoção de cimento, gesso, tinta, poeira fina e resíduos de reforma.'],
  ['limpeza-pos-obra-vespasiano', 'Limpeza Pós-Obra em Vespasiano', 'Limpeza pós-obra em Vespasiano para casas, apartamentos e comércios com orçamento rápido pelo WhatsApp.'],
];
const postConstructionNeighborhoods = neighborhoods.map(([slug, city, neighborhood]) => [
  `limpeza-pos-obra-${slug.replace('higienizacao-sofa-', '')}`,
  `Limpeza Pós-Obra em ${neighborhood}, ${city}`,
  `Limpeza pós-obra em ${neighborhood}, ${city}, com remoção de poeira fina, cimento, gesso, tinta e resíduos de reforma.`,
]);
const intents = [
  ['quanto-custa-higienizacao-de-sofa', 'Quanto custa higienização de sofá?', 'Entenda o que influencia o preço da higienização de sofá e peça orçamento rápido pelo WhatsApp.'],
  ['preco-limpeza-estofados-vespasiano', 'Preço de limpeza de estofados em Vespasiano', 'Veja como solicitar orçamento para limpeza de sofá, colchão e estofados em Vespasiano.'],
  ['empresa-de-higienizacao-sao-jose-da-lapa', 'Empresa de higienização em São José da Lapa', 'Auto Limpeza Pro atende São José da Lapa com higienização de estofados e orçamento direto pelo WhatsApp.'],
  ['melhor-higienizacao-de-sofa-na-regiao', 'Melhor higienização de sofá na região', 'Atendimento local para sofá, colchão, tapetes e impermeabilização em São José da Lapa e Vespasiano.'],
];
const institutional = [
  ['sobre', 'Sobre a Auto Limpeza Pro', 'Conheça a Auto Limpeza Pro, empresa local de higienização de estofados em São José da Lapa e Vespasiano.'],
  ['contato', 'Contato Auto Limpeza Pro', 'Fale pelo WhatsApp e agende higienização de sofá, colchão, cadeiras, automóveis e impermeabilização.'],
  ['avaliacoes', 'Avaliações Auto Limpeza Pro', 'Veja avaliações de clientes atendidos em São José da Lapa, Vespasiano e bairros próximos.'],
  ['antes-e-depois', 'Antes e depois da higienização', 'Resultados de limpeza profissional de sofá, colchão, cadeiras e estofados automotivos.'],
  ['mapa-do-site', 'Mapa do site Auto Limpeza Pro', 'Todas as páginas locais, serviços e contatos da Auto Limpeza Pro.'],
];

const pages = [
  { slug: '', title: 'Higienização de Estofados em São José da Lapa', desc: 'Higienização de sofá, colchão, tapete, carro e impermeabilização em São José da Lapa e Vespasiano. Agende agora pelo WhatsApp.', h1: 'Higienização de Estofados em São José da Lapa e Vespasiano', priority: '1.0', changefreq: 'daily', category: 'home' },
  ...cities.map(([slug, city]) => ({ slug, title: `Higienização de Estofados em ${city}`, desc: `Limpeza de sofá, colchão, tapete e impermeabilização em ${city}. Atendimento local com orçamento rápido pelo WhatsApp.`, h1: `Higienização de Estofados em ${city}`, priority: '0.9', changefreq: 'weekly', category: 'cidade' })),
  ...neighborhoods.map(([slug, city, neighborhood]) => ({ slug, title: `Higienização de Sofá ${neighborhood} | ${city}`, desc: `Higienização de sofá em ${neighborhood}, ${city}, com limpeza profunda, impermeabilização e orçamento pelo WhatsApp.`, h1: `Higienização de Sofá em ${neighborhood}, ${city}`, priority: '0.8', changefreq: 'weekly', category: 'bairro' })),
  ...services.map(([slug, title, desc]) => ({ slug, title: slug === 'limpeza-pos-obra' ? 'Limpeza Pós-Obra em São José da Lapa e Vespasiano | Orçamento Rápido' : `${title} | Auto Limpeza Pro`, desc, h1: title, priority: slug === 'limpeza-pos-obra' ? '0.9' : '0.7', changefreq: slug === 'limpeza-pos-obra' ? 'weekly' : 'monthly', category: 'serviço' })),
  ...postConstructionNeighborhoods.map(([slug, title, desc]) => ({ slug, title: `${title} | Orçamento Rápido`, desc, h1: title, priority: '0.8', changefreq: 'weekly', category: 'limpeza pós-obra' })),
  ...intents.map(([slug, title, desc]) => ({ slug, title: `${title} | Auto Limpeza Pro`, desc, h1: title, priority: '0.6', changefreq: 'weekly', category: 'seo' })),
  ...institutional.map(([slug, title, desc]) => ({ slug, title, desc, h1: title, priority: slug === 'mapa-do-site' ? '0.6' : '0.5', changefreq: 'monthly', category: 'institucional' })),
];

const unique = new Map(pages.map((page) => [page.slug, page]));

const contentFor = (page) => `
  <main id="seo-prerender" style="position:absolute;left:-10000px;top:auto;width:1px;height:1px;overflow:hidden">
    <h1>${page.h1}</h1>
    <h2>Atendimento local com foco em conversão</h2>
    <p>${page.desc}</p>
    <p>A Auto Limpeza Pro realiza higienização profissional de estofados em São José da Lapa, Vespasiano e bairros próximos. O atendimento foi estruturado para pessoas que buscam solução rápida para sofá, colchão, cadeiras, tapetes, bancos automotivos e impermeabilização.</p>
    <h2>Orçamento pelo WhatsApp</h2>
    <p>O visitante informa serviço, bairro, cidade e contato. A mensagem enviada ao WhatsApp chega organizada para acelerar o atendimento e aumentar a geração de leads qualificados.</p>
    <h2>SEO local seguro</h2>
    <p>Esta página usa URL amigável, título único, descrição exclusiva, H1 claro, links internos, dados estruturados LocalBusiness e sitemap atualizado para facilitar a indexação pelo Google sem criação descontrolada de conteúdo raso.</p>
    <a href="https://wa.me/5531980252882?text=Ol%C3%A1%2C%20quero%20agendar%20higieniza%C3%A7%C3%A3o%20de%20estofados">Agende agora pelo WhatsApp</a>
  </main>`;

const schemaFor = (page) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Auto Limpeza Pro',
  url: `${siteUrl}${page.slug ? `/${page.slug}` : '/'}`,
  telephone: '+55 31 98025-2882',
  address: { '@type': 'PostalAddress', addressRegion: 'MG', addressCountry: 'BR' },
  areaServed: ['São José da Lapa', 'Vespasiano'],
  serviceType: ['Higienização de estofados', 'Higienização de sofá', 'Limpeza de colchão', 'Impermeabilização de estofados', 'Limpeza pós-obra'],
});

for (const page of unique.values()) {
  const canonical = `${siteUrl}${page.slug ? `/${page.slug}` : '/'}`;
  let html = shell
    .replace(/<title>.*?<\/title>/, `<title>${page.title}</title>`)
    .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${page.desc}" />`)
    .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${page.title}" />`)
    .replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${page.desc}" />`)
    .replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${page.title}" />`)
    .replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${page.desc}" />`)
    .replace('<div id="root"></div>', `<div id="root">${contentFor(page)}</div><script type="application/ld+json">${schemaFor(page)}</script>`);

  const file = page.slug ? join('dist', page.slug, 'index.html') : join('dist', 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Array.from(unique.values()).map((page) => `  <url>\n    <loc>${siteUrl}${page.slug ? `/${page.slug}` : '/'}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${page.changefreq}</changefreq>\n    <priority>${page.priority}</priority>\n  </url>`).join('\n')}\n</urlset>`;
writeFileSync('dist/sitemap.xml', sitemap);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`Pré-render SEO concluído: ${unique.size} páginas.`);
