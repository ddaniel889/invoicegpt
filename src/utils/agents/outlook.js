const outlookAgent = {
  // descripción clara de por qué usar Outlook (Microsoft Graph) en FacturaGPT
  overview: `La integración con Outlook vía Microsoft Graph permite
  escanear el buzón (Inbox y carpetas), capturar adjuntos (PDF, XML, ZIP, etc.)
  y extraer variables clave para automatizaciones de FacturaGPT (proveedor, fechas,
  importes, estados). Además, habilita el envío transaccional con texto/HTML y adjuntos
  hacia clientes y proveedores, y la organización en OneDrive/SharePoint.`,

  // settings de automate de FacturaGPT — mismo esquema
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

  // pasos a seguir para obtener las claves de Outlook (Microsoft Graph)
  auther: [
    "En Azure Portal → App registrations, crea una aplicación y define si será single-tenant o multi-tenant. Toma nota de AZURE_TENANT_ID y AZURE_CLIENT_ID.",
    "Configura Redirect URI (Web o SPA). Para SPA usa Authorization Code con PKCE; para backend (confidential client) crea un Client Secret y guárdalo de forma segura (AZURE_CLIENT_SECRET).",
    "Concede permisos a Microsoft Graph: Mail.Read, Mail.ReadWrite, Mail.Send y offline_access para obtener refresh tokens. Si requieres acceso sin usuario, usa permisos de aplicación (requiere consentimiento de admin).",
    "Completa el flujo OAuth 2.0 (v2.0): envía al usuario a /oauth2/v2.0/authorize (con scope, code_challenge/state) y canjea el code en /oauth2/v2.0/token. Guarda ACCESS_TOKEN y REFRESH_TOKEN cifrados.",
    "Define variables de entorno recomendadas: MS_GRAPH_SCOPES, MS_GRAPH_REDIRECT_URI, MS_GRAPH_AUTH_URL, MS_GRAPH_TOKEN_URL, MS_GRAPH_BASE_URL=https://graph.microsoft.com/v1.0.",
    "Opcional: Change Notifications (webhooks) para nuevos mensajes: crea suscripción en /subscriptions con resource /me/mailFolders('Inbox')/messages y renueva antes de expirar.",
    "Buenas prácticas: aplicar backoff ante 429/Retry-After, registrar x-ms-request-id para correlación, y limitar $select/$top en consultas para eficiencia."
  ],

  // cosas que puede hacer la API de Outlook en FacturaGPT (enfoque importación y envío)
  helper: [
    "Importar adjuntos desde la bandeja de entrada o carpetas filtrando por asunto, remitente, fechas, tamaño y extensión.",
    "Guardar automáticamente adjuntos en OneDrive/SharePoint con estructura YYYY/MM/Proveedor y metadatos.",
    "Enviar correos con texto/HTML, CC/BCC y adjuntos desde OneDrive/SharePoint.",
    "Evitar duplicados con idempotencia (internetMessageId + nombre + tamaño) y registrar conversationId para seguimiento.",
    "Usar Delta queries para sincronizar cambios incrementales sin re-leer todo el buzón."
  ],

  // ideas listas para activar como automatizaciones
  suggestions: [
    {
      id: "invoices-detection",
      title: "📑 Detección de facturas",
      description: "Detecto correos con facturas y las paso a tu sistema contable (OneDrive/SharePoint + registro)."
    },
    {
      id: "orders-processing",
      title: "🛒 Procesar pedidos",
      description: "Leo pedidos por correo y creo registros en tu inventario/ERP."
    },
    {
      id: "suppliers-tracking",
      title: "📦 Seguimiento de proveedores",
      description: "Identifico correos de proveedores y actualizo el estado de compras."
    },
    {
      id: "client-tickets",
      title: "🎫 Tickets de clientes",
      description: "Convierto correos de soporte en tickets listos para gestión."
    },
    {
      id: "expense-control",
      title: "💸 Control de gastos",
      description: "Detecto facturas de servicios y actualizo la contabilidad."
    },
    {
      id: "alerts-vip",
      title: "⭐ Alertas de clientes VIP",
      description: "Destaco correos de clientes clave para que no se pierdan."
    },
    {
      id: "contracts-detection",
      title: "📜 Detección de contratos",
      description: "Extraigo contratos adjuntos y los guardo en tu carpeta legal (SharePoint)."
    },
    {
      id: "shipping-status",
      title: "🚚 Seguimiento de envíos",
      description: "Leo correos de transportistas y actualizo estados de entrega."
    },
    {
      id: "newsletter-filter",
      title: "📰 Filtrado de newsletters",
      description: "Separo boletines de correos importantes automáticamente."
    },
    {
      id: "bank-statements",
      title: "🏦 Extractos bancarios",
      description: "Recojo correos del banco y guardo los PDFs en tu contabilidad."
    },
    {
      id: "reminders",
      title: "⏰ Recordatorios de pagos",
      description: "Detecto vencimientos y creo recordatorios a tiempo."
    },
    {
      id: "offers-detection",
      title: "🎁 Ofertas y descuentos",
      description: "Encuentro promociones útiles para tu negocio."
    },
    {
      id: "hr-applications",
      title: "👔 Candidaturas de RRHH",
      description: "Clasifico CVs y candidaturas recibidas por correo."
    },
    {
      id: "partners-updates",
      title: "🤝 Comunicaciones de socios",
      description: "Identifico correos clave de partners estratégicos."
    },
    {
      id: "compliance-legal",
      title: "⚖️ Cumplimiento legal",
      description: "Detecto notificaciones legales y las guardo para auditoría."
    },
    {
      id: "quotes-management",
      title: "📊 Gestión de presupuestos",
      description: "Recojo presupuestos y los organizo automáticamente."
    },
    {
      id: "calendar-integration",
      title: "📅 Eventos en calendario",
      description: "Detecto invitaciones y las paso a tu calendario de Microsoft 365."
    },
    {
      id: "returns-handling",
      title: "↩️ Gestión de devoluciones",
      description: "Leo devoluciones y creo incidencias en tu sistema."
    },
    {
      id: "projects-updates",
      title: "📂 Seguimiento de proyectos",
      description: "Detecto actualizaciones de proyecto enviadas por correo."
    },
    {
      id: "fraud-alerts",
      title: "🚨 Alertas de fraude",
      description: "Identifico correos sospechosos y emito una alerta inmediata."
    }
  ]
}

module.exports = {
  outlookAgent
}



