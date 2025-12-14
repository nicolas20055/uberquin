"use client"

import { Button } from "@/components/ui/button"
import { Car, TrendingUp, Clock, Wallet } from "lucide-react"

const benefits = [
  {
    icon: Wallet,
    title: "Más Ingresos",
    description: "Sin comisiones altas. Te quedas con más de lo que ganas.",
  },
  {
    icon: Clock,
    title: "Horario Flexible",
    description: "Trabaja cuando quieras. Tú decides tus horarios.",
  },
  {
    icon: TrendingUp,
    title: "Más Carreras",
    description: "Acceso a dos plataformas: WhatsApp y Telegram.",
  },
]

export function DriverSection() {
  return (
    <section id="conductores" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Car className="w-4 h-4" />
                Para Conductores
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
                Aumenta tus ingresos con <span className="text-accent">UberQuin</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                Únete a nuestra red de conductores verificados y accede a miles de solicitudes diarias. Sin comisiones
                abusivas.
              </p>
            </div>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                <a
                  href="https://wa.me/573001234567?text=Hola,%20quiero%20ser%20conductor%20de%20UberQuin"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quiero ser Conductor
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#requisitos">Ver Requisitos</a>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-card border border-border rounded-3xl p-8 shadow-xl">
              <h3 className="text-xl font-bold mb-6">Requisitos Básicos</h3>
              <ul className="space-y-4">
                {[
                  "Licencia de conducción vigente",
                  "Vehículo en buen estado",
                  "SOAT y tecnomecánica al día",
                  "Smartphone con WhatsApp/Telegram",
                  "Actitud de servicio",
                  "Disponibilidad para verificación",
                ].map((req, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                    </div>
                    <span className="text-sm">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/10 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
