const a3Agent = {
  // descripción clara de por qué usar Wolters Kluwer A3 en FacturaGPT
  overview: `La familia Wolters Kluwer A3 (a3innuva, a3ERP, a3asesor) permite integrar
  contabilidad, facturación e impuestos con FacturaGPT. Puedes automatizar la entrada de
  facturas (proveedor/cliente), sincronizar maestros, preparar modelos fiscales (303/349/347),
  y orquestar exportaciones/importaciones por API oficial (cuando la licencia lo permite) o
  mediante intercambios de ficheros (CSV/Excel/XML) y carpetas vigiladas.`,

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

  // pasos/variables para autenticación, conexión e intercambio con A3
  auther: [
    "Identifica el producto y modo de integración: a) API oficial (p. ej., a3innuva, si tu licencia lo incluye), b) intercambio de ficheros (CSV/Excel/XML) con carpetas de entrada/salida, c) conectores/ODBC en on-prem (a3ERP).",
    "Para API: solicita credenciales (CLIENT_ID/CLIENT_SECRET) y URL base; define scopes y redirect_uri si aplica. Persiste ACCESS_TOKEN/REFRESH_TOKEN cifrados y rota periódicamente.",
    "Para ficheros: define carpetas compartidas (/entrada, /salida, /errores), codificación (UTF-8 o Windows-1252), separador decimal/coma, y el layout exacto de columnas por entidad.",
    "Entidades objetivo: productos, clientes, proveedores, asientos (diario), facturas emitidas/recibidas, impuestos, cobros/pagos, bancos, centros de coste.",
    "Mapping contable: plan de cuentas, diarios, series, impuestos (IVA/IGIC), retenciones, monedas. Establece equivalencias y validaciones previas.",
    "Idempotencia: usa claves externas (external_id, invoice_number+fecha+proveedor) para evitar duplicados en altas.",
    "Cuotas y estabilidad: controla rate limit (API), tamaño de lotes, reintentos con backoff y timeouts.",
    "Seguridad y cumplimiento: cifra PII y documentos; controla accesos por rol; registra trazabilidad y redacción de logs.",
    "Testing/sandbox: prueba con dataset reducido y plan de rollback; valida redondeos y reglas fiscales antes de producción."
  ],

  // ayudas/FAQ que el chat del agente puede resolver
  helper: [
    "Cómo preparar un CSV de facturas recibidas con columnas mínimas (proveedor, NIF, fecha, base, IVA, total, serie).",
    "Mapeo de diarios y series: qué diario usar para compras/ventas y cómo numerar rectificativas.",
    "Impuestos: asignación automática de tipos/recargos por proveedor/actividad; gestión de inversión del sujeto pasivo.",
    "Validación de duplicados: detectar por número+NIF+fecha antes de crear la factura.",
    "Adjuntar PDF/XML a los asientos/facturas y mantener vínculo documental.",
    "Multiempresa: seleccionar sociedad/ejercicio/periodo y su contexto en cada ejecución.",
    "Modelos fiscales: preparar bases y cuotas para 303/349/347 a partir de movimientos.",
    "Conciliación bancaria: importar extractos y proponer matching con facturas abiertas.",
    "Errores comunes: desajustes de IVA, series inexistentes, cuentas no mapeadas y cómo corregir automáticamente.",
    "Buenas prácticas: cierres mensuales con checklist y auditoría de cambios."
  ],

  // ideas listas para activar como automatizaciones (id, title, description)
  suggestions: [
    {
      id: "a3-vendor-bills-intake",
      title: "📥 Alta de facturas de proveedor",
      description: "Lee PDFs/XML desde Gmail/Drive/FTP, extrae datos y crea facturas recibidas en A3 con adjunto."
    },
    {
      id: "a3-customer-invoices-export",
      title: "🧾 Exportación de ventas",
      description: "Publica facturas emitidas procesadas por FacturaGPT hacia A3 con series y diarios correctos."
    },
    {
      id: "a3-master-suppliers-customers",
      title: "👥 Maestros de terceros",
      description: "Sincroniza clientes y proveedores (NIF, direcciones, condiciones) con reglas de duplicado."
    },
    {
      id: "a3-products-catalog-sync",
      title: "📚 Catálogo de productos",
      description: "Actualiza productos, tarifas e impuestos desde Sheets/ERP externo a A3."
    },
    {
      id: "a3-vat-model-303-prep",
      title: "⚖️ Preparación Modelo 303",
      description: "Agrupa bases y cuotas por tipo de IVA y genera el dataset para declarar."
    },
    {
      id: "a3-intrastat-349",
      title: "🌍 Modelo 349 intracomunitario",
      description: "Detecta operaciones intracomunitarias y prepara el informe de resumen."
    },
    {
      id: "a3-annual-347",
      title: "📒 Modelo 347 anual",
      description: "Calcula operaciones con terceros superiores al umbral y exporta el detalle."
    },
    {
      id: "a3-bank-reconciliation",
      title: "🏦 Conciliación bancaria",
      description: "Importa extractos y propone conciliaciones contra facturas pendientes y cobros/pagos."
    },
    {
      id: "a3-dunning-reminders",
      title: "⏰ Reclamación de cobros",
      description: "Genera recordatorios automáticos (email/WhatsApp) para facturas vencidas."
    },
    {
      id: "a3-expense-allocation",
      title: "🏷️ Imputación de costes",
      description: "Distribuye gastos por centros de coste y proyectos según reglas de negocio."
    },
    {
      id: "a3-period-close-checklist",
      title: "✅ Cierre mensual",
      description: "Checklist automatizado: comprobación de IVA, descuadres y documentos pendientes."
    },
    {
      id: "a3-odoo-bridge",
      title: "🔗 Puente con Odoo",
      description: "Sincroniza facturas, pagos y maestros entre A3 y Odoo en ambos sentidos."
    },
    {
      id: "a3-drive-archive",
      title: "🗂️ Archivo documental",
      description: "Guarda PDFs en Drive/OneDrive por cliente/periodo y enlázalos al asiento."
    },
    {
      id: "a3-low-stock-alert",
      title: "📉 Alerta de stock (a3ERP)",
      description: "Detecta mínimos en almacén y notifica a compras con propuesta de reposición."
    },
    {
      id: "a3-pricelist-revision",
      title: "💶 Revisión de tarifas",
      description: "Aplica cambios de tarifa por familia y registra impactos de margen."
    },
    {
      id: "a3-returns-workflow",
      title: "↩️ Flujo de devoluciones",
      description: "Crea abonos/rectificativas y ajusta inventario y tesorería automáticamente."
    },
    {
      id: "a3-quality-guard",
      title: "🧪 Control de calidad",
      description: "Valida campos críticos (NIF, cuentas, impuestos) antes de importar a A3."
    },
    {
      id: "a3-delta-nightly",
      title: "🌙 Delta nocturno",
      description: "Procesa cambios incrementales y emite un reporte de diferencias por entidad."
    },
    {
      id: "a3-kpi-finance",
      title: "📊 KPIs financieros",
      description: "Publica métricas de ventas, cobros y liquidez en Sheets/BI desde asientos de A3."
    },
    {
      id: "a3-error-queue",
      title: "🚨 Cola de errores",
      description: "Detecta importaciones fallidas, reintenta con backoff y notifica al responsable."
    }
  ]
}

module.exports = {
  a3Agent
}
