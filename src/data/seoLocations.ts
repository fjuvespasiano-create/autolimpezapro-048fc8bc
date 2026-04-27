export type SeoPageKind = "city" | "neighborhood";

export interface SeoLocationPage {
  slug: string;
  kind: SeoPageKind;
  city: "São José da Lapa" | "Vespasiano";
  neighborhood?: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  mapQuery: string;
  relatedNeighborhoods: string[];
}

const saoJoseNeighborhoods = [
  "Centro",
  "Dom Pedro I",
  "Dom Pedro II",
  "Nova Granja",
  "Cachoeira",
  "Parque Jardim Encantado",
];

const vespasianoNeighborhoods = [
  "Centro",
  "Morro Alto",
  "Jardim da Glória",
  "Caieiras",
  "Santa Clara",
  "Nova Pampulha",
];

export const CITY_SEO_PAGES: SeoLocationPage[] = [
  {
    slug: "higienizacao-estofados-sao-jose-da-lapa",
    kind: "city",
    city: "São José da Lapa",
    title: "Higienização de Estofados em São José da Lapa",
    metaTitle: "Higienização de Estofados em São José da Lapa",
    metaDescription:
      "Limpeza de sofá, colchão, tapete e impermeabilização em São José da Lapa. Chame a Auto Limpeza Pro no WhatsApp e agende seu orçamento.",
    mapQuery: "São José da Lapa MG Auto Limpeza Pro higienização de estofados",
    relatedNeighborhoods: saoJoseNeighborhoods,
  },
  {
    slug: "higienizacao-estofados-vespasiano",
    kind: "city",
    city: "Vespasiano",
    title: "Higienização de Estofados em Vespasiano",
    metaTitle: "Higienização de Estofados em Vespasiano",
    metaDescription:
      "Higienização de sofá em Vespasiano, limpeza de colchão, tapetes e impermeabilização. Atendimento local com orçamento rápido pelo WhatsApp.",
    mapQuery: "Vespasiano MG Auto Limpeza Pro higienização de estofados",
    relatedNeighborhoods: vespasianoNeighborhoods,
  },
];

export const NEIGHBORHOOD_SEO_PAGES: SeoLocationPage[] = [
  ...[
    ["higienizacao-sofa-centro-sao-jose-da-lapa", "Centro"],
    ["higienizacao-sofa-dom-pedro-i", "Dom Pedro I"],
    ["higienizacao-sofa-dom-pedro-ii", "Dom Pedro II"],
    ["higienizacao-sofa-nova-granja", "Nova Granja"],
    ["higienizacao-sofa-cachoeira", "Cachoeira"],
    ["higienizacao-sofa-jardim-encantado", "Parque Jardim Encantado"],
    ["higienizacao-sofa-angicos-sao-jose-da-lapa", "Angicos"],
    ["higienizacao-sofa-caieiras-sao-jose-da-lapa", "Caieiras"],
    ["higienizacao-sofa-inacia-de-carvalho", "Inácia de Carvalho"],
    ["higienizacao-sofa-bela-vista-sao-jose-da-lapa", "Bela Vista"],
    ["higienizacao-sofa-granjas-reunidas-sao-jose-da-lapa", "Granjas Reunidas"],
  ].map(([slug, neighborhood]) => ({
    slug,
    kind: "neighborhood" as const,
    city: "São José da Lapa" as const,
    neighborhood,
    title: `Higienização de Sofá em ${neighborhood}, São José da Lapa`,
    metaTitle: `Higienização de Sofá ${neighborhood} | São José da Lapa`,
    metaDescription: `Limpeza de sofá em ${neighborhood}, São José da Lapa, com higienização profunda e impermeabilização. Agende pelo WhatsApp agora.`,
    mapQuery: `${neighborhood} São José da Lapa MG higienização de sofá`,
    relatedNeighborhoods: saoJoseNeighborhoods,
  })),
  ...[
    ["higienizacao-sofa-centro-vespasiano", "Centro"],
    ["higienizacao-sofa-morro-alto", "Morro Alto"],
    ["higienizacao-sofa-jardim-da-gloria", "Jardim da Glória"],
    ["higienizacao-sofa-caieiras", "Caieiras"],
    ["higienizacao-sofa-santa-clara", "Santa Clara"],
    ["higienizacao-sofa-nova-pampulha", "Nova Pampulha"],
    ["higienizacao-sofa-celvia-vespasiano", "Célvia"],
    ["higienizacao-sofa-serra-dourada-vespasiano", "Serra Dourada"],
    ["higienizacao-sofa-jardim-encantado-vespasiano", "Jardim Encantado"],
    ["higienizacao-sofa-gavea-vespasiano", "Gávea"],
    ["higienizacao-sofa-nova-york-vespasiano", "Nova York"],
  ].map(([slug, neighborhood]) => ({
    slug,
    kind: "neighborhood" as const,
    city: "Vespasiano" as const,
    neighborhood,
    title: `Higienização de Sofá em ${neighborhood}, Vespasiano`,
    metaTitle: `Higienização de Sofá ${neighborhood} | Vespasiano`,
    metaDescription: `Limpeza de sofá em ${neighborhood}, Vespasiano, com atendimento local, higienização de estofados e orçamento pelo WhatsApp.`,
    mapQuery: `${neighborhood} Vespasiano MG higienização de sofá`,
    relatedNeighborhoods: vespasianoNeighborhoods,
  })),
];

export const SEO_LOCATION_PAGES = [...CITY_SEO_PAGES, ...NEIGHBORHOOD_SEO_PAGES];

export const findSeoPageBySlug = (slug?: string) => SEO_LOCATION_PAGES.find((page) => page.slug === slug);
