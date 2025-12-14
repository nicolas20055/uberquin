# UberQuin - Sistema de Transporte Integrado WhatsApp-Telegram

Sistema de transporte que conecta pasajeros (WhatsApp) con conductores (Telegram) usando una integración automatizada en tiempo real.

## 🎯 Concepto del Negocio

**USUARIOS → WHATSAPP → SISTEMA → TELEGRAM → CONDUCTORES**

### Flujo Completo:
1. **Pasajero** solicita viaje por WhatsApp (formulario web)
2. **Sistema** guarda pedido en base de datos (Supabase)
3. **Bot de Telegram** envía notificación al grupo de conductores
4. **Conductor** acepta el pedido desde Telegram (botón inline)
5. **Sistema** notifica al pasajero por WhatsApp con datos del conductor
6. **Viaje** se realiza y se paga según taxímetro

## 🏗️ Arquitectura Técnica

### Stack Tecnológico:
- **Frontend:** Next.js 16 + React 19 + TypeScript
- **Estilos:** Tailwind CSS v4 + shadcn/ui
- **Base de Datos:** Supabase (PostgreSQL)
- **Integraciones:** 
  - Telegram Bot API (node-telegram-bot-api)
  - WhatsApp Business API (futuro)
- **Despliegue:** Vercel

### Estructura del Proyecto:

\`\`\`
uberquin/
├── app/
│   ├── api/                          # API Routes
│   │   └── rides/
│   │       ├── create/route.ts       # Crear pedido desde WhatsApp
│   │       ├── accept/route.ts       # Aceptar pedido desde Telegram
│   │       ├── list/route.ts         # Listar todos los pedidos
│   │       └── update-status/route.ts # Actualizar estado del viaje
│   ├── request-ride/page.tsx         # Formulario para solicitar viaje
│   ├── admin/
│   │   └── dashboard/page.tsx        # Panel de administración
│   ├── telegram-webhook/page.tsx     # Documentación del bot
│   └── page.tsx                      # Landing page
├── components/
│   ├── hero.tsx                      # Hero con explicación integración
│   ├── how-it-works.tsx              # Proceso de 4 pasos
│   ├── integration-diagram.tsx       # Diagrama visual del sistema
│   └── faq.tsx                       # Preguntas frecuentes
├── lib/
│   └── supabase/
│       ├── client.ts                 # Cliente Supabase (navegador)
│       └── server.ts                 # Cliente Supabase (servidor)
└── scripts/
    └── 001_create_rides_table.sql    # Schema de base de datos
\`\`\`

## 💾 Base de Datos

### Tabla: `rides`

\`\`\`sql
CREATE TABLE rides (
  id UUID PRIMARY KEY,
  created_at TIMESTAMP,
  
  -- Datos del usuario (desde WhatsApp)
  user_phone TEXT NOT NULL,
  user_name TEXT NOT NULL,
  pickup_location TEXT NOT NULL,
  destination TEXT NOT NULL,
  passenger_count INTEGER,
  notes TEXT,
  
  -- Estado del pedido
  status TEXT CHECK (status IN ('pending', 'accepted', 'in_progress', 'completed', 'cancelled')),
  
  -- Datos del conductor (desde Telegram)
  driver_telegram_id TEXT,
  driver_name TEXT,
  accepted_at TIMESTAMP,
  estimated_price DECIMAL
);
\`\`\`

### Estados del Viaje:
- `pending` - Pedido creado, esperando conductor
- `accepted` - Conductor aceptó, va en camino
- `in_progress` - Viaje en curso
- `completed` - Viaje finalizado
- `cancelled` - Viaje cancelado

## 🔌 APIs Implementadas

### 1. POST /api/rides/create
**Descripción:** Crea un nuevo pedido desde WhatsApp

**Body:**
\`\`\`json
{
  "user_phone": "+573001234567",
  "user_name": "Juan Pérez",
  "pickup_location": "Calle 50 #25-30",
  "destination": "Aeropuerto",
  "passenger_count": 2,
  "notes": "Tengo equipaje grande"
}
\`\`\`

**Proceso:**
1. Valida datos
2. Guarda en base de datos
3. Llama a `notifyTelegramDrivers()` para enviar al grupo
4. Retorna confirmación

### 2. POST /api/rides/accept
**Descripción:** Conductor acepta pedido desde Telegram

**Body:**
\`\`\`json
{
  "ride_id": "uuid-del-pedido",
  "driver_telegram_id": "123456789",
  "driver_name": "Carlos Rodríguez"
}
\`\`\`

**Proceso:**
1. Verifica que el pedido existe y está pendiente
2. Asigna conductor al pedido
3. Cambia estado a "accepted"
4. Llama a `notifyUserOnWhatsApp()` para confirmar al usuario
5. Retorna confirmación

### 3. GET /api/rides/list?status=pending
**Descripción:** Lista pedidos por estado

**Parámetros:**
- `status` (opcional): pending, accepted, completed
- `limit` (opcional): número de resultados (default: 50)

### 4. POST /api/rides/update-status
**Descripción:** Actualiza estado del viaje

**Body:**
\`\`\`json
{
  "ride_id": "uuid-del-pedido",
  "status": "in_progress"
}
\`\`\`

## 🤖 Bot de Telegram

### Configuración Requerida:

1. **Crear Bot con BotFather:**
   - Buscar @BotFather en Telegram
   - Enviar `/newbot`
   - Guardar el TOKEN

2. **Crear Grupo de Conductores:**
   - Crear grupo en Telegram
   - Agregar el bot como administrador
   - Obtener CHAT_ID del grupo

3. **Variables de Entorno:**
   \`\`\`env
   TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz
   TELEGRAM_DRIVERS_GROUP_ID=-100XXXXXXXXX
   \`\`\`

### Funcionalidad del Bot:

**Polling de Nuevos Pedidos:**
\`\`\`javascript
// Cada 5 segundos verifica pedidos pendientes
setInterval(async () => {
  const response = await fetch('https://tudominio.com/api/rides/list?status=pending')
  const { rides } = await response.json()
  
  for (const ride of rides) {
    // Enviar mensaje al grupo con botón inline
    await bot.sendMessage(DRIVERS_GROUP_ID, formatRideMessage(ride), {
      reply_markup: {
        inline_keyboard: [[
          { text: '✅ Aceptar Viaje', callback_data: `accept_${ride.id}` }
        ]]
      }
    })
  }
}, 5000)
\`\`\`

**Manejo de Clicks en Botones:**
\`\`\`javascript
bot.on('callback_query', async (query) => {
  const rideId = query.data.replace('accept_', '')
  
  // Llamar API para aceptar pedido
  await fetch('https://tudominio.com/api/rides/accept', {
    method: 'POST',
    body: JSON.stringify({
      ride_id: rideId,
      driver_telegram_id: query.from.id,
      driver_name: query.from.first_name
    })
  })
})
\`\`\`

## 📱 Integración WhatsApp (Futuro)

Actualmente usando formulario web. Para WhatsApp Business API:

1. **Webhook para recibir mensajes**
2. **Parser de mensajes naturales** (ej: "Necesito ir de Centro a Aeropuerto")
3. **Respuestas automáticas** cuando conductor acepta
4. **Envío de ubicación** en tiempo real

## 🚀 Despliegue

### 1. Configurar Supabase:
\`\`\`bash
# Ya está conectado, solo ejecuta el script SQL
# Ve a /scripts/001_create_rides_table.sql en el proyecto
\`\`\`

### 2. Configurar Variables de Entorno:
Todas las variables de Supabase ya están configuradas. Agrega:
\`\`\`env
TELEGRAM_BOT_TOKEN=tu_token_aqui
TELEGRAM_DRIVERS_GROUP_ID=-100XXXXXXXXX
\`\`\`

### 3. Desplegar en Vercel:
\`\`\`bash
# Automático desde GitHub o:
vercel --prod
\`\`\`

### 4. Ejecutar Bot de Telegram:
\`\`\`bash
# Opción A: Localmente
node bot-telegram.js

# Opción B: En servidor (Railway, Heroku, etc.)
# Subir bot-telegram.js a servidor con Node.js
\`\`\`

## 🔐 Seguridad Implementada

- **Row Level Security (RLS)** en Supabase
- **Validación de datos** en todas las APIs
- **Protección contra race conditions** en aceptación de pedidos
- **Rate limiting** (implementar en producción)
- **Logs de auditoría** en todas las operaciones

## 📊 Panel de Administración

Ubicación: `/admin/dashboard`

**Características:**
- Vista en tiempo real de todos los pedidos
- Filtros por estado (pendiente, aceptado, completado)
- Estadísticas: total viajes, pendientes, aceptados
- Actualización automática cada 10 segundos
- Información detallada de cada viaje

## 🎨 Páginas Implementadas

1. **Landing Page (`/`)** - Página principal con toda la información
2. **Solicitar Viaje (`/request-ride`)** - Formulario para pasajeros
3. **Admin Dashboard (`/admin/dashboard`)** - Monitoreo en tiempo real
4. **Docs Telegram (`/telegram-webhook`)** - Guía de configuración del bot

## 📝 Próximos Pasos para Intercambiar el Flujo

Si quieres cambiar para que **los pasajeros soliciten por Telegram** y **los conductores reciban en WhatsApp**:

### Cambios Necesarios:

1. **API `/api/rides/create`:**
   - Cambiar `notifyTelegramDrivers()` por `notifyWhatsAppDrivers()`
   - Bot de Telegram escucha mensajes de usuarios en grupo
   - Parser para extraer origen/destino del mensaje

2. **Componentes Frontend:**
   - Hero: invertir textos (Telegram para usuarios, WhatsApp para conductores)
   - HowItWorks: actualizar pasos
   - FAQ: actualizar preguntas

3. **Bot de Telegram:**
   - En lugar de enviar notificaciones, RECIBIR mensajes
   - Procesar con NLP básico o formato estructurado
   - Crear pedido vía API

4. **WhatsApp Business:**
   - Implementar webhook para enviar mensajes a conductores
   - Recibir confirmación de aceptación

La arquitectura está diseñada para ser flexible. Solo cambia los endpoints de notificación y la dirección del flujo de datos.

## 🆘 Soporte

Para configuración del bot de Telegram, revisa:
`/telegram-webhook` en la aplicación web.

---

**Desarrollado con ❤️ para UberQuin**
