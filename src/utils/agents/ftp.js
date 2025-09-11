const ftpAgent = {
    "overview": "Conector FTP/FTPS/SFTP para subir, descargar y organizar facturas y documentos. Soporta FTP clásico, FTPS (TLS explícito/implícito) y SFTP (SSH), con modo pasivo/activo, reintentos y validación de integridad.",
    "auther": [
      "Protocolo: Variables: protocol (ftp|ftps|sftp), secure (explicit|implicit|false en FTPS).",
      "Servidor y puerto: Variables: host, port (21 para FTP/FTPS, 22 para SFTP).",
      "Credenciales: Variables: username, password; para SFTP también privateKey y passphrase (opcional).",
      "Seguridad TLS/SSH: Variables FTPS: rejectUnauthorized (true|false), ca, cert, key; Variables SFTP: knownHosts, hostKeyAlgorithms, strictVendor (opcional).",
      "Red y estabilidad: Variables: passive (true|false en FTP), connTimeoutMs, keepaliveIntervalMs, retries, retryDelayMs, socketTimeoutMs.",
      "Directorios base: Variables: remoteBasePath, localTempPath, ensureDir (true|false), encoding (utf8|latin1), normalizeFilenames (true|false).",
      "Auditoría y logs: Variables: maskSecrets (true|false), logLevel (info|debug), auditTag (empresaId|entorno).",
      "Prueba de conexión: Acción: listar remoteBasePath y validar escritura con un archivo temporal .healthcheck"
    ],
    "helper": [
      "Conectar y validar acceso a servidores FTP/SFTP de asesorías o proveedores",
      "Subir automáticamente facturas generadas a una carpeta remota concreta",
      "Descargar facturas entrantes para su lectura OCR y contabilización",
      "Organizar por proveedor/año/mes con reglas de nombrado y carpetas",
      "Evitar duplicados por nombre, tamaño, fecha o hash antes de procesar",
      "Notificar fallos de transferencia o detección de nuevos archivos",
      "Mover a /procesadas y /errores tras el flujo de validación",
      "Comprimir/descomprimir lotes y normalizar nombres de archivo",
      "Aplicar cifrado/descifrado (p. ej., PGP) previo/posterior a la transferencia",
      "Operar multiempresa con credenciales y rutas segregadas"
    ],
    "automater": [
      "Importación diaria programada (cron): variables: schedule, sourcePath, filePattern, deleteAfter (true|false), moveTo.",
      "Sincronización incremental por fecha de modificación: variables: sinceMinutes, stateFilePath, sourcePath, destPath.",
      "Pipeline de procesamiento: subir a /entrada → procesar → mover a /procesadas o /errores; variables: inputPath, processedPath, errorPath.",
      "Subida/descarga atómica: usar sufijo temporal (.part) y renombrar al finalizar; variables: tempSuffix, verifySize (true|false).",
      "Reintentos con backoff y cuarentena: variables: maxRetries, backoffMs, quarantinePath, errorCodesIgnorados.",
      "Validación de integridad: comparar tamaño o checksum; variables: verifySize (true|false), checksumAlgo (md5|sha256), checksumFilePattern.",
      "Paralelismo controlado: variables: concurrency, batchSize, maxBandwidthKbps (opcional).",
      "Enrutamiento por patrón de nombre: variables: filePattern→rutaDestino (regexRoutes), prioridad.",
      "Multiempresa: enrutar por empresaId con credenciales dedicadas; variables: companyId, credentialsRef, basePathPorEmpresa.",
      "Alertas y observabilidad: variables: onErrorNotifyEmails, webhookUrl, alertOnNoFiles (true|false).",
      "Retención y limpieza: eliminar o archivar ficheros > N días; variables: retentionDays, archivePath, archiveAsZip (true|false).",
      "Cambio automático de modo activo/pasivo según fallo de conexión; variables: passiveFallback (true|false)"
    ]
  }
  
  module.exports = {
    ftpAgent
  }
  
  
  
  