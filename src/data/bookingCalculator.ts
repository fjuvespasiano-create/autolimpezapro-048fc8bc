export const CALCULATOR_CATEGORIES = ["Sofá", "Colchão", "Banco de carro", "Cadeiras", "Impermeabilização", "Pós-obra", "Outro"] as const;

export type CalculatorCategory = (typeof CALCULATOR_CATEGORIES)[number];

export type CalculatorVariation = {
  label: string;
  basePrice: number;
};

export type BookingCalculatorPreset = {
  service?: CalculatorCategory;
  variation?: string;
};

const BOOKING_CALCULATOR_EVENT = "booking-calculator:open";
const PENDING_BOOKING_KEY = "auto-limpeza-pro-pending-booking";

export const CALCULATOR_VARIATIONS: Record<CalculatorCategory, CalculatorVariation[]> = {
  Sofá: [
    { label: "2 lugares", basePrice: 180 },
    { label: "3 lugares", basePrice: 220 },
    { label: "4 lugares", basePrice: 280 },
    { label: "Retrátil / reclinável", basePrice: 320 },
  ],
  Colchão: [
    { label: "Solteiro", basePrice: 140 },
    { label: "Casal", basePrice: 180 },
    { label: "Queen", basePrice: 220 },
    { label: "Queen size", basePrice: 240 },
    { label: "King", basePrice: 260 },
    { label: "King size", basePrice: 280 },
  ],
  "Banco de carro": [
    { label: "Bancos dianteiros", basePrice: 160 },
    { label: "Bancos completos", basePrice: 250 },
    { label: "SUV / caminhonete", basePrice: 320 },
  ],
  Cadeiras: [
    { label: "1 cadeira", basePrice: 40 },
    { label: "4 cadeiras", basePrice: 150 },
    { label: "6 cadeiras", basePrice: 220 },
    { label: "Acima de 6 cadeiras", basePrice: 0 },
  ],
  Impermeabilização: [
    { label: "Sofá", basePrice: 150 },
    { label: "Colchão", basePrice: 150 },
    { label: "Cadeiras", basePrice: 120 },
    { label: "Automotivo", basePrice: 180 },
  ],
  "Pós-obra": [
    { label: "Casa pequena", basePrice: 0 },
    { label: "Casa média", basePrice: 0 },
    { label: "Casa grande", basePrice: 0 },
    { label: "Apartamento", basePrice: 0 },
    { label: "Comercial", basePrice: 0 },
  ],
  Outro: [
    { label: "Tapete", basePrice: 90 },
    { label: "Poltrona", basePrice: 140 },
    { label: "Cabeceira", basePrice: 0 },
    { label: "Avaliar no WhatsApp", basePrice: 0 },
  ],
};

export const openBookingCalculator = (preset: BookingCalculatorPreset = {}) => {
  sessionStorage.setItem(PENDING_BOOKING_KEY, JSON.stringify(preset));
  window.dispatchEvent(new CustomEvent<BookingCalculatorPreset>(BOOKING_CALCULATOR_EVENT, { detail: preset }));
};

export const consumePendingBookingCalculator = () => {
  const pending = sessionStorage.getItem(PENDING_BOOKING_KEY);
  if (!pending) return null;
  sessionStorage.removeItem(PENDING_BOOKING_KEY);
  return JSON.parse(pending) as BookingCalculatorPreset;
};

export { BOOKING_CALCULATOR_EVENT };