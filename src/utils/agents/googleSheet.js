const googleSheetAgent = {
  // descripción clara de por qué usar Google Sheets en FacturaGPT
  overview: `Google Sheets API v4 encaja con FacturaGPT para leer/escribir datos operativos,
  crear reportes automáticos y orquestar validaciones/formatos desde hojas compartidas.
  Ideal para registrar facturas, KPIs, conciliaciones y configuraciones de workflows
  con control de permisos y trazabilidad.`,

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

  // pasos a seguir para obtener y preparar las claves de Google Sheets (y Drive si aplica)
  auther: [
    "Crea un proyecto en Google Cloud y habilita Google Sheets API y, si necesitas crear/descubrir archivos, Google Drive API.",
    "Elige autenticación: OAuth 2.0 (usuario final) o Cuenta de servicio (servidor/automatización).",
    "OAuth 2.0: crea credenciales (Web/Escritorio), define GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET y GOOGLE_REDIRECT_URI; solicita scopes mínimos (spreadsheets, drive.file si creas archivos).",
    "Cuenta de servicio: descarga GOOGLE_APPLICATION_CREDENTIALS (JSON) y comparte la hoja/carpeta con el email de la cuenta de servicio; opcional delegación de dominio (WORKSPACE_ADMIN_SUBJECT).",
    "Completa el Authorization Code Flow (si OAuth) para obtener ACCESS_TOKEN/REFRESH_TOKEN y guárdalos cifrados (TOKEN_ENCRYPTION_KEY) con rotación y renovación anticipada.",
    "Define variables: SPREADSHEET_ID (archivo de trabajo), SHEET_TITLE o SHEET_ID (pestaña), VALUE_INPUT_OPTION=RAW|USER_ENTERED, INSERT_DATA_OPTION=INSERT_ROWS, MAJOR_DIMENSION=ROWS.",
    "Optimiza cuotas: usa batchUpdate para formatos/estructura, agrupa lecturas/escrituras en bloques, limita rangos con A1Notation (p. ej., Hoja1!A2:G).",
    "Buenas prácticas: encabezados fijos en fila 1, claves únicas para upsert (ID/email/ref), control de concurrencia, backoff ante 429 y logging de cambios."
  ],

  // ayudas/FAQ que el chat del agente puede resolver
  helper: [
    "Cómo mapear columnas de la hoja con campos internos (headers → propiedades).",
    "Diferencias entre RAW y USER_ENTERED (mantener números/fechas/formulas).",
    "Append vs update: añadir nuevas filas o actualizar por clave única.",
    "Crear pestañas nuevas, cambiar títulos y aplicar formatos condicionales.",
    "Validación de datos (listas desplegables) y protección de rangos críticos.",
    "Uso de named ranges para configurar mapeos/constantes de un workflow.",
    "Búsquedas eficientes: leer solo columnas necesarias con A1Notation (A:C).",
    "Generar tablas dinámicas y gráficos con batchUpdate.",
    "Exportar hoja a CSV/XLSX y guardar en Drive con versionado.",
    "Buenas prácticas de cuotas y paginación de datos grandes."
  ],

  // ideas listas para activar como automatizaciones (id, title, description)
  suggestions: [
    {
      id: "invoices-journal",
      title: "📑 Libro de facturas",
      description: "Añade cada factura procesada como una fila (fecha, proveedor, base, IVA, total, estado)."
    },
    {
      id: "kpi-daily-dashboard",
      title: "📈 KPIs diarios",
      description: "Escribe métricas diarias (ingresos, gastos, tickets) y actualiza gráficos."
    },
    {
      id: "bank-reconciliation",
      title: "🏦 Conciliación bancaria",
      description: "Importa movimientos y marca conciliados con reglas desde una hoja de control."
    },
    {
      id: "inventory-sync",
      title: "📦 Inventario",
      description: "Sincroniza stock desde ERP y registra ajustes/roturas por fecha."
    },
    {
      id: "crm-leads-sync",
      title: "👥 Leads CRM",
      description: "Crea/actualiza leads en una hoja y lanza workflows según etapas."
    },
    {
      id: "payments-followup",
      title: "⏰ Seguimiento de cobros",
      description: "Lista facturas vencidas y dispara recordatorios/estados desde la hoja."
    },
    {
      id: "supplier-master",
      title: "🤝 Maestro de proveedores",
      description: "Mantén datos y estados KYC; usa validaciones y colores por riesgo."
    },
    {
      id: "expense-tracker",
      title: "🧾 Gastos y tickets",
      description: "Agrega tickets OCR a filas con categorías y centro de coste."
    },
    {
      id: "projects-timesheet",
      title: "⏱️ Timesheet",
      description: "Consolida horas por proyecto y genera sumarios por semana/mes."
    },
    {
      id: "pricing-catalog",
      title: "🏷️ Catálogo de precios",
      description: "Gestiona listas de precios y empuja cambios al e-commerce/ERP."
    },
    {
      id: "etl-staging",
      title: "🧪 Staging ETL",
      description: "Hoja intermedia para validar y normalizar datos antes de cargar al sistema."
    },
    {
      id: "alerts-thresholds",
      title: "🚨 Alertas por umbrales",
      description: "Genera alertas cuando KPIs superen límites y envía aviso por email/Slack."
    },
    {
      id: "report-monthly-export",
      title: "📤 Exportación mensual",
      description: "Crea reportes mensuales y guarda copias en Drive (‘Reportes/AAAA-MM’)."
    },
    {
      id: "mapping-tables",
      title: "🔗 Tablas de mapeo",
      description: "Mantén equivalencias (proveedores, cuentas contables) para tus flujos."
    },
    {
      id: "workflow-config-sheet",
      title: "⚙️ Config de workflows",
      description: "Centraliza parámetros (umbrales, emails, rutas) directamente en una hoja."
    },
    {
      id: "anomalies-flag",
      title: "🕵️ Detección de anomalías",
      description: "Marca filas sospechosas (duplicados, importes atípicos) con formato condicional."
    },
    {
      id: "purchases-orders-log",
      title: "🧾 Registro de OCs",
      description: "Crea/actualiza órdenes de compra y su estado de recepción/facturación."
    },
    {
      id: "calendar-capacity",
      title: "📅 Capacidad/planificación",
      description: "Planifica carga por equipo y colorea conflictos automáticamente."
    },
    {
      id: "csat-nps-log",
      title: "💬 CSAT/NPS",
      description: "Registra valoraciones de clientes y calcula promedios automáticos."
    },
    {
      id: "audit-trail",
      title: "🗂️ Trazabilidad",
      description: "Escribe un log de ejecuciones (fecha, actor, cambios) en una hoja de auditoría."
    }
  ]
}

module.exports = {
  googleSheetAgent
}
