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
  window.dispatchEvent(new CustomEvent<BookingCalculatorPreset>("booking-calculator:open", { detail: preset }));
};