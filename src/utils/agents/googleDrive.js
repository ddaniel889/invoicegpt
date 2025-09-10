const googleDriveAgent = {
  "overview": "La Google Drive API permite almacenar, compartir y gestionar archivos, con control de permisos y búsquedas avanzadas.",
  "auther": [
    "Habilita Google Drive API en Google Cloud. Variables: `GOOGLE_CLOUD_PROJECT`.",
    "Configura la pantalla de consentimiento OAuth (tipo de usuario, dominios autorizados).",
    "Crea credenciales OAuth 2.0 (Cliente Web/Escritorio). Variables: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`.",
    "Define scopes mínimos. Recomendados: `drive.file` (archivos creados por tu app), `drive.readonly`, `drive.metadata.readonly`, `drive.appdata`. Variable: `GOOGLE_SCOPES` (lista separada por espacios).",
    "Inicia Authorization Code Flow con acceso offline para obtener `refresh_token`. Parámetros: `response_type=code`, `access_type=offline`, `prompt=consent` (primera vez), PKCE opcional (`code_verifier`, `code_challenge`).",
    "Intercambia el `code` en `https://oauth2.googleapis.com/token` (`grant_type=authorization_code`) y persiste `access_token`, `refresh_token`, `expiry_date`, `token_type`. Variables: `TOKEN_ENCRYPTION_KEY`, `TOKEN_STORE` (ruta/secret).",
    "Renueva el `access_token` con `grant_type=refresh_token` antes de expirar. Variable: `TOKEN_REFRESH_WINDOW_SECONDS`. Maneja backoff exponencial y límites de cuota.",
    "Alternativa servidor-servidor: Service Account. Variables: `GOOGLE_APPLICATION_CREDENTIALS` (ruta al JSON), `SERVICE_ACCOUNT_EMAIL`. Comparte la carpeta/Drive con el email del servicio o usa Delegación a nivel de dominio (Google Workspace). Variable opcional: `WORKSPACE_ADMIN_SUBJECT` (impersonación).",
    "Shared Drives: usa `supportsAllDrives=true`, `includeItemsFromAllDrives=true` y especifica `driveId`/`corpora=drive` cuando aplique. Variables: `DRIVE_ID` (si operas en un Drive compartido).",
    "Webhooks de cambios: crea un canal con `changes.watch` → envía a tu `WEBHOOK_PUBLIC_URL`. Variables: `DRIVE_CHANNEL_ID` (UUID), `DRIVE_CHANNEL_TOKEN` (secreto), `WEBHOOK_PUBLIC_URL`, `DRIVE_START_PAGE_TOKEN` (de `changes.getStartPageToken`). Procesa deltas con `changes.list` usando `pageToken` persistente.",
    "Subidas robustas: usa `uploadType=resumable` para archivos grandes y reintentos idempotentes. Variables: `MAX_UPLOAD_MB`, `DRIVE_UPLOAD_CHUNK_MB`.",
    "Seguridad: restringe scopes, cifra secretos, rota claves y limita orígenes/redirects. Variables de control: `ALLOWED_MIME_TYPES`, `MAX_FILE_CONCURRENCY`.",
    "Permisos: crea `permissions` (lector/comentador/editor) y, si procede, define `expirationTime` para accesos temporales."
  ],
  "helper": [
    "Configurar y verificar OAuth 2.0/Service Account end-to-end, con almacenamiento seguro de tokens.",
    "Diseñar una taxonomía de carpetas (empresa/año/mes/proveedor) y reglas de nombrado.",
    "Aplicar metadatos en `appProperties` para búsquedas contables y conciliación con FacturaGPT.",
    "Optimizar búsquedas con `q` (name, mimeType, parents, owners, modifiedTime) y `fields` parciales.",
    "Habilitar `watch`/cambios incrementales para detectar nuevas facturas sin escaneos completos.",
    "Evitar duplicados con `md5Checksum`, tamaño y heurísticas de nombre/fecha.",
    "Implementar subidas `resumable` para PDFs grandes y control de concurrencia.",
    "Gestionar permisos finos por proveedor/asesoría con expiración programada y auditoría.",
    "Compatibilidad con Shared Drives (Drive compartido) y cuentas corporativas (Workspace).",
    "Buenas prácticas: cuotas, backoff, idempotencia y trazabilidad de movimientos entre carpetas."
  ],
  "automater": [
    "Ingreso de facturas: monitorizar carpeta 'Entrada' → validar tipo/duplicados → mover a estructura YYYY/MM/Proveedor y etiquetar metadatos (proveedor, periodoFiscal, importe).",
    "Conciliación con FacturaGPT: tras procesar una factura, actualizar `appProperties` y enlazar el `fileId` al registro interno.",
    "Compartición temporal con asesoría: crear permiso de lectura con `expirationTime` y notificar por email con enlace.",
    "Aprobaciones: mover de 'Pendiente' → 'Aprobada' según validaciones y añadir comentarios/actividad.",
    "Sincronización incremental diaria: usar `changes.list` con `pageToken` persistido para detectar altas/bajas/modificaciones.",
    "Exportación automática: generar reportes (mensual/trimestral) y guardarlos en carpeta 'Reportes' con versionado.",
    "Limpieza y retención: archivar a 'Histórico' o eliminar archivos obsoletos > N días según política.",
    "Detección de duplicados: comparar `md5Checksum`/tamaño y consolidar en una única ubicación.",
    "Enrutado por nombre: reglas tipo `FAC_{proveedor}_{yyyyMM}_{num}.pdf` → carpeta destino específica.",
    "Alertas: webhook cuando llega una factura nueva o cambia un documento clave, con reintentos idempotentes."
  ]
}

module.exports = {
  googleDriveAgent
}



