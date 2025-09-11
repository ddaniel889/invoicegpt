const odooAgent = {
  "overview": "Odoo expone APIs XML‑RPC y JSON‑RPC sobre HTTPS para operar con cualquier modelo (leer, crear, escribir, ejecutar acciones). La autenticación puede hacerse con contraseña o con API Keys personales (recomendado desde Odoo 14+). Endpoints habituales: /xmlrpc/2/common (authenticate/version), /xmlrpc/2/object (execute_kw) y /jsonrpc (JSON‑RPC). También existe /web/session/authenticate para sesiones web (cookies).",
  "auther": [
    "Elegir método y generar credenciales",
    "Configurar endpoints y cliente RPC",
    "Autenticarse (XML‑RPC common.authenticate)",
    "Invocar modelos con execute_kw (lectura y escritura)",
    "Alternativa: JSON‑RPC (service=object → execute_kw)",
    "Sesión web (opcional) /web/session/authenticate",
  ],
  "helper": [
    "Define mapeos de impuestos (account.tax), diarios y cuentas antes de crear facturas.",
    "Usa paginación con limit/offset en search_read; para conteo usa search_count.",
    "Implementa idempotencia: busca por un identificador externo (p.ej. campo x_external_id) antes de create.",
    "Valida compañía (company_id) y moneda (currency_id) para entornos multi‑compañía.",
    "Para facturas: crea en account.move (move_type out_invoice/in_invoice) y confirma con action_post.",
    "Adjunta PDFs/XML con ir.attachment (datas base64, res_model=res_id).",
    "Normaliza unidades de medida (uom.uom) y impuestos por línea al crear productos/facturas.",
    "Registra y anonimiza logs de request/response; nunca guardes API Keys en texto plano.",
    "Maneja errores de validación (UserError, AccessError) y reintenta solo ante 5xx/timeout."
  ],
  "automate": [
    "Crear automáticamente facturas de venta en Odoo desde pedidos capturados en Google Sheets.",
    "Procesar emails de proveedores (Gmail) para generar facturas de compra y adjuntar el PDF al asiento.",
    "Sincronizar contactos y productos entre Odoo y CRM/ERP externos o ficheros en Google Drive/FTP.",
    "Generar y enviar recordatorios de cobro cuando una factura está vencida; marcar pagadas al registrar el pago.",
    "Exportar PDFs de facturas emitidas a Google Drive con carpetas por cliente y periodo.",
    "Conciliar pagos automáticamente a partir de extractos bancarios y reglas predefinidas.",
    "Publicar catálogos de productos de Odoo en ecommerce/marketplaces y sincronizar stocks y precios.",
    "Integrar con A3 o Agencia Tributaria generando datos para modelos/impuestos a partir de account.move."
  ]
}


module.exports = {
  odooAgent
}

