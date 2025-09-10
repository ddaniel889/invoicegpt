const outlookAgent = {
  "overview": "Microsoft Graph permite acceder a Outlook para leer/enviar correos, gestionar buzones y suscribirse a notificaciones con OAuth 2.0.",
  "requirements": [
    "Aplicación registrada en Azure AD (App Registration)",
    "Client ID, Client Secret y Tenant ID",
    "Permisos (Mail.Read, Mail.Send, Mail.ReadWrite) delegados o de aplicación",
    "Redirect URI configurada",
    "Almacenamiento seguro de tokens (incluido refresh token)",
    "Suscripciones de notificación (webhooks) opcionales"
  ],
  "prompt": [
    "Guíame para integrar Outlook vía Microsoft Graph en FacturaGPT",
    "¿Cómo implementar OAuth 2.0 y almacenar tokens de forma segura?",
    "Necesito leer correos y filtrar por carpeta, remitente o asunto",
    "¿Cómo envío correos con adjuntos a través de Graph?",
    "Quiero mover, clasificar y etiquetar correos automáticamente",
    "¿Cómo configuro webhooks de notificación para nuevos correos?"
  ]
}

module.exports = {
  outlookAgent
}



