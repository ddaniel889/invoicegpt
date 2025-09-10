const whatsappAgent = {
  "overview": "La integración con WhatsApp Web mediante librerías no oficiales (como whatsapp-web.js, Baileys o Puppeteer) permite acceder a mensajes, grupos y contactos. Esto resulta útil para crear bots, automatizar respuestas o integrar WhatsApp con sistemas externos. Aunque no es la API oficial de Meta, se utiliza ampliamente para desarrollos de automatización y lectura de datos en WhatsApp.",
  "auther": [
    "Generar una sesión de WhatsApp escaneando un código QR desde el móvil para autenticar la conexión.",
    "Guardar la sesión en un archivo o base de datos para no tener que reescanear el QR en cada inicio.",
    "Variable de ID de usuario/contacto: se utiliza para identificar cada conversación.",
    "Variable de ID de grupo: identificador único de cada grupo en WhatsApp.",
    "Token de sesión o credenciales guardadas que permiten reconectar sin volver a autenticar.",
    "Control de eventos: onMessage, onReady, onDisconnected.",
    "Opciones de conexión segura con Puppeteer (user-agent, headless mode, sandbox).",
    "Parámetros de reintento automático si la sesión se pierde."
  ],
  "helper": [
    "Leer mensajes entrantes en tiempo real desde chats individuales o de grupo.",
    "Obtener la lista de contactos disponibles en la cuenta.",
    "Listar los grupos donde el usuario está incluido, junto con su información (nombre, participantes).",
    "Detectar si un mensaje viene de un grupo o de un chat privado.",
    "Marcar mensajes como leídos automáticamente.",
    "Acceder a metadatos de los mensajes (hora, tipo, remitente).",
    "Facilitar la integración con CRMs o sistemas de soporte al cliente."
  ],
  "automate": [
    "Crear bots de respuesta automática que contesten a palabras clave específicas.",
    "Sincronizar contactos de WhatsApp con una base de datos externa.",
    "Generar reportes diarios con la actividad de grupos y chats.",
    "Clasificar mensajes entrantes y derivarlos a diferentes departamentos (ejemplo: soporte, ventas).",
    "Enviar alertas cuando se recibe un mensaje en ciertos grupos estratégicos.",
    "Automatizar la exportación de chats para archivado o análisis.",
    "Programar respuestas basadas en horarios (ejemplo: fuera del horario laboral enviar un mensaje de ausencia)."
  ]
}


module.exports = {
  whatsappAgent
}