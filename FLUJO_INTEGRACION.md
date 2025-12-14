# 📋 Documentación Detallada: Flujo de Integración WhatsApp-Telegram

## 🎯 Resumen Ejecutivo

Este documento explica **EXACTAMENTE** cómo funciona el sistema de integración entre WhatsApp y Telegram en UberQuin.

### Flujo Actual Implementado:
\`\`\`
PASAJERO (WhatsApp/Web) → SISTEMA (Next.js + Supabase) → CONDUCTORES (Telegram)
\`\`\`

---

## 📞 PARTE 1: Pasajero Solicita Viaje (WhatsApp)

### Opciones de Solicitud:

#### Opción A: Formulario Web (IMPLEMENTADO)
**URL:** `https://uberquin.vercel.app/request-ride`

**Paso a paso:**
1. Usuario abre el enlace desde WhatsApp o navegador
2. Llena formulario con:
   - Nombre completo
   - Teléfono (WhatsApp)
   - Punto de recogida
   - Destino
   - Número de pasajeros
   - Notas opcionales

3. Presiona "Solicitar Viaje Ahora"

4. **Frontend ejecuta:**
\`\`\`typescript
const response = await fetch('/api/rides/create', {
  method: 'POST',
  body: JSON.stringify({
    user_name: "Juan Pérez",
    user_phone: "+573001234567",
    pickup_location: "Centro Comercial",
    destination: "Aeropuerto",
    passenger_count: 2
  })
})
\`\`\`

#### Opción B: WhatsApp Business API (FUTURO)
1. Usuario envía mensaje al WhatsApp de UberQuin
2. Bot procesa mensaje automáticamente
3. Extrae origen, destino y detalles
4. Crea pedido automáticamente

---

## 💾 PARTE 2: Sistema Procesa y Guarda

### API: POST /api/rides/create

**Archivo:** `app/api/rides/create/route.ts`

**Qué hace:**

\`\`\`typescript
export async function POST(request: NextRequest) {
  // 1. RECIBE datos del formulario
  const body = await request.json()
  
  // 2. VALIDA que estén completos
  if (!user_phone || !user_name || !pickup_location || !destination) {
    return error
  }
  
  // 3. GUARDA en Supabase
  const { data: ride } = await supabase
    .from("rides")
    .insert({
      user_phone,
      user_name,
      pickup_location,
      destination,
      status: "pending", // ← Estado inicial
    })
    .select()
    .single()
  
  // 4. NOTIFICA a conductores en Telegram
  await notifyTelegramDrivers(ride)
  
  // 5. RESPONDE al usuario
  return { success: true, message: "Pedido creado" }
}
\`\`\`

**Registro en Base de Datos:**
\`\`\`sql
INSERT INTO rides (
  id,                    -- UUID auto-generado
  user_phone,           -- "+573001234567"
  user_name,            -- "Juan Pérez"
  pickup_location,      -- "Centro Comercial"
  destination,          -- "Aeropuerto"
  passenger_count,      -- 2
  status,               -- "pending"
  created_at            -- timestamp actual
)
\`\`\`

---

## 🤖 PARTE 3: Bot de Telegram Notifica a Conductores

### Función: notifyTelegramDrivers()

**En el código actual (placeholder):**
\`\`\`typescript
async function notifyTelegramDrivers(ride: any) {
  console.log("[v0] Notificando a conductores:", ride)
  // TODO: Aquí se conecta con bot de Telegram
}
\`\`\`

**Implementación Real del Bot (archivo separado):**

**Archivo:** `bot-telegram.js` (ejecutar en servidor aparte)

\`\`\`javascript
const TelegramBot = require('node-telegram-bot-api');

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const DRIVERS_GROUP_ID = process.env.TELEGRAM_DRIVERS_GROUP_ID;
const API_URL = 'https://uberquin.vercel.app/api';

const bot = new TelegramBot(TOKEN, { polling: true });

// POLLING: Revisa pedidos nuevos cada 5 segundos
setInterval(async () => {
  const response = await fetch(`${API_URL}/rides/list?status=pending`);
  const { rides } = await response.json();
  
  for (const ride of rides) {
    // ENVIAR mensaje al grupo de conductores
    const message = `
🚗 *NUEVO PEDIDO*

👤 Cliente: ${ride.user_name}
📱 Teléfono: ${ride.user_phone}
📍 Origen: ${ride.pickup_location}
🎯 Destino: ${ride.destination}
👥 Pasajeros: ${ride.passenger_count}

ID: ${ride.id}
    `;
    
    // BOTÓN para aceptar
    await bot.sendMessage(DRIVERS_GROUP_ID, message, {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [[
          {
            text: '✅ Aceptar Viaje',
            callback_data: `accept_${ride.id}` // ← Importante
          }
        ]]
      }
    });
  }
}, 5000); // ← Cada 5 segundos
\`\`\`

**Lo que ven los conductores en Telegram:**
\`\`\`
🤖 Bot UberQuin
🚗 NUEVO PEDIDO

👤 Cliente: Juan Pérez
📱 Teléfono: +573001234567
📍 Origen: Centro Comercial
🎯 Destino: Aeropuerto
👥 Pasajeros: 2

ID: abc-123-def

[✅ Aceptar Viaje]  ← Botón clickeable
\`\`\`

---

## ✅ PARTE 4: Conductor Acepta Pedido

### Click en Botón de Telegram

**Bot escucha el click:**
\`\`\`javascript
bot.on('callback_query', async (query) => {
  const { data, from } = query;
  
  // data = "accept_abc-123-def"
  const rideId = data.replace('accept_', ''); // ← Extrae ID
  
  // LLAMAR a API para aceptar
  const response = await fetch(`${API_URL}/rides/accept`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ride_id: rideId,
      driver_telegram_id: from.id.toString(),      // ID de Telegram
      driver_name: from.first_name + ' ' + from.last_name
    })
  });
  
  const result = await response.json();
  
  if (result.success) {
    // CONFIRMAR al conductor
    await bot.answerCallbackQuery(query.id, {
      text: '✅ Viaje aceptado!'
    });
    
    // EDITAR mensaje original
    await bot.editMessageText(
      message.text + `\n\n✅ ACEPTADO por ${from.first_name}`,
      {
        chat_id: message.chat.id,
        message_id: message.message_id
      }
    );
  }
});
\`\`\`

### API: POST /api/rides/accept

**Archivo:** `app/api/rides/accept/route.ts`

**Qué hace:**
\`\`\`typescript
export async function POST(request: NextRequest) {
  const { ride_id, driver_telegram_id, driver_name } = await request.json()
  
  // 1. VERIFICAR que el pedido existe y está disponible
  const { data: ride } = await supabase
    .from("rides")
    .select("*")
    .eq("id", ride_id)
    .single()
  
  if (ride.status !== "pending") {
    return { error: "Ya fue aceptado por otro conductor" }
  }
  
  // 2. ASIGNAR conductor al pedido
  const { data: updatedRide } = await supabase
    .from("rides")
    .update({
      driver_telegram_id,
      driver_name,
      status: "accepted",  // ← Cambia estado
      accepted_at: new Date().toISOString()
    })
    .eq("id", ride_id)
    .eq("status", "pending")  // ← Doble verificación
    .select()
    .single()
  
  // 3. NOTIFICAR al usuario por WhatsApp
  await notifyUserOnWhatsApp(updatedRide)
  
  return { success: true, ride: updatedRide }
}
\`\`\`

---

## 📲 PARTE 5: Usuario Recibe Confirmación

### Función: notifyUserOnWhatsApp()

**En el código actual (placeholder):**
\`\`\`typescript
async function notifyUserOnWhatsApp(ride: any) {
  console.log("[v0] Notificando al usuario:", {
    user_phone: ride.user_phone,
    driver_name: ride.driver_name
  })
  // TODO: Integrar con WhatsApp Business API
}
\`\`\`

**Implementación Real (WhatsApp Business API):**
\`\`\`typescript
async function notifyUserOnWhatsApp(ride: any) {
  const message = `
✅ *¡Tu viaje ha sido aceptado!*

🚗 Conductor: ${ride.driver_name}
📍 Te recogerá en: ${ride.pickup_location}
🎯 Destino: ${ride.destination}

El conductor te contactará en breve. ¡Buen viaje!
  `;
  
  await whatsappAPI.sendMessage({
    to: ride.user_phone,
    type: 'text',
    text: { body: message }
  });
}
\`\`\`

---

## 🔄 Estados del Viaje Completo

\`\`\`
pending → accepted → in_progress → completed
\`\`\`

### 1. pending
- Pedido creado
- Esperando conductor
- Visible para todos los conductores en Telegram

### 2. accepted
- Conductor aceptó
- Usuario notificado por WhatsApp
- Ya no visible para otros conductores

### 3. in_progress
- Conductor recogió al pasajero
- Viaje en curso
- (Se puede actualizar con /api/rides/update-status)

### 4. completed
- Viaje finalizado
- Pago realizado
- Registro guardado para historial

---

## 🔁 Para Intercambiar el Flujo (Telegram → WhatsApp)

Si quieres que **pasajeros usen Telegram** y **conductores WhatsApp**:

### Cambios en el Bot de Telegram:
\`\`\`javascript
// ESCUCHAR mensajes de usuarios en el grupo
bot.on('message', async (msg) => {
  if (msg.chat.id === PASSENGERS_GROUP_ID) {
    // Parsear mensaje
    const text = msg.text;
    // Ej: "Necesito ir de Centro a Aeropuerto, somos 2"
    
    // Extraer datos (puedes usar regex o NLP)
    const origin = extractOrigin(text);
    const destination = extractDestination(text);
    
    // Crear pedido
    await fetch(`${API_URL}/rides/create`, {
      method: 'POST',
      body: JSON.stringify({
        user_name: msg.from.first_name,
        user_telegram_id: msg.from.id,
        pickup_location: origin,
        destination: destination,
        passenger_count: extractPassengerCount(text)
      })
    });
  }
});
\`\`\`

### Cambios en notifyWhatsAppDrivers():
\`\`\`typescript
async function notifyWhatsAppDrivers(ride: any) {
  // Enviar mensaje a grupo de conductores en WhatsApp
  // o mensajes individuales a conductores disponibles
}
\`\`\`

---

## 🎬 Diagrama Visual Final

\`\`\`
┌─────────────┐
│   PASAJERO  │
│  (WhatsApp) │
└──────┬──────┘
       │
       │ 1. Llena formulario
       │    /request-ride
       ▼
┌─────────────────────┐
│   NEXT.JS APP       │
│  /api/rides/create  │
└──────┬──────────────┘
       │
       │ 2. Guarda en DB
       │    status: pending
       ▼
┌─────────────────────┐
│   SUPABASE DB       │
│   Tabla: rides      │
└──────┬──────────────┘
       │
       │ 3. Bot detecta pedido
       │    (polling cada 5s)
       ▼
┌─────────────────────┐
│  TELEGRAM BOT       │
│  Grupo Conductores  │
└──────┬──────────────┘
       │
       │ 4. Muestra botón
       │    [✅ Aceptar]
       ▼
┌─────────────────────┐
│   CONDUCTOR         │
│   Click en botón    │
└──────┬──────────────┘
       │
       │ 5. Llama API
       │    /api/rides/accept
       ▼
┌─────────────────────┐
│   NEXT.JS APP       │
│  Actualiza estado   │
└──────┬──────────────┘
       │
       │ 6. Notifica usuario
       │    via WhatsApp
       ▼
┌─────────────────────┐
│   PASAJERO          │
│  Recibe confirmación│
└─────────────────────┘
\`\`\`

---

## ✨ Conclusión

Este sistema funciona como un **puente bidireccional** entre dos plataformas de mensajería, usando:
- **Base de datos** como fuente única de verdad
- **APIs REST** para comunicación entre componentes
- **Bot de Telegram** para interacción con conductores
- **WhatsApp** (futuro) para notificaciones a usuarios

La arquitectura es **modular y escalable**, permitiendo intercambiar fácilmente la dirección del flujo según necesidades del negocio.
