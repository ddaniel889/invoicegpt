const smtpAgent = {
  "overview": "SMTP permite enviar correos electrónicos desde servidores propios o terceros (p. ej., SendGrid, Mailgun) usando autenticación y TLS.",
  "requirements": [
    "Servidor SMTP o proveedor (host, puerto)",
    "Usuario y contraseña o API Key",
    "TLS/STARTTLS habilitado y certificado válido",
    "Dirección de remitente verificada",
    "Gestión de cuotas y reputación (si aplica)"
  ],
  "prompt": [
    "Explícame cómo configurar SMTP en FacturaGPT",
    "¿Cómo envío correos con adjuntos PDF y HTML?",
    "Quiero plantillas reutilizables para facturas y notificaciones",
    "¿Cómo manejo reintentos y errores de entrega (bounces)?",
    "¿Qué configuración de seguridad debo aplicar (TLS, DKIM, SPF)?"
  ]
}

module.exports = {
  smtpAgent
}
  
