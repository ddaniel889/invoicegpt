const gmailAgent = {
  // descripción clara de porque usar gmail en facturagpt
  overview: `La API de Gmail es útil en FacturaGPT porque permite
  escanear el correo, capturar adjuntos (PDF, XML, ZIP, etc.) y extraer
  variables útiles para automatizaciones (proveedor, fechas, importes, estados).
  Además, habilita el envío transaccional con plantillas y adjuntos para cerrar
  bucles (confirmaciones, recordatorios, acuses).`,

  // settings de automate de facturagpt siempre sera igual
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

  // pasos a seguir para obtener las claves de gmail
  auther: [
    "En Google Cloud Console, crea un proyecto y habilita Gmail API. Prepara: GOOGLE_CLOUD_PROJECT y GOOGLE_PROJECT_NUMBER.",
    "Configura la pantalla de consentimiento OAuth y crea credenciales OAuth 2.0 (Web/Escritorio). Guarda: GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET. Define GOOGLE_REDIRECT_URI.",
    "Completa el flujo OAuth para obtener ACCESS_TOKEN y REFRESH_TOKEN (scope mínimo: gmail.readonly para importación; gmail.send para envío). Entrega esas credenciales de forma segura al sistema."
  ],

  // cosas que puede hacer la api de gmail en facturagpt (en esta versión: importar y enviar)
  helper: [
    "Importar adjuntos desde la bandeja de entrada según asunto, remitente, fecha y tipo de archivo.",
    "Etiquetar/archivar hilos tras la importación y organizar adjuntos en /drive por año/mes/proveedor.",
    "Enviar correos con texto/HTML, CC/BCC y adjuntos desde /drive (confirmaciones, recordatorios, acuses).",
    "Evitar duplicados con idempotencia (Message-Id + nombre + tamaño) y registrar Message-Id en CRM.",
    "Respetar límites de tamaño (~25 MB por envío) y aplicar backoff ante cuotas."
  ],

  suggestions: [
    {
      id: "invoices-detection",
      title: "📑 Detección de facturas",
      description: "Detecto correos con facturas y las paso a tu sistema contable."
    },
    {
      id: "orders-processing",
      title: "🛒 Procesar pedidos",
      description: "Leo correos de pedidos y creo registros automáticos en tu inventario."
    },
    {
      id: "suppliers-tracking",
      title: "📦 Seguimiento de proveedores",
      description: "Identifico correos de proveedores y actualizo el estado de tus compras."
    },
    {
      id: "client-tickets",
      title: "🎫 Tickets de clientes",
      description: "Convierto correos de soporte en tickets listos para gestionar."
    },
    {
      id: "expense-control",
      title: "💸 Control de gastos",
      description: "Detecto facturas de servicios (luz, agua, software) y actualizo tu contabilidad."
    },
    {
      id: "alerts-vip",
      title: "⭐ Alertas de clientes VIP",
      description: "Destaco correos de clientes importantes para que no se pierdan."
    },
    {
      id: "contracts-detection",
      title: "📜 Detección de contratos",
      description: "Extraigo contratos adjuntos y los guardo en tu carpeta legal."
    },
    {
      id: "shipping-status",
      title: "🚚 Seguimiento de envíos",
      description: "Leo correos de transportistas y actualizo el estado de entregas."
    },
    {
      id: "newsletter-filter",
      title: "📰 Filtrado de newsletters",
      description: "Separo newsletters de correos importantes automáticamente."
    },
    {
      id: "bank-statements",
      title: "🏦 Extractos bancarios",
      description: "Recojo correos del banco y guardo los PDFs en tu contabilidad."
    },
    {
      id: "reminders",
      title: "⏰ Recordatorios de pagos",
      description: "Detecto notificaciones de vencimiento y creo recordatorios."
    },
    {
      id: "offers-detection",
      title: "🎁 Ofertas y descuentos",
      description: "Encuentro correos con promociones útiles para tu negocio."
    },
    {
      id: "hr-applications",
      title: "👔 Candidaturas de RRHH",
      description: "Clasifico CVs y candidaturas que llegan por correo."
    },
    {
      id: "partners-updates",
      title: "🤝 Comunicaciones de socios",
      description: "Filtra e identifica correos clave de tus partners estratégicos."
    },
    {
      id: "compliance-legal",
      title: "⚖️ Cumplimiento legal",
      description: "Detecto notificaciones legales y las guardo para auditorías."
    },
    {
      id: "quotes-management",
      title: "📊 Gestión de presupuestos",
      description: "Recojo presupuestos recibidos y los organizo automáticamente."
    },
    {
      id: "calendar-integration",
      title: "📅 Eventos en calendario",
      description: "Detecto invitaciones y las paso a tu Google Calendar."
    },
    {
      id: "returns-handling",
      title: "↩️ Gestión de devoluciones",
      description: "Leo correos de devoluciones y creo incidencias en tu sistema."
    },
    {
      id: "projects-updates",
      title: "📂 Seguimiento de proyectos",
      description: "Detecto actualizaciones de proyectos enviadas por correo."
    },
    {
      id: "fraud-alerts",
      title: "🚨 Alertas de fraude",
      description: "Identifico correos sospechosos y envío una alerta inmediata."
    }
  ]
}

module.exports = {
  gmailAgent
}
