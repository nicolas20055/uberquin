import { Shield, Zap, DollarSign, Clock, MapPin, CheckCircle } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Conductores Verificados",
    description: "Todos nuestros conductores pasan por un proceso de verificación riguroso.",
  },
  {
    icon: Zap,
    title: "Respuesta Inmediata",
    description: "Los conductores responden en segundos. No esperes minutos por una confirmación.",
  },
  {
    icon: DollarSign,
    title: "Precio Justo Garantizado",
    description: "El taxímetro digital define el precio. Sin negociaciones ni sorpresas.",
  },
  {
    icon: Clock,
    title: "Disponible 24/7",
    description: "Servicio continuo todos los días del año, a cualquier hora.",
  },
  {
    icon: MapPin,
    title: "Cobertura Total",
    description: "Operamos en toda Armenia y municipios cercanos del Quindío.",
  },
  {
    icon: CheckCircle,
    title: "Sin Descargas Pesadas",
    description: "Usa WhatsApp y Telegram. No necesitas otra app que ocupe espacio.",
  },
]

export function Features() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-balance">
            ¿Por qué elegir <span className="text-primary">UberQuin</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Tecnología simple, servicio confiable y precios transparentes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
