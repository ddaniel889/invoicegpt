const whatsappAgent = {
  // descripción clara de por qué usar WhatsApp (no oficial) en FacturaGPT
  overview: `La integración con WhatsApp mediante librerías no oficiales (whatsapp-web.js, Baileys, Puppeteer)
  permite leer y enviar mensajes, gestionar grupos/contactos y disparar automatizaciones en FacturaGPT
  (tickets, avisos, aprobaciones, pruebas de entrega). Requiere emparejar por QR y mantener la sesión.
  Úsalo con buenas prácticas de estabilidad y cumplimiento.`,

  // settings de automate de FacturaGPT — mismo esquema estándar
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

  // pasos de conexión/autenticación (QR + sesión + robustez)
  auther: [
    "Elige librería: whatsapp-web.js o Baileys (Node LTS recomendado). Prepara contenedor o servicio con Puppeteer/Chromium si aplica.",
    "Empareja la cuenta escaneando el QR (multi-device activo). Usa almacenamiento persistente: LocalAuth (whatsapp-web.js) o useMultiFileAuthState (Baileys).",
    "Protege la sesión: cifra el directorio/archivos de estado. Variables sugeridas: WPP_SESSION_PATH, WPP_DATA_DIR, SESSION_ENC_KEY.",
    "Configura eventos: onReady/onConnectionUpdate/onMessage/onMessageDeleted/onGroupsUpsert; implementa auto-reconexión y backoff.",
    "Webhooks/bridges: reenvía eventos entrantes a WEBHOOK_PUBLIC_URL con firma (HMAC). Variables: WEBHOOK_PUBLIC_URL, WEBHOOK_SECRET.",
    "Gestión de multimedia: habilita descarga de media y límites de tamaño. Variables: MEDIA_DIR, MAX_MEDIA_MB, IMAGE_THUMB.",
    "Rate limiting y antibucle: throttling por número, idempotencia por messageId + from, y filtros por palabras clave.",
    "Opciones de Puppeteer: headless, args no-sandbox si el entorno lo requiere, user-agent estable. Variables: PUPPETEER_HEADLESS, PUPPETEER_ARGS.",
    "Multi-sesión: un directorio por línea/número (WPP_SESSION_PATH=/data/sessions/<numero>) y aislamiento de recursos.",
    "Observabilidad: logs estructurados, métricas de entrega/lectura, healthchecks y alertas de desconexión."
  ],

  // ayudas/FAQ que el chat del agente puede resolver
  helper: [
    "Leer mensajes entrantes en tiempo real (privados y grupos) y extraer metadatos (from, timestamp, tipo).",
    "Enviar textos, imágenes, documentos (PDF/XML), audio y ubicaciones desde rutas o buffers.",
    "Crear respuestas automáticas por palabras clave (menús, ayuda, estado de pedido).",
    "Marcar mensajes como leídos, reaccionar y responder en hilo citando el mensaje.",
    "Listar grupos y participantes, detectar si el mensaje viene de grupo o chat privado.",
    "Exportar historiales (resumen/CSV) para auditoría o analítica ligera.",
    "Conectar con CRM/ERP: crear/actualizar tickets, pedidos o incidencias desde palabras clave.",
    "Buenas prácticas: normalizar números a E.164, evitar spam, aplicar ventanas horarias y consentimientos."
  ],

  // ideas listas para activar como automatizaciones (id, title, description)
  suggestions: [
    {
      id: "wh-invoices-intake",
      title: "📥 Ingreso de facturas por WhatsApp",
      description: "Detecta mensajes con adjuntos PDF/XML y los guarda en FacturaGPT/Drive con metadatos."
    },
    {
      id: "wh-order-status",
      title: "🧾 Estado de pedido por palabra clave",
      description: "Responde 'estado 1234' con la situación del pedido desde tus tablas."
    },
    {
      id: "wh-after-hours-auto-reply",
      title: "🌙 Mensaje fuera de horario",
      description: "Contesta automáticamente fuera de horario con instrucciones y horario de atención."
    },
    {
      id: "wh-vip-alerts",
      title: "⭐ Alertas VIP al equipo",
      description: "Si escribe un cliente VIP, notifica a un canal interno y prioriza su atención."
    },
    {
      id: "wh-approvals",
      title: "✅ Aprobaciones rápidas",
      description: "Aprueba/rechaza facturas o pedidos respondiendo 'aprobar #ID' o 'rechazar #ID'."
    },
    {
      id: "wh-pod-confirmation",
      title: "📦 Prueba de entrega (POD)",
      description: "Recibe foto/ubicación como evidencia y la asocia al pedido correspondiente."
    },
    {
      id: "wh-supplier-updates",
      title: "🤝 Actualizaciones de proveedores",
      description: "Clasifica mensajes de proveedores y actualiza ETA/estado de compra."
    },
    {
      id: "wh-fraud-alerts",
      title: "🚨 Alertas de fraude",
      description: "Detecta patrones sospechosos y avisa a seguridad/finanzas."
    },
    {
      id: "wh-returns-rma",
      title: "↩️ Devoluciones y RMA",
      description: "Genera un caso de devolución cuando el cliente envía 'devolución' + número."
    },
    {
      id: "wh-payment-reminders",
      title: "⏰ Recordatorios de pago",
      description: "Envía recordatorios programados con resumen y enlace de pago."
    },
    {
      id: "wh-hr-candidates",
      title: "👔 Candidaturas por WhatsApp",
      description: "Clasifica CVs recibidos y crea registros en RRHH."
    },
    {
      id: "wh-support-routing",
      title: "🎫 Enrutado de soporte",
      description: "Deriva mensajes a soporte/ventas según palabras clave o grupo de origen."
    },
    {
      id: "wh-ops-alerts",
      title: "🛠️ Alertas operativas",
      description: "Si llega 'error' o 'incidencia', abre ticket y notifica al on-call."
    },
    {
      id: "wh-contracts-capture",
      title: "📜 Captura de contratos",
      description: "Extrae documentos enviados y los deposita en la carpeta legal con etiquetas."
    },
    {
      id: "wh-survey-csat",
      title: "📝 Encuesta CSAT",
      description: "Tras cierre de caso, pide valoración 1–5 y agrega el resultado al dashboard."
    },
    {
      id: "wh-broadcast-internal",
      title: "📣 Comunicaciones internas",
      description: "Difunde avisos al personal (guardias, cambios de turno, urgencias)."
    },
    {
      id: "wh-inventory-check",
      title: "📉 Consulta de stock",
      description: "Responde 'stock SKU' con unidades disponibles y próxima reposición."
    },
    {
      id: "wh-appointments",
      title: "📅 Confirmación de citas",
      description: "Confirma/reprograma citas con 'confirmar 10:30' o 'mover 12:00'."
    },
    {
      id: "wh-marketing-optin",
      title: "🔔 Opt-in responsable",
      description: "Registra consentimiento y segmenta envíos informativos permitidos."
    },
    {
      id: "wh-exports",
      title: "🗃️ Exportación de chats",
      description: "Genera resúmenes diarios/semanales de actividad para auditoría."
    }
  ]
}

module.exports = {
  whatsappAgent
}
