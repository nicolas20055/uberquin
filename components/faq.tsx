"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿Cómo solicito un servicio?",
    answer:
      'Haz clic en "Solicitar Viaje por WhatsApp" en nuestra página principal. Llena el formulario con tu origen, destino y número de pasajeros. Tu pedido se enviará automáticamente a los conductores en Telegram y recibirás confirmación por WhatsApp cuando un conductor lo acepte.',
  },
  {
    question: "¿Cómo funciona la integración WhatsApp-Telegram?",
    answer:
      "Cuando solicitas un viaje por WhatsApp (o nuestro formulario web), nuestro sistema guarda tu pedido en la base de datos y lo envía automáticamente al grupo de conductores en Telegram. Los conductores ven tu solicitud y pueden aceptarla con un solo clic. Una vez aceptado, recibes notificación por WhatsApp con los datos del conductor.",
  },
  {
    question: "¿Por qué los conductores están en Telegram y no en WhatsApp?",
    answer:
      "Telegram permite a los conductores gestionar múltiples pedidos de forma eficiente con bots automáticos, botones de acción rápida y mejor organización de grupos. Además, protege mejor la privacidad de los conductores. Los pasajeros reciben todo por WhatsApp, la app que ya usan.",
  },
  {
    question: "¿Cómo se calcula el precio?",
    answer:
      "El precio se calcula automáticamente mediante el taxímetro digital o App del conductor. La tarifa incluye: base de $4,500 + $1,200 por kilómetro + $400 por minuto de espera. No hay negociación: pagas lo que marca el sistema al finalizar el viaje.",
  },
  {
    question: "¿Cuánto tiempo tarda en aceptarse mi pedido?",
    answer:
      "Normalmente un conductor acepta tu pedido en menos de 2 minutos. El sistema envía notificaciones instantáneas a todos los conductores disponibles en Telegram. En horas pico podrías recibir respuesta incluso en segundos.",
  },
  {
    question: "¿Es seguro? ¿Mis datos están protegidos?",
    answer:
      "Sí, totalmente seguro. Tu información personal (nombre, teléfono, dirección) solo la ven los conductores verificados cuando aceptan tu viaje. Usamos una base de datos segura (Supabase) con encriptación y protección de datos. Los conductores están verificados y registrados en nuestro sistema.",
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer:
      "Aceptamos efectivo, transferencia bancaria (Nequi, Daviplata, Bancolombia) y pagos por código QR. El conductor te indicará las opciones disponibles al finalizar el viaje.",
  },
  {
    question: "¿Hay servicio en horarios nocturnos?",
    answer:
      "Sí, tenemos servicio 24/7 todos los días del año. Siempre hay conductores disponibles monitoreando el sistema, aunque en horas de la madrugada pueden tomar un poco más de tiempo en responder.",
  },
  {
    question: "¿Puedo cancelar un pedido?",
    answer:
      "Sí, puedes cancelar antes de que un conductor lo acepte. Una vez aceptado, debes contactar directamente al conductor por WhatsApp para coordinar la cancelación. Si cancelas repetidamente después de la aceptación, tu cuenta podría ser suspendida temporalmente.",
  },
  {
    question: "¿Qué hago si tengo un problema durante el viaje?",
    answer:
      "Contáctanos inmediatamente por WhatsApp al número de soporte que aparece en la confirmación de tu viaje. También puedes ir al panel de administración en la web. Tenemos un equipo monitoreando todos los viajes en tiempo real.",
  },
  {
    question: "¿Cómo me convierto en conductor?",
    answer:
      "Haz clic en 'Soy Conductor (Telegram)' en nuestra página. Te unirás al grupo de conductores donde recibirás instrucciones para el registro. Necesitas: licencia de conducción vigente, SOAT al día, certificado de antecedentes y un smartphone con Telegram instalado.",
  },
  {
    question: "¿Cuánto cobran de comisión a los conductores?",
    answer:
      "Cobramos una comisión del 8% por viaje completado, una de las más bajas del mercado. Esto permite que los conductores ganen más y puedan ofrecer un mejor servicio. Sin cobros ocultos ni tarifas de activación.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-balance">
              Preguntas <span className="text-primary">frecuentes</span>
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Todo lo que necesitas saber sobre cómo funciona UberQuin
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-2xl px-6 data-[state=open]:shadow-lg transition-all"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-semibold pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
