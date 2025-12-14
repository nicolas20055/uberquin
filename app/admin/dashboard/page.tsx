"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, Navigation, Phone, User, CheckCircle } from "lucide-react"
import Link from "next/link"
import { TelegramStatusBanner } from "@/components/telegram-status-banner"

// ====================================================================
// PANEL DE ADMINISTRACIÓN
// Monitorea todos los pedidos en tiempo real
// ====================================================================

type Ride = { 
  id: string
  created_at: string
  user_phone: string
  user_name: string
  pickup_location: string
  destination: string
  passenger_count: number
  status: string
  driver_telegram_id?: string
  driver_name?: string
  accepted_at?: string
  notes?: string
}

export default function AdminDashboard() {
  const [rides, setRides] = useState<Ride[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>("all")

  useEffect(() => {
    fetchRides()
    // Actualizar cada 10 segundos
    const interval = setInterval(fetchRides, 10000)
    return () => clearInterval(interval)
  }, [filter])

  const fetchRides = async () => {
    try {
      const url = filter === "all" ? "/api/rides/list" : `/api/rides/list?status=${filter}`

      const response = await fetch(url)
      const data = await response.json()

      if (data.rides) {
        setRides(data.rides)
      }
    } catch (error) {
      console.error("[v0] Error fetching rides:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const styles: Record<string, { variant: any; label: string }> = {
      pending: { variant: "secondary", label: "Pendiente" },
      accepted: { variant: "default", label: "Aceptado" },
      in_progress: { variant: "default", label: "En Progreso" },
      completed: { variant: "outline", label: "Completado" },
      cancelled: { variant: "destructive", label: "Cancelado" },
    }

    const style = styles[status] || styles.pending
    return <Badge variant={style.variant}>{style.label}</Badge>
  }

  const stats = {
    total: rides.length,
    pending: rides.filter((r) => r.status === "pending").length,
    accepted: rides.filter((r) => r.status === "accepted").length,
    completed: rides.filter((r) => r.status === "completed").length,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/">
            <h1 className="text-4xl font-bold text-blue-600 mb-2">UberQuin Admin</h1>
          </Link>
          <p className="text-gray-600">Panel de control de pedidos</p>
        </div>

        <TelegramStatusBanner />

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Viajes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stats.total}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pendientes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Aceptados</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-600">{stats.accepted}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Completados</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
            </CardContent>
          </Card>
        </div>

        {/* Filtros */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")}>
            Todos
          </Button>
          <Button variant={filter === "pending" ? "default" : "outline"} onClick={() => setFilter("pending")}>
            Pendientes
          </Button>
          <Button variant={filter === "accepted" ? "default" : "outline"} onClick={() => setFilter("accepted")}>
            Aceptados
          </Button>
          <Button variant={filter === "completed" ? "default" : "outline"} onClick={() => setFilter("completed")}>
            Completados
          </Button>
        </div>

        {/* Lista de viajes */}
        {loading ? (
          <p className="text-center text-gray-600">Cargando...</p>
        ) : rides.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-gray-600">No hay viajes para mostrar</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {rides.map((ride) => (
              <Card key={ride.id} className="shadow-md">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <User className="w-5 h-5" />
                        {ride.user_name}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Phone className="w-4 h-4" />
                        {ride.user_phone}
                      </CardDescription>
                    </div>
                    {getStatusBadge(ride.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Recogida</p>
                          <p className="font-medium">{ride.pickup_location}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Navigation className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Destino</p>
                          <p className="font-medium">{ride.destination}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-gray-500" />
                        <div>
                          <p className="text-sm text-gray-600">{new Date(ride.created_at).toLocaleString("es-CO")}</p>
                        </div>
                      </div>

                      {ride.driver_name && (
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="text-sm font-medium text-gray-600">Conductor</p>
                            <p className="font-medium">{ride.driver_name}</p>
                          </div>
                        </div>
                      )}

                      {ride.notes && (
                        <div>
                          <p className="text-sm font-medium text-gray-600">Notas</p>
                          <p className="text-sm">{ride.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
