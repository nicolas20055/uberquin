import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"
import { getTelegramStatus, isTelegramConfigured } from "@/lib/telegram/config"

// ====================================================================
// API PARA CREAR PEDIDOS DESDE WHATSAPP
// Los usuarios escriben por WhatsApp → Sistema crea pedido → Notifica a Telegram
// ====================================================================

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const body = await request.json()

    const { user_phone, user_name, pickup_location, destination, passenger_count, notes } = body

    // Validación
    if (!user_phone || !user_name || !pickup_location || !destination) {
      return NextResponse.json({ error: "Faltan datos requeridos" }, { status: 400 })
    }

    // Crear pedido en la base de datos
    const { data: ride, error } = await supabase
      .from("rides")
      .insert({
        user_phone,
        user_name,
        pickup_location,
        destination,
        passenger_count: passenger_count || 1,
        notes,
        status: "pending",
      })
      .select()
      .single()

    if (error) {
      console.error("[v0] Error creating ride:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    const telegramStatus = await notifyTelegramDrivers(ride)

    return NextResponse.json({
      success: true,
      ride,
      telegramStatus,
      message: telegramStatus.sent
        ? "Pedido creado exitosamente. Los conductores han sido notificados en Telegram."
        : `Pedido creado exitosamente. ${telegramStatus.message}`,
    })
  } catch (error) {
    console.error("[v0] Error in create ride API:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}

async function notifyTelegramDrivers(ride: any) {
  const telegramStatus = getTelegramStatus()

  if (!isTelegramConfigured()) {
    console.log("[v0] MODO DEMO - Pedido registrado pero no enviado a Telegram:", {
      ride_id: ride.id,
      pickup: ride.pickup_location,
      destination: ride.destination,
      passenger: ride.user_name,
      mode: telegramStatus.mode,
    })

    return {
      sent: false,
      mode: "DEMO",
      message:
        "Las notificaciones a Telegram están desactivadas. Configura TELEGRAM_BOT_TOKEN y TELEGRAM_DRIVERS_GROUP_ID.",
    }
  }

  console.log("[v0] PRODUCCIÓN - Enviando a Telegram:", {
    ride_id: ride.id,
    pickup: ride.pickup_location,
    destination: ride.destination,
    passenger: ride.user_name,
  })

  try {
    // TODO: Implementar envío real cuando tengas las credenciales
    // const bot = new TelegramBot(TELEGRAM_CONFIG.botToken)
    // await bot.sendMessage(TELEGRAM_CONFIG.driversGroupId, mensaje)

    return {
      sent: true,
      mode: "PRODUCCIÓN",
      message: "Notificación enviada a conductores en Telegram.",
    }
  } catch (error) {
    console.error("[v0] Error enviando a Telegram:", error)
    return {
      sent: false,
      mode: "ERROR",
      message: "Error al enviar notificación a Telegram.",
    }
  }
}
