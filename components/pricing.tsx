import { CheckCircle } from "lucide-react"

const pricingFeatures = [
  "Tarifa base: $4,500 COP",
  "Por kilómetro: $1,200 COP",
  "Tiempo de espera: $400 COP/min",
  "Sin cargos ocultos",
  "Pago en efectivo o transferencia",
  "Recibo digital opcional",
]

export function Pricing() {
  return (
    <section id="tarifas" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-balance">
              Tarifas <span className="text-accent">transparentes</span>
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Precios claros basados en taxímetro digital. Sin negociaciones.
            </p>
          </div>

          <div className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border-2 border-primary/20 rounded-3xl p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                💳 Sistema de Cobro por App/Taxímetro
              </div>
              <h3 className="text-2xl font-bold mb-2">Tarifa Estándar</h3>
              <p className="text-muted-foreground">Todos los días, todas las horas</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {pricingFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-start gap-3">
                <div className="text-2xl">ℹ️</div>
                <div>
                  <h4 className="font-semibold mb-2">¿Cómo funciona el cobro?</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    El conductor usa su App o Taxímetro certificado durante el viaje. Al llegar a tu destino, pagas
                    exactamente lo que marca. Sin regateos, sin sorpresas. Es automático y justo para todos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
