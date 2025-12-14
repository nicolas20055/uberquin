"use client"

import { Users, Car, Clock, Star } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: "2,500+",
    label: "Usuarios Activos",
  },
  {
    icon: Car,
    value: "150+",
    label: "Conductores Verificados",
  },
  {
    icon: Clock,
    value: "24/7",
    label: "Servicio Continuo",
  },
  {
    icon: Star,
    value: "4.8/5",
    label: "Calificación Promedio",
  },
]

export function Stats() {
  return (
    <section className="py-12 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
