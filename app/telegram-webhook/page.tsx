import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Code } from "lucide-react"

// ====================================================================
// INSTRUCCIONES PARA CONFIGURAR BOT DE TELEGRAM
// Esta página explica cómo conectar el bot de Telegram
// ====================================================================

export default function TelegramWebhookDocs() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-blue-600 mb-8 text-center">Configuración del Bot de Telegram</h1>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="w-6 h-6" />
              Paso 1: Crear el Bot de Telegram
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ol className="list-decimal list-inside space-y-3">
              <li>
                Abre Telegram y busca <strong>@BotFather</strong>
              </li>
              <li>
                Envía el comando <code className="bg-gray-100 px-2 py-1 rounded">/newbot</code>
              </li>
              <li>
                Sigue las instrucciones y guarda el <strong>TOKEN</strong> que te da
              </li>
              <li>
                Ejemplo de token:{" "}
                <code className="bg-gray-100 px-2 py-1 rounded text-xs">123456789:ABCdefGHIjklMNOpqrsTUVwxyz</code>
              </li>
            </ol>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Paso 2: Crear Grupo de Conductores</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ol className="list-decimal list-inside space-y-3">
              <li>Crea un nuevo grupo en Telegram para los conductores</li>
              <li>Agrega tu bot al grupo (búscalo por su nombre)</li>
              <li>Hazlo administrador del grupo</li>
              <li>
                Para obtener el CHAT_ID del grupo:
                <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                  <li>Envía un mensaje al grupo</li>
                  <li>
                    Ve a:{" "}
                    <code className="bg-gray-100 px-2 py-1 rounded text-xs">
                      https://api.telegram.org/bot{"<TU_TOKEN>"}/getUpdates
                    </code>
                  </li>
                  <li>
                    Busca "chat":{"{"}"id": -100XXXXXXXXX{"}"}
                  </li>
                </ul>
              </li>
            </ol>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Paso 3: Código del Bot (Node.js)</CardTitle>
            <CardDescription>Copia este código en un archivo separado o servidor</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
              {`// bot-telegram.js
const TelegramBot = require('node-telegram-bot-api');

const TOKEN = 'TU_TOKEN_AQUI';
const DRIVERS_GROUP_ID = '-100XXXXXXXXX'; // ID del grupo
const API_URL = 'https://tudominio.vercel.app/api';

const bot = new TelegramBot(TOKEN, { polling: true });

// Escuchar nuevos pedidos desde tu API
// Puedes usar polling cada X segundos o webhooks
setInterval(async () => {
  try {
    const response = await fetch(
      \`\${API_URL}/rides/list?status=pending\`
    );
    const data = await response.json();
    
    if (data.rides && data.rides.length > 0) {
      for (const ride of data.rides) {
        // Verificar si ya fue notificado
        // Enviar mensaje al grupo
        const message = \`
🚗 *NUEVO PEDIDO DE VIAJE*

👤 Cliente: \${ride.user_name}
📱 Teléfono: \${ride.user_phone}
📍 Recogida: \${ride.pickup_location}
🎯 Destino: \${ride.destination}
👥 Pasajeros: \${ride.passenger_count}

ID: \${ride.id}
        \`;
        
        await bot.sendMessage(DRIVERS_GROUP_ID, message, {
          parse_mode: 'Markdown',
          reply_markup: {
            inline_keyboard: [[
              {
                text: '✅ Aceptar Viaje',
                callback_data: \`accept_\${ride.id}\`
              }
            ]]
          }
        });
      }
    }
  } catch (error) {
    console.error('Error:', error);
  }
}, 5000); // Cada 5 segundos

// Manejar clicks en botones
bot.on('callback_query', async (query) => {
  const { data, from, message } = query;
  
  if (data.startsWith('accept_')) {
    const rideId = data.replace('accept_', '');
    
    try {
      // Llamar a tu API para aceptar el viaje
      const response = await fetch(\`\${API_URL}/rides/accept\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ride_id: rideId,
          driver_telegram_id: from.id.toString(),
          driver_name: from.first_name + ' ' + (from.last_name || '')
        })
      });
      
      const result = await response.json();
      
      if (result.success) {
        await bot.answerCallbackQuery(query.id, {
          text: '✅ Viaje aceptado exitosamente!'
        });
        
        // Editar el mensaje original
        await bot.editMessageText(
          message.text + \`\\n\\n✅ ACEPTADO por \${from.first_name}\`,
          {
            chat_id: message.chat.id,
            message_id: message.message_id
          }
        );
      } else {
        await bot.answerCallbackQuery(query.id, {
          text: '❌ ' + result.error,
          show_alert: true
        });
      }
    } catch (error) {
      await bot.answerCallbackQuery(query.id, {
        text: '❌ Error al aceptar el viaje',
        show_alert: true
      });
    }
  }
});

console.log('Bot de Telegram iniciado...');`}
            </pre>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Paso 4: Ejecutar el Bot</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-medium mb-2">Opción A: Localmente</p>
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg">
                {`npm install node-telegram-bot-api
node bot-telegram.js`}
              </pre>
            </div>

            <div>
              <p className="font-medium mb-2">Opción B: En un servidor (Railway, Heroku, etc.)</p>
              <p className="text-sm text-gray-600">Sube el código a un servidor que pueda ejecutar Node.js 24/7</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
