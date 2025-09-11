  const agenciaTributariaAgent = {
  "overview": "Integración con la Agencia Tributaria (AEAT) para SII (Suministro Inmediato de Información del IVA), Facturae y consultas. Autenticación mediante certificado digital y TLS mutuo (mTLS). Soporta Preproducción y Producción, firma electrónica y trazabilidad de envíos, consultas y correcciones.",
  "auther": [
    "Requisitos: certificado cualificado para empresa/representante (FNMT, Camerfirma, ACCV, etc.) y alta en el servicio (p. ej., SII).",
    "Descarga de WSDL/Esquemas: obtén la definición oficial del servicio (SII/Facturae) y revisa operaciones y XSD.",
    "Configurar mTLS: instala el certificado y clave privada en el cliente; añade cadena de confianza de AEAT.",
    "Cliente SOAP (SII): implementa WS-Security según WSDL (cabeceras, firma cuando aplique) y controla timeouts/reintentos.",
    "Firma electrónica: para Facturae/XAdES, aplica XAdES-EPES y considera sellado de tiempo (TSA).",
    "Validación previa: valida XML contra XSD y reglas de negocio; genera logs y correlación (CSV/Número de asiento).",
    "Entornos: prueba primero en Preproducción; cuando todo esté OK solicita Producción y actualiza endpoints.",
    "Operación segura: protege claves en almacenes seguros, rota certificados antes de caducidad y monitoriza errores AEAT."
  ],
  "helper": [
    "Configurar certificados y mTLS para conectar con AEAT (SII/Facturae)",
    "Enviar libros del SII (emitidas/recibidas) de forma automática",
    "Consultar estados (Aceptada/Parcial/Con errores) y reintentos guiados",
    "Validar y firmar XML (XAdES/Facturae) antes del envío",
    "Orquestar envíos por ejercicio/periodo y cierre de IVA",
    "Alertas y dashboard de errores y rechazos de AEAT",
    "Conciliar respuestas AEAT con mi ERP (marcar estados/correcciones)",
    "Pasar de Preproducción a Producción sin interrupciones"
  ],
  "automater": [
    "Reintento automático de errores: filtro estadoAEAT='Con errores'; variables: ejercicio, periodo, csv, nifContraparte.",
    "Envío incremental diario: filtro fechaEmision>=ayer; variables: loteEnvio, numRegistros, empresaId.",
    "Selección por importe: filtro baseImponible>1000; variables: tipoIVA, claveRegimen, etiquetaCliente.",
    "Retener rectificativas: filtro tipoFactura='R'; variables: numFacturaRectificada, causaRectificacion.",
    "Cierre de periodo: filtro ejercicio=YYYY y periodo='MM'/'Tn'; variables: totalBase, totalCuota, asientoDesdeHasta.",
    "Alerta de rechazo inmediata: filtro estadoAEAT='Con errores'; variables: errorCode, errorMessage, csv; acción: notificar (email/Slack).",
    "Conciliación ERP↔AEAT: filtro enviadosHoy; variables: idERP, csv, estadoAEAT; acción: actualizar ERP.",
    "Segmentación por NIF: filtro nifReceptor in lista; variables: prioridad, etiqueta; acción: priorizar envío.",
    "Multiempresa: filtro empresaId in ['A','B']; variables: certificadoAsociado, endpoint; acción: enrutar por empresa.",
    "Archivado de XML firmados: filtro enviados=Sí; variables: rutaDestino, nombreArchivo; acción: guardar almacenamiento.",
    "Control de duplicados: filtro hashFactura o (numFactura+fecha) duplicado; acción: bloquear y notificar; variables: hash, csv.",
    "Lote de rectificativas: filtro tipoFactura='R'; variables: importeRectificacion, referencia; acción: enviar en lote."
  ]
}

module.exports = {
  agenciaTributariaAgent
}

