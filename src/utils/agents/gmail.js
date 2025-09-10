  const gmailAgent = {
  "overview": "La Gmail API permite leer, enviar y gestionar correos electrónicos y etiquetas mediante OAuth 2.0, integrándose con flujos de automatización y CRM.",
  "requirements": [
    "Proyecto en Google Cloud Console",
    "Credenciales OAuth 2.0 (Client ID y Client Secret)",
    "Gmail API habilitada en el proyecto",
    "Scopes adecuados (gmail.readonly, gmail.modify, gmail.send, etc.)",
    "URI de redirección configurada para OAuth",
    "Mecanismo de almacenamiento seguro de tokens (refresh token)"
  ],
  "prompt": [
    "Explícame cómo integrar Gmail API en FacturaGPT",
    "¿Cómo autentico usuarios con OAuth y guardo el refresh token?",
    "Necesito leer correos entrantes y filtrar por remitente/asunto",
    "¿Cómo envío correos con adjuntos usando Gmail API?",
    "Quiero etiquetar y archivar correos automáticamente",
    "¿Cómo configuro notificaciones push con Pub/Sub para nuevos mensajes?"
  ]
}

module.exports = {
  gmailAgent
}

