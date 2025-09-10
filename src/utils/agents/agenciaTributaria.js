  const agenciaTributariaAgent = {
  "overview": "Integración con la Agencia Tributaria (AEAT) para presentación y consulta de facturas/Modelos vía servicios web y certificados.",
  "requirements": [
    "Certificado digital (FNMT) o certificado de sede (firma) válido",
    "Acceso a los servicios web de AEAT (SII/Facturae/Modelos según aplique)",
    "Política de certificados y cadena de confianza instalada",
    "Cliente SOAP/REST según servicio (p. ej., SII: SOAP)",
    "Sellado de tiempo y firma XAdES/Facturae si corresponde",
    "Entorno de pruebas (preproducción) y de producción"
  ],
  "prompt": [
    "¿Cómo envío facturas a AEAT (SII/Facturae) desde FacturaGPT?",
    "Guíame para firmar electrónicamente con XAdES y certificados FNMT",
    "Quiero consultar estados y errores de presentación",
    "¿Cómo configuro entornos de pruebas y paso a producción?",
    "Necesito validar XML Facturae antes del envío"
  ]
}

module.exports = {
  agenciaTributariaAgent
}

