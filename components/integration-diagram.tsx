import { ArrowRight, MessageCircle, Database, Send, CheckCircle } from "lucide-react"

export function IntegrationDiagram() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-balance">¿Cómo funciona la integración?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Sistema automatizado que conecta dos plataformas en tiempo real
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
            {/* WhatsApp */}
            <div className="bg-card border-2 border-primary rounded-2xl p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Pasajero</h3>
              <p className="text-sm text-muted-foreground">Solicita por WhatsApp</p>
            </div>

            <ArrowRight className="hidden md:block w-8 h-8 text-primary mx-auto" />

            {/* Sistema */}
            <div className="bg-card border-2 border-accent rounded-2xl p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <Database className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-bold mb-2">Sistema UberQuin</h3>
              <p className="text-sm text-muted-foreground">Procesa y enruta pedidos</p>
            </div>

            <ArrowRight className="hidden md:block w-8 h-8 text-secondary mx-auto" />

            {/* Telegram */}
            <div className="bg-card border-2 border-secondary rounded-2xl p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/10 flex items-center justify-center">
                <Send className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-bold mb-2">Conductor</h3>
              <p className="text-sm text-muted-foreground">Acepta en Telegram</p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">1. Pedido desde WhatsApp</h4>
                  <p className="text-sm text-muted-foreground">
                    Usuario llena formulario o envía mensaje con origen, destino y detalles del viaje
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Database className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">2. Sistema Procesa</h4>
                  <p className="text-sm text-muted-foreground">
                    Base de datos guarda pedido y bot envía notificación al grupo de conductores en Telegram
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">3. Confirmación Automática</h4>
                  <p className="text-sm text-muted-foreground">
                    Conductor acepta y sistema notifica al pasajero por WhatsApp con datos del conductor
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
