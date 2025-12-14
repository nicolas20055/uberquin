import { NextResponse } from "next/server"
import { getTelegramStatus } from "@/lib/telegram/config"

// ====================================================================
// API PARA VERIFICAR ESTADO DE TELEGRAM
// ====================================================================

export async function GET() {
  const status = getTelegramStatus()

  return NextResponse.json({
    ...status,
    envVars: {
      botToken: process.env.TELEGRAM_BOT_TOKEN ? "Configurado ✓" : "No configurado ✗",
      driversGroupId: process.env.TELEGRAM_DRIVERS_GROUP_ID ? "Configurado ✓" : "No configurado ✗",
    },
  })
}
