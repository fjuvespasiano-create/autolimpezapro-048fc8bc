export type SavedCustomerData = {
  name: string;
  phone: string;
  email: string;
  zipCode: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
};

export type CepAddress = Pick<SavedCustomerData, "address" | "neighborhood" | "city" | "state">;

export type DetectedLocation = CepAddress & {
  regionSuggestion: string;
};

const STORAGE_KEY = "auto-limpeza-pro-customer";

export const emptyCustomerData: SavedCustomerData = {
  name: "",
  phone: "",
  email: "",
  zipCode: "",
  address: "",
  neighborhood: "",
  city: "",
  state: "MG",
};

export const getSavedCustomerData = (): Partial<SavedCustomerData> => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") as Partial<SavedCustomerData>;
  } catch {
    return {};
  }
};

export const saveCustomerData = (data: Partial<SavedCustomerData>) => {
  const safeData = Object.fromEntries(Object.entries(data).map(([key, value]) => [key, String(value || "").replace(/[<>]/g, "").slice(0, 200)]));
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...getSavedCustomerData(), ...safeData }));
};

export const fetchCepAddress = async (zipCode: string): Promise<CepAddress | null> => {
  const digits = zipCode.replace(/\D/g, "");
  if (digits.length !== 8) return null;

  const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
  if (!response.ok) return null;
  const data = await response.json();
  if (data.erro) return null;

  return {
    address: data.logradouro || "",
    neighborhood: data.bairro || "",
    city: data.localidade || "",
    state: data.uf || "",
  };
};

export const formatZipCode = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
};

export const getBrowserPosition = () =>
  new Promise<GeolocationPosition>((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocalização indisponível neste navegador"));
      return;
    }

    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      timeout: 9000,
      maximumAge: 300000,
    });
  });

export const reverseGeocodePosition = async (latitude: number, longitude: number): Promise<DetectedLocation | null> => {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&addressdetails=1&accept-language=pt-BR`,
  );
  if (!response.ok) return null;
  const data = await response.json();
  const address = data.address || {};
  const city = address.city || address.town || address.village || address.municipality || "";
  const neighborhood = address.suburb || address.neighbourhood || address.city_district || address.quarter || "";
  const road = address.road || address.pedestrian || address.residential || "";
  const houseNumber = address.house_number ? `, ${address.house_number}` : "";
  const state = address.state_code || (address.state === "Minas Gerais" ? "MG" : address.state || "");
  const regionSuggestion = /vespasiano/i.test(city) ? "Vespasiano" : /são josé da lapa|sao jose da lapa/i.test(city) ? "São José da Lapa" : city;

  return {
    address: `${road}${houseNumber}`.trim(),
    neighborhood,
    city,
    state: String(state).slice(0, 2).toUpperCase(),
    regionSuggestion,
  };
};