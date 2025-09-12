const googleDriveAgent = {
  // descripción clara de por qué usar Google Drive en FacturaGPT
  overview: `La Google Drive API encaja perfecto con FacturaGPT porque permite
  almacenar, organizar y compartir documentos (PDF, XML, CSV, XLSX, imágenes) con
  permisos finos y búsquedas avanzadas. Facilita flujos como: ingreso y clasificación
  de facturas, versionado de reportes, aprobaciones por carpetas y sincronización
  incremental sin reescanear todo.`,

  // settings de automate de FacturaGPT — siempre el mismo esquema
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
  
  // pasos a seguir para obtener y preparar las claves de Google Drive
  auther: [
    "Crea un proyecto en Google Cloud y habilita Drive API (GOOGLE_CLOUD_PROJECT).",
    "Crea credenciales OAuth 2.0 (Web/Escritorio) y configura GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET y GOOGLE_REDIRECT_URI.",
    "Selecciona scopes mínimos: drive.file (recomendado), drive.readonly, drive.metadata.readonly, drive.appdata. Define GOOGLE_SCOPES.",
    "Completa Authorization Code Flow con acceso offline y guarda ACCESS_TOKEN/REFRESH_TOKEN cifrados (TOKEN_ENCRYPTION_KEY).",
    "Alternativa servidor-servidor: Service Account (GOOGLE_APPLICATION_CREDENTIALS). Comparte la carpeta/Drive con el email del servicio o usa delegación de dominio (WORKSPACE_ADMIN_SUBJECT).",
    "Si operas en Shared Drives, activa supportsAllDrives/includeItemsFromAllDrives y especifica DRIVE_ID.",
    "Para cambios incrementales, usa changes.getStartPageToken y changes.list con pageToken persistido; opcional webhook (changes.watch) hacia WEBHOOK_PUBLIC_URL.",
    "Subidas robustas: uploadType=resumable para archivos grandes, con reintentos idempotentes (MAX_UPLOAD_MB, DRIVE_UPLOAD_CHUNK_MB).",
    "Buenas prácticas: limitar tipos (ALLOWED_MIME_TYPES), controlar concurrencia (MAX_FILE_CONCURRENCY), aplicar backoff ante cuotas y registrar fileId/md5Checksum."
  ],

  // ayudas rápidas que puede resolver el chat del agente
  helper: [
    "Definir una taxonomía de carpetas (Empresa/Año/Mes/Proveedor) y naming FAC_{proveedor}_{yyyyMM}_{num}.pdf.",
    "Usar appProperties para metadatos (proveedor, periodoFiscal, importe) y búsquedas contables.",
    "Optimizar consultas con `q` (name, mimeType, parents, modifiedTime) y `fields` parciales para reducir cuota.",
    "Evitar duplicados con md5Checksum/tamaño y heurísticas de nombre/fecha.",
    "Configurar permisos temporales (expirationTime) para asesoría/auditoría y registrar accesos.",
    "Implementar subidas resumables y control de concurrencia en lotes pesados.",
    "Detectar nuevas facturas con changes.list + pageToken en lugar de re-explorar la carpeta completa."
  ],

  // ideas listas para activar como automatizaciones (igual estructura que antes)
  suggestions: [
    {
      id: "invoices-intake",
      title: "📥 Ingreso de facturas",
      description: "Monitoriza ‘Entrada’, valida tipo/duplicados y mueve a YYYY/MM/Proveedor con metadatos."
    },
    {
      id: "sii-export",
      title: "🧾 Exportación SII/AEAT",
      description: "Deja en ‘SII/Salidas’ los XML/CSV necesarios para su presentación."
    },
    {
      id: "approvals-folder",
      title: "✅ Aprobaciones por carpeta",
      description: "Flujo ‘Pendiente’ → ‘Aprobada’ con comentarios y trazabilidad."
    },
    {
      id: "reports-archival",
      title: "📊 Reportes periódicos",
      description: "Genera y versiona reportes mensuales/trimestrales en ‘Reportes’."
    },
    {
      id: "duplicates-merge",
      title: "♻️ Detección de duplicados",
      description: "Compara md5Checksum/tamaño y consolida en una única ubicación."
    },
    {
      id: "temporary-sharing",
      title: "🔗 Compartición temporal",
      description: "Crea permisos de lectura con expiración para asesoría y notifica."
    },
    {
      id: "incremental-sync",
      title: "🔄 Sincronización incremental",
      description: "Usa changes.list + pageToken para altas/bajas/modificaciones."
    },
    {
      id: "webhook-alerts",
      title: "🚨 Alertas por webhook",
      description: "Notifica cuando llega una factura o cambia un documento clave."
    },
    {
      id: "contracts-vault",
      title: "📜 Bóveda de contratos",
      description: "Clasifica, etiqueta y controla acceso a contratos y anexos."
    },
    {
      id: "purchase-orders",
      title: "🧾 Órdenes de compra",
      description: "Guarda y relaciona OCs con facturas y recepciones."
    },
    {
      id: "expense-receipts",
      title: "🧾 Gastos y tickets",
      description: "Clasifica tickets escaneados y extrae importes/IVA."
    },
    {
      id: "bank-statements",
      title: "🏦 Extractos bancarios",
      description: "Deposita PDF/CSV de bancos en estructura segura y etiquetada."
    },
    {
      id: "hr-docs",
      title: "👔 Documentación RRHH",
      description: "Organiza nóminas y contratos con permisos por empleado."
    },
    {
      id: "projects-uploads",
      title: "📂 Proyectos y entregables",
      description: "Estructura por proyecto/sprint y mantiene versiones."
    },
    {
      id: "inventory-files",
      title: "📦 Inventario y catálogos",
      description: "Centraliza CSV/XLSX de productos para ETL posteriores."
    },
    {
      id: "legal-holds",
      title: "⚖️ Legal hold",
      description: "Bloquea edición/borrado de documentos bajo retención legal."
    },
    {
      id: "retention-policy",
      title: "🗄️ Política de retención",
      description: "Archiva o elimina archivos obsoletos > N días según política."
    },
    {
      id: "kpi-dashboards",
      title: "📈 Dashboards de KPIs",
      description: "Publica salidas de BI en carpetas compartidas por área."
    },
    {
      id: "backup-exports",
      title: "🗃️ Exportación/backup",
      description: "Genera volcados programados de documentos clave."
    },
    {
      id: "naming-router",
      title: "🏷️ Enrutado por nombre",
      description: "Mueve archivos según patrones (FAC_{proveedor}_{yyyyMM}_{num})."
    }
  ]
}

module.exports = {
  googleDriveAgent
}
