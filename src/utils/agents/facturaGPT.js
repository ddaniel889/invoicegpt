const facturaGPTAgent = {
    "overview": "La Google Drive API permite almacenar, compartir y gestionar archivos, con control de permisos y búsquedas avanzadas.",
    "auther": [
        "Crea un proyecto en Google Cloud Console y habilita la Google Drive API",
        "Configura la Pantalla de consentimiento OAuth (tipo Interno/Externo), dominios autorizados y scopes",
        "Crea credenciales: OAuth Client ID (Web/Escritorio) y define URIs de redirección",
        "Descarga el JSON del cliente (client_id y client_secret) y guárdalo en un gestor de secretos",
        "Implementa el flujo OAuth 2.0 Authorization Code: redirige al usuario a consentir y recibe el code",
        "Intercambia el code por access_token y refresh_token; almacénalos de forma segura",
        "Usa el refresh_token para renovar el access_token automáticamente cuando expire",
        "Selecciona scopes mínimos necesarios (p.ej. drive.file para solo archivos creados por tu app)",
        "Alternativa servidor-servidor: crea una Service Account y su clave JSON",
    ],
    "helper": [
        "Clasificar automáticamente facturas en carpetas por proveedor, año y mes",
        "Sincronizar facturas desde sistemas externos a una estructura de Drive unificada",
        "Compartir con asesoría/cliente con permisos controlados y revocación programada",
        "Etiquetar archivos con metadatos (appProperties) para búsquedas contables rápidas",
        "Generar enlaces de solo lectura para auditorías y controlar su expiración",
        "Versionado y trazabilidad de cambios para cierres y revisiones fiscales",
        "Flujos de aprobación: mover de 'Pendiente' a 'Aprobada' tras validación",
        "Backups y retención de documentos con políticas por período fiscal",
        "Alertas cuando se sube una factura nueva o se modifica un documento clave",
        "Conciliación documental: detectar duplicados por nombre, hash o metadatos"
    ],
    "automater": [
        "q: filtro de búsqueda en files.list (name, mimeType, createdTime, modifiedTime, parents, owners, appProperties, trashed, fullText)",
        "fields: respuesta parcial para optimizar rendimiento (p.ej. files(id,name,parents,mimeType,appProperties))",
        "orderBy: ordenación (createdTime desc, name, folder, etc.)",
        "pageSize y pageToken: paginación eficiente",
        "supportsAllDrives e includeItemsFromAllDrives: incluir Shared Drives",
        "corpora/corpus y spaces: ámbito de búsqueda (user, drive, domain; drive/appDataFolder)",
        "startPageToken y changes.list/watch: detección de cambios incremental",
        "files.watch: canal de notificaciones push a tu webhook",
        "uploadType (resumable/media/multipart): subidas robustas y con metadatos",
        "appProperties: metadatos privados de tu app (p.ej. proveedor, periodoFiscal, estado)"
    ]
}

module.exports = {
    facturaGPTAgent
}



