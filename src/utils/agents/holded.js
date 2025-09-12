const holdedAgent = {
  // por qué usar Holded con FacturaGPT
  overview: `La API de Holded (REST/JSON sobre HTTPS) permite gestionar contactos, productos,
  facturas de venta/compra, cobros/pagos, bancos y asientos. Con una API Key en cabecera,
  FacturaGPT puede orquestar altas/consultas, conciliar pagos, generar PDFs y sincronizar
  maestros con otras apps (Drive, Gmail, Sheets, Odoo, A3, e-commerce) con trazabilidad.`,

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

  // pasos/variables para activar la conexión con Holded (enfoque dev-friendly)
  auther: [
    "Generar API Key en Holded (Panel → Configuración/Integraciones → API). Variables: HOLDed_API_KEY, HOLDed_API_KEY_NAME (opcional).",
    "Definir BASE_URL y versión según documentación. Variables: HOLDed_BASE_URL, HOLDed_API_VERSION.",
    "Cabeceras obligatorias: Content-Type=application/json y Accept=application/json. Autenticación en cabecera con tu API Key (según docs: Authorization: Bearer <API_KEY> o X-Api-Key: <API_KEY>). Variable: HOLDed_AUTH_HEADER_TYPE=Bearer|X-Api-Key.",
    "Paginación/cuotas: usar parámetros page/limit o cursor si aplica; manejar 429 con Retry-After y backoff exponencial. Variables: HOLDed_PAGE_SIZE, HOLDed_RETRY_MAX, HOLDed_BACKOFF_MS.",
    "Idempotencia: generar un identificador externo para operaciones de alta (p.ej. invoices, payments) y guardarlo para evitar duplicados si hay reintentos. Variable: IDEMPOTENCY_KEY (interno).",
    "Mapeos críticos previos: series de facturas, diarios/cuentas, tipos de IVA/IGIC, retenciones, monedas. Variables: HOLDed_SERIE_VENTAS, HOLDed_SERIE_COMPRAS, TAX_MAP, ACCOUNT_MAP.",
    "Normalización de datos: formatos de fecha (YYYY-MM-DD), importes en centésimos, códigos de país/IVA (VAT).",
    "Webhooks (si están disponibles): registrar eventos (invoice.created, paid, contact.updated…) hacia WEBHOOK_PUBLIC_URL y validar firma. Variables: HOLDed_WEBHOOK_SECRET, WEBHOOK_PUBLIC_URL.",
    "Seguridad y auditoría: cifrar API Key en secreto seguro, rotar credenciales, registrar requestId/response (sin PII), y establecer timeouts.",
    "Entorno de pruebas: si no hay sandbox, usar empresa separada o prefijos en series para no afectar producción."
  ],

  // ayudas/FAQ que el chat del agente puede resolver
  helper: [
    "Cómo mapear impuestos, series y cuentas contables para crear facturas sin errores.",
    "Diferencia entre factura de venta, gasto/compra y abono; campos mínimos en cada caso.",
    "Upsert de contactos/productos: buscar por VAT/email/SKU y crear si no existe.",
    "Evitar duplicados en facturas y cobros (idempotencia por external_id).",
    "Exportar PDF de facturas y guardarlo en Drive con una ruta YYYY/MM/Cliente.",
    "Conciliar cobros desde extractos (bancos/API) y actualizar estados en Holded.",
    "Respetar rate-limits: backoff con Retry-After y agrupación de lotes.",
    "Buenas prácticas de redondeos, tipos impositivos y monedas multi-empresa."
  ],

  // ideas listas para activar como automatizaciones (id, title, description)
  suggestions: [
    {
      id: "holded-invoice-from-sheets",
      title: "🧾 Facturas desde Sheets",
      description: "Crea facturas de venta a partir de filas nuevas en Google Sheets; adjunta PDF y envía por Gmail."
    },
    {
      id: "holded-vendor-bills-from-email",
      title: "📥 Gastos desde email",
      description: "Lee Gmail/Outlook, extrae datos del PDF y registra la factura de proveedor en Holded con adjunto."
    },
    {
      id: "holded-contacts-sync",
      title: "👥 Sincronización de contactos",
      description: "Sincroniza clientes/proveedores con CRM/CSV y evita duplicados por NIF/email."
    },
    {
      id: "holded-products-sync",
      title: "📚 Catálogo de productos",
      description: "Actualiza productos y precios desde CSV/FTP/Telematel con control de variantes/SKU."
    },
    {
      id: "holded-recurring-invoices",
      title: "🔁 Facturación recurrente",
      description: "Genera facturas periódicas y lanza recordatorios de cobro automáticos."
    },
    {
      id: "holded-bank-reconciliation",
      title: "🏦 Conciliación de cobros",
      description: "Cruza extractos bancarios y marca facturas como pagadas; notifica incidencias."
    },
    {
      id: "holded-drive-archive",
      title: "🗂️ Archivo en Drive",
      description: "Guarda PDFs de ventas y compras en Google Drive (YYYY/MM/Cliente/Proveedor)."
    },
    {
      id: "holded-a3-bridge",
      title: "🔗 Puente con A3",
      description: "Exporta asientos y movimiento de IVA a A3 o genera dataset para modelos AEAT."
    },
    {
      id: "holded-odoo-bridge",
      title: "🤝 Puente con Odoo",
      description: "Sincroniza contactos, productos y facturas entre Holded y Odoo con reglas de prioridad."
    },
    {
      id: "holded-stock-alerts",
      title: "📉 Alertas de stock",
      description: "Detecta mínimos de inventario y avisa a compras; opcional crear pedido de reposición."
    },
    {
      id: "holded-kpi-reports",
      title: "📊 KPIs contables",
      description: "Publica métricas (ventas, cobros, morosidad) en Sheets/BI y envía reportes periódicos."
    },
    {
      id: "holded-ecommerce-export",
      title: "🛒 Enlace e-commerce",
      description: "Genera facturas desde pedidos Shopify/PrestaShop y sincroniza clientes/productos."
    },
    {
      id: "holded-dunning",
      title: "⏰ Reclamaciones de cobro",
      description: "Secuencia de avisos por email/WhatsApp a facturas vencidas con enlace de pago."
    },
    {
      id: "holded-expense-tags",
      title: "🏷️ Etiquetado de gastos",
      description: "Clasifica gastos por centro/proyecto; controla presupuestos y desviaciones."
    },
    {
      id: "holded-multi-company-routing",
      title: "🏢 Multiempresa",
      description: "Enruta operaciones por companyId (series, impuestos y cuentas por sociedad)."
    },
    {
      id: "holded-anomaly-detect",
      title: "🕵️ Detección de anomalías",
      description: "Marca importes atípicos o duplicados y deriva a revisión antes de contabilizar."
    },
    {
      id: "holded-pdf-signer",
      title: "✍️ Firma y envío",
      description: "Firma PDFs de factura y envía al cliente con acuse (Gmail/WhatsApp)."
    },
    {
      id: "holded-ftp-ingest",
      title: "📡 Ingesta por FTP/SFTP",
      description: "Procesa CSV/XML de proveedores y crea compras/gastos automáticamente."
    },
    {
      id: "holded-quarter-close",
      title: "📅 Cierre trimestral",
      description: "Checklist automatizado: bases/IVA, cobros pendientes y exportación a AEAT/A3."
    },
    {
      id: "holded-error-queue",
      title: "🚨 Cola de errores",
      description: "Reintenta operaciones fallidas (5xx/429) con backoff y alerta al responsable."
    }
  ]
}

module.exports = {
  holdedAgent
}
