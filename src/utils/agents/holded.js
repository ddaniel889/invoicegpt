  const holdedAgent = {
  "overview": "Holded API permite gestionar contactos, productos, facturas y contabilidad para automatizar procesos de facturación.",
  "requirements": [
    "Cuenta en Holded con acceso a API",
    "API Key de Holded",
    "Definición de mapeos de datos (clientes, items, impuestos)",
    "Manejo de paginación y límites de rate-limit",
    "Entorno de pruebas si está disponible"
  ],
  "prompt": [
    "¿Cómo integro Holded para crear y sincronizar facturas?",
    "Quiero importar contactos y productos desde Holded",
    "¿Cómo gestiono impuestos y series de facturación?",
    "Necesito webhooks para cambios en facturas y pagos",
    "¿Cómo reconcilio estados entre FacturaGPT y Holded?"
  ]
}

module.exports = {
  holdedAgent
}

