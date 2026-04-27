import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import ServiceSelector from "@/components/ServiceSelector";
import ClientForm from "@/components/ClientForm";
import Confirmation from "@/components/Confirmation";
import { openBookingCalculator, type BookingCalculatorPreset } from "@/data/bookingCalculator";
import { type SelectedService, type ClientData } from "@/data/services";

type Step = "hero" | "services" | "client" | "confirm";

const Index = () => {
  const [step, setStep] = useState<Step>("hero");
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>([]);
  const [clientData, setClientData] = useState<ClientData>({
    name: "",
    phone: "",
    email: "",
    zipCode: "",
    address: "",
    neighborhood: "",
    city: "",
    state: "MG",
    date: "",
    time: "",
    notes: "",
  });

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const goTo = (s: Step) => {
    setStep(s);
    scrollTop();
  };

  const startBooking = (preset?: BookingCalculatorPreset) => {
    openBookingCalculator(preset);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-hidden bg-background">
      {step === "hero" && <HeroSection onStart={startBooking} />}
      {step === "services" && (
        <ServiceSelector
          selected={selectedServices}
          onUpdate={setSelectedServices}
          onNext={() => goTo("client")}
          onBack={() => goTo("hero")}
        />
      )}
      {step === "client" && (
        <ClientForm
          data={clientData}
          onUpdate={setClientData}
          onNext={() => goTo("confirm")}
          onBack={() => goTo("services")}
        />
      )}
      {step === "confirm" && (
        <Confirmation
          services={selectedServices}
          client={clientData}
          onBack={() => goTo("client")}
          onConfirm={() => {
            // Reset after confirmation
          }}
        />
      )}
    </div>
  );
};

export default Index;
