const facturaGPTAgent = {
  // por qué usar la API nativa de FacturaGPT
  overview: `La API de FacturaGPT unifica 5 módulos clave —Workflows, Agents, Documentos, Tablas y Actividad— 
  para orquestar automatizaciones contables/fiscales, ingesta y extracción documental (OCR+IA), 
  datos estructurados y trazabilidad completa. Permite crear flujos condicionales, lanzar agentes 
  especializados, procesar documentos a gran escala, mantener maestros en tablas y auditar cada paso.`,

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

  // pasos/variables para activar conexión con la API de FacturaGPT (Workflows, Agents, Documentos, Tablas, Actividad)
  auther: [
    // Autenticación y base
    "Genera credenciales en el panel: FACTURAGPT_API_KEY (o CLIENT_ID/CLIENT_SECRET para OAuth). Define FACTURAGPT_BASE_URL y FACTURAGPT_API_VERSION.",
    "Autenticación: Authorization: Bearer <FACTURAGPT_API_KEY> (o OAuth Client Credentials). Usa TLS y almacén seguro de secretos.",
    "Scopes mínimos por módulo: documents.read|write|process, tables.read|write, workflows.read|write|run, agents.read|write|run, activity.read.",
    // Prácticas de plataforma
    "Idempotencia: envía ‘Idempotency-Key’ en altas/ejecuciones para evitar duplicados en reintentos.",
    "Cuotas y paginación: respeta 429/Retry-After con backoff exponencial; pagina con page/limit o cursor.",
    "Webhooks: registra eventos en WEBHOOK_PUBLIC_URL con firma HMAC (WEBHOOK_SECRET). Eventos: document.created/processed, workflow.run.completed, agent.run.completed, table.row.updated, activity.event.logged.",
    // Documentos
    "Subidas de documentos: /v1/documents (resumable para >25MB). Acepta PDF, XML, JPG/PNG, CSV/ZIP; define processingProfile (facturas, tickets, contratos).",
    "Extracción/validación: activa OCR+IA, plantillas y validadores (duplicados, NIF/IVA, fechas). Guarda el ‘documentId’ y el JSON extraído.",
    // Tablas
    "Tablas (dataset): /v1/tables; define esquema (tipos: string, number, date, json) y claves únicas para upsert. Importa CSV/Sheets/JSON.",
    // Workflows
    "Workflows: /v1/workflows (triggers, rules, actions). Soporta ejecución inmediata o programada (cron-like) y variables de contexto.",
    // Agents
    "Agents: /v1/agents para crear agentes especializados (roles, permisos, límites) y ejecutarlos con un input (prompt/variables).",
    // Actividad
    "Actividad: /v1/activity para timeline, calendario y kanban; registra cada acción con correlationId y user/service actor."
  ],

  // ayudas/FAQ que el chat del agente puede resolver (por módulo)
  helper: [
    // Documentos
    "Documentos: cómo subir PDFs en lote, elegir perfil de extracción y validar duplicados antes de exportar.",
    "Documentos: vincular el documentId con un registro interno (tabla) y guardar el PDF/JSON en Drive/OneDrive.",
    // Tablas
    "Tablas: definir esquema, claves únicas y reglas de upsert; importar CSV y normalizar fechas/IVA.",
    "Tablas: crear índices/filtrados para búsquedas rápidas por proveedor/periodo/estado.",
    // Workflows
    "Workflows: crear un flujo con trigger (correo/ftp/webhook), condiciones (importe>1000, proveedor=X) y acciones (etiquetar, exportar, notificar).",
    "Workflows: programar ejecuciones (diarias/semanales) y leer el histórico/errores.",
    // Agents
    "Agents: crear un agente ‘Control de IVA’ con permisos limitados a documentos y tablas fiscales.",
    "Agents: ejecutar un agente con variables (periodo=2025Q3) y recibir un informe resumido.",
    // Actividad
    "Actividad: consultar timeline completo por documento/flujo, ver eventos en calendario y mover tareas en kanban.",
    "Actividad: configurar alertas (email/Slack/WhatsApp) ante fallos/umbral de KPIs."
  ],

  // ideas listas para activar como automatizaciones (Workflows, Agents, Documentos, Tablas, Actividad)
  suggestions: [
    // DOCUMENTOS
    {
      id: "docs-intake-validate",
      title: "📥 Ingesta y validación de facturas",
      description: "Sube PDFs de facturas, extrae campos (CIF, fecha, base, IVA) y bloquea duplicados antes de exportar."
    },
    {
      id: "docs-export-drive",
      title: "🗂️ Exportación a Drive",
      description: "Guarda PDF+JSON en Google Drive con ruta YYYY/MM/Proveedor y enlázalo al registro interno."
    },
    {
      id: "docs-contracts-clauses",
      title: "📜 Contratos con cláusulas",
      description: "Extrae cláusulas clave de contratos y marca riesgos para revisión legal."
    },

    // TABLAS
    {
      id: "tables-suppliers-master",
      title: "👥 Maestro de proveedores",
      description: "Crea una tabla con NIF, razón social, IBAN y condiciones; valida alta/duplicados por NIF."
    },
    {
      id: "tables-upsert-csv",
      title: "⬆️ Upsert desde CSV/Sheets",
      description: "Importa CSV/Sheets a Tablas con claves únicas y normaliza campos fecha/moneda."
    },
    {
      id: "tables-kpi-snapshot",
      title: "📊 Snapshot de KPIs",
      description: "Escribe métricas diarias (ventas, gastos, morosidad) para dashboards externos."
    },

    // WORKFLOWS
    {
      id: "wf-approval-invoices",
      title: "✅ Aprobación de facturas",
      description: "Flujo: si importe > 1.000€ → asigna revisor, espera aprobación y notifica al aprobar/rechazar."
    },
    {
      id: "wf-sii-prep",
      title: "🧾 Preparación SII",
      description: "Construye dataset SII desde documentos validados y deja lote listo para conector fiscal."
    },
    {
      id: "wf-schedule-monthly",
      title: "🗓️ Programación mensual",
      description: "Ejecuta el flujo de cierre el 1º laborable del mes y genera reportes en Drive."
    },
    {
      id: "wf-error-queue",
      title: "🚨 Cola de errores",
      description: "Detecta ejecuciones fallidas, reintenta con backoff e informa al responsable."
    },

    // AGENTS
    {
      id: "agent-vat-control",
      title: "🧮 Agente Control de IVA",
      description: "Analiza el periodo, detecta incoherencias y sugiere ajustes antes del cierre."
    },
    {
      id: "agent-procurement",
      title: "🛒 Agente Compras",
      description: "Cruza precios por proveedor y propone optimización de compras por volumen."
    },
    {
      id: "agent-reporting",
      title: "📑 Agente Reporting",
      description: "Genera un resumen semanal de KPIs y lo envía por email/WhatsApp al equipo."
    },
    {
      id: "agent-dup-detection",
      title: "🕵️ Duplicados y fraude",
      description: "Escanea documentos y tablas para detectar duplicidades y patrones anómalos."
    },

    // ACTIVIDAD
    {
      id: "activity-timeline",
      title: "🗂️ Timeline 360º",
      description: "Consolida eventos por documento/tabla/workflow y muestra la trazabilidad completa."
    },
    {
      id: "activity-calendar-deadlines",
      title: "📅 Calendario fiscal",
      description: "Calendario con vencimientos (IVA, retenciones) y tareas de cierre por responsable."
    },
    {
      id: "activity-kanban-ops",
      title: "🧭 Kanban operativo",
      description: "Tablero de tareas (Pendiente/En curso/Hecho) vinculado a documentos y flujos."
    },

    // CROSS / INTEGRACIONES
    {
      id: "cross-gmail-intake",
      title: "✉️ Entrada Gmail → Documentos",
      description: "Importa adjuntos de Gmail, procesa facturas y alimenta Tablas/Workflows automáticamente."
    },
    {
      id: "cross-whatsapp-notify",
      title: "📣 Notificaciones WhatsApp",
      description: "Avisos de aprobación/rechazo y KPIs clave al equipo por WhatsApp OUT."
    },
    {
      id: "cross-audit-trail",
      title: "🔒 Auditoría y cumplimiento",
      description: "Exporta la traza de Actividad para auditoría externa con filtros por periodo/empresa."
    }
  ]
}

module.exports = {
  facturaGPTAgent
}
