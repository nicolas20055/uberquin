import { MessageCircle, Send, CheckCircle, Car } from "lucide-react"

const steps = [
  {
    icon: MessageCircle,
    number: "1",
    title: "Solicita por WhatsApp",
    description:
      "Llena un formulario simple en nuestra web o escríbenos por WhatsApp. Dinos tu origen, destino y cuántos pasajeros son.",
  },
  {
    icon: Send,
    number: "2",
    title: "Enviamos a Conductores",
    description:
      "Tu pedido se envía automáticamente al grupo de conductores en Telegram. Ellos ven tu solicitud en tiempo real.",
  },
  {
    icon: CheckCircle,
    number: "3",
    title: "Conductor Acepta",
    description:
      "Un conductor cercano acepta tu viaje desde Telegram. Recibes confirmación instantánea por WhatsApp con sus datos.",
  },
  {
    icon: Car,
    number: "4",
    title: "Viaja y Paga Justo",
    description:
      "El conductor te recoge y al finalizar pagas lo que marque el taxímetro o app. Sin sorpresas, sin subastas.",
  },
]

export function HowItWorks() {
  return (
    <section id="servicios" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-balance">
            De <span className="text-primary">WhatsApp</span> a <span className="text-secondary">Telegram</span> en
            segundos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Sistema inteligente que conecta pasajeros y conductores automáticamente. Simple, rápido y transparente.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/20 to-transparent" />
              )}

              <div className="relative bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center">
                      <step.icon className="w-7 h-7 text-secondary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                      {step.number}
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
