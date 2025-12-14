// ====================================================================
// CONFIGURACIÓN DE TELEGRAM
// Detecta si está en modo DEMO o PRODUCCIÓN
// ====================================================================

export const TELEGRAM_CONFIG = {
  botToken: process.env.TELEGRAM_BOT_TOKEN || "",
  driversGroupId: process.env.TELEGRAM_DRIVERS_GROUP_ID || "",
  isDemoMode: !process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_DRIVERS_GROUP_ID,
}

export function isTelegramConfigured(): boolean {
  return !!TELEGRAM_CONFIG.botToken && !!TELEGRAM_CONFIG.driversGroupId
}

export function getTelegramStatus() {
  if (TELEGRAM_CONFIG.isDemoMode) {
    return {
      configured: false,
      mode: "DEMO",
      message:
        "Modo Demo: Las notificaciones a Telegram están desactivadas. Configura las variables de entorno para activar.",
    }
  }
  return {
    configured: true,
    mode: "PRODUCCIÓN",
    message: "Telegram configurado correctamente. Las notificaciones están activas.",
  }
}
