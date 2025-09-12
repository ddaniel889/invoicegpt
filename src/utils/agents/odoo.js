const odooAgent = {
  // descripción clara de por qué usar Odoo en FacturaGPT
  overview: `Odoo ofrece APIs XML-RPC y JSON-RPC para operar con cualquier modelo (leer, crear,
  escribir y ejecutar acciones) de forma segura y trazable. En FacturaGPT permite automatizar
  contabilidad (account.move), ventas/compras (sale.order/purchase.order), contactos, productos,
  pagos y conciliaciones, conectando con correo, Drive/FTP y otros ERPs/BI.`,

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

  // pasos/variables para autenticación, conexión y robustez con Odoo
  auther: [
    "Elegir método y generar credenciales: API Key personal (recomendado) o contraseña de usuario. Variables: ODOO_BASE_URL, ODOO_DB, ODOO_USER (email/login), ODOO_API_KEY.",
    "Configurar endpoints y cliente RPC: XML-RPC (/xmlrpc/2/common, /xmlrpc/2/object) o JSON-RPC (/jsonrpc). Librerías sugeridas: xmlrpc (Python/Node) o clientes JSON-RPC.",
    "Autenticarse (XML-RPC common.authenticate): obtener uid con (db, user, api_key). En JSON-RPC, usar service=common/version para probar y luego object/execute_kw.",
    "Contexto multi-compañía/idioma: pasar context={company_id, lang, tz} según la automatización.",
    "Invocar modelos con execute_kw: search, read, search_read, create, write, unlink, action_post, action_confirm, action_cancel, etc.",
    "Idempotencia: antes de create, buscar por identificador externo (x_external_id, ref, invoice_origin, name) para evitar duplicados.",
    "Adjuntos: usar ir.attachment (datas base64, res_model, res_id, mimetype, name).",
    "Paginación/cuotas: aplicar limit/offset, search_count para conteo y backoff ante 429/5xx.",
    "Seguridad y despliegue: cifrar API Keys, rotar credenciales, registrar request/response con PII redactada, y timeouts/reintentos con jitter.",
    "Validaciones contables: impuestos (account.tax), diarios (account.journal), cuentas (account.account), monedas y tipos de cambio antes de crear asientos.",
    "Pruebas y sandbox: usar una DB de pruebas o duplicado de instancia; establecer plan de rollback si la acción falla en producción."
  ],

  // ayudas/FAQ que el chat del agente puede resolver
  helper: [
    "Define mapeos de impuestos (account.tax), diarios y cuentas antes de crear facturas.",
    "Usa paginación con limit/offset en search_read; para conteo usa search_count.",
    "Implementa idempotencia: busca por un identificador externo (p.ej. campo x_external_id) antes de create.",
    "Valida compañía (company_id) y moneda (currency_id) para entornos multi-compañía.",
    "Para facturas: crea en account.move (move_type out_invoice/in_invoice) y confirma con action_post.",
    "Adjunta PDFs/XML con ir.attachment (datas base64, res_model=res_id).",
    "Normaliza unidades de medida (uom.uom) y impuestos por línea al crear productos/facturas.",
    "Gestiona estados de ventas/compras: sale.order.action_confirm, purchase.order.button_confirm.",
    "Registrar pagos: account.payment.create + action_post y reconciliar con account.move.line.",
    "Maneja errores de validación (UserError, AccessError) y reintenta solo ante 5xx/timeout."
  ],

  // ideas listas para activar como automatizaciones (id, title, description)
  suggestions: [
    {
      id: "vendor-bills-from-email",
      title: "📥 Facturas de proveedor desde email",
      description: "Lee Gmail/Outlook, extrae datos y crea account.move (in_invoice) con PDF adjunto."
    },
    {
      id: "customer-invoices-from-orders",
      title: "🧾 Facturas de venta desde pedidos",
      description: "Genera out_invoice a partir de sale.order confirmadas y envía PDF al cliente."
    },
    {
      id: "product-catalog-sync",
      title: "📚 Catálogo de productos",
      description: "Sincroniza product.template/product.product (atributos, UoM, impuestos) desde CSV/Drive."
    },
    {
      id: "contacts-master-sync",
      title: "👥 Maestro de contactos",
      description: "Unifica res.partner desde CRM/Sheets, evitando duplicados por VAT/email."
    },
    {
      id: "bank-statement-reconcile",
      title: "🏦 Conciliación bancaria",
      description: "Importa extractos y propone conciliaciones automáticas por reglas y referencia."
    },
    {
      id: "dunning-reminders",
      title: "⏰ Reclamaciones de cobro",
      description: "Detecta facturas vencidas y envía recordatorios escalonados (email/WhatsApp)."
    },
    {
      id: "purchase-from_ftp_drive",
      title: "🧾 Pedidos de compra",
      description: "Crea purchase.order desde CSV/XML en Drive/FTP y confirma con disponibilidad de stock."
    },
    {
      id: "inventory-adjust-sync",
      title: "📦 Ajustes de inventario",
      description: "Actualiza existencias (stock.quant) desde un conteo en Sheets con validaciones."
    },
    {
      id: "price-list-update",
      title: "💶 Tarifas y listas de precios",
      description: "Actualiza pricelists según canales/segmentos y registra cambios de margen."
    },
    {
      id: "refunds-credit-notes",
      title: "↩️ Abonos/rectificativas",
      description: "Genera credit notes (out_refund/in_refund) y relaciona con la factura origen."
    },
    {
      id: "odoo-drive-archive",
      title: "🗂️ Archivo en Drive",
      description: "Exporta PDFs de facturas/abonos a Google Drive por cliente y periodo."
    },
    {
      id: "three_way_match",
      title: "✅ 3-Way Match",
      description: "Cruza pedido de compra, recepción y factura para detectar discrepancias."
    },
    {
      id: "sales_order_auto_confirm",
      title: "🛒 Confirmación automática de ventas",
      description: "Confirma sale.order si stock y cobro previo cumplen reglas."
    },
    {
      id: "payments-register",
      title: "💳 Registro de pagos",
      description: "Crea account.payment y reconcilia con facturas, enviando recibo al cliente."
    },
    {
      id: "multi_company_routing",
      title: "🏢 Enrutado multi-compañía",
      description: "Dirige acciones a company_id según proveedor/serie o centro de coste."
    },
    {
      id: "kpi-financial-export",
      title: "📊 KPIs financieros",
      description: "Extrae asientos y publica KPIs en Sheets/BI con corte por diario y periodo."
    },
    {
      id: "odoo-webhook-ingest",
      title: "🔔 Ingesta por webhook",
      description: "Dispara flujos al crear/actualizar registros (server actions → webhook del orquestador)."
    },
    {
      id: "purchase_approval_flow",
      title: "📝 Aprobación de compras",
      description: "Aplica reglas de aprobación por importe/centro y notifica a responsables."
    },
    {
      id: "serial_lot_trace",
      title: "🔍 Trazabilidad de lotes/series",
      description: "Consulta movimientos por lot/serial y genera informe de calidad."
    },
    {
      id: "tax_model_prep",
      title: "⚖️ Preparación de modelos",
      description: "Agrupa impuestos desde account.move para preparar SII/AEAT/A3."
    }
  ]
}

module.exports = {
  odooAgent
}
