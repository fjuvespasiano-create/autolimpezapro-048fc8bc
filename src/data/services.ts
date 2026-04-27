export type ServiceCategory = "mais-agendados" | "casa" | "empresa" | "outros";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  price: number;
  description?: string;
  icon: string;
  popular?: boolean;
  related?: string[];
}

export interface SelectedService extends Service {
  quantity: number;
}

export interface ClientData {
  name: string;
  phone: string;
  zipCode: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  date: string;
  time: string;
  notes: string;
}

const relatedHome = ["impermeabilizacao", "desodorizacao", "remocao-manchas"];
const relatedAuto = ["desodorizacao", "impermeabilizacao", "anti-mancha"];

export const SERVICES: Service[] = [
  { id: "sofa", name: "Sofá", category: "mais-agendados", price: 220, icon: "🛋️", popular: true, description: "Higienização profunda de sofás", related: relatedHome },
  { id: "colchao", name: "Colchão", category: "mais-agendados", price: 160, icon: "🛏️", popular: true, description: "Remove ácaros, odores e sujeiras", related: relatedHome },
  { id: "automovel", name: "Automóvel", category: "mais-agendados", price: 250, icon: "🚗", popular: true, description: "Bancos, carpetes e teto interno", related: relatedAuto },
  { id: "cadeira", name: "Cadeira", category: "mais-agendados", price: 40, icon: "🪑", popular: true, description: "Unidade ou conjunto com desconto", related: ["impermeabilizacao", "remocao-manchas"] },
  { id: "limpeza-pos-obra", name: "Limpeza pós-obra", category: "mais-agendados", price: 0, icon: "🏗️", popular: true, description: "Remoção de poeira fina, cimento, gesso e resíduos da obra", related: ["desodorizacao", "remocao-manchas"] },
  { id: "tapete", name: "Tapete", category: "casa", price: 90, icon: "▦", popular: true, description: "Lavagem e higienização por tamanho", related: ["desodorizacao", "remocao-manchas"] },
  { id: "poltrona", name: "Poltrona", category: "casa", price: 140, icon: "💺", description: "Comum ou reclinável", related: relatedHome },
  { id: "puff", name: "Puff", category: "casa", price: 100, icon: "🟦", description: "Puff, banco ou apoio estofado", related: relatedHome },
  { id: "almofada", name: "Almofada", category: "casa", price: 35, icon: "◻️", description: "Higienização por unidade", related: ["desodorizacao"] },
  { id: "bebê-conforto", name: "Bebê conforto", category: "casa", price: 90, icon: "👶", popular: true, description: "Cuidado especial para itens infantis", related: ["desodorizacao", "remocao-manchas"] },
  { id: "carrinho-bebe", name: "Carrinho de bebê", category: "casa", price: 120, icon: "🍼", description: "Higienização completa do carrinho", related: ["desodorizacao", "remocao-manchas"] },
  { id: "ar-condicionado", name: "Ar condicionado", category: "casa", price: 150, icon: "❄️", description: "Limpeza técnica sob orçamento", related: ["desodorizacao"] },
  { id: "carpete", name: "Carpete", category: "empresa", price: 0, icon: "▥", description: "Orçamento por área", related: ["desodorizacao", "remocao-manchas"] },
  { id: "longarina", name: "Longarina", category: "empresa", price: 0, icon: "🪑", description: "Ideal para recepções e igrejas", related: ["impermeabilizacao"] },
  { id: "banco-igreja", name: "Banco de igreja", category: "empresa", price: 0, icon: "⛪", description: "Atendimento para templos e auditórios", related: ["desodorizacao"] },
  { id: "parede-teto-acarpetado", name: "Parede ou teto acarpetado", category: "empresa", price: 0, icon: "🏢", description: "Orçamento por metragem", related: ["remocao-manchas"] },
  { id: "onibus", name: "Ônibus", category: "empresa", price: 0, icon: "🚌", description: "Frotas e veículos comerciais", related: relatedAuto },
  { id: "van", name: "Van", category: "empresa", price: 0, icon: "🚐", description: "Higienização interna completa", related: relatedAuto },
  { id: "caminhao", name: "Caminhão", category: "empresa", price: 0, icon: "🚚", description: "Cabine e bancos", related: relatedAuto },
  { id: "impermeabilizacao", name: "Impermeabilização", category: "outros", price: 150, icon: "🛡️", popular: true, description: "Proteção contra líquidos e manchas" },
  { id: "desodorizacao", name: "Desodorização", category: "outros", price: 90, icon: "✨", description: "Neutralização de odores" },
  { id: "remocao-manchas", name: "Remoção de manchas", category: "outros", price: 100, icon: "🧽", description: "Avaliação conforme tipo de mancha" },
  { id: "anti-mancha", name: "Proteção anti-mancha", category: "outros", price: 80, icon: "💎", description: "Camada extra de proteção" },
  { id: "aeronave", name: "Aeronave", category: "outros", price: 0, icon: "✈️", description: "Atendimento sob consulta" },
  { id: "banqueta", name: "Banqueta", category: "outros", price: 0, icon: "🪑" },
  { id: "bichinho-pelucia", name: "Bichinho de pelúcia", category: "outros", price: 0, icon: "🧸" },
  { id: "box", name: "Box", category: "outros", price: 0, icon: "🚿" },
  { id: "cabeceira", name: "Cabeceira", category: "outros", price: 0, icon: "🛌" },
  { id: "cama-pet", name: "Cama para pet", category: "outros", price: 0, icon: "🐾" },
  { id: "canto-alemao", name: "Canto alemão", category: "outros", price: 0, icon: "🛋️" },
  { id: "chaise", name: "Chaise", category: "outros", price: 0, icon: "🛋️" },
  { id: "diva", name: "Divã", category: "outros", price: 0, icon: "🛋️" },
  { id: "embarcacao", name: "Embarcação", category: "outros", price: 0, icon: "⛵" },
  { id: "espuma-acustica", name: "Espuma acústica", category: "outros", price: 0, icon: "🔇" },
  { id: "fantasia-estofada", name: "Fantasia estofada", category: "outros", price: 0, icon: "🎭" },
  { id: "futton", name: "Futton", category: "outros", price: 0, icon: "🛏️" },
  { id: "moises", name: "Moisés", category: "outros", price: 0, icon: "👶" },
  { id: "namoradeira", name: "Namoradeira", category: "outros", price: 0, icon: "🛋️" },
  { id: "pillow-top", name: "Pillow Top", category: "outros", price: 0, icon: "🛏️" },
  { id: "protetor-acolchoado", name: "Protetor acolchoado", category: "outros", price: 0, icon: "🛡️" },
  { id: "recamier", name: "Récamier", category: "outros", price: 0, icon: "🛋️" },
  { id: "travesseiro", name: "Travesseiro", category: "outros", price: 0, icon: "🛏️" },
];

export const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  "mais-agendados": "⭐ Mais agendados",
  casa: "🏠 Para casa",
  empresa: "🏢 Para empresa",
  outros: "✨ Outros serviços",
};

export const WORKING_HOURS = {
  start: "08:00",
  end: "17:00",
  intervalHours: 3,
};

export const AVAILABLE_TIMES = ["08:00", "11:00", "14:00"];

export const SCHEDULE_SLOTS = AVAILABLE_TIMES.map((start, index) => {
  const end = AVAILABLE_TIMES[index + 1] ?? WORKING_HOURS.end;

  return {
    start,
    end,
    label: `${start} às ${end}`,
  };
});

export const WHATSAPP_NUMBER = "5531980252882";
