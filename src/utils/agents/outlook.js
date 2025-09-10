const outlookAgent = {
  "overview": "Outlook se integra mediante Microsoft Graph. La autenticación se realiza con OAuth 2.0 (v2.0) usando permisos delegados o de aplicación. Los endpoints clave son: autorización https://login.microsoftonline.com/{tenant}/oauth2/v2.0/authorize, token https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token y API https://graph.microsoft.com/v1.0. Los ámbitos típicos incluyen Mail.Read, Mail.ReadWrite, Mail.Send y offline_access para refresh tokens.",
  "auther": [
    "1) Registra tu aplicación en Azure AD: Azure Portal → App registrations → New registration. Define si es single-tenant (solo tu organización) o multi-tenant.",
    "2) Configura el Redirect URI (Web o SPA) que usará tu backend/frontend para completar el flujo OAuth 2.0 (Authorization Code con PKCE recomendado para SPA).",
    "3) Crea un Client Secret (para backend/confidential client) y guárdalo de forma segura. Para SPA usa PKCE y evita secretos en el cliente.",
    "4) Concede permisos a Microsoft Graph: delegados (Mail.Read, Mail.Send, Mail.ReadWrite, offline_access) para actuar como usuario; o de aplicación (Application) si necesitas acceso sin usuario (requiere consentimiento de administrador).",
    "5) Flujo Authorization Code (delegated): redirige al usuario a https://login.microsoftonline.com/{TENANT_ID}/oauth2/v2.0/authorize con client_id, scope, redirect_uri, response_type=code, response_mode=query y state/PKCE. Tras el login, intercambia el code en https://login.microsoftonline.com/{TENANT_ID}/oauth2/v2.0/token por access_token y refresh_token.",
    "6) Flujo Client Credentials (application): solicita token en el endpoint /token con grant_type=client_credentials, client_id, client_secret y scope=https://graph.microsoft.com/.default. Úsalo para operaciones de app (sin usuario) cuando los permisos lo permitan.",
    "7) Almacena tokens de forma segura (access y refresh) cifrados. Implementa rotación de refresh_token y manejo de expiración (401 → renovar).",
    "8) Variables recomendadas (env): AZURE_TENANT_ID, AZURE_CLIENT_ID, AZURE_CLIENT_SECRET, MS_GRAPH_SCOPES, MS_GRAPH_REDIRECT_URI, MS_GRAPH_AUTH_URL=https://login.microsoftonline.com/${AZURE_TENANT_ID}/oauth2/v2.0/authorize, MS_GRAPH_TOKEN_URL=https://login.microsoftonline.com/${AZURE_TENANT_ID}/oauth2/v2.0/token, MS_GRAPH_BASE_URL=https://graph.microsoft.com/v1.0.",
    "9) Librerías: usa MSAL (@azure/msal-node para server, @azure/msal-browser para SPA) o Microsoft Graph SDK (@microsoft/microsoft-graph-client) para simplificar auth y llamadas.",
    "10) Webhooks (Change Notifications): crea suscripciones en /subscriptions con resource (p. ej., /me/mailFolders('Inbox')/messages), changeType (created, updated), notificationUrl (https pública con validación), y renueva periódicamente la expiración. Implementa validación del validationToken en el alta."
  ],
  "helper": [
    "Usa incremental consent: solicita solo los scopes necesarios y amplíalos cuando haga falta.",
    "Incluye offline_access para obtener refresh_token y mantener sesiones de larga duración.",
    "Aplica filtrado y paginación: /me/messages?$filter=, $select= campos mínimos, $top para páginas pequeñas.",
    "Preferencia de idioma/contenido: añade encabezados Prefer para recibir cuerpos en texto o HTML según necesidad.",
    "Delta query para sincronizaciones eficientes: /me/mailFolders('Inbox')/messages/delta para cambios incrementales.",
    "Control de cuota y reintentos: respeta 429/Retry-After, usa backoff exponencial y registra correlación (x-ms-request-id).",
    "Seguridad: cifra secretos en repositorio de secretos (p. ej., Azure Key Vault) y en base de datos. No expongas Client Secret en frontends.",
    "Multi-tenant vs single-tenant: ajusta el issuer/authority y el parámetro tenant (organizations, consumers o tenant específico).",
    "Testing seguro: utiliza cuentas y buzones de prueba; evita operar sobre buzones de producción durante el desarrollo.",
    "Cumplimiento: revisa límites de tamaño de adjuntos y políticas de Exchange/Defender que puedan bloquear envíos o lecturas."
  ],
  "automate": [
    "Clasificar y enrutar correos entrantes por remitente/asunto a carpetas específicas y aplicar categorías.",
    "Extraer facturas adjuntas y guardarlas en OneDrive/SharePoint, registrando metadatos en una hoja o ERP.",
    "Generar respuestas automáticas con plantillas (confirmaciones, solicitudes de información, seguimiento de pagos).",
    "Crear resúmenes diarios/semanales de correo (top remitentes, pendientes, incidencias) y enviarlos al equipo.",
    "Disparar workflows cuando lleguen nuevos correos (webhooks): crear tickets, actualizar CRM o lanzar ETL.",
    "Detectar y marcar posibles duplicados o hilos inactivos para limpieza y archivado automatizado.",
    "Programar envíos masivos controlados con seguimiento de aperturas/clicks (donde aplique) y reintentos.",
    "Alertas por SLA: si un correo crítico no tiene respuesta en X horas, escalar y notificar a responsables."
  ]
}

module.exports = {
  outlookAgent
}



