const agenciaTributariaAgent = {
  // VERI*FACTU (AEAT) — mismo esquema que el resto de agentes
  overview: `VERI*FACTU integra FacturaGPT con la AEAT para remitir registros de facturación
  en tiempo (casi) real, con huella encadenada (hash), firma electrónica y QR. Permite trazabilidad,
  control de errores y operación multiempresa en Preproducción/Producción con mTLS.`,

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

  // pasos/variables para activar VERI*FACTU
  auther: [
    "Certificado cualificado (FNMT, Camerfirma, ACCV…) para la empresa/representante. Almacén seguro de clave privada.",
    "Selecciona entorno AEAT_ENV (pre|prod) y carga endpoints/WSDL/XSD oficiales.",
    "Configura mTLS: instala certificado cliente + cadena de confianza; verifica handshake bidireccional.",
    "Valida XML con XSD y reglas de negocio antes del envío (estructura y campos obligatorios).",
    "Implementa huella encadenada: calcula SHA-256 del registro y referencia la huella anterior.",
    "Firma electrónica del registro (p. ej., XAdES-EPES) y sellado de tiempo si procede.",
    "Generación del código QR a partir de los datos del registro para impresión en la factura.",
    "Idempotencia y correlación: guarda identificadores (hash, número, CSV/respuesta AEAT).",
    "Backoff y reintentos ante errores temporales; cola de reenvío para estados ‘Con errores’.",
    "Trazabilidad: logs con requestId/resultado, auditoría y retención de XML/acuse."
  ],

  // ayudas rápidas del conector
  helper: [
    "Configurar certificados y mTLS en el cliente de transporte.",
    "Generar y validar XML de alta/rectificación/anulación del registro.",
    "Calcular la huella encadenada y verificar integridad del histórico.",
    "Aplicar firma XAdES y (opcional) sello de tiempo.",
    "Imprimir/insertar QR en el PDF de la factura.",
    "Consultar estado y motivos de rechazo; preparar reenvíos selectivos.",
    "Operar multiempresa con certificados y rutas segregadas.",
    "Conciliar respuestas de AEAT con el ERP (marcar aceptadas/errores)."
  ],

  // ideas listas para activar como automatizaciones (id, title, description)
  suggestions: [
    {
      id: "vf-realtime-post",
      title: "⚡ Alta en tiempo real",
      description: "Al emitir una factura, genera XML, huella encadenada, firma y remite a AEAT inmediatamente."
    },
    {
      id: "vf-nightly-batch",
      title: "🌙 Lote nocturno",
      description: "Envía en bloque los registros del día con control de número máximo y ventana temporal."
    },
    {
      id: "vf-retry-errors",
      title: "🔁 Reintento de errores",
      description: "Detecta ‘Con errores’, corrige causa y reenvía con backoff e idempotencia."
    },
    {
      id: "vf-rectifications",
      title: "↩️ Rectificativas",
      description: "Genera registro de rectificación referenciando la factura origen y su huella previa."
    },
    {
      id: "vf-cancellations",
      title: "🛑 Anulaciones",
      description: "Emite registro de anulación con motivo y referencias (CSV/identificador previo)."
    },
    {
      id: "vf-period-close",
      title: "📅 Cierre de periodo",
      description: "Consolida totales y verifica continuidad de la cadena de huellas del mes/trimestre."
    },
    {
      id: "vf-priority-nif",
      title: "⭐ Prioridad por NIF",
      description: "Prioriza envíos de determinados clientes/proveedores críticos."
    },
    {
      id: "vf-multi-company",
      title: "🏢 Multiempresa",
      description: "Enruta por empresaId usando su certificado y endpoint correspondientes."
    },
    {
      id: "vf-archive-xml",
      title: "🗂️ Archivado seguro",
      description: "Guarda XML firmados y acuses en almacenamiento con retención y versionado."
    },
    {
      id: "vf-hash-check",
      title: "🔗 Verificación de cadena",
      description: "Recorre registros y valida integridad de huellas; alerta si detecta roturas."
    },
    {
      id: "vf-alerts",
      title: "🚨 Alertas operativas",
      description: "Notifica por email/Slack ante rechazos AEAT o ausencia de acuses en X minutos."
    },
    {
      id: "vf-qr-stamping",
      title: "🏷️ Estampado de QR",
      description: "Inserta el QR y referencias AEAT en el PDF generado antes de su envío al cliente."
    },
    {
      id: "vf-selective-by-amount",
      title: "💶 Selección por importe",
      description: "Remite primero facturas con base imponible > umbral configurable."
    },
    {
      id: "vf-dedup-guard",
      title: "🧪 Anti-duplicados",
      description: "Bloquea reenvíos si coincide hash/número+fecha y registra incidencia."
    },
    {
      id: "vf-dashboard",
      title: "📊 Dashboard de estados",
      description: "Panel con aceptadas, parciales y con errores por empresa/periodo."
    }
  ]
}

module.exports = {
  agenciaTributariaAgent
}
