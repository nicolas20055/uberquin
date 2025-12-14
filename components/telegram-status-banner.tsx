"use client"

import { useEffect, useState } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, CheckCircle2 } from "lucide-react"

// ====================================================================
// BANNER QUE MUESTRA SI TELEGRAM ESTÁ CONFIGURADO
// Se muestra en páginas administrativas
// ====================================================================

type TelegramStatus = {
  configured: boolean
  mode: string
  message: string
  envVars?: {
    botToken: string
    driversGroupId: string
  }
}

export function TelegramStatusBanner() {
  const [status, setStatus] = useState<TelegramStatus | null>(null)

  useEffect(() => {
    fetch("/api/telegram-status")
      .then((res) => res.json())
      .then((data) => setStatus(data))
      .catch((error) => console.error("[v0] Error fetching Telegram status:", error))
  }, [])

  if (!status) return null

  return (
    <Alert variant={status.configured ? "default" : "destructive"} className="mb-6">
      {status.configured ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
      <AlertTitle className="font-bold">
        {status.configured ? "Telegram Conectado" : "Modo Demo - Telegram No Configurado"}
      </AlertTitle>
      <AlertDescription>
        <p className="mb-2">{status.message}</p>
        {status.envVars && (
          <div className="text-sm space-y-1 mt-2 font-mono">
            <p>• TELEGRAM_BOT_TOKEN: {status.envVars.botToken}</p>
            <p>• TELEGRAM_DRIVERS_GROUP_ID: {status.envVars.driversGroupId}</p>
          </div>
        )}
      </AlertDescription>
    </Alert>
  )
}
