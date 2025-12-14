"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Navigation, Phone, User, Users } from "lucide-react"
import Link from "next/link"

// ====================================================================
// PÁGINA PARA QUE USUARIOS SOLICITEN VIAJES
// Esta es la página que compartirás en WhatsApp
// Usuarios llenan el formulario → Se crea pedido → Notifica a conductores en Telegram
// ====================================================================

export default function RequestRidePage() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [telegramMessage, setTelegramMessage] = useState("")

  const [formData, setFormData] = useState({
    user_name: "",
    user_phone: "",
    pickup_location: "",
    destination: "",
    passenger_count: "1",
    notes: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess(false)
    setTelegramMessage("")

    try {
      const response = await fetch("/api/rides/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          passenger_count: Number.parseInt(formData.passenger_count),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Error al crear el pedido")
      }

      setSuccess(true)
      if (data.telegramStatus) {
        setTelegramMessage(data.telegramStatus.message)
      }

      setFormData({
        user_name: "",
        user_phone: "",
        pickup_location: "",
        destination: "",
        passenger_count: "1",
        notes: "",
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="text-center mb-8">
          <Link href="/">
            <h1 className="text-4xl font-bold text-blue-600 mb-2">UberQuin</h1>
          </Link>
          <p className="text-gray-600">Solicita tu viaje ahora</p>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
            <CardTitle className="text-2xl">Solicitar Viaje</CardTitle>
            <CardDescription className="text-blue-100">
              Completa el formulario y un conductor aceptará tu pedido en Telegram
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 font-medium">¡Pedido enviado exitosamente!</p>
                {telegramMessage && <p className="text-sm text-green-700 mt-2">{telegramMessage}</p>}
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-800">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="user_name" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Nombre Completo
                  </Label>
                  <Input
                    id="user_name"
                    name="user_name"
                    value={formData.user_name}
                    onChange={handleChange}
                    placeholder="Juan Pérez"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="user_phone" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Teléfono (WhatsApp)
                  </Label>
                  <Input
                    id="user_phone"
                    name="user_phone"
                    type="tel"
                    value={formData.user_phone}
                    onChange={handleChange}
                    placeholder="+57 300 123 4567"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pickup_location" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Punto de Recogida
                </Label>
                <Input
                  id="pickup_location"
                  name="pickup_location"
                  value={formData.pickup_location}
                  onChange={handleChange}
                  placeholder="Ej: Calle 50 #25-30, Centro"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="destination" className="flex items-center gap-2">
                  <Navigation className="w-4 h-4" />
                  Destino
                </Label>
                <Input
                  id="destination"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="Ej: Aeropuerto Internacional"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="passenger_count" className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Número de Pasajeros
                </Label>
                <Input
                  id="passenger_count"
                  name="passenger_count"
                  type="number"
                  min="1"
                  max="6"
                  value={formData.passenger_count}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notas Adicionales (Opcional)</Label>
                <Textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Ej: Tengo equipaje grande, necesito asiento para bebé, etc."
                  rows={3}
                />
              </div>

              <Button type="submit" className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700" disabled={loading}>
                {loading ? "Enviando..." : "Solicitar Viaje Ahora"}
              </Button>

              <p className="text-sm text-center text-gray-600">
                Tu pedido será visto por conductores en Telegram. Te contactaremos por WhatsApp cuando un conductor
                acepte.
              </p>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <Link href="/" className="text-blue-600 hover:underline">
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
