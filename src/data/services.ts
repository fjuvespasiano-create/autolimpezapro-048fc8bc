export interface Service {
  id: string;
  name: string;
  category: "sofas" | "poltronas" | "automotivo" | "cadeiras" | "extras";
  price: number;
  description?: string;
  icon: string;
}

export interface SelectedService extends Service {
  quantity: number;
}

export interface ClientData {
  name: string;
  phone: string;
  address: string;
  neighborhood: string;
  city: string;
  date: string;
  time: string;
  notes: string;
}

export const SERVICES: Service[] = [
  // Sofás
  { id: "sofa-2-comum", name: "Sofá 2 Lugares Comum", category: "sofas", price: 220, icon: "🛋️" },
  { id: "sofa-2-retratil", name: "Sofá 2 Lugares Retrátil", category: "sofas", price: 250, icon: "🛋️" },
  { id: "sofa-3-comum", name: "Sofá 3 Lugares Comum", category: "sofas", price: 290, icon: "🛋️" },
  { id: "sofa-3-retratil", name: "Sofá 3 Lugares Retrátil", category: "sofas", price: 320, icon: "🛋️" },
  { id: "sofa-4-comum", name: "Sofá 4 Lugares Comum", category: "sofas", price: 350, icon: "🛋️" },
  { id: "sofa-4-reclinavel", name: "Sofá 4 Lugares Reclinável", category: "sofas", price: 390, icon: "🛋️" },
  { id: "sofa-5-comum", name: "Sofá 5 Lugares Comum", category: "sofas", price: 420, icon: "🛋️" },
  { id: "sofa-canto-p", name: "Sofá de Canto (L Pequeno)", category: "sofas", price: 450, icon: "🛋️" },
  { id: "sofa-canto-m", name: "Sofá de Canto (L Médio)", category: "sofas", price: 510, icon: "🛋️" },
  { id: "sofa-canto-g", name: "Sofá de Canto (L Grande)", category: "sofas", price: 580, icon: "🛋️" },

  // Poltronas
  { id: "poltrona-comum", name: "Poltrona Comum", category: "poltronas", price: 140, icon: "💺" },
  { id: "poltrona-reclinavel", name: "Poltrona Reclinável", category: "poltronas", price: 180, icon: "💺" },
  { id: "puff", name: "Puff / Banco", category: "poltronas", price: 100, icon: "💺" },

  // Cadeiras
  { id: "cadeira-comum", name: "Cadeira Comum", category: "cadeiras", price: 90, icon: "🪑" },
  { id: "cadeira-braco", name: "Cadeira com Braço", category: "cadeiras", price: 100, icon: "🪑" },
  { id: "cadeira-estofada", name: "Cadeira Estofada", category: "cadeiras", price: 120, icon: "🪑" },
  { id: "cadeira-escritorio", name: "Cadeira de Escritório", category: "cadeiras", price: 140, icon: "🪑" },
  { id: "cadeira-gamer", name: "Cadeira Gamer / Reclinável", category: "cadeiras", price: 170, icon: "🪑" },

  // Automotivo
  { id: "carro-compacto", name: "Carro Compacto", category: "automotivo", price: 250, icon: "🚗" },
  { id: "seda-medio", name: "Sedã Médio", category: "automotivo", price: 310, icon: "🚗" },
  { id: "suv-grande", name: "SUV Grande", category: "automotivo", price: 380, icon: "🚗" },
  { id: "picape", name: "Picape Cabine Simples", category: "automotivo", price: 360, icon: "🚗" },
  { id: "banco-auto", name: "Banco Automotivo (unid.)", category: "automotivo", price: 130, icon: "🚗" },

  // Extras
  { id: "impermeabilizacao", name: "Impermeabilização", category: "extras", price: 150, icon: "🛡️" },
  { id: "desodorizacao", name: "Desodorização", category: "extras", price: 90, icon: "✨" },
  { id: "remocao-manchas", name: "Remoção de Manchas", category: "extras", price: 100, icon: "🧹" },
  { id: "anti-mancha", name: "Proteção Anti-Mancha", category: "extras", price: 80, icon: "💎" },
];

export const CATEGORY_LABELS: Record<string, string> = {
  sofas: "🛋️ Sofás",
  poltronas: "💺 Poltronas",
  cadeiras: "🪑 Cadeiras",
  automotivo: "🚗 Automotivo",
  extras: "✨ Extras",
};

export const AVAILABLE_TIMES = [
  "08:00", "09:00", "10:00", "11:00",
  "13:00", "14:00", "15:00", "16:00", "17:00",
];

export const WHATSAPP_NUMBER = "5500000000000"; // Configure your number
