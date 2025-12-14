import { Car, Send, MessageCircle, Instagram, Facebook } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Car className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">
                Uber<span className="text-secondary">Quin</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              El transporte inteligente del Quindío. Conectando pasajeros y conductores de forma directa y transparente.
            </p>
            <div className="flex gap-3">
              <Button size="icon" variant="outline" asChild>
                <a href="https://instagram.com/uberquin" target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-4 h-4" />
                </a>
              </Button>
              <Button size="icon" variant="outline" asChild>
                <a href="https://facebook.com/uberquin" target="_blank" rel="noopener noreferrer">
                  <Facebook className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Accesos Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <a href="#servicios" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Cómo Funciona
                </a>
              </li>
              <li>
                <a href="#tarifas" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Tarifas
                </a>
              </li>
              <li>
                <a href="#conductores" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Ser Conductor
                </a>
              </li>
              <li>
                <a href="#faq" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="text-sm text-muted-foreground">📧 info@uberquin.co</li>
              <li className="text-sm text-muted-foreground">📱 +57 300 123 4567</li>
              <li className="text-sm text-muted-foreground">📍 Armenia, Quindío</li>
              <li className="text-sm text-muted-foreground">🕐 24/7 Servicio continuo</li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="font-semibold mb-4">Únete Ahora</h3>
            <div className="space-y-3">
              <Button className="w-full justify-start gap-2" asChild>
                <a href="https://https://t.me/+pdMk4PQxztk0NWRh" target="_blank" rel="noopener noreferrer">
                  <Send className="w-4 h-4" />
                  Grupo Telegram
                </a>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" asChild>
                <a href="https://wa.me/573001234567" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4" />
                  Grupo WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} UberQuin. El transporte inteligente del Quindío.
            </p>
            <div className="flex gap-6">
              <a href="#terminos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Términos y Condiciones
              </a>
              <a href="#privacidad" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacidad
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
