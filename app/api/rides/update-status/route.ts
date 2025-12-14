import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

// ====================================================================
// API PARA ACTUALIZAR ESTADO DEL VIAJE
// Estados: pending → accepted → in_progress → completed
// ====================================================================

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const body = await request.json()

    const { ride_id, status } = body

    const validStatuses = ["pending", "accepted", "in_progress", "completed", "cancelled"]

    if (!ride_id || !status) {
      return NextResponse.json({ error: "Faltan datos requeridos" }, { status: 400 })
    }

    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: "Estado inválido" }, { status: 400 })
    }

    const { data: ride, error } = await supabase.from("rides").update({ status }).eq("id", ride_id).select().single()

    if (error) {
      console.error("[v0] Error updating ride status:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      ride,
      message: `Estado actualizado a: ${status}`,
    })
  } catch (error) {
    console.error("[v0] Error in update status API:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
