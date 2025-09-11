  const gmailAgent = {
  "overview": "La Gmail API permite leer, enviar y gestionar correos electrónicos y etiquetas mediante OAuth 2.0, integrándose con flujos de automatización y CRM.",
  "auther": [
    "Crea un proyecto en Google Cloud y habilita Gmail API. Variables: `GOOGLE_CLOUD_PROJECT`, `GOOGLE_PROJECT_NUMBER`.",
    "Configura la pantalla de consentimiento OAuth (tipo de usuario, dominios autorizados).",
    "Crea credenciales OAuth 2.0 (tipo: Web/Escritorio según el flujo). Variables: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.",
    "Define URIs de redirección. Variables: `GOOGLE_REDIRECT_URI` (ej. https://tuapp.com/api/auth/google/callback).",
    "Selecciona scopes mínimos necesarios: `gmail.readonly`, `gmail.modify`, `gmail.send`, `gmail.settings.basic`. Variable: `GMAIL_SCOPES` (lista separada por espacios).",
    "Inicia el flujo OAuth: redirige al usuario a la URL de autorización con `response_type=code`, `access_type=offline`, `prompt=consent` para obtener `refresh_token`. Variables en runtime: `state`, `code_verifier` (si usas PKCE).",
    "Intercambia el `code` por tokens en `https://oauth2.googleapis.com/token` (`grant_type=authorization_code`). Persistir: `access_token`, `refresh_token`, `expiry_date`, `token_type`. Variables: `TOKEN_ENCRYPTION_KEY` para almacenamiento seguro.",
    "Renueva el `access_token` con el `refresh_token` (`grant_type=refresh_token`) antes de la expiración. Variables: `TOKEN_REFRESH_WINDOW_SECONDS`.",
    "Configura notificaciones push con Pub/Sub: crea `topic` y `subscription`. Da permisos a `gmail-api-push@system.gserviceaccount.com` como publicador del `topic`. Variables: `GMAIL_PUBSUB_TOPIC` (projects/PROJ/topics/TOPIC), `GMAIL_PUBSUB_SUBSCRIPTION`, `PUBSUB_VERIFICATION_TOKEN`, `WEBHOOK_PUBLIC_URL`.",
    "Llama a `users.watch` con `topicName` y (opcional) `labelIds` para recibir cambios. Guarda `historyId` y usa `users.history.list` con `startHistoryId` para procesar deltas.",
    "Opcional (Google Workspace): Service Account + Delegación a nivel de dominio para cuentas corporativas (impersonación con `subject=user@dominio.com`). Variables: `GOOGLE_APPLICATION_CREDENTIALS`, `WORKSPACE_ADMIN_SUBJECT`.",
    "Alternativa IMAP/SMTP con OAuth2 (XOAUTH2) si no usas Gmail API: Variables `IMAP_HOST=imap.gmail.com`, `IMAP_PORT=993`, `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, junto a `access_token`/`refresh_token`.",
    "Seguridad: cifra tokens en repositorio seguro, rota secretos, restringe el `Client ID` a dominios y URIs conocidos."
  ],
  "helper": [
    "Configurar y verificar OAuth 2.0 end-to-end (consent, scopes, URIs, tokens).",
    "Guardar y rotar `refresh_token` de forma segura con cifrado y auditoría.",
    "Diseñar filtros por remitente/asunto y reglas de etiquetado/archivo automáticas.",
    "Procesar adjuntos (PDF/ZIP), OCR y extracción de datos de facturas.",
    "Enviar correos transaccionales con plantillas, adjuntos y seguimiento de entregas.",
    "Montar notificaciones push (Pub/Sub) con reintentos idempotentes y `historyId`.",
    "Conciliar hilos de correo con entidades de CRM/ERP y estados de factura.",
    "Sincronizar con Google Drive/OneDrive para archivar adjuntos y metadatos.",
    "Trazabilidad y dashboards de actividad (tasa de lectura, respuesta, rebotes).",
    "Buenas prácticas de scopes mínimos, límites de cuota y backoff exponencial."
  ],
  
  "automater": [
    "Entrada de facturas: detectar correos con adjuntos de factura → extraer datos → crear/conciliar en FacturaGPT → etiquetar y archivar el hilo.",
    "Recordatorios de pago: enviar secuencias de follow-up automáticas según fechas de vencimiento y estado de cobro.",
    "Clasificación automática: aplicar etiquetas por cliente/proveedor/proyecto y mover a carpetas o archivarlos.",
    "Enrutado de incidencias: detectar rebotes o reclamaciones y abrir tickets en soporte con SLA.",
    "Onboarding de proveedores: al detectar documentos requeridos, validar y actualizar el maestro de proveedores.",
    "Resumen diario/semanal: generar reportes de actividad (nuevas facturas, vencimientos, respuestas pendientes).",
    "Asignaciones internas: mencionar/derivar correos a responsables según reglas (importe, cliente, prioridad).",
    "Sincronización CRM: crear/actualizar oportunidades/contactos a partir de conversaciones relevantes.",
    "Adjuntos a Drive: guardar PDFs en estructura YYYY/MM/Proveedor y anexar enlaces al hilo."
  ]
}

module.exports = {
  gmailAgent
}

