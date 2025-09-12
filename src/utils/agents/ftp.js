const ftpAgent = {
  // descripción clara de por qué usar FTP/FTPS/SFTP en FacturaGPT
  overview: `Conector FTP/FTPS/SFTP para subir, descargar y organizar facturas y documentos.
  Soporta FTP clásico, FTPS (TLS explícito/implícito) y SFTP (SSH), con modo pasivo/activo,
  reintentos, validación de integridad y rutas por proveedor/año/mes. Ideal para integrarse
  con asesorías, ERPs legados y depósitos externos.`,

  // settings de automate de FacturaGPT — mismo esquema estándar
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

  // pasos/variables de conexión y robustez
  auther: [
    "Protocolo: Variables: protocol (ftp|ftps|sftp), secure (explicit|implicit|false en FTPS).",
    "Servidor/puerto: Variables: host, port (21 FTP/FTPS, 22 SFTP).",
    "Credenciales: Variables: username, password; para SFTP: privateKey y passphrase (opcional).",
    "Seguridad TLS/SSH: FTPS → rejectUnauthorized (true|false), ca, cert, key. SFTP → knownHosts, hostKeyAlgorithms, strictVendor (opcional).",
    "Red/estabilidad: Variables: passive (true|false en FTP), connTimeoutMs, keepaliveIntervalMs, retries, retryDelayMs, socketTimeoutMs.",
    "Directorios base: Variables: remoteBasePath, localTempPath, ensureDir (true|false), encoding (utf8|latin1), normalizeFilenames (true|false).",
    "Auditoría/logs: Variables: maskSecrets (true|false), logLevel (info|debug), auditTag (empresaId|entorno).",
    "Prueba de conexión: listar remoteBasePath y validar escritura con un archivo temporal .healthcheck."
  ],

  // ayudas/FAQ que el chat del agente puede resolver
  helper: [
    "Conectar y validar acceso a servidores FTP/SFTP de asesorías o proveedores.",
    "Subir automáticamente facturas generadas a una carpeta remota concreta.",
    "Descargar facturas entrantes para OCR y contabilización.",
    "Organizar por proveedor/año/mes con reglas de nombrado y carpetas.",
    "Evitar duplicados por nombre, tamaño, fecha o hash antes de procesar.",
    "Notificar fallos de transferencia o detección de nuevos archivos.",
    "Mover a /procesadas y /errores tras el flujo de validación.",
    "Comprimir/descomprimir lotes y normalizar nombres de archivo.",
    "Aplicar cifrado/descifrado (PGP) previo/posterior a la transferencia.",
    "Operar multiempresa con credenciales y rutas segregadas."
  ],

  // ideas listas para activar como automatizaciones (id, title, description)
  suggestions: [
    {
      id: "daily-import-cron",
      title: "🗓️ Importación diaria programada",
      description: "Descarga archivos de /entrada según patrón y los mueve a la estructura YYYY/MM/Proveedor."
    },
    {
      id: "incremental-sync",
      title: "🔄 Sincronización incremental",
      description: "Sincroniza por fecha de modificación desde los últimos N minutos con state persistente."
    },
    {
      id: "processing-pipeline",
      title: "🏭 Pipeline de procesamiento",
      description: "Sube a /entrada → valida/extrae → mueve a /procesadas o /errores con trazabilidad."
    },
    {
      id: "atomic-transfer",
      title: "🧪 Transferencia atómica",
      description: "Usa sufijo .part y renombrado al finalizar para evitar lecturas incompletas."
    },
    {
      id: "retry-and-quarantine",
      title: "🛡️ Reintentos y cuarentena",
      description: "Reintentos con backoff; si persiste el error, mueve a /cuarentena para revisión."
    },
    {
      id: "integrity-check",
      title: "✅ Validación de integridad",
      description: "Verifica tamaño o checksum (md5/sha256) contra archivo de control o metadatos."
    },
    {
      id: "controlled-parallelism",
      title: "⚙️ Paralelismo controlado",
      description: "Procesa en lotes con concurrency y limitación de ancho de banda."
    },
    {
      id: "name-routing",
      title: "🏷️ Enrutado por nombre",
      description: "Aplica regexRoutes (FAC_{proveedor}_{yyyyMM}_{num}.pdf) para decidir carpeta destino."
    },
    {
      id: "multi-company",
      title: "🏢 Multiempresa",
      description: "Rutas y credenciales segregadas por companyId con auditoría por entorno."
    },
    {
      id: "alerts-observability",
      title: "🚨 Alertas y observabilidad",
      description: "Webhook/email ante errores, sin archivos detectados o transferencias lentas."
    },
    {
      id: "retention-cleanup",
      title: "🗄️ Retención y limpieza",
      description: "Archiva o elimina ficheros > N días; opcional empaquetar en ZIP antes de archivar."
    },
    {
      id: "mode-fallback",
      title: "🔁 Fallback activo/pasivo",
      description: "Cambia automáticamente entre activo y pasivo si la conexión falla en FTP."
    }
  ]
}

module.exports = {
  ftpAgent
}
