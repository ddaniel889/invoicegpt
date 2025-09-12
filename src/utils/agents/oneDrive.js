const oneDriveAgent = {
  // descripción clara de por qué usar OneDrive/SharePoint (Microsoft Graph) en FacturaGPT
  overview: `La integración con OneDrive (y bibliotecas de documentos de SharePoint) vía Microsoft Graph
  permite almacenar, organizar y compartir documentos (PDF, XML, CSV, XLSX, imágenes) con permisos finos,
  versionado y búsquedas. En FacturaGPT habilita flujos como: ingreso/clasificación de facturas, aprobaciones
  por carpeta, compartición temporal con expiración, sincronización incremental (delta) y alertas por cambios.`,

  // settings de automate de FacturaGPT — mismo esquema
  data: {
    "title": {
      "description": "cadena de texto describiendo el nombre de la automatización",
      "required": true,
      "type": "ejemplo.pdf"
    },
    "category": {
      "description": "tipo de categoria una de estas: armani | dior",
      "type": "string"
    },
    "remitentes": {
      "description": "un array [email@info.com | email@info.com]",
      "default": 0,
      "type": "0"
    },
    "asunto": {
      "description": "una cadena de texto",
      "type": "string"
    },
    "typeFile": {
      "description": "una cadena de texto",
      "type": "string"
    },
    "shippingDate": {
      "description": "una cadena de texto",
      "type": "[1 día, 2 días]"
    },
    "frequency": {
      "description": "una cadena de texto",
      "type": "[por defecto, 1 hora, 6 horas, 12 horas]"
    },
    "rulesAndFiles": {
      "description": "una cadena de texto",
      "type": "[tags]"
    },
    "variables": {
      "description": "una cadena de texto",
      "type": "[variables]"
    }
  },

  // pasos a seguir para obtener y preparar las claves de OneDrive/Graph
  auther: [
    "En Azure Portal → App registrations, crea una aplicación (single-tenant o multi-tenant) y anota AZURE_TENANT_ID y AZURE_CLIENT_ID.",
    "Configura Redirect URI (Web/SPA). Para backend (confidential client) genera AZURE_CLIENT_SECRET y guárdalo de forma segura; para SPA usa Authorization Code con PKCE (sin secretos en el cliente).",
    "Concede permisos Microsoft Graph mínimos: Files.Read, Files.ReadWrite, Files.Read.All/Files.ReadWrite.All (según alcance), offline_access para refresh tokens.",
    "Completa OAuth 2.0 v2.0 (authorization_code): solicita code en /oauth2/v2.0/authorize y canjéalo en /oauth2/v2.0/token. Persiste ACCESS_TOKEN/REFRESH_TOKEN cifrados y aplica rotación.",
    "Variables recomendadas: MS_GRAPH_SCOPES, MS_GRAPH_REDIRECT_URI, MS_GRAPH_AUTH_URL, MS_GRAPH_TOKEN_URL, MS_GRAPH_BASE_URL=https://graph.microsoft.com/v1.0.",
    "Identifica el objetivo: ONEDRIVE_DRIVE_ID (personal) o SITE_ID + DRIVE_ID (biblioteca de SharePoint). Usa supports/driveId al operar en librerías compartidas.",
    "Subidas grandes: crea upload sessions (resumable) con fragmentos y reintentos idempotentes. Controla concurrencia y chunk size.",
    "Sincronización eficiente: usa delta queries (…/drive/root/delta) para cambios incrementales; para eventos near-real-time emplea Change Notifications (webhooks) sobre la ruta del drive.",
    "Buenas prácticas: respeta 429/Retry-After, limita $select, registra x-ms-request-id para correlación, y aplica política de nombres/carpeta consistente (Empresa/Año/Mes/Proveedor)."
  ],

  // cosas que puede hacer la API de OneDrive/SharePoint en FacturaGPT
  helper: [
    "Diseñar estructura de carpetas (Empresa/Año/Mes/Proveedor) y un naming estable (FAC_{proveedor}_{yyyyMM}_{num}.pdf).",
    "Guardar metadatos: en OneDrive personal, usar nombre/ruta convencionales; en SharePoint, usar columnas de lista (listItem) para búsqueda y reporting.",
    "Evitar duplicados comparando tamaño y hash rápido (quickXorHash/SHA1 cuando esté disponible) antes de subir.",
    "Optimizar búsquedas con select/filter/order y limitar campos devueltos.",
    "Configurar enlaces de compartición con expiración y permisos (lector/edición) para asesoría o auditoría.",
    "Usar upload sessions para PDFs grandes y controlar concurrencia para lotes.",
    "Detectar nuevos documentos con delta queries o suscripciones (webhooks) a la biblioteca objetivo."
  ],

  // ideas listas para activar como automatizaciones (mismo formato: id, title, description)
  suggestions: [
    {
      id: "invoices-intake-onedrive",
      title: "📥 Ingreso de facturas",
      description: "Monitoriza ‘Entrada’, valida tipo/duplicados y mueve a YYYY/MM/Proveedor con versionado."
    },
    {
      id: "sii-archive-onedrive",
      title: "🧾 Archivo SII/AEAT",
      description: "Centraliza XML/CSV fiscales en una biblioteca con control de acceso."
    },
    {
      id: "approvals-by-folder-onedrive",
      title: "✅ Aprobaciones por carpeta",
      description: "Flujo ‘Pendiente’ → ‘Aprobada’ con comentarios y registro de actividad."
    },
    {
      id: "reports-versioning-onedrive",
      title: "📊 Reportes periódicos",
      description: "Genera y versiona reportes mensuales/trimestrales en ‘Reportes’."
    },
    {
      id: "duplicates-detection-onedrive",
      title: "♻️ Detección de duplicados",
      description: "Deduplica por hash/tamaño y consolida en una única ubicación."
    },
    {
      id: "temporary-sharing-onedrive",
      title: "🔗 Compartición temporal",
      description: "Crea enlaces con expiración para asesoría y notifica al responsable."
    },
    {
      id: "delta-sync-onedrive",
      title: "🔄 Sincronización incremental",
      description: "Usa delta queries para altas/bajas/modificaciones sin reexplorar."
    },
    {
      id: "webhook-alerts-onedrive",
      title: "🚨 Alertas por cambios",
      description: "Activa webhooks para avisar cuando llega una factura o se modifica un documento clave."
    },
    {
      id: "contracts-vault-onedrive",
      title: "📜 Bóveda de contratos",
      description: "Clasifica contratos y controla permisos por equipo/área con expiraciones."
    },
    {
      id: "purchase-orders-onedrive",
      title: "🧾 Órdenes de compra",
      description: "Guarda OCs y relaciona con facturas/recepciones para conciliación."
    },
    {
      id: "expense-receipts-onedrive",
      title: "🧾 Gastos y tickets",
      description: "Clasifica tickets escaneados y etiqueta proveedor/importe/periodo."
    },
    {
      id: "bank-statements-onedrive",
      title: "🏦 Extractos bancarios",
      description: "Deposita PDF/CSV bancarios en estructura segura con control de acceso."
    },
    {
      id: "hr-docs-onedrive",
      title: "👔 Documentación RRHH",
      description: "Organiza nóminas y contratos con permisos por empleado."
    },
    {
      id: "projects-deliverables-onedrive",
      title: "📂 Proyectos y entregables",
      description: "Estructura por proyecto/sprint y mantiene versiones y comentarios."
    },
    {
      id: "legal-hold-onedrive",
      title: "⚖️ Legal hold",
      description: "Aplica retención y bloquea edición/borrado en documentos críticos."
    },
    {
      id: "retention-policy-onedrive",
      title: "🗄️ Política de retención",
      description: "Mueve a ‘Histórico’ o elimina archivos obsoletos > N días según política."
    },
    {
      id: "kpi-dashboards-onedrive",
      title: "📈 Dashboards de KPIs",
      description: "Publica salidas de BI en bibliotecas compartidas por área."
    },
    {
      id: "scheduled-backups-onedrive",
      title: "🗃️ Exportación/backup",
      description: "Genera volcados programados de documentos clave."
    },
    {
      id: "naming-router-onedrive",
      title: "🏷️ Enrutado por nombre",
      description: "Mueve archivos por patrón (FAC_{proveedor}_{yyyyMM}_{num})."
    },
    {
      id: "supplier-portal-onedrive",
      title: "🤝 Portal de proveedores",
      description: "Carpetas por proveedor con permisos limitados y caducidad de acceso."
    }
  ]
}

module.exports = {
  oneDriveAgent
}
