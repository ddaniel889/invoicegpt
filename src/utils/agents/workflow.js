const workflowAgent = {
  // por qué usar el orquestador de Workflows en FacturaGPT
  overview: `El orquestador de Workflows conecta APIs y módulos (Documentos, Tablas, Agents, Correos, Drives, ERPs)
  para automatizar procesos con triggers, condiciones y acciones encadenadas. Permite versionar flujos,
  testearlos en sandbox, monitorizar ejecuciones y operar con idempotencia, reintentos y trazabilidad completa.`,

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

  // pasos/variables para activar Workflows en el orquestador
  auther: [
    "Conexiones: prepara credenciales/API Keys de los conectores a usar (Gmail/Outlook, Drive/OneDrive, FTP, ERP, etc.) en un almacén seguro.",
    "Permisos: define scopes mínimos por conector y habilita RBAC por rol/equipo. Variables: WORKFLOW_TOKEN, CONNECTOR_SCOPES[].",
    "Triggers: configura origen del evento (cron, webhook, correo entrante, carpeta vigilada, cambio en tabla). Variables: TRIGGER_TYPE, CRON_EXPR|WEBHOOK_SECRET.",
    "Contexto/variables: declara variables de entrada y de entorno (empresaId, periodo, rutas, umbrales). Variables: WF_CTX_{...}.",
    "Transformaciones: mapea datos entre pasos (plantillas, expresiones, scripts ligeros). Define validaciones previas.",
    "Idempotencia: activa Idempotency-Key por ejecución y define claves de negocio para evitar duplicados.",
    "Reintentos/Backoff: configura reintentos por step ante 5xx/timeout con backoff exponencial y límite. Variables: RETRY_MAX, BACKOFF_MS.",
    "Errores y ramas: diseña rutas onSuccess/onError con colas de reintento, cuarentena y notificaciones.",
    "Observabilidad: habilita logs estructurados, métricas (duración, éxito, throughput) y alertas. Variables: ALERT_EMAILS/WEBHOOK.",
    "Versionado y despliegue: usa versiones de workflow, pruebas A/B y promoción dev→prod con rollback rápido."
  ],

  // ayudas/FAQ que el chat del agente puede resolver
  helper: [
    "¿Cómo conecto dos servicios y paso datos entre pasos con transformaciones?",
    "Quiero definir triggers (cron/webhook/correo/carpeta) y condiciones por importe, proveedor o estado.",
    "¿Cómo testeo el flujo con datos de ejemplo y activo un ‘dry-run’ sin efectos reales?",
    "Necesito evitar duplicados: ¿qué claves uso para idempotencia y cómo diseño la deduplicación?",
    "Quiero manejar errores por step con reintentos y cuarentena; ¿cómo configuro onError?",
    "¿Cómo monitorizo ejecuciones (KPIs) y recibo alertas ante fallos o lentitud?",
    "¿Cómo promuevo una versión de workflow a producción y hago rollback si algo falla?",
    "¿Puedo inyectar secretos/variables por entorno y limitar permisos por rol/equipo?"
  ],

  // ideas listas para activar como automatizaciones (id, title, description)
  suggestions: [
    {
      id: "wf-invoices-intake-email",
      title: "📥 Ingesta de facturas por email",
      description: "Trigger Gmail/Outlook → extrae adjuntos → Documentos → valida duplicados → guarda en Drive/OneDrive y registra en Tablas."
    },
    {
      id: "wf-approval-over-threshold",
      title: "✅ Aprobación por umbral",
      description: "Si importe > 1.000€ → asigna revisor → espera aprobación → exporta a ERP (Odoo/Holded) y notifica."
    },
    {
      id: "wf-sii-preparation",
      title: "🧾 Preparación SII/AEAT",
      description: "Agrupa documentos validados → construye dataset → deposita XML en carpeta SII → lanza conector fiscal."
    },
    {
      id: "wf-recurring-reports",
      title: "📊 Reportes recurrentes",
      description: "Cron mensual → calcula KPIs (ventas, cobros, IVA) desde Tablas → genera PDF/CSV → envía por Gmail/WhatsApp OUT."
    },
    {
      id: "wf-ftp-ingest-drive-archive",
      title: "📡 FTP → Procesar → Archivar",
      description: "SFTP entrante → valida nombre/tamaño → Documentos (OCR) → Tablas → mueve a /procesadas o /errores."
    },
    {
      id: "wf-dunning-sequence",
      title: "⏰ Reclamación de cobros",
      description: "Detecta facturas vencidas en Tablas → envía secuencia (email/WhatsApp) → marca estados y registra actividad."
    },
    {
      id: "wf-xml-canonical-export",
      title: "🔗 Exportación XML canónica",
      description: "Convierte registros a XML (XSD canónico) → valida → envía por SFTP/HTTP con idempotencia."
    },
    {
      id: "wf-anomaly-detection",
      title: "🕵️ Detección de anomalías",
      description: "Analiza importes/fechas/proveedor → marca outliers → abre tarea en Kanban y notifica al responsable."
    },
    {
      id: "wf-inventory-sync",
      title: "📦 Sincronía de inventario",
      description: "Integra ERP ⇄ eCommerce/Telematel → actualiza stock/precio y registra cambios en Tablas."
    },
    {
      id: "wf-vat-close-checklist",
      title: "📅 Cierre de IVA",
      description: "Checklist automatizado: validaciones, totales por tipo, exportación de soportes y evidencia en Actividad."
    },
    {
      id: "wf-email-to-ticket",
      title: "🎫 Email → Ticket",
      description: "Convierte correos de incidencias en tareas Kanban con SLA y menciones al equipo."
    },
    {
      id: "wf-contracts-classification",
      title: "📜 Clasificación de contratos",
      description: "OCR+IA para cláusulas → etiqueta riesgo → guarda en carpeta legal y genera resumen."
    },
    {
      id: "wf-bank-statement-reconcile",
      title: "🏦 Conciliación bancaria",
      description: "Ingesta de CSV/CAMT → reglas de matching → marca facturas como pagadas en ERP/Tablas."
    },
    {
      id: "wf-supplier-onboarding",
      title: "🤝 Alta de proveedor",
      description: "Formulario/Sheets → valida NIF/IBAN → crea en Tablas/ERP → solicita documentos por Gmail/WhatsApp."
    },
    {
      id: "wf-low-stock-alerts",
      title: "📉 Alertas de stock",
      description: "Si stock < umbral → enviar aviso a compras y generar propuesta de reposición."
    },
    {
      id: "wf-drive-watch-folder",
      title: "👀 Carpeta vigilada",
      description: "Nuevo archivo en Drive/OneDrive → clasifica por nombre → procesa según tipo → enruta a destino."
    },
    {
      id: "wf-error-queue",
      title: "🚨 Cola de errores",
      description: "Centraliza fallos de steps → reintenta con backoff → si persiste, abre incidencia y notifica."
    },
    {
      id: "wf-multi-company-routing",
      title: "🏢 Enrutado multiempresa",
      description: "Deriva acciones por companyId (series, impuestos, carpetas) con aislamiento de secretos."
    },
    {
      id: "wf-kpi-dashboard-writer",
      title: "📈 Escritor de KPIs",
      description: "Calcula y persiste métricas diarias en Tablas para dashboards externos (BI)."
    },
    {
      id: "wf-audit-export",
      title: "🔒 Exportación de auditoría",
      description: "Genera informe de Actividad (timeline/eventos) por periodo y lo deposita en almacenamiento seguro."
    }
  ]
}

module.exports = {
  workflowAgent
}
