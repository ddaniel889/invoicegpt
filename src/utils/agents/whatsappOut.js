const whatsappOutAgent = {
  // descripción clara de por qué usar WhatsApp OUT en FacturaGPT
  overview: `WhatsApp OUT permite a FacturaGPT enviar mensajes automáticos (texto, media y plantillas)
  a clientes y equipos: confirmaciones, recordatorios, avisos de estado, campañas y flujos transaccionales.
  Puede operar vía librerías no oficiales (whatsapp-web.js/Baileys) con sesión por QR o con la Cloud API oficial
  de Meta (WABA) usando token y phone_number_id. Soporta programación, variables y trazabilidad.`,

  // settings de automate de FacturaGPT — mismo esquema estándar (nota: "remitentes" = números E.164 para WhatsApp)
  data: {
    "title": {
      "description": "cadena de texto describiendo el nombre de la automatización",
      "required": true,
      "type": "ejemplo.pdf"
    },
    "category": {
      "description": "tipo de categoria una de estas: armani | dior",
      "type": "string"
    },
    "remitentes": {
      "description": "un array [email@info.com | email@info.com]",
      "default": 0,
      "type": "0"
    },
    "asunto": {
      "description": "una cadena de texto",
      "type": "string"
    },
    "typeFile": {
      "description": "una cadena de texto",
      "type": "string"
    },
    "shippingDate": {
      "description": "una cadena de texto",
      "type": "[1 día, 2 días]"
    },
    "frequency": {
      "description": "una cadena de texto",
      "type": "[por defecto, 1 hora, 6 horas, 12 horas]"
    },
    "rulesAndFiles": {
      "description": "una cadena de texto",
      "type": "[tags]"
    },
    "variables": {
      "description": "una cadena de texto",
      "type": "[variables]"
    }
  },
  // pasos/variables de conexión para ENVÍO (OUT). Elige una de las dos rutas: Web (QR) o Cloud API (oficial).
  auther: [
    // Ruta A) Sesión por QR (no oficial)
    "A1) Elegir librería (whatsapp-web.js o Baileys) y levantar servicio con Node LTS.",
    "A2) Autenticarse escaneando el QR desde el móvil (multi-device activado). Persistir sesión en disco seguro.",
    "A3) Variables sugeridas: WPP_SESSION_PATH, WPP_DATA_DIR, SESSION_ENC_KEY, PUPPETEER_HEADLESS=true.",
    "A4) Estabilidad: auto-reconexión, backoff, healthchecks y límite de velocidad por número (rate limiting).",
    // Ruta B) Cloud API oficial de Meta (recomendada para producción)
    "B1) Configurar WhatsApp Business (WABA): obtener WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID y WABA_ID.",
    "B2) Endpoint base: https://graph.facebook.com/vXX.X/ . Autorización: Bearer ${WHATSAPP_ACCESS_TOKEN}.",
    "B3) Para plantillas (HSM): tener TEMPLATE_NAME y idioma aprobado (ej.: es_ES).",
    // Comunes
    "C1) Normalizar números E.164 (+34…), validar opt-in y respetar la ventana de 24h (si estás fuera, usar plantilla).",
    "C2) Multimedia: alojar archivos en URL accesible o subir a media API; límites de tamaño por tipo.",
    "C3) Auditoría: guardar wa_message_id, estado (sent/delivered/read/failed) y payload de respuesta.",
    "C4) Seguridad: cifrar secretos, rotar tokens y registrar accesos; nunca loggear PII sin enmascarar."
  ],

  // ayudas/FAQ que el chat del agente puede resolver
  helper: [
    "Enviar texto simple, imágenes, documentos (PDF/XML), audio o video a uno o varios destinatarios.",
    "Usar plantillas oficiales (HSM) con variables ({{nombre}}, {{importe}}, {{fecha}}) fuera de la ventana de 24h.",
    "Programar envíos (campañas, recordatorios) con reintentos y control de ritmo para no saturar.",
    "Enviar a grupos (si usas sesión QR) o difundir listas segmentadas (vía orquestador + Cloud API).",
    "Adjuntar ficheros desde /drive, firmar URLs o subir media a la librería/Cloud API antes del envío.",
    "Registrar recepción (delivered/read) y generar panel básico de métricas por campaña/plantilla.",
    "Buenas prácticas: consentimientos (opt-in), textos no intrusivos, horarios y baja (opt-out)."
  ],

  // ideas listas para activar como automatizaciones (id, title, description)
  suggestions: [
    {
      id: "wa-invoice-delivery",
      title: "📤 Envío de factura por WhatsApp",
      description: "Entrega de PDF/XML al cliente con saludo y enlace alternativo por si no puede abrir el adjunto."
    },
    {
      id: "wa-payment-reminder",
      title: "⏰ Recordatorio de pago",
      description: "Secuencia de 3 toques (–7, –1 y +3 días) usando plantilla con importe y vencimiento."
    },
    {
      id: "wa-order-status",
      title: "📦 Estado de pedido",
      description: "Notifica cambios ‘procesando/enviado/entregado’ con tracking y botón de soporte."
    },
    {
      id: "wa-appointment",
      title: "📅 Citas y confirmaciones",
      description: "Confirma/reprograma citas y envía recordatorio el día anterior con ubicación."
    },
    {
      id: "wa-onboarding",
      title: "👋 Onboarding de proveedor/cliente",
      description: "Bienvenida con checklist y documentos clave desde Drive."
    },
    {
      id: "wa-drip-campaign",
      title: "🌊 Drip marketing",
      description: "Cadena de mensajes programados post-registro (día 0/3/7) con valor educativo."
    },
    {
      id: "wa-abandoned-cart",
      title: "🛒 Carrito abandonado",
      description: "Reengancha con enlace directo al carrito y cupón limitado."
    },
    {
      id: "wa-otp",
      title: "🔐 Verificación OTP",
      description: "Envía códigos de un solo uso para validar operaciones o accesos."
    },
    {
      id: "wa-pod",
      title: "🧾 Comprobante de entrega (POD)",
      description: "Envía solicitud de foto/ubicación y cierra el pedido al recibir la evidencia."
    },
    {
      id: "wa-vip-alert",
      title: "⭐ Aviso a clientes VIP",
      description: "Mensajes preferentes con canal dedicado y prioridad de atención."
    },
    {
      id: "wa-service-incident",
      title: "🚨 Incidencia de servicio",
      description: "Al detectar caída/alerta, notifica al on-call y al grupo de operaciones."
    },
    {
      id: "wa-renewal",
      title: "🔁 Renovación/recurrencia",
      description: "Aviso de renovación de contrato/servicio con CTA de confirmación."
    },
    {
      id: "wa-nps",
      title: "📝 Encuesta NPS/CSAT",
      description: "Tras cerrar un ticket/pedido, solicita valoración y registra la respuesta."
    },
    {
      id: "wa-hr-communication",
      title: "👔 Comunicación interna RRHH",
      description: "Difunde convocatorias, turnos o novedades a grupos internos."
    },
    {
      id: "wa-legal-reminder",
      title: "⚖️ Cumplimiento legal",
      description: "Recordatorios de obligaciones/registros con documentación adjunta."
    },
    {
      id: "wa-billing-update",
      title: "💳 Actualización de datos de pago",
      description: "Plantilla segura con enlace a portal para actualizar tarjeta/IBAN."
    },
    {
      id: "wa-collection-soft",
      title: "🤝 Soft-collection",
      description: "Mensaje amable de cobro con opciones de pago y contacto directo."
    },
    {
      id: "wa-campaign-seasonal",
      title: "🎉 Campaña estacional",
      description: "Promoción segmentada con imagen y botón ‘Ver oferta’ (opt-in cumplido)."
    },
    {
      id: "wa-stock-alert",
      title: "📉 Alerta de stock",
      description: "Notifica al responsable cuando una referencia baja del umbral."
    },
    {
      id: "wa-report-share",
      title: "📊 Entrega de reportes",
      description: "Envía KPIs (PDF/imagen) al cierre del día/semana a stakeholders."
    }
  ]
}

module.exports = {
  whatsappOutAgent
}
