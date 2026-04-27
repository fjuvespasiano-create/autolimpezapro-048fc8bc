import { type SelectedService, type ClientData, WHATSAPP_NUMBER } from "@/data/services";
import { CheckCircle2, Send, ArrowLeft } from "lucide-react";

interface ConfirmationProps {
  services: SelectedService[];
  client: ClientData;
  onBack: () => void;
  onConfirm: () => void;
}

const Confirmation = ({ services, client, onBack, onConfirm }: ConfirmationProps) => {
  const total = services.reduce((sum, s) => sum + s.price * s.quantity, 0);

  const formatDate = (d: string) => {
    const [y, m, day] = d.split("-");
    return `${day}/${m}/${y}`;
  };

  const buildWhatsAppLink = () => {
    const servicesList = services
      .map((s) => `• ${s.name} x${s.quantity} — R$ ${(s.price * s.quantity).toFixed(2).replace(".", ",")}`)
      .join("\n");

    const msg = `🧹 *AGENDAMENTO AUTO LIMPEZA PRO*\n\n👤 *Cliente:* ${client.name}\n📞 *WhatsApp:* ${client.phone}\n✉️ *Email:* ${client.email || "Não informado"}\n📍 *Endereço:* ${client.address}, ${client.neighborhood} - ${client.city}/${client.state}\n📮 *CEP:* ${client.zipCode || "Não informado"}\n📅 *Data:* ${formatDate(client.date)}\n🕐 *Horário:* ${client.time}\n\n🛋️ *Serviços:*\n${servicesList}\n\n💰 *Total: R$ ${total.toFixed(2).replace(".", ",")}*\n\n📝 *Obs:* ${client.notes || "Nenhuma"}`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section className="mx-auto min-h-screen w-full max-w-full px-4 py-6 sm:max-w-lg sm:py-8 animate-fade-in">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-primary glow-green mb-4">
          <CheckCircle2 className="w-8 h-8 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Resumo do Orçamento</h2>
        <p className="text-muted-foreground text-sm">Revise e envie seu pedido em um clique</p>
      </div>

      {/* Client info */}
      <div className="rounded-xl bg-card border border-border p-4 mb-4">
        <h3 className="text-sm font-bold text-primary mb-3">👤 Dados do Cliente</h3>
        <div className="space-y-1 text-sm">
          <p className="text-foreground"><span className="text-muted-foreground">Nome:</span> {client.name}</p>
          <p className="text-foreground"><span className="text-muted-foreground">WhatsApp:</span> {client.phone}</p>
          {client.email && <p className="text-foreground"><span className="text-muted-foreground">Email:</span> {client.email}</p>}
          <p className="text-foreground"><span className="text-muted-foreground">Endereço:</span> {client.address}, {client.neighborhood} - {client.city}/{client.state}</p>
          {client.zipCode && <p className="text-foreground"><span className="text-muted-foreground">CEP:</span> {client.zipCode}</p>}
          <p className="text-foreground"><span className="text-muted-foreground">Data:</span> {formatDate(client.date)} às {client.time}</p>
          {client.notes && <p className="text-foreground"><span className="text-muted-foreground">Obs:</span> {client.notes}</p>}
        </div>
      </div>

      {/* Services */}
      <div className="rounded-xl bg-card border border-border p-4 mb-4">
        <h3 className="text-sm font-bold text-primary mb-3">🛋️ Serviços Selecionados</h3>
        <div className="space-y-3">
          {services.map((s) => (
            <div key={s.id} className="flex items-center justify-between text-sm">
              <div>
                <span className="text-foreground">{s.icon} {s.name}</span>
                <span className="text-muted-foreground ml-2">x{s.quantity}</span>
              </div>
              <span className="font-semibold text-foreground">
                R$ {(s.price * s.quantity).toFixed(2).replace(".", ",")}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t border-border mt-4 pt-3 flex justify-between">
          <span className="font-bold text-foreground">Total</span>
          <span className="text-xl font-black text-primary">
            R$ {total.toFixed(2).replace(".", ",")}
          </span>
        </div>
      </div>

      {/* Payment info */}
      <div className="rounded-xl bg-card border border-border p-4 mb-32 sm:mb-24">
        <h3 className="text-sm font-bold text-primary mb-2">💳 Formas de Pagamento</h3>
        <p className="text-sm text-muted-foreground">PIX • Cartão • Dinheiro</p>
      </div>

      {/* Bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-50 max-w-full border-t border-border bg-card/95 p-4 backdrop-blur-md">
        <div className="mx-auto grid w-full max-w-lg grid-cols-[3.5rem_1fr] gap-3">
          <button onClick={onBack} className="flex min-h-12 w-full items-center justify-center rounded-xl bg-secondary px-4 py-3 font-semibold text-secondary-foreground">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onConfirm}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl gradient-primary px-4 py-3 text-sm font-bold text-primary-foreground transition-transform hover:scale-105 active:scale-95 sm:px-6 sm:text-base glow-green"
          >
            <Send className="w-5 h-5" />
            Enviar para WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Confirmation;
