const smtpAgent = {
  // descripción clara de por qué usar SMTP en FacturaGPT
  overview: `SMTP permite a FacturaGPT enviar correos transaccionales y operativos
  (confirmaciones, recordatorios, reportes y avisos) de forma fiable desde cualquier
  servidor o proveedor (SendGrid, Mailgun, AWS SES, Postmark, tu propio servidor).
  Soporta TLS/SSL, autenticación con usuario/contraseña o API key, adjuntos y plantillas.`,

  // settings de automate de FacturaGPT — siempre el mismo esquema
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

  // pasos a seguir para obtener y preparar las credenciales SMTP
  auther: [
    "Solicita a tu proveedor SMTP las credenciales: usuario/contraseña o API key. Ej.: SendGrid (apikey), Mailgun, AWS SES, Postmark, o tu servidor.",
    "Configura el host y puerto: SMTP_HOST (p. ej. smtp.sendgrid.net), SMTP_PORT (587 STARTTLS recomendado o 465 SSL).",
    "Activa seguridad: STARTTLS (587) o SSL/TLS (465). Define SMTP_SECURE=true para 465; false para 587 con STARTTLS.",
    "Define identidad del remitente: SMTP_FROM (ej. notificaciones@tudominio.com) y opcional SMTP_REPLY_TO.",
    "Entrega autenticada: SMTP_USER y SMTP_PASS (o SMTP_API_KEY). Guarda en secreto seguro (cifrado/rotación).",
    "Parámetros de robustez: SMTP_TIMEOUT_MS (p. ej. 15000), SMTP_RETRY_MAX (p. ej. 3), SMTP_BACKOFF_MS (p. ej. 3000), SMTP_RATE_LIMIT_PER_MIN.",
    "Mejora de entregabilidad (DNS): configura SPF, DKIM y DMARC en tu dominio. Opcional DKIM en el envío (DKIM_PRIVATE_KEY_PATH, DKIM_DOMAIN, DKIM_SELECTOR).",
    "Dirección de rebotes (Envelope-From/Return-Path): configura si tu proveedor lo requiere para gestionar bounces y quejas.",
    "Prueba de conexión: realiza un envío de test con adjunto pequeño y verifica que llega a Inbox (no spam). Ajusta contenido/plantillas si es necesario."
  ],

  // cosas que puede hacer la conexión SMTP en FacturaGPT
  helper: [
    "Enviar correos transaccionales con texto/HTML y adjuntos desde /drive o rutas firmadas.",
    "Usar plantillas con variables ({{cliente}}, {{importe}}, {{fecha}}) para comunicaciones consistentes.",
    "Programar recordatorios (vencimientos, renovaciones) y reportes periódicos.",
    "Adjuntar facturas PDF/XML generadas por FacturaGPT y registrar el Message-Id para trazabilidad.",
    "Aplicar políticas de reintento automático, límites por minuto y control de errores (bounces).",
    "Gestionar identidades múltiples (diferentes FROM según categoría/negocio).",
    "Añadir CC/BCC, headers personalizados y prioridad cuando aplique."
  ],

  // ideas listas para activar como automatizaciones (solo envío)
  suggestions: [
    {
      id: "invoice-delivery",
      title: "📤 Envío de facturas",
      description: "Envía facturas PDF/XML a clientes automáticamente tras su validación."
    },
    {
      id: "payment-reminders",
      title: "⏰ Recordatorios de pago",
      description: "Secuencia de recordatorios según fecha de vencimiento y estado de cobro."
    },
    {
      id: "supplier-confirmations",
      title: "📦 Confirmación a proveedores",
      description: "Confirma recepción de factura/pedido con número de registro interno."
    },
    {
      id: "weekly-reports",
      title: "🗓️ Reporte semanal",
      description: "Envía un resumen de actividad (nuevas facturas, incidencias, KPIs)."
    },
    {
      id: "onboarding-welcome",
      title: "👋 Bienvenida de onboarding",
      description: "Correo de bienvenida con documentos y enlaces clave para nuevos proveedores."
    },
    {
      id: "compliance-alerts",
      title: "⚖️ Alertas de cumplimiento",
      description: "Notifica vencimientos legales o faltas de documentación."
    },
    {
      id: "it-incidents",
      title: "🚨 Alertas de sistema",
      description: "Avisa por email cuando un flujo falla o un servicio externo no responde."
    },
    {
      id: "quote-sent",
      title: "📨 Envío de presupuesto",
      description: "Entrega presupuestos y registra confirmaciones de lectura (cuando aplique)."
    },
    {
      id: "bank-statement-share",
      title: "🏦 Envío de extractos",
      description: "Distribuye extractos bancarios a finanzas de forma segura y periódica."
    },
    {
      id: "hr-docs",
      title: "👔 Documentación RRHH",
      description: "Entrega de contratos, nóminas o comunicados internos con control de acceso."
    },
    {
      id: "returns-rma",
      title: "↩️ Confirmación de devoluciones",
      description: "Envía instrucciones y etiquetas adjuntas para RMA."
    },
    {
      id: "vip-notices",
      title: "⭐ Comunicaciones VIP",
      description: "Canal preferente para clientes clave con remitente dedicado."
    },
    {
      id: "newsletter-lite",
      title: "📰 Boletín interno",
      description: "Comunica novedades operativas o de producto al equipo."
    },
    {
      id: "purchase-orders",
      title: "🧾 Órdenes de compra",
      description: "Envía órdenes de compra en PDF a proveedores con copia a compras."
    },
    {
      id: "failed-payment",
      title: "💳 Pago fallido",
      description: "Notifica intentos fallidos con instrucciones para resolver."
    },
    {
      id: "data-export",
      title: "📦 Exportación de datos",
      description: "Entrega CSV/Excel con extractos, conciliaciones o listados bajo demanda."
    },
    {
      id: "contract-renewal",
      title: "📜 Renovación de contrato",
      description: "Aviso previo con adjuntos y CTA de confirmación."
    },
    {
      id: "ticket-updates",
      title: "🎫 Actualizaciones de tickets",
      description: "Informa cambios de estado y resoluciones a usuarios internos/externos."
    },
    {
      id: "inventory-alert",
      title: "📉 Stock bajo",
      description: "Alerta a compras con adjunto del detalle de inventario."
    },
    {
      id: "custom-workflow",
      title: "🧩 Flujo personalizado",
      description: "Cualquier envío condicionado por reglas y variables de tus tablas."
    }
  ]
}

module.exports = {
  smtpAgent
}
