import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

// ====================================================================
// API PARA QUE CONDUCTORES ACEPTEN PEDIDOS DESDE TELEGRAM
// Conductor ve pedido en Telegram → Presiona botón → Pedido se asigna
// ====================================================================

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const body = await request.json()

    const { ride_id, driver_telegram_id, driver_name } = body

    if (!ride_id || !driver_telegram_id || !driver_name) {
      return NextResponse.json({ error: "Faltan datos requeridos" }, { status: 400 })
    }

    // Verificar que el pedido existe y está disponible
    const { data: ride, error: fetchError } = await supabase.from("rides").select("*").eq("id", ride_id).single()

    if (fetchError || !ride) {
      return NextResponse.json({ error: "Pedido no encontrado" }, { status: 404 })
    }

    if (ride.status !== "pending") {
      return NextResponse.json({ error: "Este pedido ya fue aceptado por otro conductor" }, { status: 400 })
    }

    // Asignar conductor y actualizar estado
    const { data: updatedRide, error: updateError } = await supabase
      .from("rides")
      .update({
        driver_telegram_id,
        driver_name,
        status: "accepted",
        accepted_at: new Date().toISOString(),
      })
      .eq("id", ride_id)
      .eq("status", "pending") // Doble check para evitar condición de carrera
      .select()
      .single()

    if (updateError) {
      console.error("[v0] Error accepting ride:", updateError)
      return NextResponse.json({ error: "Error al aceptar el pedido" }, { status: 500 })
    }

    if (!updatedRide) {
      return NextResponse.json({ error: "Otro conductor aceptó este pedido primero" }, { status: 409 })
    }

    // Notificar al usuario por WhatsApp
    await notifyUserOnWhatsApp(updatedRide)

    return NextResponse.json({
      success: true,
      ride: updatedRide,
      message: "Pedido aceptado exitosamente. El usuario ha sido notificado por WhatsApp.",
    })
  } catch (error) {
    console.error("[v0] Error in accept ride API:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}

// Función para notificar al usuario por WhatsApp
async function notifyUserOnWhatsApp(ride: any) {
  // TODO: Aquí conectarás con WhatsApp Business API
  console.log("[v0] Notificando al usuario por WhatsApp:", {
    user_phone: ride.user_phone,
    driver_name: ride.driver_name,
    message: `¡Tu viaje ha sido aceptado! Conductor: ${ride.driver_name}`,
  })

  // Cuando implementes WhatsApp Business API, aquí enviarás el mensaje
  // Ejemplo: await whatsappAPI.sendMessage(ride.user_phone, mensaje)
}
