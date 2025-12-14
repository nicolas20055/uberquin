import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

// ====================================================================
// API PARA LISTAR PEDIDOS (usado por el panel de admin y Telegram bot)
// ====================================================================

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)

    const status = searchParams.get("status")
    const limit = Number.parseInt(searchParams.get("limit") || "50")

    let query = supabase.from("rides").select("*").order("created_at", { ascending: false }).limit(limit)

    if (status) {
      query = query.eq("status", status)
    }

    const { data: rides, error } = await query

    if (error) {
      console.error("[v0] Error fetching rides:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ rides })
  } catch (error) {
    console.error("[v0] Error in list rides API:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
