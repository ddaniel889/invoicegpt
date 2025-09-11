const whatsappOutAgent = {
    "overview": "La integración con WhatsApp Web o WhatsApp Business API permite enviar mensajes automáticos a contactos o grupos. Con herramientas como whatsapp-web.js, Baileys o la API Cloud oficial de Meta, es posible automatizar notificaciones, confirmaciones y recordatorios de manera segura y programada.",
    "auther": [
      "Autenticarse escaneando un código QR en WhatsApp Web o usando credenciales de la Cloud API.",
      "Variable de número de teléfono en formato internacional (+34XXXXXXXXX).",
      "Variable de ID de grupo si el mensaje es para un grupo.",
      "Definir el contenido del mensaje (texto, imagen, audio, video, documentos).",
      "Configurar encabezados y tokens (para la Cloud API de Meta es obligatorio el Bearer Token).",
      "Establecer la conexión persistente de sesión para evitar repetir autenticación.",
      "Manejo de errores comunes: número inválido, grupo inexistente, mensaje demasiado largo."
    ],
    "helper": [
      "Enviar mensajes masivos a una lista de contactos o clientes.",
      "Confirmar reservas, citas o pedidos automáticamente.",
      "Notificar cambios de estado de un pedido (procesando, enviado, entregado).",
      "Programar campañas de marketing directo en WhatsApp.",
      "Integrar WhatsApp como canal de comunicación desde un CRM.",
      "Enviar mensajes personalizados con variables dinámicas (ejemplo: nombre del cliente).",
      "Soporte de plantillas predefinidas (solo disponible en WhatsApp Business API oficial)."
    ],
    "automate": [
      "Programar mensajes automáticos de bienvenida al registrarse un usuario.",
      "Enviar recordatorios de citas médicas, eventos o facturas próximas al vencimiento.",
      "Notificar en grupos internos de trabajo cuando ocurre un evento en el sistema (ejemplo: caída de servidor).",
      "Automatizar felicitaciones de cumpleaños o campañas estacionales.",
      "Integrar con herramientas de workflow (Zapier, n8n) para mandar WhatsApps tras un disparador (ejemplo: nueva compra).",
      "Responder automáticamente con mensajes preconfigurados fuera del horario laboral.",
      "Configurar mensajes secuenciales tipo drip marketing en WhatsApp."
    ]
}

  
  module.exports = {
    whatsappOutAgent
  }
  
  
  
  