const xmlAgent = {
  // descripción clara de por qué usar XML en FacturaGPT
  overview: `El XML es el “idioma común” entre ERPs, bancos, Hacienda y e-commerce.
  En FacturaGPT permite normalizar datos (facturas, pedidos, clientes, stock) en un
  formato validable (XSD), trazable y firmable. Con un único flujo puedes transformar
  documentos heterogéneos (PDF/CSV/JSON) a XML canónico, validarlo y enviarlo a
  destinos (AEAT/ERP/SFTP/HTTP) con control de errores.`,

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

  // pasos/variables para activar el flujo XML único (generar→validar→enviar)
  auther: [
    "Definir el esquema objetivo: XSD/DTD y namespaces (ej.: facturae, UBL, custom ERP). Guardar versión y ubicación.",
    "Mapping de datos: especificar correspondencias campo_origen → xpath_destino. Opcional: transformaciones (XSLT/plantillas).",
    "Entrada única del flujo: aceptar JSON/CSV/Hoja/BD/PDF(OCR) y normalizar a modelo intermedio antes del XML.",
    "Codificación y localización: UTF-8 (recomendado) o ISO-8859-1; formatos de fecha (YYYY-MM-DD), decimales y moneda.",
    "Identificación única: UUID/número de documento/combos (serie+num+fecha) para idempotencia y control de duplicados.",
    "Firma y seguridad (opcional): XAdES-EPES/Facturae; cifrado PGP si el canal lo requiere; hash y sello de tiempo.",
    "Transporte: seleccionar canal (HTTP/S POST/PUT, SFTP/FTP(S), AS2) y credenciales. Definir reintentos y timeouts.",
    "Validación previa: validar XML contra XSD y reglas de negocio; rechazar con detalle de errores.",
    "Versionado: incluir version del esquema en metadatos y conservar XML fuente + transformado.",
    "Observabilidad: logs con correlación, métricas (procesados/errores), y cola de reintentos.",
    "Retención y archivo: política de conservación (ruta YYYY/MM), compresión ZIP y control de acceso."
  ],

  // ayudas/FAQ que el chat del agente puede resolver
  helper: [
    "Cómo diseñar el mapping de datos: del JSON interno a los nodos XML (xpath) y cuándo usar XSLT.",
    "Buenas prácticas de validación XSD y mensajes de error legibles para usuarios.",
    "Firma XAdES/Facturae: cuándo usarla, requisitos de certificado y pasos del flujo.",
    "Estrategias de idempotencia para evitar duplicados (hash de contenido + clave de negocio).",
    "Elección de canal de envío: HTTP/S vs SFTP vs AS2; pros/cons y parámetros.",
    "Conversión inversa: de XML a JSON/CSV para BI o conciliación.",
    "Cómo versionar esquemas y mantener compatibilidad hacia atrás.",
    "Organización de carpeta de archivo y trazabilidad por empresa/periodo/documento."
  ],

  // ideas listas para activar como automatizaciones (id, title, description)
  suggestions: [
    {
      id: "xml-invoice-facturae",
      title: "🧾 Facturae de ventas",
      description: "Genera XML Facturae desde datos internos, valida XSD y firma antes de enviar al destinatario."
    },
    {
      id: "xml-supplier-bills",
      title: "📥 Compras a XML",
      description: "Convierte facturas de proveedor (PDF+OCR/JSON) a XML canónico para integrar con ERP."
    },
    {
      id: "xml-ubl-export",
      title: "🌍 Exportación UBL",
      description: "Publica facturas/pedidos en formato UBL 2.x para clientes o plataformas externas."
    },
    {
      id: "xml-products-daily",
      title: "📦 Catálogo diario",
      description: "Exporta catálogo de productos y stock a XML y súbelo a SFTP del distribuidor."
    },
    {
      id: "xml-order-to-erp",
      title: "🛒 Pedido → ERP",
      description: "Transforma pedidos web a XML de tu ERP y los inserta por HTTP/S o SFTP."
    },
    {
      id: "xml-bank-sepa",
      title: "🏦 SEPA pagos",
      description: "Genera pain.001 XML para pagos y deposítalo en el canal bancario seguro."
    },
    {
      id: "xml-bank-statements",
      title: "📑 Extractos CAMT",
      description: "Normaliza CAMT.053/054 a JSON y a XML canónico para conciliación automática."
    },
    {
      id: "xml-aeat-sii",
      title: "🧾 SII (AEAT)",
      description: "Prepara XML compatibles con SII y deja listo el lote para el conector fiscal."
    },
    {
      id: "xml-shipping-edi",
      title: "🚚 Envíos/EDI",
      description: "Convierte avisos de expedición a XML (DESADV-like) y envía a la red del cliente."
    },
    {
      id: "xml-archive-policy",
      title: "🗄️ Archivado XML",
      description: "Almacena XML firmados y validaciones por YYYY/MM/Empresa con checksum y versionado."
    },
    {
      id: "xml-error-queue",
      title: "🚨 Cola de errores",
      description: "Reintenta automáticamente XML rechazados tras corregir la causa; notifica al responsable."
    },
    {
      id: "xml-as2-gateway",
      title: "🔐 Pasarela AS2",
      description: "Entrega por AS2 con firma/cifrado y MDN de recepción para partners que lo requieren."
    },
    {
      id: "xml-ocr-normalize",
      title: "📚 OCR → XML",
      description: "Extrae campos de PDF (OCR+IA) y genera XML estándar con validación XSD."
    },
    {
      id: "xml-canonical-model",
      title: "🔗 Modelo canónico",
      description: "Define un XML canónico de empresa y publica XSLT para cada partner/sistema."
    },
    {
      id: "xml-dedup-guard",
      title: "🧪 Anti-duplicados",
      description: "Bloquea envíos repetidos por hash/clave de negocio y genera reporte de duplicidad."
    },
    {
      id: "xml-version-upgrade",
      title: "⬆️ Cambio de versión",
      description: "Migra a una nueva versión de XSD manteniendo compatibilidad y pruebas automatizadas."
    },
    {
      id: "xml-kpi-dashboard",
      title: "📊 KPIs de flujo",
      description: "Panel con procesados/errores/tiempos por esquema y destino."
    },
    {
      id: "xml-multi-company",
      title: "🏢 Multiempresa",
      description: "Rutas, certificados y políticas de archivo segregadas por empresaId."
    },
    {
      id: "xml-secure-pgp",
      title: "🔒 Cifrado PGP",
      description: "Cifra XML antes de enviar por SFTP/FTP(S) y gestiona llaves y expiraciones."
    },
    {
      id: "xml-json-dual",
      title: "🔄 XML ⇄ JSON",
      description: "Mantén sincronía en ambos formatos para BI y APIs externas sin perder información."
    }
  ]
}

module.exports = {
  xmlAgent
}
