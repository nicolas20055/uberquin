"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Send, MessageCircle, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 -z-10" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge className="bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse mr-2" />
              Servicio Activo 24/7 en Armenia
            </Badge>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">
                Solicita por <span className="text-primary">WhatsApp</span>, conductores responden desde{" "}
                <span className="text-secondary">Telegram</span>
              </h1>
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                Pide tu viaje por WhatsApp, nuestro sistema lo envía a conductores en Telegram. Recibe confirmación
                instantánea con tarifas transparentes por taxímetro.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group" asChild>
                <Link href="/request-ride" className="gap-2">
                  <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Solicitar Viaje por WhatsApp
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="group bg-transparent" asChild>
                <a href="https://https://t.me/+pdMk4PQxztk0NWRh" target="_blank" rel="noopener noreferrer" className="gap-2">
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  Soy Conductor (Telegram)
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium">Conductores Verificados</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium">Cobro Exacto por App</span>
              </div>
            </div>
          </div>

          {/* Right Content - Mockup */}
          <div className="relative">
            <div className="relative z-10 bg-card border border-border rounded-3xl shadow-2xl overflow-hidden">
              <div className="bg-primary/5 p-6 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Send className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <div className="font-semibold">Grupo UberQuin Conductores (Telegram)</div>
                    <div className="text-sm text-muted-foreground">+85 conductores activos</div>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4 bg-background">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex-shrink-0 flex items-center justify-center text-xs font-bold">
                    🤖
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="bg-muted rounded-2xl rounded-tl-sm p-4">
                      <p className="text-sm font-semibold">🚗 NUEVO PEDIDO - WhatsApp</p>
                      <p className="text-sm mt-2">
                        📱 Cliente: Juan Pérez
                        <br />📍 Origen: Centro Comercial
                        <br />🎯 Destino: Aeropuerto
                        <br />👥 2 pasajeros
                      </p>
                    </div>
                    <div className="text-xs text-muted-foreground">Bot UberQuin • 10:45 AM</div>
                  </div>
                </div>

                <div className="flex gap-3 justify-end">
                  <div className="flex-1 space-y-2 flex flex-col items-end">
                    <div className="bg-secondary text-secondary-foreground rounded-2xl rounded-tr-sm p-4 max-w-[80%]">
                      <p className="text-sm">✅ Aceptado! Voy en camino, llego en 5 minutos.</p>
                      <p className="text-xs mt-2 opacity-80">Carlos Rodríguez (Conductor)</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>10:46 AM</span>
                      <CheckCircle2 className="w-3 h-3 text-secondary" />
                    </div>
                  </div>
                </div>

                <div className="bg-accent/10 border border-accent/20 rounded-xl p-4">
                  <div className="text-xs font-medium text-accent-foreground mb-2">
                    💳 Cliente notificado por WhatsApp
                  </div>
                  <div className="text-xs text-muted-foreground">
                    El sistema envió confirmación automática al WhatsApp del cliente con datos del conductor.
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
