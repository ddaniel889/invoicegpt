const holdedAgent = {
  "overview": "La API de Holded permite gestionar contactos, productos, facturas, cobros/pagos y contabilidad mediante endpoints REST sobre HTTPS con respuestas en JSON. La conexión se realiza con una API Key creada en el panel de Holded y enviada en las cabeceras de cada petición. Considera paginación, límites de rate-limit y, si está disponible, webhooks para sincronización en tiempo casi real.",
  "auther": [
    "Generar una API Key en Holded",
    "Configurar cabeceras de autenticación y formato",
  ],
  "helper": [
    "Define mapeos de impuestos, series y cuentas contables antes de crear facturas.",
    "Implementa paginación y respeta el rate-limit con backoff exponencial.",
    "Normaliza formatos de fecha, moneda e IVA entre tus sistemas y Holded.",
    "Haz idempotentes las altas de facturas/cobros para evitar duplicados.",
    "Registra request/response (sin datos sensibles) para depuración y auditoría.",
    "Si no hay sandbox, usa una empresa de pruebas para validar flujos."
  ],
  "automate": [
    "Crear facturas automáticamente a partir de pedidos capturados en Google Sheets.",
    "Importar y sincronizar contactos y productos desde CRM o ficheros CSV/FTP.",
    "Conciliar cobros: marcar facturas como pagadas cuando se detecten movimientos bancarios.",
    "Programar facturas recurrentes y enviar recordatorios de cobro por email (Gmail).",
    "Guardar PDFs de facturas emitidas en Google Drive y compartirlos con el cliente.",
    "Extraer facturas de gastos desde emails y registrarlas como compras/gastos en Holded.",
    "Exportar asientos a A3 o generar información para modelos de la Agencia Tributaria."
  ]

}

module.exports = {
  holdedAgent
}

