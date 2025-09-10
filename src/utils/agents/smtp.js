const smtpAgent = {
  "overview": "El protocolo SMTP (Simple Mail Transfer Protocol) se utiliza para enviar correos electrónicos desde aplicaciones, servidores o servicios automatizados. Una API o conexión SMTP permite autenticar usuarios mediante credenciales y enviar mensajes de manera confiable a través de servidores externos, lo que es fundamental para notificaciones, newsletters y flujos de comunicación automatizados.",
  "auther": [
    "Obtener las credenciales SMTP del proveedor de correo (usuario y contraseña o token API).",
    "Definir el host SMTP (por ejemplo: smtp.gmail.com, smtp.sendgrid.net).",
    "Configurar el puerto de conexión (587 con STARTTLS, 465 con SSL, o 25 sin cifrado).",
    "Habilitar la autenticación segura (TLS/SSL).",
    "Variable de remitente (FROM) que será usada como dirección principal.",
    "Variable de destinatario (TO) que recibirá el correo.",
    "Posibilidad de usar tokens en lugar de contraseñas para mayor seguridad.",
    "Parámetro de timeout y reintentos en la conexión para garantizar entrega."
  ],
  "helper": [
    "Enviar notificaciones automáticas de registro o recuperación de contraseña.",
    "Integrar recordatorios de citas, pagos o renovaciones.",
    "Distribuir newsletters y campañas de marketing.",
    "Facilitar pruebas de envío en entornos de staging o desarrollo.",
    "Conectar formularios web para enviar mensajes a un correo designado.",
    "Monitorear logs de envío para identificar correos rebotados.",
    "Personalizar el envío con plantillas dinámicas."
  ],
  "automate": [
    "Configurar un sistema de alertas que envíe correos automáticos cuando se cumplan ciertas condiciones (ejemplo: error en servidor).",
    "Programar campañas masivas en horarios específicos mediante cron jobs.",
    "Integrar la API SMTP en un CRM para envíos automáticos de seguimiento.",
    "Automatizar facturación electrónica enviando comprobantes PDF por correo.",
    "Conectar con herramientas de workflow (Zapier, n8n) para generar envíos tras un evento (ejemplo: nueva compra).",
    "Usar la API SMTP para enviar reportes periódicos desde aplicaciones internas.",
    "Aplicar reglas de reintento automático si un correo falla en el primer envío."
  ]
}


module.exports = {
  smtpAgent
}

