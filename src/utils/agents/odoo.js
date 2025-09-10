const odooAgent = {
  "overview": "Odoo proporciona APIs (RPC/JSON) para gestionar contactos, productos, facturas y órdenes, integrándose con módulos contables.",
  "requirements": [
    "Instancia de Odoo accesible (host, puerto)",
    "Base de datos, usuario y contraseña/API Key",
    "Modelo y campos a sincronizar (res.partner, account.move, product.template)",
    "Control de permisos y grupos de acceso",
    "Estrategia de idempotencia y manejo de errores"
  ],
  "prompt": [
    "Explícame cómo conectar Odoo con FacturaGPT",
    "Quiero crear facturas y validar estados desde Odoo",
    "¿Cómo sincronizo contactos y productos bidireccionalmente?",
    "Necesito adjuntar PDF/XML a movimientos contables",
    "¿Cómo gestiono autenticación y sesiones en Odoo RPC?"
  ]
}

module.exports = {
  odooAgent
}

