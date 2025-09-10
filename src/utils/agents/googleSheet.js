const googleSheetAgent = {
  "overview": "Google Sheets API v4 permite leer, escribir y formatear hojas de cálculo desde aplicaciones. La autenticación se realiza mediante OAuth 2.0 (usuarios) o Cuentas de servicio. Los endpoints principales exponen operaciones de valores (spreadsheets.values.get | append | update) y de estructura/formato (spreadsheets.batchUpdate). Suele combinarse con Google Drive API para descubrir archivos, gestionar permisos y crear hojas. Base URL: https://sheets.googleapis.com/v4/spreadsheets.",
  "auther": [
    "Crea o usa un proyecto en Google Cloud y habilita Google Sheets API (y Google Drive API si necesitas descubrir/crear archivos).",
    "Decide entre OAuth 2.0 (flujo de usuario) o Cuenta de servicio (servidor/automatizaciones).",
    "Configurar OAuth 2.0 (si aplica)",
    "Configurar Cuenta de servicio (si aplica)",
    "Autorizar cliente y obtener token",
    "Llamar a la API de Sheets",
    "Manejo de errores y cuotas",
    "Seguridad y despliegue",
  ],
   
  "automater": [
    "Conecta tu CRM/ERP y escribe filas nuevas en una hoja de cálculo automáticamente.",
    "Crea reportes programados (diarios/semanales) con agregados y gráficos actualizados.",
    "Valida datos de entrada (listas desplegables, formatos) antes de insertarlos en Sheets.",
    "Busca y actualiza filas por clave única (ID, email, referencia).",
    "Crea hojas si no existen y establece permisos con Google Drive API.",
    "Genera backups de hojas a CSV/Excel en Google Drive en cada ejecución.",
    "Sincroniza datos entre Sheets y BigQuery/Looker Studio para BI.",
    "Lee adjuntos de Gmail/Drive, parsea datos y añádelos como filas.",
    "Expone un webhook para que otros sistemas registren eventos en Sheets.",
    "Envía alertas (email/Slack) cuando cambien métricas o se superen umbrales."
  ],

}

module.exports = {
  googleSheetAgent
}


