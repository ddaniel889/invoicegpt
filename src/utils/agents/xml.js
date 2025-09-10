const xmlAgent = {
  "overview": "Procesamiento de XML para facturas (Facturae/UBL/PEPPOL), validación XSD, firma y transformación XSLT.",
  "requirements": [
    "Esquemas XSD de los formatos objetivo (Facturae, UBL)",
    "Librerías de firma (XMLDSig/XAdES) si aplica",
    "Plantillas XSLT para transformaciones a PDF/HTML",
    "Mecanismo de validación y reporte de errores",
    "Soporte de namespaces y codificaciones"
  ],
  "prompt": [
    "Explícame cómo validar XML Facturae y UBL",
    "¿Cómo firmo XML con XAdES y sello de tiempo?",
    "Quiero transformar XML a PDF mediante XSL-FO/XSLT",
    "¿Cómo extraigo metadatos clave de un XML de factura?",
    "Necesito verificar integridad y detectar discrepancias"
  ]
}

module.exports = {
  xmlAgent
}


