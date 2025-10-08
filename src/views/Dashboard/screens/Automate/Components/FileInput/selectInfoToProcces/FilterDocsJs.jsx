import dateTypeVariable from './assets/DateTypeVariableWhite.svg'
import financialDocumentsIcon from './assets/FinancialDocumentsIcon.svg'
import invoiceIcon from './assets/InvoiceIcon.svg'
export const FilterDocsJs = {
  "DocumentosFinancieros": {
    "icon": financialDocumentsIcon,
    "title": "Documentos Financieros",
    "value": "DocumentosFinancieros",
    "items": [
      {
        "icon": invoiceIcon,
        "title": "Invoice",
        "value": "invoice",
        "items": [
          {
            "title": "Issue",
            "value": "issueDate",
            "description": "Fecha en la que se ha generado la factura",
            "type": "Fechaaa",
            "icon": dateTypeVariable
          },
          {
            "title": "Issuer",
            "value": "issuerTaxId",
            "description": "Código fiscal del emisor del documento",
            "type": "Texto"
          },
          {
            "title": "Issuer",
            "value": "issuerName",
            "description": "Nombre o razón social de la empresa que emite la factura",
            "type": "Texto"
          },
          {
            "title": "Issuer",
            "value": "issuerAddress",
            "description": "Dirección fiscal o comercial del emisor",
            "type": "Ubicación local"
          },
          {
            "title": "Client",
            "value": "clientTaxId",
            "description": "Código fiscal del destinatario de la factura",
            "type": "Texto"
          },
          {
            "title": "Client",
            "value": "clientName",
            "description": "Nombre o razón social del cliente",
            "type": "Texto"
          },
          {
            "title": "Client",
            "value": "clientAddress",
            "description": "Domicilio del receptor de la factura",
            "type": "Ubicación local"
          },
          {
            "title": "Client",
            "value": "clientEmail",
            "description": "Correo electrónico del destinatario de la factura",
            "type": "Emails (Inboxes)"
          },
          {
            "title": "Item",
            "value": "itemBreakdown",
            "description": "Detalle de los productos/servicios facturados",
            "type": "Array"
          },
          {
            "title": "Taxable",
            "value": "taxableBase",
            "description": "Importe neto antes de impuestos",
            "type": "Importe"
          },
          {
            "title": "Vat",
            "value": "vatTaxes",
            "description": "Cálculo y porcentaje de impuestos aplicados",
            "type": "Porcentajes"
          },
          {
            "title": "Total",
            "value": "totalInvoice",
            "description": "Importe final a pagar, suma de la base más impuestos",
            "type": "Importe"
          },
          {
            "title": "Payment",
            "value": "paymentMethod",
            "description": "Método especificado para realizar el pago (transferencia, efectivo, tarjeta...)",
            "type": "Método de pago"
          },
          {
            "title": "Due",
            "value": "dueDate",
            "description": "Fecha límite para realizar el pago de la factura",
            "type": "Fecha"
          },
          {
            "title": "Order",
            "value": "orderReference",
            "description": "Referencia interna o pedido asociado a la factura",
            "type": "Texto"
          },
          {
            "title": "Observations",
            "value": "observations",
            "description": "Espacio para anotaciones adicionales o aclaraciones",
            "type": "Editor de texto enriquecido"
          }
        ]
      },
      {
        "icon": "💰",
        "title": "Albaran",
        "value": "albaran",
        "items": [
          {
            "title": "Fecha de emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que se ha generado la factura"
          },
          {
            "title": "CIF/NIF del emisor",
            "value": "cifEmisor",
            "description": "Código fiscal del emisor del documento"
          },
          {
            "title": "Nombre/Razón social emisor",
            "value": "nombreEmisor",
            "description": "Nombre o razón social de la empresa que emite la factura"
          },
          {
            "title": "Dirección del emisor",
            "value": "direccionEmisor",
            "description": "Dirección fiscal o comercial del emisor"
          },
          {
            "title": "CIF/NIF del cliente",
            "value": "cifCliente",
            "description": "Código fiscal del destinatario de la factura"
          },
          {
            "title": "Nombre/Razón social destinatario",
            "value": "nombreCliente",
            "description": "Nombre o razón social del cliente"
          },
          {
            "title": "Dirección del cliente",
            "value": "direccionCliente",
            "description": "Domicilio del receptor de la factura"
          },
          {
            "title": "Email del cliente",
            "value": "emailCliente",
            "description": "Correo electrónico del destinatario de la factura"
          },
          {
            "title": "Desglose de conceptos",
            "value": "desgloseConceptos",
            "description": "Detalle de los productos/servicios facturados"
          },
          {
            "title": "Base imponible",
            "value": "baseImponible",
            "description": "Importe neto antes de impuestos"
          },
          {
            "title": "IVA/Impuestos",
            "value": "impuestos",
            "description": "Cálculo y porcentaje de impuestos aplicados"
          },
          {
            "title": "Total factura",
            "value": "totalFactura",
            "description": "Importe final a pagar, suma de la base más impuestos"
          },
          {
            "title": "Forma de pago",
            "value": "formaPago",
            "description": "Método especificado para realizar el pago (transferencia, efectivo, tarjeta...)"
          },
          {
            "title": "Fecha de vencimiento",
            "value": "fechaVencimiento",
            "description": "Fecha límite para realizar el pago de la factura"
          },
          {
            "title": "Número de pedido/Referencia",
            "value": "numeroPedido",
            "description": "Referencia interna o pedido asociado a la factura"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Espacio para anotaciones adicionales o aclaraciones"
          }
        ]
      },
      {
        "icon": "💳",
        "title": "Recibos",
        "value": "receipts",
        "items": [
          {
            "title": "Fecha de emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que fue emitido el recibo"
          },
          {
            "title": "CIF/NIF del emisor",
            "value": "cifEmisor",
            "description": "Código de identificación fiscal de la persona o empresa que emite el recibo"
          },
          {
            "title": "Nombre/Razón social emisor",
            "value": "nombreEmisor",
            "description": "Nombre o razón social de quien emite el recibo"
          },
          {
            "title": "Dirección del emisor",
            "value": "direccionEmisor",
            "description": "Domicilio fiscal o comercial del emisor"
          },
          {
            "title": "CIF/NIF del cliente",
            "value": "cifCliente",
            "description": "Código de identificación fiscal del receptor del recibo"
          },
          {
            "title": "Nombre/Razón social receptor",
            "value": "nombreCliente",
            "description": "Nombre o razón social de la persona o entidad que recibe el recibo"
          },
          {
            "title": "Dirección del cliente",
            "value": "direccionCliente",
            "description": "Domicilio del receptor del recibo"
          },
          {
            "title": "Concepto",
            "value": "concepto",
            "description": "Motivo o detalle por el cual se emite el recibo (servicio, pago, abono, etc.)"
          },
          {
            "title": "Importe",
            "value": "importe",
            "description": "Cantidad total recibida, normalmente expresada en moneda local"
          },
          {
            "title": "Forma de pago",
            "value": "formaPago",
            "description": "Método utilizado para efectuar el pago (efectivo, transferencia, tarjeta, etc.)"
          },
          {
            "title": "Fecha de pago",
            "value": "fechaPago",
            "description": "Fecha en la que se efectuó el pago asociado al recibo"
          },
          {
            "title": "Referencia o número de operación",
            "value": "referenciaOperacion",
            "description": "Identificador de la operación bancaria u otro comprobante asociado"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Espacio para anotaciones adicionales o aclaraciones"
          }
        ]
      },
      {
        "icon": "📉",
        "title": "Presupuesto",
        "value": "budget",
        "items": [
          {
            "title": "Fecha de emisión",
            "value": "fechaEmision",
            "description": "Fecha en que se emite el presupuesto"
          },
          {
            "title": "Nombre del cliente",
            "value": "nombreCliente",
            "description": "Nombre completo o razón social del destinatario"
          },
          {
            "title": "CIF/NIF del cliente",
            "value": "cifNifCliente",
            "description": "Código fiscal del cliente, CIF/NIF/NIE"
          },
          {
            "title": "Dirección del cliente",
            "value": "direccionCliente",
            "description": "Domicilio o dirección de contacto del cliente"
          },
          {
            "title": "Email del cliente",
            "value": "emailCliente",
            "description": "Correo electrónico del cliente"
          },
          {
            "title": "Teléfono del cliente",
            "value": "telefonoCliente",
            "description": "Teléfono de contacto del cliente"
          },
          {
            "title": "Descripción de productos/servicios",
            "value": "descripcionProductos",
            "description": "Detalle de los productos o servicios presupuestados"
          },
          {
            "title": "Cantidad",
            "value": "cantidad",
            "description": "Número de unidades por cada línea de producto o servicio"
          },
          {
            "title": "Precio unitario",
            "value": "precioUnitario",
            "description": "Valor unitario de cada producto o servicio"
          },
          {
            "title": "Importe por línea",
            "value": "importeLinea",
            "description": "Total por producto o servicio (cantidad x precio unitario)"
          },
          {
            "title": "Subtotal",
            "value": "subtotal",
            "description": "Suma total antes de impuestos y descuentos"
          },
          {
            "title": "Descuentos",
            "value": "descuentos",
            "description": "Descuentos aplicados, si corresponde"
          },
          {
            "title": "Tipo de IVA",
            "value": "tipoIva",
            "description": "Porcentaje de IVA aplicado (por ejemplo, 21%)"
          },
          {
            "title": "Importe de IVA",
            "value": "importeIva",
            "description": "Cantidad correspondiente al IVA"
          },
          {
            "title": "Total presupuesto",
            "value": "totalPresupuesto",
            "description": "Total final con impuestos y descuentos incluidos"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Comentarios adicionales, condiciones, validez, etc."
          },
          {
            "title": "Nombre del emisor",
            "value": "nombreEmisor",
            "description": "Nombre de la empresa o profesional que realiza el presupuesto"
          },
          {
            "title": "CIF/NIF del emisor",
            "value": "cifNifEmisor",
            "description": "Código fiscal del emisor del presupuesto"
          },
          {
            "title": "Dirección del emisor",
            "value": "direccionEmisor",
            "description": "Domicilio fiscal o dirección del emisor"
          },
          {
            "title": "Email del emisor",
            "value": "emailEmisor",
            "description": "Correo electrónico del emisor"
          },
          {
            "title": "Teléfono del emisor",
            "value": "telefonoEmisor",
            "description": "Teléfono de contacto del emisor"
          }
        ]
      },
      {
        "icon": "🎫",
        "title": "Ticket",
        "value": "ticket",
        "items": [
          {
            "title": "Fecha de emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que se ha emitido el ticket."
          },
          {
            "title": "Hora de emisión",
            "value": "horaEmision",
            "description": "Hora exacta en la que se generó el ticket."
          },
          {
            "title": "Nombre del comercio",
            "value": "nombreComercio",
            "description": "Nombre del establecimiento o empresa donde se realizó la compra."
          },
          {
            "title": "CIF/NIF del comercio",
            "value": "cifComercio",
            "description": "Código de identificación fiscal del comercio, suele aparecer cerca del nombre o al pie."
          },
          {
            "title": "Dirección del comercio",
            "value": "direccionComercio",
            "description": "Dirección física del comercio (calle, ciudad, código postal)."
          },
          {
            "title": "Teléfono del comercio",
            "value": "telefonoComercio",
            "description": "Teléfono de contacto del establecimiento."
          },
          {
            "title": "Producto/servicio",
            "value": "productoServicio",
            "description": "Nombre o descripción de los productos o servicios adquiridos."
          },
          {
            "title": "Cantidad",
            "value": "cantidad",
            "description": "Número de unidades adquiridas de cada producto o servicio."
          },
          {
            "title": "Precio unitario",
            "value": "precioUnitario",
            "description": "Precio individual de cada producto o servicio."
          },
          {
            "title": "Importe total línea",
            "value": "importeTotalLinea",
            "description": "Total por cada producto o servicio (cantidad x precio unitario)."
          },
          {
            "title": "Subtotal",
            "value": "subtotal",
            "description": "Importe total antes de impuestos y/o descuentos."
          },
          {
            "title": "Descuentos",
            "value": "descuentos",
            "description": "Descuentos aplicados en el ticket, si los hubiera."
          },
          {
            "title": "IVA/Impuestos aplicados",
            "value": "ivaImpuestos",
            "description": "Porcentaje e importe de IVA o impuestos aplicados en la operación."
          },
          {
            "title": "Total a pagar",
            "value": "totalPagar",
            "description": "Importe total final a pagar, normalmente aparece resaltado al final del ticket."
          },
          {
            "title": "Método de pago",
            "value": "metodoPago",
            "description": "Forma en la que se ha realizado el pago (efectivo, tarjeta, etc.)."
          },
          {
            "title": "Número de referencia pago",
            "value": "referenciaPago",
            "description": "Número de referencia o autorización de la transacción, especialmente en pagos con tarjeta."
          },
          {
            "title": "Mensaje comercial",
            "value": "mensajeComercial",
            "description": "Mensaje publicitario o información adicional que suele aparecer al pie del ticket."
          },
          {
            "title": "Código de barras/QR",
            "value": "codigoBarrasQR",
            "description": "Código de barras o QR para validar o identificar la transacción, normalmente al final del ticket."
          }
        ]
      },
      {
        "icon": "🧾",
        "title": "Pagaré",
        "value": "promissoryNote",
        "items": [
          {
            "title": "Fecha de Emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que se emite el pagaré."
          },
          {
            "title": "Fecha de Vencimiento",
            "value": "fechaVencimiento",
            "description": "Fecha en la que vence el pagaré y debe realizarse el pago."
          },
          {
            "title": "Importe",
            "value": "importe",
            "description": "Valor monetario especificado en el pagaré."
          },
          {
            "title": "Moneda",
            "value": "moneda",
            "description": "Tipo de moneda del importe (ej. EUR, USD, etc.)."
          },
          {
            "title": "Nombre del Librador",
            "value": "nombreLibrador",
            "description": "Nombre de la persona o entidad que emite el pagaré."
          },
          {
            "title": "CIF/NIF del Librador",
            "value": "cifNifLibrador",
            "description": "Identificación fiscal del librador."
          },
          {
            "title": "Domicilio del Librador",
            "value": "domicilioLibrador",
            "description": "Dirección del emisor del pagaré."
          },
          {
            "title": "Nombre del Beneficiario",
            "value": "nombreBeneficiario",
            "description": "Nombre de la persona física o jurídica a favor de quien se emite el pagaré."
          },
          {
            "title": "CIF/NIF del Beneficiario",
            "value": "cifNifBeneficiario",
            "description": "Identificación fiscal del beneficiario."
          },
          {
            "title": "Domicilio del Beneficiario",
            "value": "domicilioBeneficiario",
            "description": "Dirección del beneficiario."
          },
          {
            "title": "Lugar de Emisión",
            "value": "lugarEmision",
            "description": "Ciudad o localidad donde se emite el pagaré."
          },
          {
            "title": "Lugar de Pago",
            "value": "lugarPago",
            "description": "Ciudad o localidad donde debe efectuarse el pago."
          },
          {
            "title": "Firma del Librador",
            "value": "firmaLibrador",
            "description": "Firma manuscrita digitalizada del emisor, para autentificación del pagaré."
          },
          {
            "title": "Endosos",
            "value": "endosos",
            "description": "Información sobre los endosos, si el pagaré ha sido transferido a otra persona."
          },
          {
            "title": "Cláusulas Específicas",
            "value": "clausulasEspecificas",
            "description": "Cualquier condición adicional o cláusulas específicas reflejadas en el pagaré."
          },
          {
            "title": "Referencia Interna/Observaciones",
            "value": "referenciaInterna",
            "description": "Campo para observaciones o referencias internas adicionales asociadas al documento."
          }
        ]
      },
      {
        "icon": "📊",
        "title": "IVA",
        "value": "vat",
        "items": [
          {
            "title": "NIF del declarante",
            "value": "nifDeclarante",
            "description": "Número de Identificación Fiscal de la persona o empresa declarante"
          },
          {
            "title": "Nombre del declarante",
            "value": "nombreDeclarante",
            "description": "Nombre completo o razón social de la persona o empresa declarante"
          },
          {
            "title": "Dirección fiscal",
            "value": "direccionFiscal",
            "description": "Dirección fiscal de la persona o empresa declarante"
          },
          {
            "title": "Base imponible",
            "value": "baseImponible",
            "description": "Suma sobre la que se calcula el IVA"
          },
          {
            "title": "Tipo impositivo (%)",
            "value": "tipoImpositivo",
            "description": "Porcentaje aplicado de IVA"
          },
          {
            "title": "Cuota devengada",
            "value": "cuotaDevengada",
            "description": "Importe de IVA correspondiente a ventas/facturas emitidas"
          },
          {
            "title": "Cuota soportada",
            "value": "cuotaSoportada",
            "description": "Importe de IVA correspondiente a compras/facturas recibidas"
          },
          {
            "title": "IVA a compensar",
            "value": "ivaACompensar",
            "description": "Diferencia entre cuotas soportadas y devengadas para compensar"
          },
          {
            "title": "Resultado a ingresar",
            "value": "resultadoAIngresar",
            "description": "Importe final a ingresar o devolver según liquidación"
          },
          {
            "title": "Fecha de presentación",
            "value": "fechaPresentacion",
            "description": "Fecha en la que se presenta el documento de declaración de IVA"
          },
          {
            "title": "Firma del declarante",
            "value": "firmaDeclarante",
            "description": "Firma del responsable de la declaración o liquidación"
          }
        ]
      },
      {
        "icon": "💸",
        "title": "IRPF",
        "value": "withholdingTax",
        "items": [
          {
            "title": "NIF del contribuyente",
            "value": "nifContribuyente",
            "description": "Número de Identificación Fiscal del contribuyente"
          },
          {
            "title": "Domicilio fiscal",
            "value": "domicilioFiscal",
            "description": "Dirección fiscal registrada ante la Agencia Tributaria"
          },
          {
            "title": "Ejercicio fiscal",
            "value": "ejercicioFiscal",
            "description": "Año correspondiente a la declaración de IRPF"
          },
          {
            "title": "Referencia",
            "value": "referencia",
            "description": "Código de referencia o localizador del documento presentado"
          },
          {
            "title": "Estado civil",
            "value": "estadoCivil",
            "description": "Estado civil del contribuyente durante el ejercicio fiscal"
          },
          {
            "title": "Datos familiares",
            "value": "datosFamiliares",
            "description": "Información sobre cónyuge, hijos y otros descendientes o ascendientes a cargo"
          },
          {
            "title": "Rendimientos del trabajo",
            "value": "rendimientosTrabajo",
            "description": "Importe total de los salarios, sueldos y otras rentas del trabajo declarados"
          },
          {
            "title": "Rendimientos del capital",
            "value": "rendimientosCapital",
            "description": "Ingresos derivados de inversiones, cuentas bancarias, acciones, etc."
          },
          {
            "title": "Rendimientos de actividades económicas",
            "value": "rendimientosActividadesEconomicas",
            "description": "Ingresos y gastos relacionados con actividades empresariales o profesionales"
          },
          {
            "title": "Rendimientos inmobiliarios",
            "value": "rendimientosInmobiliarios",
            "description": "Alquileres y rentas obtenidas de bienes inmuebles"
          },
          {
            "title": "Deducciones",
            "value": "deducciones",
            "description": "Cantidades restadas a la base imponible por circunstancias personales o familiares"
          },
          {
            "title": "Retenciones",
            "value": "retenciones",
            "description": "Cantidades ya retenidas o ingresadas a cuenta durante el ejercicio por el pagador"
          },
          {
            "title": "Cuota íntegra",
            "value": "cuotaIntegra",
            "description": "Importe total calculado del impuesto antes de deducciones"
          },
          {
            "title": "Cuota líquida",
            "value": "cuotaLiquida",
            "description": "Importe final del impuesto tras deducciones y bonificaciones"
          },
          {
            "title": "Resultado a ingresar/devolver",
            "value": "resultadoIngresarDevolver",
            "description": "Resultado final de la declaración: cantidad a pagar o a devolver"
          },
          {
            "title": "Fecha de presentación",
            "value": "fechaPresentacion",
            "description": "Fecha en la que se presenta la declaración"
          },
          {
            "title": "Firma del declarante",
            "value": "firmaDeclarante",
            "description": "Firma del contribuyente en la declaración"
          }
        ]
      },
      {
        "icon": "🏦",
        "title": "C. Bancario",
        "value": "bankAccount",
        "items": [
          {
            "title": "Número de cuenta",
            "value": "numeroCuenta",
            "description": "Número único identificador de la cuenta bancaria."
          },
          {
            "title": "IBAN",
            "value": "iban",
            "description": "Formato internacional del número de cuenta bancaria."
          },
          {
            "title": "Entidad bancaria",
            "value": "entidadBancaria",
            "description": "Nombre de la entidad o banco emisor del documento."
          },
          {
            "title": "Fecha del documento",
            "value": "fechaDocumento",
            "description": "Fecha de emisión o generación del documento bancario."
          },
          {
            "title": "Saldo anterior",
            "value": "saldoAnterior",
            "description": "Saldo disponible en la cuenta antes de los movimientos reflejados en el documento."
          },
          {
            "title": "Saldo final",
            "value": "saldoFinal",
            "description": "Saldo resultante al finalizar el periodo reflejado en el documento."
          },
          {
            "title": "Detalle de movimientos",
            "value": "detalleMovimientos",
            "description": "Lista de los movimientos (cargo o abono) en la cuenta (descripción, fecha, importe, referencia, etc.)"
          },
          {
            "title": "Importe de movimiento",
            "value": "importeMovimiento",
            "description": "Cantidad de dinero asociada a cada movimiento individual."
          },
          {
            "title": "Concepto",
            "value": "concepto",
            "description": "Descripción breve del motivo o detalle del movimiento bancario."
          },
          {
            "title": "Número de referencia",
            "value": "numeroReferencia",
            "description": "Identificador único de la operación bancaria o transacción."
          },
          {
            "title": "Dirección de la sucursal",
            "value": "direccionSucursal",
            "description": "Dirección postal de la sucursal bancaria donde se realiza la operación (si aplica)."
          },
          {
            "title": "Código SWIFT/BIC",
            "value": "codigoSwiftBic",
            "description": "Código internacional para identificación bancaria (transferencias internacionales)."
          }
        ]
      },
      {
        "icon": "🧾",
        "title": "Bancario",
        "value": "banking",
        "items": [
          {
            "title": "Número de cuenta",
            "value": "numeroCuenta",
            "description": "Número único identificador de la cuenta bancaria."
          },
          {
            "title": "IBAN",
            "value": "iban",
            "description": "Formato internacional del número de cuenta bancaria."
          },
          {
            "title": "Entidad bancaria",
            "value": "entidadBancaria",
            "description": "Nombre de la entidad o banco emisor del documento."
          },
          {
            "title": "Fecha del documento",
            "value": "fechaDocumento",
            "description": "Fecha de emisión o generación del documento bancario."
          },
          {
            "title": "Saldo anterior",
            "value": "saldoAnterior",
            "description": "Saldo disponible en la cuenta antes de los movimientos reflejados en el documento."
          },
          {
            "title": "Saldo final",
            "value": "saldoFinal",
            "description": "Saldo resultante al finalizar el periodo reflejado en el documento."
          },
          {
            "title": "Detalle de movimientos",
            "value": "detalleMovimientos",
            "description": "Lista de los movimientos (cargo o abono) en la cuenta (descripción, fecha, importe, referencia, etc.)"
          },
          {
            "title": "Importe de movimiento",
            "value": "importeMovimiento",
            "description": "Cantidad de dinero asociada a cada movimiento individual."
          },
          {
            "title": "Concepto",
            "value": "concepto",
            "description": "Descripción breve del motivo o detalle del movimiento bancario."
          },
          {
            "title": "Número de referencia",
            "value": "numeroReferencia",
            "description": "Identificador único de la operación bancaria o transacción."
          },
          {
            "title": "Dirección de la sucursal",
            "value": "direccionSucursal",
            "description": "Dirección postal de la sucursal bancaria donde se realiza la operación (si aplica)."
          },
          {
            "title": "Código SWIFT/BIC",
            "value": "codigoSwiftBic",
            "description": "Código internacional para identificación bancaria (transferencias internacionales)."
          }
        ]
      },
      {
        "icon": "💼️",
        "title": "CompraVenta",
        "value": "purchaseSale",
        "items": [
          {
            "title": "Nombre del comprador",
            "value": "nombreComprador",
            "description": "Identificación o razón social del comprador"
          },
          {
            "title": "NIF/CIF del comprador",
            "value": "nifComprador",
            "description": "Número de Identificación Fiscal del comprador"
          },
          {
            "title": "Dirección del comprador",
            "value": "direccionComprador",
            "description": "Domicilio (calle, número, localidad) del comprador"
          },
          {
            "title": "Nombre del vendedor",
            "value": "nombreVendedor",
            "description": "Identificación o razón social del vendedor"
          },
          {
            "title": "NIF/CIF del vendedor",
            "value": "nifVendedor",
            "description": "Número de Identificación Fiscal del vendedor"
          },
          {
            "title": "Dirección del vendedor",
            "value": "direccionVendedor",
            "description": "Domicilio (calle, número, localidad) del vendedor"
          },
          {
            "title": "Descripción del bien",
            "value": "descripcionBien",
            "description": "Resumen o detalles del bien o propiedad objeto del contrato"
          },
          {
            "title": "Precio acordado",
            "value": "precioAcordado",
            "description": "Importe total de la compraventa"
          },
          {
            "title": "Forma de pago",
            "value": "formaPago",
            "description": "Método acordado para efectuar el pago (transferencia, cheque, efectivo, etc.)"
          },
          {
            "title": "Fecha de pago",
            "value": "fechaPago",
            "description": "Día en el que se realiza o debe realizarse el pago"
          },
          {
            "title": "Condiciones particulares",
            "value": "condicionesParticulares",
            "description": "Cualquier cláusula adicional o condición especial establecida entre comprador y vendedor"
          },
          {
            "title": "Firma del comprador",
            "value": "firmaComprador",
            "description": "Espacio destinado a la firma del comprador"
          },
          {
            "title": "Firma del vendedor",
            "value": "firmaVendedor",
            "description": "Espacio destinado a la firma del vendedor"
          }
        ]
      },
      {
        "icon": "📃",
        "title": "Parte de Trabjajo",
        "value": "workReport",
        "items": [
          {
            "title": "Fecha",
            "value": "fecha",
            "description": "Fecha en la que se realizó el trabajo o intervención"
          },
          {
            "title": "Nombre del cliente",
            "value": "nombreCliente",
            "description": "Nombre de la persona o empresa para quien se realizó el servicio"
          },
          {
            "title": "Dirección del cliente",
            "value": "direccionCliente",
            "description": "Dirección donde se realizó el trabajo"
          },
          {
            "title": "Teléfono del cliente",
            "value": "telefonoCliente",
            "description": "Teléfono de contacto del cliente"
          },
          {
            "title": "Email del cliente",
            "value": "emailCliente",
            "description": "Correo electrónico del cliente"
          },
          {
            "title": "Descripción del trabajo",
            "value": "descripcionTrabajo",
            "description": "Detalle de las tareas, intervenciones o servicios realizados"
          },
          {
            "title": "Hora de inicio",
            "value": "horaInicio",
            "description": "Hora en que comenzó el trabajo"
          },
          {
            "title": "Hora de fin",
            "value": "horaFin",
            "description": "Hora en que finalizó el trabajo"
          },
          {
            "title": "Material utilizado",
            "value": "materialUtilizado",
            "description": "Listado o descripción de materiales empleados en la intervención"
          },
          {
            "title": "Firma del técnico",
            "value": "firmaTecnico",
            "description": "Espacio destinado a la firma de la persona que realizó el trabajo"
          },
          {
            "title": "Nombre del técnico",
            "value": "nombreTecnico",
            "description": "Nombre de la persona que realizó el trabajo"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Espacio para notas adicionales, incidencias, comentarios o anomalías encontradas"
          },
          {
            "title": "Firma del cliente",
            "value": "firmaCliente",
            "description": "Espacio para la firma del cliente en señal de conformidad"
          },
          {
            "title": "Coste total",
            "value": "costeTotal",
            "description": "Importe total a cobrar por la intervención (si aplica, en caso de partes que incluyen coste)"
          }
        ]
      },
      {
        "icon": "🏛️",
        "title": "Registro Mercantil",
        "value": "commercialRegistry",
        "items": [
          {
            "title": "Número de Registro",
            "value": "numeroRegistro",
            "description": "Número identificativo asignado por el Registro Mercantil."
          },
          {
            "title": "CIF/NIF",
            "value": "cifNif",
            "description": "Código de Identificación Fiscal o Número de Identificación Fiscal de la empresa."
          },
          {
            "title": "Fecha de Inscripción",
            "value": "fechaInscripcion",
            "description": "Fecha en la que se inscribió la empresa en el Registro Mercantil."
          },
          {
            "title": "Objeto Social",
            "value": "objetoSocial",
            "description": "Descripción de la actividad económica principal de la empresa."
          },
          {
            "title": "Domicilio Social",
            "value": "domicilioSocial",
            "description": "Dirección oficial de la sede de la empresa inscrita en el registro."
          },
          {
            "title": "Provincia del Registro",
            "value": "provinciaRegistro",
            "description": "Provincia donde se encuentra el registro mercantil correspondiente a la inscripción."
          },
          {
            "title": "Tomo",
            "value": "tomo",
            "description": "Tomo donde está inscrita la empresa."
          },
          {
            "title": "Libro",
            "value": "libro",
            "description": "Libro específico del registro donde figura la inscripción de la empresa."
          },
          {
            "title": "Folio",
            "value": "folio",
            "description": "Folio en el que consta la inscripción."
          },
          {
            "title": "Hoja",
            "value": "hoja",
            "description": "Hoja de inscripción de la empresa."
          },
          {
            "title": "Sección",
            "value": "seccion",
            "description": "Sección del Registro Mercantil en la que figura la empresa."
          },
          {
            "title": "Fecha de Constitución",
            "value": "fechaConstitucion",
            "description": "Fecha en la que se constituyó legalmente la empresa."
          },
          {
            "title": "Capital Social",
            "value": "capitalSocial",
            "description": "Cantidad de capital aportado por los socios al constituir la empresa."
          },
          {
            "title": "Administración",
            "value": "administracion",
            "description": "Nombre(s) y cargo(s) de los administradores actuales según consta en el registro."
          },
          {
            "title": "Accionistas/Socios",
            "value": "accionistasSocios",
            "description": "Nombre(s) de los principales socios o accionistas y su participación (si aplica)."
          },
          {
            "title": "Inscripciones y Notas",
            "value": "inscripcionesNotas",
            "description": "Anotaciones adicionales relevantes, cambios realizados, ampliaciones de capital, modificaciones estatutarias, etc."
          }
        ]
      }
    ]
  },
  "DocumentosLegalesYContratos": {
    "icon": "🧑‍⚖️",
    "title": "Documentos Legales y Contratos",
    "value": "DocumentosLegalesYContratos",
    "items": [
      {
        "icon": "🤝",
        "title": "C. Alquiler",
        "value": "rentalContract",
        "items": [
          {
            "title": "DNI/NIF del arrendador",
            "value": "dniArrendador",
            "description": "Documento identificativo del arrendador"
          },
          {
            "title": "Dirección del arrendador",
            "value": "direccionArrendador",
            "description": "Dirección de residencia del arrendador"
          },
          {
            "title": "Nombre del arrendatario",
            "value": "nombreArrendatario",
            "description": "Nombre completo de la persona que alquila (inquilino)"
          },
          {
            "title": "DNI/NIF del arrendatario",
            "value": "dniArrendatario",
            "description": "Documento identificativo del arrendatario"
          },
          {
            "title": "Dirección del inmueble",
            "value": "direccionInmueble",
            "description": "Ubicación exacta del bien inmueble arrendado"
          },
          {
            "title": "Fecha de inicio",
            "value": "fechaInicioContrato",
            "description": "Fecha de comienzo de la vigencia del contrato"
          },
          {
            "title": "Fecha de finalización",
            "value": "fechaFinContrato",
            "description": "Fecha de finalización o término del contrato"
          },
          {
            "title": "Renta mensual",
            "value": "rentaMensual",
            "description": "Cantidad a abonar mensualmente por el arrendatario"
          },
          {
            "title": "Fianza",
            "value": "fianza",
            "description": "Importe de la fianza entregada por el arrendatario"
          },
          {
            "title": "Forma de pago",
            "value": "formaPago",
            "description": "Método acordado para realizar los pagos (transferencia, efectivo, etc.)"
          },
          {
            "title": "Duración del contrato",
            "value": "duracionContrato",
            "description": "Plazo total de vigencia del contrato (en meses o años)"
          },
          {
            "title": "Cláusulas adicionales",
            "value": "clausulasAdicionales",
            "description": "Otros acuerdos específicos reflejados en el contrato"
          },
          {
            "title": "Firma del arrendador",
            "value": "firmaArrendador",
            "description": "Espacio/mención para la firma del arrendador"
          },
          {
            "title": "Firma del arrendatario",
            "value": "firmaArrendatario",
            "description": "Espacio/mención para la firma del arrendatario"
          }
        ]
      },
      {
        "icon": "🧑‍",
        "title": "C. Laboral",
        "value": "employmentContract",
        "items": [
          {
            "title": "Apellidos del empleado",
            "value": "apellidosEmpleado",
            "description": "Apellidos del empleado"
          },
          {
            "title": "DNI/NIF del empleado",
            "value": "dniEmpleado",
            "description": "Número de identificación fiscal del empleado"
          },
          {
            "title": "Dirección del empleado",
            "value": "direccionEmpleado",
            "description": "Dirección física donde reside el empleado"
          },
          {
            "title": "Fecha de nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento del empleado"
          },
          {
            "title": "Puesto de trabajo",
            "value": "puestoTrabajo",
            "description": "Nombre del cargo o función que desempeñará el empleado"
          },
          {
            "title": "Departamento",
            "value": "departamento",
            "description": "Departamento o área de trabajo"
          },
          {
            "title": "Fecha de inicio",
            "value": "fechaInicioContrato",
            "description": "Fecha en la que inicia el contrato laboral"
          },
          {
            "title": "Fecha de finalización",
            "value": "fechaFinContrato",
            "description": "Fecha de terminación del contrato (si es temporal)"
          },
          {
            "title": "Tipo de contrato",
            "value": "tipoContrato",
            "description": "Especifica si el contrato es indefinido, temporal, obra y servicio, etc."
          },
          {
            "title": "Jornada laboral",
            "value": "jornadaLaboral",
            "description": "Horas y tipo de jornada (completa, parcial, turnos, etc.)"
          },
          {
            "title": "Salario base",
            "value": "salarioBase",
            "description": "Remuneración fija mensual o anual"
          },
          {
            "title": "Otros complementos",
            "value": "otrosComplementos",
            "description": "Conceptos adicionales a la nómina base (plus, dietas, etc.)"
          },
          {
            "title": "Forma de pago",
            "value": "formaPago",
            "description": "Método de pago (transferencia, efectivo, cheque, etc.)"
          },
          {
            "title": "Periodicidad de pago",
            "value": "periodicidadPago",
            "description": "Frecuencia de los pagos (mensual, quincenal, etc.)"
          },
          {
            "title": "Número de cuenta bancaria",
            "value": "cuentaBancariaEmpleado",
            "description": "IBAN o número de cuenta donde se realizará el pago"
          },
          {
            "title": "Nombre de la empresa",
            "value": "nombreEmpresa",
            "description": "Nombre de la empresa empleadora"
          },
          {
            "title": "CIF/NIF de la empresa",
            "value": "cifEmpresa",
            "description": "Número de identificación fiscal de la empresa"
          },
          {
            "title": "Dirección de la empresa",
            "value": "direccionEmpresa",
            "description": "Domicilio fiscal de la empresa empleadora"
          },
          {
            "title": "Representante legal",
            "value": "representanteLegal",
            "description": "Nombre y apellidos del representante que firma el contrato por parte de la empresa"
          },
          {
            "title": "Fecha de firma",
            "value": "fechaFirmaContrato",
            "description": "Fecha en que ambas partes firman el contrato"
          }
        ]
      },
      {
        "icon": "📄",
        "title": "Testamento",
        "value": "will",
        "items": [
          {
            "title": "DNI/NIE del testador",
            "value": "dniTestador",
            "description": "Documento de identidad o número identificativo del testador."
          },
          {
            "title": "Fecha de otorgamiento",
            "value": "fechaOtorgamiento",
            "description": "Fecha en la que se firma el testamento."
          },
          {
            "title": "Número de protocolo",
            "value": "numeroProtocolo",
            "description": "Identificador Notarial asignado al testamento."
          },
          {
            "title": "Nombre del notario",
            "value": "nombreNotario",
            "description": "Nombre del notario que autoriza el testamento."
          },
          {
            "title": "DNI/NIE del notario",
            "value": "dniNotario",
            "description": "Número de identificación oficial del notario."
          },
          {
            "title": "Lugar de otorgamiento",
            "value": "lugarOtorgamiento",
            "description": "Ciudad o localidad donde se realiza la firma del testamento."
          },
          {
            "title": "Herederos designados",
            "value": "herederosDesignados",
            "description": "Nombre completo de las personas o instituciones nombradas como herederos."
          },
          {
            "title": "Legados asignados",
            "value": "legadosAsignados",
            "description": "Lista de bienes o derechos concretos que se asignan a personas o entidades específicas."
          },
          {
            "title": "Tutor o curador designado",
            "value": "tutorCuradorDesignado",
            "description": "Persona nombrada para ejercer la tutela o curaduría, si corresponde."
          },
          {
            "title": "Albacea",
            "value": "albacea",
            "description": "Persona encargada de cumplir las disposiciones testamentarias, si es designado."
          },
          {
            "title": "Testigos (si los hay)",
            "value": "testigos",
            "description": "Nombres y datos de los testigos, si el testamento los requiere."
          },
          {
            "title": "Firma del testador",
            "value": "firmaTestador",
            "description": "Espacio destinado a la firma de la persona que otorga el testamento."
          },
          {
            "title": "Firma del notario",
            "value": "firmaNotario",
            "description": "Espacio destinado a la firma del notario que autoriza el documento."
          }
        ]
      },
      {
        "icon": "🏛️",
        "title": "Not. Judicial",
        "value": "judicialNotice",
        "items": [
          {
            "title": "Fecha de Emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que se expide la notificación judicial."
          },
          {
            "title": "Nombre del Destinatario",
            "value": "nombreDestinatario",
            "description": "Nombre completo de la persona o entidad a quien va dirigida la notificación."
          },
          {
            "title": "Documento de Identidad",
            "value": "documentoIdentidad",
            "description": "Número de documento identificativo del destinatario (DNI, NIF, Pasaporte, etc.)."
          },
          {
            "title": "Domicilio del Destinatario",
            "value": "domicilioDestinatario",
            "description": "Dirección postal del destinatario de la notificación."
          },
          {
            "title": "Órgano Judicial Emisor",
            "value": "organoJudicialEmisor",
            "description": "Tribunal, juzgado o instancia judicial que emite la notificación."
          },
          {
            "title": "Número de Expediente",
            "value": "numeroExpediente",
            "description": "Código del expediente o proceso judicial al que hace referencia la notificación."
          },
          {
            "title": "Asunto o Motivo",
            "value": "asuntoNotificacion",
            "description": "Breve explicación del motivo por el cual se emite la notificación judicial."
          },
          {
            "title": "Fecha Límite de Contestación",
            "value": "fechaLimiteContestacion",
            "description": "Fecha límite para responder o actuar según lo indicado en la notificación."
          },
          {
            "title": "Firma Autoridad Judicial",
            "value": "firmaAutoridadJudicial",
            "description": "Firma del juez, secretario u otra autoridad que valida la notificación."
          },
          {
            "title": "Datos de Contacto Judicial",
            "value": "datosContactoJudicial",
            "description": "Teléfono, email u otros medios para contactar con el órgano judicial emisor."
          },
          {
            "title": "Observaciones/Notas",
            "value": "observaciones",
            "description": "Cualquier otro dato relevante, instrucciones u observaciones incluidas en la notificación."
          }
        ]
      },
      {
        "icon": "⚖️️",
        "title": "Res. Judicial",
        "value": "courtDecision",
        "items": [
          {
            "title": "Órgano judicial",
            "value": "organoJudicial",
            "description": "Tribunal, juzgado o sala que emite la resolución judicial"
          },
          {
            "title": "Fecha de resolución",
            "value": "fechaResolucion",
            "description": "Fecha en la que se dicta o firma la resolución judicial"
          },
          {
            "title": "Tipo de resolución",
            "value": "tipoResolucion",
            "description": "Indica si es sentencia, auto, providencia, etc."
          },
          {
            "title": "Magistrado/Juez",
            "value": "juezOMagistrado",
            "description": "Nombre y apellidos del juez, magistrado o ponente responsable de la resolución"
          },
          {
            "title": "Parte demandante",
            "value": "parteDemandante",
            "description": "Nombre de la persona/empresa que interpuso el proceso o llevó el caso"
          },
          {
            "title": "Parte demandada",
            "value": "parteDemandada",
            "description": "Nombre de la persona/empresa que responde o es señalada en el caso"
          },
          {
            "title": "Fundamentos de hecho",
            "value": "fundamentosHecho",
            "description": "Resumen de los hechos considerados en la resolución"
          },
          {
            "title": "Fundamentos de derecho",
            "value": "fundamentosDerecho",
            "description": "Argumentación jurídica utilizada para dictar la resolución"
          },
          {
            "title": "Fallo/Decisión",
            "value": "falloDecision",
            "description": "Resultado o decisión final adoptada por el órgano judicial"
          },
          {
            "title": "Firma",
            "value": "firma",
            "description": "Lugar donde aparece firmada la resolución por el juez o secretario judicial"
          },
          {
            "title": "Sello judicial",
            "value": "selloJudicial",
            "description": "Sello oficial del juzgado o tribunal, normalmente estampado al final del documento"
          },
          {
            "title": "Recursos posibles",
            "value": "recursosPosibles",
            "description": "Información sobre los recursos legales que puedan interponerse contra la resolución"
          },
          {
            "title": "Notificación a las partes",
            "value": "notificacionPartes",
            "description": "Indicación de que la resolución ha sido notificada a las partes implicadas"
          }
        ]
      },
      {
        "icon": "🏷️️",
        "title": "Parte de Baja",
        "value": "sickLeaveReport",
        "items": [
          {
            "title": "Nombre del Paciente",
            "value": "nombrePaciente",
            "description": "Nombre completo de la persona a la que se refiere el parte de baja"
          },
          {
            "title": "Documento de Identidad",
            "value": "documentoIdentidad",
            "description": "DNI, NIE o pasaporte del paciente"
          },
          {
            "title": "Fecha de Emisión",
            "value": "fechaEmision",
            "description": "Fecha en que se emite el parte de baja"
          },
          {
            "title": "Fecha de Inicio de Baja",
            "value": "fechaInicioBaja",
            "description": "Fecha a partir de la cual comienza la baja"
          },
          {
            "title": "Diagnóstico",
            "value": "diagnostico",
            "description": "Motivo médico que justifica la baja"
          },
          {
            "title": "Código CIE",
            "value": "codigoCIE",
            "description": "Código CIE correspondiente al diagnóstico (Clasificación Internacional de Enfermedades)"
          },
          {
            "title": "Nombre del Médico",
            "value": "nombreMedico",
            "description": "Nombre completo del profesional que firma el parte"
          },
          {
            "title": "Número de Colegiado",
            "value": "numeroColegiado",
            "description": "Número de colegiado del médico que emite el parte"
          },
          {
            "title": "Centro Médico",
            "value": "centroMedico",
            "description": "Nombre o identificación del centro médico donde se emite el parte"
          },
          {
            "title": "Firma del Médico",
            "value": "firmaMedico",
            "description": "Firma del profesional sanitario"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Espacio para notas o informaciones adicionales"
          },
          {
            "title": "Duración Estimada Baja",
            "value": "duracionEstimadaBaja",
            "description": "Número de días o periodo estimado que cubrirá la baja"
          },
          {
            "title": "Entidad Empleadora",
            "value": "entidadEmpleadora",
            "description": "Nombre de la empresa o entidad a la que se remite el parte (si aplica)"
          },
          {
            "title": "Número de Afiliación SS",
            "value": "numeroAfiliacionSS",
            "description": "Número de Seguridad Social del paciente"
          }
        ]
      },
      {
        "icon": "📑️",
        "title": "Lic. Armas",
        "value": "gunLicense",
        "items": [
          {
            "title": "Nombre Completo",
            "value": "nombreCompleto",
            "description": "Nombre y apellidos completos de la persona titular de la licencia."
          },
          {
            "title": "DNI/NIE del Titular",
            "value": "dniNieTitular",
            "description": "Documento nacional de identidad o extranjero del titular."
          },
          {
            "title": "Fecha de Nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento del titular de la licencia."
          },
          {
            "title": "Domicilio",
            "value": "domicilio",
            "description": "Dirección completa donde reside el titular de la licencia."
          },
          {
            "title": "Teléfono",
            "value": "telefono",
            "description": "Número de teléfono de contacto del titular."
          },
          {
            "title": "Tipo de Licencia",
            "value": "tipoLicencia",
            "description": "Clasificación de licencia (por ejemplo, tipo B, C, D, E, F)."
          },
          {
            "title": "Fecha de Expedición",
            "value": "fechaExpedicion",
            "description": "Fecha en la que se expide la licencia."
          },
          {
            "title": "Fecha de Caducidad",
            "value": "fechaCaducidad",
            "description": "Fecha de vencimiento de la licencia."
          },
          {
            "title": "Autoridad Emisora",
            "value": "autoridadEmisora",
            "description": "Cuerpo o entidad que expide la licencia (por ejemplo, Guardia Civil, Policía Nacional, etc.)"
          },
          {
            "title": "Número de Armas Autorizadas",
            "value": "numeroArmasAutorizadas",
            "description": "Número y, en ocasiones, detalles de las armas autorizadas en la licencia."
          },
          {
            "title": "Firma del Titular",
            "value": "firmaTitular",
            "description": "Firma del titular de la licencia."
          },
          {
            "title": "Firma de la Autoridad",
            "value": "firmaAutoridad",
            "description": "Firma de la autoridad o funcionario que expide la licencia."
          }
        ]
      },
      {
        "icon": "🗂️️",
        "title": "Nota Simple",
        "value": "simpleNote",
        "items": [
          {
            "title": "Fecha de Expedición",
            "value": "fechaExpedicion",
            "description": "Fecha en la que se expidió la Nota Simple"
          },
          {
            "title": "Nombre del Solicitante",
            "value": "nombreSolicitante",
            "description": "Nombre completo de la persona o entidad que solicita la Nota Simple"
          },
          {
            "title": "Documento Identificativo",
            "value": "documentoIdentificativo",
            "description": "DNI, NIF, NIE o CIF del solicitante"
          },
          {
            "title": "Finca Registral",
            "value": "fincaRegistral",
            "description": "Identificador de la finca registral (número de finca)"
          },
          {
            "title": "Localización del Inmueble",
            "value": "localizacionInmueble",
            "description": "Dirección, municipio, provincia y código postal donde se encuentra el inmueble"
          },
          {
            "title": "Registro de la Propiedad",
            "value": "registroPropiedad",
            "description": "Nombre y número del Registro de la Propiedad correspondiente"
          },
          {
            "title": "Tomo/Folio/Libro/Inscripción",
            "value": "tomoFolioLibroInscripcion",
            "description": "Datos de Tomo, Folio, Libro e Inscripción en el Registro"
          },
          {
            "title": "Titularidad actual",
            "value": "titularidadActual",
            "description": "Nombre(s) del propietario(s) actuales del inmueble"
          },
          {
            "title": "Usos del inmueble",
            "value": "usosInmueble",
            "description": "Descripción del uso del inmueble (vivienda, local comercial, garaje, etc.)"
          },
          {
            "title": "Cargas y gravámenes",
            "value": "cargasGravamenes",
            "description": "Detalles sobre hipotecas, embargos u otras cargas que afectan al inmueble"
          },
          {
            "title": "Descripción literal",
            "value": "descripcionLiteral",
            "description": "Texto literal descriptivo del inmueble según consta en el Registro de la Propiedad"
          },
          {
            "title": "Referencia Catastral",
            "value": "referenciaCatastral",
            "description": "Código de identificación del inmueble en el Catastro"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Cualquier observación o anotación relevante incluida en la Nota Simple"
          }
        ]
      },
      {
        "icon": "🏛️",
        "title": "Registro de Marca",
        "value": "trademarkRegistry",
        "items": [
          {
            "title": "NIF/CIF del titular",
            "value": "nifTitular",
            "description": "Número de identificación fiscal del titular de la marca"
          },
          {
            "title": "Dirección del titular",
            "value": "direccionTitular",
            "description": "Dirección completa del titular de la marca"
          },
          {
            "title": "Teléfono del titular",
            "value": "telefonoTitular",
            "description": "Teléfono de contacto del titular de la marca"
          },
          {
            "title": "Email del titular",
            "value": "emailTitular",
            "description": "Correo electrónico del titular de la marca"
          },
          {
            "title": "Nombre de la marca",
            "value": "nombreMarca",
            "description": "Denominación o nombre para el registro de la marca"
          },
          {
            "title": "Logo/Símbolo de la marca",
            "value": "logoMarca",
            "description": "Imagen, gráfico o logotipo que representa la marca (si lo hay)"
          },
          {
            "title": "Clase Niza",
            "value": "claseNiza",
            "description": "Clase internacional de productos/servicios según la Clasificación de Niza"
          },
          {
            "title": "Descripción de productos/servicios",
            "value": "descripcionProductosServicios",
            "description": "Detalle de los productos o servicios protegidos por la marca"
          },
          {
            "title": "Número de solicitud",
            "value": "numeroSolicitud",
            "description": "Número asignado a la solicitud de registro de marca"
          },
          {
            "title": "Fecha de solicitud",
            "value": "fechaSolicitud",
            "description": "Fecha de presentación de la solicitud de registro de la marca"
          },
          {
            "title": "Oficina receptora",
            "value": "oficinaReceptora",
            "description": "Nombre de la oficina o entidad donde se presenta el registro"
          },
          {
            "title": "Estado del trámite",
            "value": "estadoTramite",
            "description": "Estado actual del trámite del registro (ej. solicitado, concedido, denegado, en examen)"
          }
        ]
      },
      {
        "icon": "📌️",
        "title": "Denuncia Formal",
        "value": "formalComplaint",
        "items": [
          {
            "title": "Fecha de denuncia",
            "value": "fechaDenuncia",
            "description": "Fecha en la cual se realiza la denuncia formal"
          },
          {
            "title": "Nombre denunciante",
            "value": "nombreDenunciante",
            "description": "Nombre completo de la persona que presenta la denuncia"
          },
          {
            "title": "Identificación denunciante",
            "value": "identificacionDenunciante",
            "description": "Número de identificación (DNI, NIF, pasaporte) del denunciante"
          },
          {
            "title": "Dirección denunciante",
            "value": "direccionDenunciante",
            "description": "Domicilio donde reside el denunciante"
          },
          {
            "title": "Teléfono denunciante",
            "value": "telefonoDenunciante",
            "description": "Número de contacto telefónico del denunciante"
          },
          {
            "title": "Email denunciante",
            "value": "emailDenunciante",
            "description": "Correo electrónico de contacto del denunciante"
          },
          {
            "title": "Nombre denunciado",
            "value": "nombreDenunciado",
            "description": "Nombre completo de la(s) persona(s) denunciada(s)"
          },
          {
            "title": "Identificación denunciado",
            "value": "identificacionDenunciado",
            "description": "Número de identificación del denunciado"
          },
          {
            "title": "Dirección denunciado",
            "value": "direccionDenunciado",
            "description": "Domicilio de la persona denunciada"
          },
          {
            "title": "Relato de los hechos",
            "value": "relatoHechos",
            "description": "Descripción detallada de lo ocurrido que motiva la denuncia"
          },
          {
            "title": "Fecha de los hechos",
            "value": "fechaHechos",
            "description": "Fecha en que supuestamente ocurrieron los hechos denunciados"
          },
          {
            "title": "Lugar de los hechos",
            "value": "lugarHechos",
            "description": "Ubicación donde sucedieron los hechos que se detallan en la denuncia"
          },
          {
            "title": "Testigos",
            "value": "testigos",
            "description": "Nombres y contactos de posibles testigos de los hechos denunciados"
          },
          {
            "title": "Documentos adjuntos",
            "value": "documentosAdjuntos",
            "description": "Documentos, imágenes o pruebas presentadas junto con la denuncia"
          },
          {
            "title": "Firma denunciante",
            "value": "firmaDenunciante",
            "description": "Firma manuscrita o electrónica de la persona que realiza la denuncia"
          },
          {
            "title": "Firma autoridad",
            "value": "firmaAutoridad",
            "description": "Firma de la autoridad o funcionario que recibe la denuncia"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Espacio para notas adicionales, observaciones u otros datos relevantes al caso"
          }
        ]
      }
    ]
  },
  "ViviendaYConstruccion": {
    "icon": "🏠",
    "title": "Vivienda y Construcción",
    "value": "ViviendaYConstruccion",
    "items": [
      {
        "icon": "🏘️",
        "title": "Plano de Viviendia",
        "value": "housingPlan",
        "items": [
          {
            "title": "Nombre del propietario",
            "value": "nombrePropietario",
            "description": "Nombre de la persona propietaria de la vivienda."
          },
          {
            "title": "Número de plano",
            "value": "numeroPlano",
            "description": "Número o código identificador asignado al plano."
          },
          {
            "title": "Fecha de emisión",
            "value": "fechaEmision",
            "description": "Fecha en que se elaboró o emitió el plano."
          },
          {
            "title": "Escala",
            "value": "escalaPlano",
            "description": "Escala gráfica/numeral utilizada para el plano (ejemplo: 1:100)."
          },
          {
            "title": "Firma del arquitecto",
            "value": "firmaArquitecto",
            "description": "Espacio o campo donde figura la firma del arquitecto responsable."
          },
          {
            "title": "Colegiado/Registro",
            "value": "numeroColegiado",
            "description": "Número de colegiado o registro del profesional que firma el plano."
          },
          {
            "title": "Superficie construida",
            "value": "superficieConstruida",
            "description": "Superficie total construida expresada en m²."
          },
          {
            "title": "Superficie útil",
            "value": "superficieUtil",
            "description": "Superficie útil de la vivienda expresada en m²."
          },
          {
            "title": "Distribución de espacios",
            "value": "distribucionEspacios",
            "description": "Descripción o diagrama de la distribución de las áreas internas."
          },
          {
            "title": "Materiales principales",
            "value": "materialesPrincipales",
            "description": "Breve lista o Leyenda de los materiales clave utilizados en la construcción."
          },
          {
            "title": "Leyenda de símbolos",
            "value": "leyendaSimbolos",
            "description": "Explicación de los símbolos o iconos usados en el plano."
          },
          {
            "title": "Orientación/Norte",
            "value": "orientacionNorte",
            "description": "Indicador de la orientación geográfica; generalmente una flecha con \"Norte\"."
          },
          {
            "title": "Escalas gráficas",
            "value": "escalasGraficas",
            "description": "Representación gráfica de la escala en el plano."
          },
          {
            "title": "Localidad/Municipio",
            "value": "localidadMunicipio",
            "description": "Nombre de la localidad o municipio donde reside la vivienda."
          }
        ]
      },
      {
        "icon": "🏗",
        "title": "L. Construcción",
        "value": "buildingPermit",
        "items": [
          {
            "title": "Nombre del propietario",
            "value": "nombrePropietario",
            "description": "Nombre de la persona propietaria de la vivienda."
          },
          {
            "title": "Número de plano",
            "value": "numeroPlano",
            "description": "Número o código identificador asignado al plano."
          },
          {
            "title": "Fecha de emisión",
            "value": "fechaEmision",
            "description": "Fecha en que se elaboró o emitió el plano."
          },
          {
            "title": "Escala",
            "value": "escalaPlano",
            "description": "Escala gráfica/numeral utilizada para el plano (ejemplo: 1:100)."
          },
          {
            "title": "Firma del arquitecto",
            "value": "firmaArquitecto",
            "description": "Espacio o campo donde figura la firma del arquitecto responsable."
          },
          {
            "title": "Colegiado/Registro",
            "value": "numeroColegiado",
            "description": "Número de colegiado o registro del profesional que firma el plano."
          },
          {
            "title": "Superficie construida",
            "value": "superficieConstruida",
            "description": "Superficie total construida expresada en m²."
          },
          {
            "title": "Superficie útil",
            "value": "superficieUtil",
            "description": "Superficie útil de la vivienda expresada en m²."
          },
          {
            "title": "Distribución de espacios",
            "value": "distribucionEspacios",
            "description": "Descripción o diagrama de la distribución de las áreas internas."
          },
          {
            "title": "Materiales principales",
            "value": "materialesPrincipales",
            "description": "Breve lista o Leyenda de los materiales clave utilizados en la construcción."
          },
          {
            "title": "Leyenda de símbolos",
            "value": "leyendaSimbolos",
            "description": "Explicación de los símbolos o iconos usados en el plano."
          },
          {
            "title": "Orientación/Norte",
            "value": "orientacionNorte",
            "description": "Indicador de la orientación geográfica; generalmente una flecha con \"Norte\"."
          },
          {
            "title": "Escalas gráficas",
            "value": "escalasGraficas",
            "description": "Representación gráfica de la escala en el plano."
          },
          {
            "title": "Localidad/Municipio",
            "value": "localidadMunicipio",
            "description": "Nombre de la localidad o municipio donde reside la vivienda."
          }
        ]
      },
      {
        "icon": "📐",
        "title": "Plano Catastral",
        "value": "cadastralPlan",
        "items": [
          {
            "title": "Localización",
            "value": "localizacion",
            "description": "Dirección física o localización geográfica del inmueble"
          },
          {
            "title": "Superficie Parcela",
            "value": "superficieParcela",
            "description": "Tamaño total de la parcela en metros cuadrados"
          },
          {
            "title": "Uso Principal",
            "value": "usoPrincipal",
            "description": "Destino principal del inmueble (residencial, comercial, industrial, etc.)"
          },
          {
            "title": "Clase de Cultivo",
            "value": "claseCultivo",
            "description": "Tipo de cultivo si la parcela es agrícola (si aplica)"
          },
          {
            "title": "Coordenadas Geográficas",
            "value": "coordenadasGeograficas",
            "description": "Coordenadas de ubicación (latitud y longitud)"
          },
          {
            "title": "Titular",
            "value": "titular",
            "description": "Nombre del propietario registrado en Catastro"
          },
          {
            "title": "Núm. Polígono",
            "value": "numeroPoligono",
            "description": "Número identificativo del polígono catastral en el que se sitúa la parcela"
          },
          {
            "title": "Núm. Parcela",
            "value": "numeroParcela",
            "description": "Número identificativo de la parcela dentro del polígono"
          },
          {
            "title": "Año de Construcción",
            "value": "anoConstruccion",
            "description": "Año en que fue construido el edificio, si aplica"
          },
          {
            "title": "Superficie Construida",
            "value": "superficieConstruida",
            "description": "Superficie total construida dentro de la parcela"
          },
          {
            "title": "Uso del Suelo",
            "value": "usoSuelo",
            "description": "Clasificación del uso del suelo según el plan urbanístico"
          },
          {
            "title": "Datos Cartográficos",
            "value": "datosCartograficos",
            "description": "Información gráfica y cartográfica de la parcela"
          },
          {
            "title": "Código Municipio",
            "value": "codigoMunicipio",
            "description": "Código del municipio donde se encuentra la propiedad"
          },
          {
            "title": "Provincia",
            "value": "provincia",
            "description": "Provincia en la que se ubica la propiedad"
          },
          {
            "title": "Valor Catastral",
            "value": "valorCatastral",
            "description": "Valor que asigna Catastro para fines fiscales a la parcela e inmuebles"
          }
        ]
      },
      {
        "icon": "🏠",
        "title": "Cédula de Hab.",
        "value": "habitationCertificate",
        "items": [
          {
            "title": "Nombre del Propietario",
            "value": "nombrePropietario",
            "description": "Nombre completo del propietario de la vivienda"
          },
          {
            "title": "Documento de Identidad",
            "value": "documentoIdentidad",
            "description": "Número de identificación (DNI/NIE/CIF) del propietario"
          },
          {
            "title": "Dirección de la Vivienda",
            "value": "direccionVivienda",
            "description": "Dirección completa de la vivienda habitada"
          },
          {
            "title": "Municipio",
            "value": "municipio",
            "description": "Nombre del municipio donde se ubica la vivienda"
          },
          {
            "title": "Provincia",
            "value": "provincia",
            "description": "Provincia donde se encuentra la vivienda"
          },
          {
            "title": "Fecha de Emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que se ha emitido la cédula"
          },
          {
            "title": "Fecha de Caducidad",
            "value": "fechaCaducidad",
            "description": "Fecha en que la cédula deja de tener validez"
          },
          {
            "title": "Superficie de la Vivienda",
            "value": "superficieVivienda",
            "description": "Metros cuadrados (m²) de la vivienda"
          },
          {
            "title": "Número de Habitaciones",
            "value": "numeroHabitaciones",
            "description": "Número total de habitaciones en la vivienda"
          },
          {
            "title": "Referencia Catastral",
            "value": "referenciaCatastral",
            "description": "Código identificador del inmueble según el Catastro"
          },
          {
            "title": "Código Postal",
            "value": "codigoPostal",
            "description": "Código postal correspondiente a la dirección de la vivienda"
          },
          {
            "title": "Firma del Técnico o Autoridad",
            "value": "firmaTecnico",
            "description": "Firma, nombre y/o número de colegiado del técnico o autoridad que otorga la cédula"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Espacio para observaciones, notas adicionales o datos complementarios de la vivienda"
          }
        ]
      },
      {
        "icon": "🌱",
        "title": "C. Eficiencia Energética",
        "value": "energyEfficiencyCertificate",
        "items": [
          {
            "title": "Fecha de Emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que se emite el certificado"
          },
          {
            "title": "Nombre del Propietario",
            "value": "nombrePropietario",
            "description": "Nombre del propietario o solicitante del certificado"
          },
          {
            "title": "NIF/CIF del Propietario",
            "value": "nifCifPropietario",
            "description": "Documento de identificación del propietario (NIF o CIF)"
          },
          {
            "title": "Dirección del Inmueble",
            "value": "direccionInmueble",
            "description": "Dirección completa del inmueble objeto del certificado"
          },
          {
            "title": "Municipio",
            "value": "municipio",
            "description": "Localidad donde se ubica el inmueble"
          },
          {
            "title": "Provincia",
            "value": "provincia",
            "description": "Provincia donde se ubica el inmueble"
          },
          {
            "title": "Código Postal",
            "value": "codigoPostal",
            "description": "Código postal de la ubicación del inmueble"
          },
          {
            "title": "Uso del Inmueble",
            "value": "usoInmueble",
            "description": "Uso principal (vivienda, oficina, local, etc.)"
          },
          {
            "title": "Superficie Útil",
            "value": "superficieUtil",
            "description": "Superficie útil en metros cuadrados del inmueble"
          },
          {
            "title": "Calificación Energética Letra",
            "value": "calificacionEnergeticaLetra",
            "description": "Letra de la calificación energética obtenida (A-G)"
          },
          {
            "title": "Consumo de Energía Anual (kWh/m²)",
            "value": "consumoEnergiaAnual",
            "description": "Consumo estimado anual de energía por metro cuadrado"
          },
          {
            "title": "Emisiones CO2 (kgCO₂/m² año)",
            "value": "emisionesCO2",
            "description": "Emisiones estimadas anuales de CO2 por metro cuadrado"
          },
          {
            "title": "Vigencia del Certificado",
            "value": "vigenciaCertificado",
            "description": "Periodo de validez del certificado"
          },
          {
            "title": "Técnico Certificador",
            "value": "tecnicoCertificador",
            "description": "Nombre del técnico o empresa que realiza el certificado"
          },
          {
            "title": "N° de Colegiado/Registro Técnico",
            "value": "numeroColegiadoTecnico",
            "description": "Número de registro profesional del técnico certificador"
          },
          {
            "title": "Firma del Técnico",
            "value": "firmaTecnico",
            "description": "Firma/fotografía del técnico certificador"
          },
          {
            "title": "Fecha de Registro",
            "value": "fechaRegistro",
            "description": "Fecha en la que se registró el certificado en el organismo oficial correspondiente"
          }
        ]
      },
      {
        "icon": "🧱",
        "title": "Esc. Propiedad",
        "value": "propertyDeed",
        "items": [
          {
            "title": "Fecha de Otorgamiento",
            "value": "fechaOtorgamiento",
            "description": "Fecha en que se firmó o autorizó la escritura ante notario."
          },
          {
            "title": "Nombre del Otorgante",
            "value": "nombreOtorgante",
            "description": "Nombre completo de la(s) persona(s) que transfiere(n) el inmueble (vendedor/es)."
          },
          {
            "title": "Nombre del Adquirente",
            "value": "nombreAdquirente",
            "description": "Nombre completo de la(s) persona(s) que adquiere(n) el inmueble (comprador/es)."
          },
          {
            "title": "Tipo de Inmueble",
            "value": "tipoInmueble",
            "description": "Descripción del tipo de inmueble (casa, departamento, terreno, local, etc.)."
          },
          {
            "title": "Dirección del Inmueble",
            "value": "direccionInmueble",
            "description": "Dirección completa del inmueble objeto de la escritura, incluyendo municipio, estado y código postal."
          },
          {
            "title": "Superficie del Inmueble",
            "value": "superficieInmueble",
            "description": "Área del inmueble en metros cuadrados según especifica la escritura."
          },
          {
            "title": "Datos Registrales",
            "value": "datosRegistrales",
            "description": "Información del registro público de la propiedad: folio real, tomo, libro, inscripción, sección, y otros datos identificativos."
          },
          {
            "title": "Nombre del Notario",
            "value": "nombreNotario",
            "description": "Nombre y, opcionalmente, número de notario que autoriza la escritura."
          },
          {
            "title": "Número de Notaría",
            "value": "numeroNotaria",
            "description": "Número de la notaría donde se realizó la operación."
          },
          {
            "title": "Valor de la Operación",
            "value": "valorOperacion",
            "description": "Monto acordado en la compraventa o transmisión de la propiedad, expresado en la moneda correspondiente."
          },
          {
            "title": "Régimen de Propiedad",
            "value": "regimenPropiedad",
            "description": "Régimen legal bajo el cual se encuentra el inmueble (condominio, individual, ejidal, etc.)."
          },
          {
            "title": "Referencia Catastral",
            "value": "referenciaCatastral",
            "description": "Clave catastral o referencia oficial del inmueble proporcionada por la autoridad correspondiente."
          },
          {
            "title": "Testigos",
            "value": "testigos",
            "description": "Nombres de los testigos que firman la escritura, si los hubiera."
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Cualquier observación adicional relevante especificada en la escritura."
          }
        ]
      },
      {
        "icon": "🧾",
        "title": "Permiso de Obra",
        "value": "constructionPermit",
        "items": [
          {
            "title": "Fecha de Emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que se emite el permiso de obra."
          },
          {
            "title": "Nombre del Solicitante",
            "value": "nombreSolicitante",
            "description": "Nombre completo de la persona o entidad solicitante."
          },
          {
            "title": "DNI/NIF del Solicitante",
            "value": "dniSolicitante",
            "description": "Documento Nacional de Identidad o NIF del solicitante."
          },
          {
            "title": "Dirección de la Obra",
            "value": "direccionObra",
            "description": "Ubicación donde se va a realizar la obra."
          },
          {
            "title": "Descripción de la Obra",
            "value": "descripcionObra",
            "description": "Detalle del tipo de obra a realizar."
          },
          {
            "title": "Superficie Intervenida (m²)",
            "value": "superficieIntervenida",
            "description": "Cantidad de metros cuadrados afectados por la obra."
          },
          {
            "title": "Fecha de Inicio",
            "value": "fechaInicio",
            "description": "Fecha prevista para el inicio de la obra."
          },
          {
            "title": "Fecha de Finalización",
            "value": "fechaFinalizacion",
            "description": "Fecha prevista o real de finalización de la obra."
          },
          {
            "title": "Responsable Técnico",
            "value": "responsableTecnico",
            "description": "Persona o empresa responsable técnicamente por la obra."
          },
          {
            "title": "Licencia Urbanística",
            "value": "licenciaUrbanistica",
            "description": "Número o referencia de la licencia urbanística asociada."
          },
          {
            "title": "Tasas Pagadas",
            "value": "tasasPagadas",
            "description": "Monto y fecha de las tasas administrativas abonadas."
          },
          {
            "title": "Estado del Permiso",
            "value": "estadoPermiso",
            "description": "Estado actual del permiso (vigente, caducado, denegado, etc.)."
          }
        ]
      }
    ]
  },
  "IdentificacinYRegistrosPersonales": {
    "icon": "👥",
    "title": "Identificación y Registros Personales",
    "value": "IdentificacinYRegistrosPersonales",
    "items": [
      {
        "icon": "🪪",
        "title": "DNI",
        "value": "idCard",
        "items": [
          {
            "title": "Nombre completo",
            "value": "nombreCompleto",
            "description": "Nombre y apellidos tal como aparecen en el DNI"
          },
          {
            "title": "Fecha de nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento de la persona titular"
          },
          {
            "title": "Fecha de expedición",
            "value": "fechaExpedicion",
            "description": "Fecha en la que se expidió el DNI"
          },
          {
            "title": "Fecha de validez",
            "value": "fechaValidez",
            "description": "Fecha de caducidad/validez del documento"
          },
          {
            "title": "Número de soporte",
            "value": "numeroSoporte",
            "description": "Código único ubicado en el reverso del DNI"
          },
          {
            "title": "Sexo",
            "value": "sexo",
            "description": "Género del titular (M/F/X)"
          },
          {
            "title": "Nacionalidad",
            "value": "nacionalidad",
            "description": "País de nacimiento o a la que pertenece el titular"
          },
          {
            "title": "Firma",
            "value": "firma",
            "description": "Firma manuscrita del titular"
          },
          {
            "title": "Fotografía",
            "value": "fotografia",
            "description": "Imagen facial del titular"
          },
          {
            "title": "Autoridad emisora",
            "value": "autoridadEmisora",
            "description": "Organismo que expide el DNI"
          },
          {
            "title": "Domicilio",
            "value": "domicilio",
            "description": "Dirección completa del titular del DNI"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Espacio destinado a anotaciones u observaciones oficiales"
          }
        ]
      },
      {
        "icon": "🛂",
        "title": "Pasaporte",
        "value": "passport",
        "items": [
          {
            "title": "Número de pasaporte",
            "value": "numeroPasaporte",
            "description": "Número único asignado al pasaporte"
          },
          {
            "title": "Nombre completo",
            "value": "nombreCompleto",
            "description": "Nombre completo del titular como aparece en el pasaporte"
          },
          {
            "title": "Nacionalidad",
            "value": "nacionalidad",
            "description": "Nacionalidad del titular"
          },
          {
            "title": "Fecha de nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento del titular"
          },
          {
            "title": "Sexo",
            "value": "sexo",
            "description": "Sexo del titular"
          },
          {
            "title": "Lugar de nacimiento",
            "value": "lugarNacimiento",
            "description": "Ciudad y país donde nació el titular"
          },
          {
            "title": "Fecha de emisión",
            "value": "fechaEmision",
            "description": "Fecha en que fue emitido el pasaporte"
          },
          {
            "title": "Fecha de caducidad",
            "value": "fechaCaducidad",
            "description": "Fecha de expiración del pasaporte"
          },
          {
            "title": "Autoridad emisora",
            "value": "autoridadEmisora",
            "description": "Institución o autoridad que emitió el pasaporte"
          },
          {
            "title": "Fotografía",
            "value": "fotografia",
            "description": "Fotografía del titular en la página principal"
          },
          {
            "title": "Firma del titular",
            "value": "firmaTitular",
            "description": "Firma manuscrita del titular si está presente"
          },
          {
            "title": "Número de identidad",
            "value": "numeroIdentidad",
            "description": "Número de identidad nacional si aparece en el pasaporte"
          },
          {
            "title": "Código MRZ",
            "value": "codigoMRZ",
            "description": "Código de lectura mecánica (Machine Readable Zone), líneas al pie del pasaporte"
          }
        ]
      },
      {
        "icon": "🚗",
        "title": "L. Conducir",
        "value": "driverLicense",
        "items": [
          {
            "title": "Nombre completo",
            "value": "nombreCompleto",
            "description": "Nombre y apellidos del titular de la licencia"
          },
          {
            "title": "Fecha de nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento del titular"
          },
          {
            "title": "Documento de identidad",
            "value": "documentoIdentidad",
            "description": "Número de documento nacional de identidad, DNI, CURP u otro, según el país"
          },
          {
            "title": "Fecha de expedición",
            "value": "fechaExpedicion",
            "description": "Fecha en la que fue emitida la licencia"
          },
          {
            "title": "Fecha de vencimiento",
            "value": "fechaVencimiento",
            "description": "Fecha en la que caduca la licencia"
          },
          {
            "title": "Tipo de licencia",
            "value": "tipoLicencia",
            "description": "Tipo o clase de licencia (A, B, C, etc.)"
          },
          {
            "title": "Dirección del titular",
            "value": "direccionTitular",
            "description": "Domicilio registrado del titular"
          },
          {
            "title": "Autoridad emisora",
            "value": "autoridadEmisora",
            "description": "Entidad u organismo gubervaluental que ha emitido la licencia"
          },
          {
            "title": "Restricciones/Observaciones",
            "value": "restriccionesObservaciones",
            "description": "Observaciones, restricciones médicas u otras especificaciones anexas en la licencia"
          },
          {
            "title": "Fotografía",
            "value": "fotografia",
            "description": "Imagen del titular de la licencia"
          },
          {
            "title": "Firma del titular",
            "value": "firmaTitular",
            "description": "Firma gráfica de la persona titular de la licencia"
          },
          {
            "title": "Código de barras o QR",
            "value": "codigoBarrasQr",
            "description": "Elemento digital (código de barras o código QR) para validación o consulta electrónica"
          }
        ]
      },
      {
        "icon": "🏥",
        "title": "T. Sanitaria",
        "value": "healthCard",
        "items": [
          {
            "title": "Número de tarjeta",
            "value": "numeroTarjeta",
            "description": "Número identificador personal que figura en la tarjeta sanitaria"
          },
          {
            "title": "Fecha de nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento del titular que aparece en la tarjeta"
          },
          {
            "title": "Sexo",
            "value": "sexo",
            "description": "Género del titular (puede aparecer como \"M\" o \"F\", masculino o femenino, o equivalente)"
          },
          {
            "title": "Número de Seguridad Social",
            "value": "numeroSeguridadSocial",
            "description": "Número de afiliación a la Seguridad Social asociado al titular, si aparece"
          },
          {
            "title": "Código autonómico",
            "value": "codigoAutonomico",
            "description": "Código identificativo de la comunidad autónoma emisora de la tarjeta (si aplica)"
          },
          {
            "title": "Fecha de caducidad",
            "value": "fechaCaducidad",
            "description": "La fecha límite de validez de la tarjeta sanitaria"
          },
          {
            "title": "Entidad emisora",
            "value": "entidadEmisora",
            "description": "Organismo o entidad responsable de la emisión de la tarjeta sanitaria"
          },
          {
            "title": "CIP (Código de Identificación Personal)",
            "value": "cip",
            "description": "El CIP (en tarjetas de algunas comunidades), identificador único en el sistema de salud"
          }
        ]
      },
      {
        "icon": "📄",
        "title": "C. Nacimiento",
        "value": "birthCertificate",
        "items": [
          {
            "title": "Fecha de Nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha exacta de nacimiento (DD/MM/AAAA)"
          },
          {
            "title": "Lugar de Nacimiento",
            "value": "lugarNacimiento",
            "description": "Ciudad, municipio o localidad donde nació la persona"
          },
          {
            "title": "Provincia de Nacimiento",
            "value": "provinciaNacimiento",
            "description": "Provincia donde se encuentra el lugar de nacimiento"
          },
          {
            "title": "País de Nacimiento",
            "value": "paisNacimiento",
            "description": "País donde nació la persona"
          },
          {
            "title": "Hora de Nacimiento",
            "value": "horaNacimiento",
            "description": "Hora exacta (opcional, si aparece en el documento)"
          },
          {
            "title": "Sexo",
            "value": "sexo",
            "description": "Identificación de sexo/género (masculino/femenino)"
          },
          {
            "title": "Nombre del Padre",
            "value": "nombrePadre",
            "description": "Nombre completo del padre o progenitor"
          },
          {
            "title": "Nombre de la Madre",
            "value": "nombreMadre",
            "description": "Nombre completo de la madre o progenitora"
          },
          {
            "title": "Número de Registro",
            "value": "numeroRegistro",
            "description": "Número de inscripción o registro en el libro de nacimientos"
          },
          {
            "title": "Libro",
            "value": "libroRegistro",
            "description": "Identificador del libro en el que se asienta el nacimiento"
          },
          {
            "title": "Tomo",
            "value": "tomoRegistro",
            "description": "Tomo de registro en el que aparece el nacimiento"
          },
          {
            "title": "Folio",
            "value": "folioRegistro",
            "description": "Folio o página donde se registró el nacimiento"
          },
          {
            "title": "Sección",
            "value": "seccionRegistro",
            "description": "Sección del registro civil correspondiente"
          },
          {
            "title": "Fecha de Expedición",
            "value": "fechaExpedicion",
            "description": "Fecha en la que se expide el certificado de nacimiento"
          },
          {
            "title": "Registro Civil",
            "value": "registroCivil",
            "description": "Nombre de la oficina o circunscripción del registro civil responsable"
          },
          {
            "title": "Firma del Funcionario",
            "value": "firmaFuncionario",
            "description": "Nombre y/o firma del responsable que expide el certificado"
          }
        ]
      },
      {
        "icon": "️🕊️",
        "title": "C. Defunción",
        "value": "deathCertificate",
        "items": [
          {
            "title": "Nombre del Fallecido",
            "value": "nombreFallecido",
            "description": "Nombre completo de la persona fallecida"
          },
          {
            "title": "Fecha de Defunción",
            "value": "fechaDefuncion",
            "description": "Fecha en la que ocurrió el fallecimiento"
          },
          {
            "title": "Hora de Defunción",
            "value": "horaDefuncion",
            "description": "Hora en que ocurrió el fallecimiento"
          },
          {
            "title": "Lugar de Defunción",
            "value": "lugarDefuncion",
            "description": "Hospital, domicilio u otro lugar donde ocurrió la defunción"
          },
          {
            "title": "Fecha de Nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento de la persona fallecida"
          },
          {
            "title": "Edad al Morir",
            "value": "edadAlMorir",
            "description": "Edad de la persona en el momento del fallecimiento"
          },
          {
            "title": "Sexo del Fallecido",
            "value": "sexoFallecido",
            "description": "Sexo o género de la persona fallecida"
          },
          {
            "title": "Nacionalidad",
            "value": "nacionalidadFallecido",
            "description": "Nacionalidad de la persona fallecida"
          },
          {
            "title": "DNI/NIE/Pasaporte",
            "value": "identificacionFallecido",
            "description": "Documento de identidad de la persona fallecida (DNI, NIE o pasaporte)"
          },
          {
            "title": "Domicilio",
            "value": "domicilioFallecido",
            "description": "Dirección de residencia habitual del fallecido"
          },
          {
            "title": "Nombre del Médico",
            "value": "nombreMedico",
            "description": "Nombre del médico que certifica la defunción"
          },
          {
            "title": "Número de Colegiado",
            "value": "numeroColegiadoMedico",
            "description": "Número de colegiado del médico que firma el certificado"
          },
          {
            "title": "Firma del Médico",
            "value": "firmaMedico",
            "description": "Firma manuscrita o digital del médico"
          },
          {
            "title": "Causa de la Muerte",
            "value": "causaMuerte",
            "description": "Descripción de la causa o causas del fallecimiento"
          },
          {
            "title": "Certificado por Médico",
            "value": "certificadoPorMedico",
            "description": "Indicación de si el fallecimiento ha sido certificado por un médico"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Campo para anotaciones adicionales relacionadas con la defunción"
          },
          {
            "title": "Sello del Centro/Médico",
            "value": "selloCentroMedico",
            "description": "Sello oficial del centro médico o del profesional que emite el certificado"
          }
        ]
      },
      {
        "icon": "️🌍️",
        "title": "Cert. Nacionalidad",
        "value": "nationalityCertificate",
        "items": [
          {
            "title": "Fecha de nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento del titular"
          },
          {
            "title": "Lugar de nacimiento",
            "value": "lugarNacimiento",
            "description": "Ciudad y país de nacimiento"
          },
          {
            "title": "Nacionalidad",
            "value": "nacionalidad",
            "description": "Nacionalidad reconocida en el certificado"
          },
          {
            "title": "Número de documento",
            "value": "numeroDocumento",
            "description": "Número del documento de identidad o pasaporte asociado"
          },
          {
            "title": "Fecha de emisión",
            "value": "fechaEmision",
            "description": "Fecha en que se emitió el certificado"
          },
          {
            "title": "Autoridad emisora",
            "value": "autoridadEmisora",
            "description": "Entidad o autoridad que expide el certificado"
          },
          {
            "title": "Número de certificado",
            "value": "numeroCertificado",
            "description": "Número o referencia del certificado de nacionalidad"
          },
          {
            "title": "Firma o sello oficial",
            "value": "firmaSelloOficial",
            "description": "Firma o sello de la autoridad emisora en el certificado"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Campo para notas, aclaraciones o especificaciones adicionales (si aplica)"
          }
        ]
      },
      {
        "icon": "️📇️",
        "title": "Hoja de Vida Laboral",
        "value": "employmentHistory",
        "items": [
          {
            "title": "Fecha de nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento del titular"
          },
          {
            "title": "Nacionalidad",
            "value": "nacionalidad",
            "description": "Nacionalidad o país de origen"
          },
          {
            "title": "Dirección",
            "value": "direccion",
            "description": "Dirección completa de residencia"
          },
          {
            "title": "Teléfono",
            "value": "telefono",
            "description": "Número(s) de teléfono de contacto"
          },
          {
            "title": "Email",
            "value": "email",
            "description": "Correo electrónico del titular"
          },
          {
            "title": "Perfil profesional",
            "value": "perfilProfesional",
            "description": "Breve resumen o extracto profesional"
          },
          {
            "title": "Experiencia laboral",
            "value": "experienciaLaboral",
            "description": "Lista de empleos anteriores, cargos y periodos"
          },
          {
            "title": "Formación académica",
            "value": "formacionAcademica",
            "description": "Estudios realizados (títulos, instituciones, fechas)"
          },
          {
            "title": "Idiomas",
            "value": "idiomas",
            "description": "Idiomas hablados y nivel de competencia"
          },
          {
            "title": "Habilidades",
            "value": "habilidades",
            "description": "Competencias y destrezas del titular"
          },
          {
            "title": "Certificaciones",
            "value": "certificaciones",
            "description": "Certificados adicionales o cursos relevantes"
          },
          {
            "title": "Referencias",
            "value": "referencias",
            "description": "Referencias profesionales o personales con contacto"
          },
          {
            "title": "Fecha de elaboración",
            "value": "fechaElaboracion",
            "description": "Fecha en la que se elaboró el CV"
          }
        ]
      },
      {
        "icon": "️📄️",
        "title": "Vitae",
        "value": "curriculumVitae",
        "items": [
          {
            "title": "Fecha de nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha en que nació el candidato"
          },
          {
            "title": "Nacionalidad",
            "value": "nacionalidad",
            "description": "País de nacionalidad del candidato"
          },
          {
            "title": "Teléfono",
            "value": "telefono",
            "description": "Número de teléfono de contacto del candidato"
          },
          {
            "title": "Correo electrónico",
            "value": "correoElectronico",
            "description": "Email de contacto del candidato"
          },
          {
            "title": "Dirección",
            "value": "direccion",
            "description": "Domicilio o residencia habitual del candidato"
          },
          {
            "title": "Perfil profesional",
            "value": "perfilProfesional",
            "description": "Breve resumen profesional del candidato"
          },
          {
            "title": "Experiencia laboral",
            "value": "experienciaLaboral",
            "description": "Historial de empleos anteriores"
          },
          {
            "title": "Empresa",
            "value": "empresa",
            "description": "Nombre de una empresa donde trabajó el candidato"
          },
          {
            "title": "Cargo",
            "value": "cargo",
            "description": "Puesto desempeñado en la empresa"
          },
          {
            "title": "Periodo",
            "value": "periodo",
            "description": "Fechas de inicio y fin de un empleo"
          },
          {
            "title": "Educación",
            "value": "educacion",
            "description": "Estudios realizados"
          },
          {
            "title": "Título académico",
            "value": "tituloAcademico",
            "description": "Nombre del título o certificado obtenido"
          },
          {
            "title": "Institución",
            "value": "institucion",
            "description": "Centro educativo donde se cursó la formación"
          },
          {
            "title": "Idiomas",
            "value": "idiomas",
            "description": "Lenguas que domina el candidato"
          },
          {
            "title": "Nivel de idioma",
            "value": "nivelIdioma",
            "description": "Nivel de competencia en cada idioma"
          },
          {
            "title": "Habilidades",
            "value": "habilidades",
            "description": "Competencias o aptitudes destacadas"
          },
          {
            "title": "Cursos y certificaciones",
            "value": "cursosCertificaciones",
            "description": "Formación adicional correspondiente a cursos y certificaciones"
          },
          {
            "title": "Referencias",
            "value": "referencias",
            "description": "Personas o empresas que pueden dar referencias del candidato"
          }
        ]
      },
      {
        "icon": "🧾️",
        "title": "Historia clínica",
        "value": "medicalHistory",
        "items": [
          {
            "title": "Nombre del paciente",
            "value": "nombrePaciente",
            "description": "Nombre completo del paciente"
          },
          {
            "title": "Fecha de nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento del paciente"
          },
          {
            "title": "DNI/NIE/Pasaporte",
            "value": "documentoIdentidad",
            "description": "Número de documento de identificación del paciente"
          },
          {
            "title": "Sexo",
            "value": "sexo",
            "description": "Género del paciente"
          },
          {
            "title": "Dirección",
            "value": "direccion",
            "description": "Dirección residencial del paciente"
          },
          {
            "title": "Teléfono",
            "value": "telefono",
            "description": "Teléfono de contacto del paciente"
          },
          {
            "title": "Correo electrónico",
            "value": "correoElectronico",
            "description": "Email del paciente"
          },
          {
            "title": "Fecha de ingreso",
            "value": "fechaIngreso",
            "description": "Fecha en la que el paciente ingresó o acudió a consulta"
          },
          {
            "title": "Médico responsable",
            "value": "medicoResponsable",
            "description": "Nombre del médico encargado o responsable"
          },
          {
            "title": "Diagnóstico principal",
            "value": "diagnosticoPrincipal",
            "description": "Diagnóstico principal registrado en la historia clínica"
          },
          {
            "title": "Diagnóstico secundario",
            "value": "diagnosticoSecundario",
            "description": "Otros diagnósticos registrados"
          },
          {
            "title": "Motivo de consulta",
            "value": "motivoConsulta",
            "description": "Razón principal por la cual el paciente acude a la consulta"
          },
          {
            "title": "Antecedentes personales",
            "value": "antecedentesPersonales",
            "description": "Información sobre enfermedades previas o antecedentes del paciente"
          },
          {
            "title": "Antecedentes familiares",
            "value": "antecedentesFamiliares",
            "description": "Enfermedades o historial médico familiar"
          },
          {
            "title": "Tratamientos previos",
            "value": "tratamientosPrevios",
            "description": "Tratamientos que el paciente ha recibido anteriormente"
          },
          {
            "title": "Exámenes realizados",
            "value": "examenesRealizados",
            "description": "Pruebas o exámenes médicos hechos durante la consulta/ingreso"
          },
          {
            "title": "Resultados de exámenes",
            "value": "resultadosExamenes",
            "description": "Resultados obtenidos en los exámenes médicos"
          },
          {
            "title": "Nota evolutiva",
            "value": "notaEvolutiva",
            "description": "Anotaciones sobre la evolución clínica del paciente"
          },
          {
            "title": "Prescripciones",
            "value": "prescripciones",
            "description": "Medicación y tratamientos indicados"
          },
          {
            "title": "Fecha de alta",
            "value": "fechaAlta",
            "description": "Fecha en la que el paciente fue dado de alta"
          },
          {
            "title": "Observaciones generales",
            "value": "observacionesGenerales",
            "description": "Cualquier comentario o nota adicional del profesional de salud"
          }
        ]
      }
    ]
  },
  "Educacin": {
    "icon": "🏫",
    "title": "Educación",
    "value": "Educacin",
    "items": [
      {
        "icon": "🎓",
        "title": "Tit. Universitario",
        "value": "universityDegree",
        "items": [
          {
            "title": "Documento de Identidad",
            "value": "documentoIdentidad",
            "description": "Número de identificación oficial (DNI, NIE, pasaporte, etc.) del titulado"
          },
          {
            "title": "Carrera/Titulación",
            "value": "carrera",
            "description": "Nombre de la carrera o programa académico terminado"
          },
          {
            "title": "Universidad",
            "value": "universidad",
            "description": "Nombre oficial de la universidad que expide el título"
          },
          {
            "title": "Número de Título",
            "value": "numeroTitulo",
            "description": "Código o número único que identifica el título"
          },
          {
            "title": "Fecha de Expedición",
            "value": "fechaExpedicion",
            "description": "Fecha en la que se emitió el título universitario"
          },
          {
            "title": "Firma Autoridad",
            "value": "firmaAutoridad",
            "description": "Nombre y/o firma de la autoridad que firma el documento (rector, decano, secretario, etc.)"
          },
          {
            "title": "Sello de la Universidad",
            "value": "selloUniversidad",
            "description": "Sello oficial de la universidad presente en el título"
          },
          {
            "title": "Calificación Final",
            "value": "calificacionFinal",
            "description": "Nota o calificación global del titulado, si aparece en el documento"
          },
          {
            "title": "Lugar de Expedición",
            "value": "lugarExpedicion",
            "description": "Ciudad o localidad donde se expide el título"
          },
          {
            "title": "Observaciones/Especialidad",
            "value": "observacionesEspecialidad",
            "description": "Observaciones, menciones honoríficas o especialidades asociadas al título, si las hay"
          }
        ]
      },
      {
        "icon": "🏅",
        "title": "Diploma",
        "value": "diploma",
        "items": [
          {
            "title": "Número de Identificación",
            "value": "numeroIdentificacion",
            "description": "Número de documento de identidad o matrícula del estudiante"
          },
          {
            "title": "Curso/Grado",
            "value": "cursoGrado",
            "description": "Curso, grado o nivel académico al que pertenece el estudiante"
          },
          {
            "title": "Periodo Académico",
            "value": "periodoAcademico",
            "description": "Periodo o año académico correspondiente a las notas"
          },
          {
            "title": "Asignatura/Materia",
            "value": "asignaturaMateria",
            "description": "Nombre de cada asignatura o materia evaluada"
          },
          {
            "title": "Calificación",
            "value": "calificacion",
            "description": "Nota obtenida por el estudiante en la asignatura"
          },
          {
            "title": "Promedio General",
            "value": "promedioGeneral",
            "description": "Promedio de todas las calificaciones obtenidas en el periodo"
          },
          {
            "title": "Observaciones/Comentarios",
            "value": "observaciones",
            "description": "Comentarios u observaciones de los docentes o el centro educativo"
          },
          {
            "title": "Fecha de Emisión",
            "value": "fechaEmision",
            "description": "Fecha en que se emite el boletín de notas"
          },
          {
            "title": "Firma Docente/Director",
            "value": "firmaDocenteDirector",
            "description": "Firma de la persona autorizada que valida el documento"
          }
        ]
      },
      {
        "icon": "📝",
        "title": "Boletín Notas",
        "value": "reportCard",
        "items": [
          {
            "title": "Número de Identificación",
            "value": "numeroIdentificacion",
            "description": "Número de documento de identidad o matrícula del estudiante"
          },
          {
            "title": "Curso/Grado",
            "value": "cursoGrado",
            "description": "Curso, grado o nivel académico al que pertenece el estudiante"
          },
          {
            "title": "Periodo Académico",
            "value": "periodoAcademico",
            "description": "Periodo o año académico correspondiente a las notas"
          },
          {
            "title": "Asignatura/Materia",
            "value": "asignaturaMateria",
            "description": "Nombre de cada asignatura o materia evaluada"
          },
          {
            "title": "Calificación",
            "value": "calificacion",
            "description": "Nota obtenida por el estudiante en la asignatura"
          },
          {
            "title": "Promedio General",
            "value": "promedioGeneral",
            "description": "Promedio de todas las calificaciones obtenidas en el periodo"
          },
          {
            "title": "Observaciones/Comentarios",
            "value": "observaciones",
            "description": "Comentarios u observaciones de los docentes o el centro educativo"
          },
          {
            "title": "Fecha de Emisión",
            "value": "fechaEmision",
            "description": "Fecha en que se emite el boletín de notas"
          },
          {
            "title": "Firma Docente/Director",
            "value": "firmaDocenteDirector",
            "description": "Firma de la persona autorizada que valida el documento"
          }
        ]
      },
      {
        "icon": "🏫",
        "title": "Matr. Escolar",
        "value": "schoolEnrollment",
        "items": [
          {
            "title": "Apellidos del Alumno",
            "value": "apellidosAlumno",
            "description": "Apellidos del estudiante"
          },
          {
            "title": "Fecha de Nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento del alumno"
          },
          {
            "title": "Documento de Identidad",
            "value": "documentoIdentidad",
            "description": "DNI, NIE, pasaporte u otro documento identificativo del alumno"
          },
          {
            "title": "Nombre del Tutor Legal",
            "value": "nombreTutorLegal",
            "description": "Nombre completo del padre, madre o tutor legal del alumno"
          },
          {
            "title": "Dirección",
            "value": "direccion",
            "description": "Domicilio del alumno o del tutor legal"
          },
          {
            "title": "Teléfono de Contacto",
            "value": "telefonoContacto",
            "description": "Número de teléfono para contactar al tutor o alumno"
          },
          {
            "title": "Email",
            "value": "email",
            "description": "Correo electrónico de contacto"
          },
          {
            "title": "Curso a Matricular",
            "value": "cursoMatricular",
            "description": "Curso o nivel educativo al que se inscribe el alumno (ej: 1º ESO)"
          },
          {
            "title": "Año Académico",
            "value": "anoAcademico",
            "description": "Año escolar correspondiente a la matrícula (ej: 2024-2025)"
          },
          {
            "title": "Fecha de Matrícula",
            "value": "fechaMatricula",
            "description": "Fecha de emisión o registro de la matrícula"
          },
          {
            "title": "Centro Educativo",
            "value": "centroEducativo",
            "description": "Nombre y/o código del colegio o instituto"
          },
          {
            "title": "Número de Expediente",
            "value": "numeroExpediente",
            "description": "Identificador interno del alumno en el centro educativo"
          },
          {
            "title": "Firma del Tutor/Alumno",
            "value": "firmaTutorAlumno",
            "description": "Firma que valida la matrícula por parte del tutor legal o alumno mayor de edad"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Espacio para notas adicionales relevantes de la matrícula"
          }
        ]
      },
      {
        "icon": "📘",
        "title": "Guia Docente",
        "value": "syllabus",
        "items": [
          {
            "title": "Curso académico",
            "value": "cursoAcademico",
            "description": "Año académico correspondiente a la guía docente"
          },
          {
            "title": "Asignatura",
            "value": "asignatura",
            "description": "Nombre de la asignatura/materia"
          },
          {
            "title": "Código de la asignatura",
            "value": "codigoAsignatura",
            "description": "Código identificador único de la asignatura"
          },
          {
            "title": "Créditos ECTS",
            "value": "creditosEcts",
            "description": "Número de créditos ECTS de la asignatura"
          },
          {
            "title": "Tipo de asignatura",
            "value": "tipoAsignatura",
            "description": "Obligatoria, optativa, troncal, etc."
          },
          {
            "title": "Curso",
            "value": "curso",
            "description": "Curso dentro del plan de estudios (1º, 2º, etc.)"
          },
          {
            "title": "Semestre",
            "value": "semestre",
            "description": "Semestre de impartición (primero, segundo, anual)"
          },
          {
            "title": "Departamento",
            "value": "departamento",
            "description": "Departamento responsable de la asignatura"
          },
          {
            "title": "Profesor responsable",
            "value": "profesorResponsable",
            "description": "Nombre del profesor/a responsable de la asignatura"
          },
          {
            "title": "Email profesor",
            "value": "emailProfesor",
            "description": "Correo electrónico de contacto del profesor responsable"
          },
          {
            "title": "Objetivos",
            "value": "objetivos",
            "description": "Objetivos de aprendizaje de la asignatura"
          },
          {
            "title": "Contenidos",
            "value": "contenidos",
            "description": "Temas y contenidos principales del curso"
          },
          {
            "title": "Metodología",
            "value": "metodologia",
            "description": "Estrategias y métodos de enseñanza utilizados"
          },
          {
            "title": "Evaluación",
            "value": "evaluacion",
            "description": "Sistema, criterios y porcentajes de evaluación"
          },
          {
            "title": "Bibliografía básica",
            "value": "bibliografiaBasica",
            "description": "Libros y recursos fundamentales recomendados"
          },
          {
            "title": "Recomendaciones",
            "value": "recomendaciones",
            "description": "Consejos o requisitos previos orientados al alumnado"
          },
          {
            "title": "Competencias",
            "value": "competencias",
            "description": "Competencias que se desarrollan o adquieren en la asignatura"
          }
        ]
      },
      {
        "icon": "📚",
        "title": "Agenda Escolar",
        "value": "schoolAgenda",
        "items": [
          {
            "title": "Curso",
            "value": "curso",
            "description": "Grado o nivel escolar del estudiante."
          },
          {
            "title": "Año escolar",
            "value": "anoEscolar",
            "description": "Año académico correspondiente a la agenda."
          },
          {
            "title": "Nombre del colegio",
            "value": "nombreColegio",
            "description": "Nombre de la institución educativa."
          },
          {
            "title": "Dirección del colegio",
            "value": "direccionColegio",
            "description": "Dirección física del colegio."
          },
          {
            "title": "Teléfono del colegio",
            "value": "telefonoColegio",
            "description": "Número de contacto del colegio."
          },
          {
            "title": "Tutor",
            "value": "tutor",
            "description": "Nombre y contacto del tutor o docente responsable."
          },
          {
            "title": "Materias",
            "value": "materias",
            "description": "Lista de asignaturas impartidas durante el curso."
          },
          {
            "title": "Horario de clases",
            "value": "horarioClases",
            "description": "Distribución de las materias por día y hora."
          },
          {
            "title": "Actividades extracurriculares",
            "value": "actividadesExtracurriculares",
            "description": "Detalle de actividades fuera del horario escolar."
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Notas o comentarios relevantes sobre el alumno o el ciclo escolar."
          },
          {
            "title": "Faltas",
            "value": "faltas",
            "description": "Registro de ausencias del alumno."
          },
          {
            "title": "Tareas y deberes",
            "value": "tareasDeberes",
            "description": "Lista de tareas asignadas y fechas de entrega."
          }
        ]
      },
      {
        "icon": "🧾",
        "title": "Lista de Asistencia",
        "value": "attendanceList",
        "items": [
          {
            "title": "Nombre del Asistente",
            "value": "nombreAsistente",
            "description": "Nombre completo de la persona que asiste"
          },
          {
            "title": "Documento de Identidad",
            "value": "documentoIdentidad",
            "description": "Número de identificación del asistente (DNI, NIE, pasaporte, etc.)"
          },
          {
            "title": "Firma",
            "value": "firmaAsistente",
            "description": "Espacio para la firma de la persona que asiste"
          },
          {
            "title": "Hora de Entrada",
            "value": "horaEntrada",
            "description": "Hora a la que el asistente llega"
          },
          {
            "title": "Hora de Salida",
            "value": "horaSalida",
            "description": "Hora a la que el asistente se retira"
          },
          {
            "title": "Cargo o Función",
            "value": "cargoAsistente",
            "description": "Rol o función que desempeña el asistente en el evento"
          },
          {
            "title": "Observaciones",
            "value": "observacionesAsistente",
            "description": "Comentarios adicionales relacionados con la asistencia"
          }
        ]
      },
      {
        "icon": "📝",
        "title": "Examenes",
        "value": "exams",
        "items": [
          {
            "title": "Apellido del estudiante",
            "value": "apellidoEstudiante",
            "description": "Apellido(s) del estudiante que presenta el examen"
          },
          {
            "title": "Número de matrícula",
            "value": "numeroMatricula",
            "description": "Número de identificación o matrícula del estudiante"
          },
          {
            "title": "Asignatura",
            "value": "asignatura",
            "description": "Nombre de la materia o curso evaluado"
          },
          {
            "title": "Fecha del examen",
            "value": "fechaExamen",
            "description": "Fecha en la que se realiza o presenta el examen"
          },
          {
            "title": "Nombre del docente",
            "value": "nombreDocente",
            "description": "Nombre completo del profesor o examinador"
          },
          {
            "title": "Calificación",
            "value": "calificacion",
            "description": "Nota o puntaje obtenido por el estudiante en el examen"
          },
          {
            "title": "Firma del docente",
            "value": "firmaDocente",
            "description": "Espacio para la firma del profesor responsable"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Comentarios adicionales sobre el desempeño del estudiante"
          },
          {
            "title": "Tipo de examen",
            "value": "tipoExamen",
            "description": "Indicación si es teórico, práctico, parcial, final, etc."
          },
          {
            "title": "Duración del examen",
            "value": "duracionExamen",
            "description": "Tiempo asignado para realizar el examen"
          },
          {
            "title": "Código del examen",
            "value": "codigoExamen",
            "description": "Identificador único del examen (usado en registros o controles internos)"
          },
          {
            "title": "Año académico",
            "value": "anioAcademico",
            "description": "Año o período escolar en el que se presenta el examen"
          }
        ]
      }
    ]
  },
  "Vehculos": {
    "icon": "🚗",
    "title": "Vehículos",
    "value": "Vehculos",
    "items": [
      {
        "icon": "🚘",
        "title": "F. Coche",
        "value": "carRegistration",
        "items": [
          {
            "title": "Modelo",
            "value": "modelo",
            "description": "Nombre específico del modelo del vehículo"
          },
          {
            "title": "Versión",
            "value": "version",
            "description": "Indicación de la versión o serie del automóvil"
          },
          {
            "title": "Matrícula",
            "value": "matricula",
            "description": "Número de matrícula del coche (ej. 1234-ABC)"
          },
          {
            "title": "Número de bastidor",
            "value": "numeroBastidor",
            "description": "Identificador único del chasis/vehículo (VIN)"
          },
          {
            "title": "Año de fabricación",
            "value": "anoFabricacion",
            "description": "Año en el que se fabricó el vehículo"
          },
          {
            "title": "Fecha de matriculación",
            "value": "fechaMatriculacion",
            "description": "Fecha en la que el coche fue matriculado por primera vez"
          },
          {
            "title": "Combustible",
            "value": "combustible",
            "description": "Tipo de combustible que utiliza (gasolina, diésel, eléctrico, híbrido, etc.)"
          },
          {
            "title": "Cilindrada",
            "value": "cilindrada",
            "description": "Capacidad del motor en centímetros cúbicos (cc)"
          },
          {
            "title": "Potencia máxima",
            "value": "potenciaMaxima",
            "description": "Potencia máxima del motor en caballos (CV) o kilovatios (kW)"
          },
          {
            "title": "Número de plazas",
            "value": "numeroPlazas",
            "description": "Cantidad total de asientos/plazas homologadas"
          },
          {
            "title": "Número de puertas",
            "value": "numeroPuertas",
            "description": "Número total de puertas del vehículo"
          },
          {
            "title": "Masa en vacío",
            "value": "masaVacio",
            "description": "Peso del coche sin carga ni ocupantes"
          },
          {
            "title": "Masa máxima autorizada",
            "value": "masaMaximaAutorizada",
            "description": "Peso máximo permitido con carga (MMA)"
          },
          {
            "title": "Dimensiones",
            "value": "dimensiones",
            "description": "Tamaño del coche (largo, ancho, alto)"
          },
          {
            "title": "Neumáticos homologados",
            "value": "neumaticosHomologados",
            "description": "Medidas y tipos de neumáticos aprobados para el vehículo"
          },
          {
            "title": "Emisiones CO2",
            "value": "emisionesCO2",
            "description": "Nivel de emisiones de CO2 en g/km"
          },
          {
            "title": "Clasificación ambiental",
            "value": "clasificacionAmbiental",
            "description": "Etiqueta ambiental según normativa (ej. C, ECO, 0 emisiones)"
          }
        ]
      },
      {
        "icon": "🚗",
        "title": "M. Coche",
        "value": "carLicensePlate",
        "items": [
          {
            "title": "Marca",
            "value": "marca",
            "description": "Fabricante del vehículo (ejemplo: SEAT, Ford, Renault)."
          },
          {
            "title": "Modelo",
            "value": "modelo",
            "description": "Modelo específico del coche (ejemplo: Ibiza, Fiesta, Clio)."
          },
          {
            "title": "Fecha de matriculación",
            "value": "fechaMatriculacion",
            "description": "Fecha en la que el coche fue matriculado por primera vez."
          },
          {
            "title": "Nombre del titular",
            "value": "nombreTitular",
            "description": "Nombre completo de la persona o empresa propietaria del vehículo."
          },
          {
            "title": "DNI/NIF del titular",
            "value": "nifTitular",
            "description": "Documento Nacional de Identidad o Número de Identificación Fiscal del titular."
          },
          {
            "title": "Dirección del titular",
            "value": "direccionTitular",
            "description": "Dirección completa del propietario consignada en la matrícula."
          },
          {
            "title": "Número de bastidor",
            "value": "numeroBastidor",
            "description": "Número único de identificación del chasis del vehículo (VIN)."
          },
          {
            "title": "Tipo de vehículo",
            "value": "tipoVehiculo",
            "description": "Clasificación del vehículo (turismo, furgoneta, camión, motocicleta, etc.)."
          },
          {
            "title": "Año de fabricación",
            "value": "anioFabricacion",
            "description": "Año en el que el coche fue fabricado."
          },
          {
            "title": "Código de homologación",
            "value": "codigoHomologacion",
            "description": "Código asignado por la autoridad competente que certifica la homologación del vehículo."
          },
          {
            "title": "Fecha de expedición del documento",
            "value": "fechaExpedicion",
            "description": "Fecha en la que se expide la matrícula/certificado/documento relacionado."
          }
        ]
      },
      {
        "icon": "🛡️",
        "title": "Seguro Coche",
        "value": "carInsurance",
        "items": [
          {
            "title": "Nombre del asegurado",
            "value": "nombreAsegurado",
            "description": "Nombre completo de la persona que posee el seguro"
          },
          {
            "title": "DNI/NIE/CIF",
            "value": "dniAsegurado",
            "description": "Documento de identidad o empresa del asegurado"
          },
          {
            "title": "Fecha de inicio",
            "value": "fechaInicio",
            "description": "Fecha en que la póliza comienza a estar vigente"
          },
          {
            "title": "Fecha de vencimiento",
            "value": "fechaVencimiento",
            "description": "Fecha en que la póliza deja de estar vigente"
          },
          {
            "title": "Matrícula del vehículo",
            "value": "matriculaVehiculo",
            "description": "Número de placa o matrícula del coche asegurado"
          },
          {
            "title": "Marca y modelo",
            "value": "marcaModeloVehiculo",
            "description": "Información de la marca y el modelo del vehículo asegurado"
          },
          {
            "title": "Uso del vehículo",
            "value": "usoVehiculo",
            "description": "Propósito principal (particular, profesional, etc.)"
          },
          {
            "title": "Coberturas incluidas",
            "value": "coberturasIncluidas",
            "description": "Lista de las protecciones que incluye la póliza"
          },
          {
            "title": "Nombre de la aseguradora",
            "value": "nombreAseguradora",
            "description": "Nombre de la compañía de seguros"
          },
          {
            "title": "Teléfono de contacto",
            "value": "telefonoContacto",
            "description": "Número de teléfono de contacto del asegurado o mediador"
          },
          {
            "title": "Dirección del asegurado",
            "value": "direccionAsegurado",
            "description": "Domicilio del titular de la póliza"
          },
          {
            "title": "Prima total",
            "value": "primaTotal",
            "description": "Importe total pagado por el seguro"
          },
          {
            "title": "Forma de pago",
            "value": "formaPago",
            "description": "Cómo se realiza el pago (anual, mensual, domiciliado, etc.)"
          },
          {
            "title": "Fecha de emisión",
            "value": "fechaEmision",
            "description": "Fecha de emisión del documento/póliza"
          },
          {
            "title": "Titular del recibo",
            "value": "titularRecibo",
            "description": "Nombre del banco o persona titular del recibo de pago"
          }
        ]
      },
      {
        "icon": "🔧",
        "title": "ITV",
        "value": "vehicleInspection",
        "items": [
          {
            "title": "Fecha de Inspección",
            "value": "fechaInspeccion",
            "description": "Fecha en que se realizó la inspección"
          },
          {
            "title": "Matrícula del Vehículo",
            "value": "matriculaVehiculo",
            "description": "Matrícula o placa del vehículo inspeccionado"
          },
          {
            "title": "Marca",
            "value": "marca",
            "description": "Marca del vehículo"
          },
          {
            "title": "Modelo",
            "value": "modelo",
            "description": "Modelo del vehículo"
          },
          {
            "title": "Número de Bastidor",
            "value": "numeroBastidor",
            "description": "Número de bastidor o VIN del vehículo"
          },
          {
            "title": "Resultado de la Inspección",
            "value": "resultadoInspeccion",
            "description": "Apto, desfavorable, grave, etc."
          },
          {
            "title": "Fecha de Caducidad",
            "value": "fechaCaducidad",
            "description": "Fecha hasta la siguiente inspección obligatoria"
          },
          {
            "title": "Kilometraje",
            "value": "kilometraje",
            "description": "Kilómetros del vehículo al momento de la inspección"
          },
          {
            "title": "Centro de Inspección",
            "value": "centroInspeccion",
            "description": "Nombre o código del centro donde se realizó la ITV"
          },
          {
            "title": "Firma o Sello",
            "value": "firmaSello",
            "description": "Firma y/o sello del técnico responsable"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Comentarios adicionales o defectos detectados"
          }
        ]
      },
      {
        "icon": "⚠",
        "title": "Multa",
        "value": "trafficFine",
        "items": [
          {
            "title": "Fecha de emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que se emitió la multa"
          },
          {
            "title": "Nombre del infractor",
            "value": "nombreInfractor",
            "description": "Nombre de la persona a quien se emitió la multa"
          },
          {
            "title": "Documento de identidad",
            "value": "documentoIdentidad",
            "description": "NIF, DNI, NIE u otro documento identificativo del infractor"
          },
          {
            "title": "Matrícula del vehículo",
            "value": "matriculaVehiculo",
            "description": "Matrícula del vehículo involucrado"
          },
          {
            "title": "Dirección del infractor",
            "value": "direccionInfractor",
            "description": "Dirección postal del destinatario o infractor"
          },
          {
            "title": "Importe de la multa",
            "value": "importeMulta",
            "description": "Monto o cantidad económica a pagar por la infracción"
          },
          {
            "title": "Fecha de la infracción",
            "value": "fechaInfraccion",
            "description": "Fecha en la que tuvo lugar la infracción"
          },
          {
            "title": "Lugar de la infracción",
            "value": "lugarInfraccion",
            "description": "Ubicación (calle, ciudad, etc.) donde se cometió la infracción"
          },
          {
            "title": "Motivo de la infracción",
            "value": "motivoInfraccion",
            "description": "Descripción del hecho sancionado o motivo por el que se impone la multa"
          },
          {
            "title": "Descuento pronto pago",
            "value": "descuentoProntoPago",
            "description": "Información sobre posibles descuentos por pago anticipado"
          },
          {
            "title": "Plazo de pago",
            "value": "plazoPago",
            "description": "Fecha límite o periodo para efectuar el pago"
          },
          {
            "title": "Órgano emisor",
            "value": "organoEmisor",
            "description": "Entidad, administración o autoridad que emite la multa"
          },
          {
            "title": "Información de recurrir",
            "value": "informacionRecurrir",
            "description": "Procedimiento e información para presentar alegaciones o recurrir la multa"
          }
        ]
      },
      {
        "icon": "📋",
        "title": "Informe de siniestro",
        "value": "accidentReport",
        "items": [
          {
            "title": "Fecha del siniestro",
            "value": "fechaSiniestro",
            "description": "Fecha en la que ocurrió el siniestro."
          },
          {
            "title": "Nombre del asegurado",
            "value": "nombreAsegurado",
            "description": "Nombre completo de la persona o entidad asegurada."
          },
          {
            "title": "Documento de identidad",
            "value": "documentoIdentidad",
            "description": "DNI, NIE o pasaporte del asegurado."
          },
          {
            "title": "Número de póliza",
            "value": "numeroPoliza",
            "description": "Número identificador de la póliza de seguro."
          },
          {
            "title": "Dirección del siniestro",
            "value": "direccionSiniestro",
            "description": "Lugar donde ocurrió el siniestro."
          },
          {
            "title": "Tipo de siniestro",
            "value": "tipoSiniestro",
            "description": "Categoría o naturaleza del siniestro (ej: robo, incendio, accidente, etc.)."
          },
          {
            "title": "Descripción del siniestro",
            "value": "descripcionSiniestro",
            "description": "Relato detallado de los hechos ocurridos durante el siniestro."
          },
          {
            "title": "Fecha de notificación",
            "value": "fechaNotificacion",
            "description": "Fecha en la que se comunicó a la aseguradora el siniestro."
          },
          {
            "title": "Importe reclamado",
            "value": "importeReclamado",
            "description": "Cantidad solicitada en concepto de indemnización o reparación de daños."
          },
          {
            "title": "Teléfono de contacto",
            "value": "telefonoContacto",
            "description": "Número de teléfono del asegurado o persona de contacto."
          },
          {
            "title": "Email de contacto",
            "value": "emailContacto",
            "description": "Dirección de correo electrónico para comunicaciones relacionadas con el siniestro."
          },
          {
            "title": "Personas implicadas",
            "value": "personasImplicadas",
            "description": "Nombres y datos de otras personas involucradas en el siniestro."
          },
          {
            "title": "Testigos",
            "value": "testigos",
            "description": "Nombres y datos de testigos presenciales del siniestro, si corresponde."
          },
          {
            "title": "Documentación adjunta",
            "value": "documentacionAdjunta",
            "description": "Lista de documentos anexados como evidencia (fotos, partes policiales, facturas, etc.)."
          },
          {
            "title": "Estado del siniestro",
            "value": "estadoSiniestro",
            "description": "Situación actual del expediente (abierto, en tramitación, cerrado, etc.)."
          },
          {
            "title": "Firma del asegurado",
            "value": "firmaAsegurado",
            "description": "Firma, digital o escrita, del asegurado."
          }
        ]
      }
    ]
  },
  "Salud": {
    "icon": "🏥",
    "title": "Salud",
    "value": "Salud",
    "items": [
      {
        "icon": "💊",
        "title": "Receta médica",
        "value": "medicalPrescription",
        "items": [
          {
            "title": "Edad del paciente",
            "value": "edadPaciente",
            "description": "Edad del paciente"
          },
          {
            "title": "Sexo del paciente",
            "value": "sexoPaciente",
            "description": "Género del paciente"
          },
          {
            "title": "Dirección del paciente",
            "value": "direccionPaciente",
            "description": "Domicilio del paciente"
          },
          {
            "title": "Fecha de emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que se expide la receta médica"
          },
          {
            "title": "Nombre del médico",
            "value": "nombreMedico",
            "description": "Nombre completo del médico que prescribe la receta"
          },
          {
            "title": "Colegio profesional",
            "value": "colegioProfesional",
            "description": "Identificación del colegio o número de colegiado del médico"
          },
          {
            "title": "Especialidad",
            "value": "especialidadMedico",
            "description": "Especialidad del médico que emite la receta"
          },
          {
            "title": "Medicamento prescrito",
            "value": "medicamentoPrescrito",
            "description": "Nombre y presentación del medicamento recetado"
          },
          {
            "title": "Dosis",
            "value": "dosisMedicamento",
            "description": "Cantidad y frecuencia de uso del medicamento"
          },
          {
            "title": "Duración del tratamiento",
            "value": "duracionTratamiento",
            "description": "Tiempo durante el cual debe tomarse el medicamento"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Notas adicionales que el médico añade en la receta"
          },
          {
            "title": "Firma del médico",
            "value": "firmaMedico",
            "description": "Firma manuscrita o digital del médico"
          },
          {
            "title": "Sello del establecimiento",
            "value": "selloEstablecimiento",
            "description": "Sello identificativo de la clínica, hospital o consultorio donde se expide la receta"
          },
          {
            "title": "Código de receta",
            "value": "codigoReceta",
            "description": "Número o código identificativo de la receta médica (si aplicable)"
          },
          {
            "title": "Datos del centro médico",
            "value": "datosCentroMedico",
            "description": "Nombre, dirección y teléfono del centro médico donde se ha emitido la receta (si procede)"
          }
        ]
      },
      {
        "icon": "🏥",
        "title": "Reporte Medico",
        "value": "medicalReport",
        "items": [
          {
            "title": "DNI/Pasaporte",
            "value": "documentoIdentidad",
            "description": "Número de documento de identidad del paciente"
          },
          {
            "title": "Fecha de Nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento del paciente"
          },
          {
            "title": "Número de Historia Clínica",
            "value": "numeroHistoriaClinica",
            "description": "Identificador único en el registro del hospital/clínica"
          },
          {
            "title": "Fecha del Reporte",
            "value": "fechaReporte",
            "description": "Fecha en la que se realiza el reporte médico"
          },
          {
            "title": "Médico Responsable",
            "value": "medicoResponsable",
            "description": "Nombre y apellido del médico que emite el reporte"
          },
          {
            "title": "Nº de colegiado",
            "value": "numeroColegiado",
            "description": "Número de registro profesional o colegiatura del médico"
          },
          {
            "title": "Diagnóstico",
            "value": "diagnostico",
            "description": "Resultado o conclusión clínica sobre la condición del paciente"
          },
          {
            "title": "Motivo de Consulta",
            "value": "motivoConsulta",
            "description": "Razón principal por la que el paciente acudió a consulta"
          },
          {
            "title": "Procedimientos Realizados",
            "value": "procedimientosRealizados",
            "description": "Listado de exámenes, pruebas o procedimientos efectuados"
          },
          {
            "title": "Resultados de Exámenes",
            "value": "resultadosExamenes",
            "description": "Detalles de los resultados de laboratorios, imágenes u otros exámenes complementarios"
          },
          {
            "title": "Tratamiento Recomendado",
            "value": "tratamientoRecomendado",
            "description": "Detalles o recomendaciones de tratamiento, medicamentos, terapias indicadas"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Notas adicionales relevantes sobre el estado o evolución del paciente"
          },
          {
            "title": "Próxima Cita",
            "value": "proximaCita",
            "description": "Fecha sugerida o programada para la próxima consulta o revisión"
          },
          {
            "title": "Firma del Médico",
            "value": "firmaMedico",
            "description": "Firma y/o sello del médico que valida el reporte"
          },
          {
            "title": "Sello del Centro Médico",
            "value": "selloCentroMedico",
            "description": "Sello oficial del hospital, clínica o centro emisor"
          }
        ]
      },
      {
        "icon": "📜",
        "title": "Alta Médica",
        "value": "dischargeCertificate",
        "items": [
          {
            "title": "Fecha de nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento del paciente"
          },
          {
            "title": "Número de historia clínica",
            "value": "numeroHistoriaClinica",
            "description": "Identificador único de historia médica del paciente"
          },
          {
            "title": "DNI/NIE del paciente",
            "value": "dniPaciente",
            "description": "Documento de identidad del paciente"
          },
          {
            "title": "Fecha de ingreso",
            "value": "fechaIngreso",
            "description": "Fecha en la que el paciente fue ingresado"
          },
          {
            "title": "Fecha de alta",
            "value": "fechaAlta",
            "description": "Fecha exacta en la que se emite el alta médica"
          },
          {
            "title": "Diagnóstico principal",
            "value": "diagnosticoPrincipal",
            "description": "Diagnóstico que justificó el ingreso"
          },
          {
            "title": "Diagnóstico al alta",
            "value": "diagnosticoAlta",
            "description": "Diagnóstico final al momento de la emisión del alta"
          },
          {
            "title": "Tratamiento realizado",
            "value": "tratamientoRealizado",
            "description": "Breve descripción del tratamiento realizado"
          },
          {
            "title": "Médico responsable",
            "value": "medicoResponsable",
            "description": "Nombre del médico que autoriza el alta"
          },
          {
            "title": "Firma o sello del médico",
            "value": "firmaMedico",
            "description": "Lugar donde figura la firma o sello del profesional emisor"
          },
          {
            "title": "Recomendaciones al alta",
            "value": "recomendacionesAlta",
            "description": "Indicaciones o cuidados posteriores recomendados al paciente"
          },
          {
            "title": "Destino del paciente al alta",
            "value": "destinoPacienteAlta",
            "description": "Lugar a donde se dirige el paciente tras el alta (domicilio, rehabilitación, etc.)"
          },
          {
            "title": "Centro médico o hospital",
            "value": "centroMedico",
            "description": "Nombre de la clínica, hospital o centro emisor del alta"
          },
          {
            "title": "Número de colegiado del médico",
            "value": "numeroColegiado",
            "description": "Número que identifica al médico en el colegio profesional"
          },
          {
            "title": "Fecha de emisión del documento",
            "value": "fechaEmision",
            "description": "Fecha en la que se redacta y firma el alta médica"
          }
        ]
      },
      {
        "icon": "🩺",
        "title": "Historia clínica",
        "value": "clinicalHistory",
        "items": [
          {
            "title": "Nombre del Paciente",
            "value": "nombrePaciente",
            "description": "Nombre completo de la persona atendida."
          },
          {
            "title": "Fecha de Nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha en que nació el paciente."
          },
          {
            "title": "Género",
            "value": "genero",
            "description": "Sexo o género del paciente."
          },
          {
            "title": "Documento de Identidad",
            "value": "documentoIdentidad",
            "description": "Número de DNI, NIE, pasaporte, u otro documento identificativo."
          },
          {
            "title": "Dirección",
            "value": "direccion",
            "description": "Domicilio o dirección del paciente."
          },
          {
            "title": "Teléfono",
            "value": "telefono",
            "description": "Número de contacto telefónico del paciente."
          },
          {
            "title": "Email",
            "value": "email",
            "description": "Correo electrónico del paciente."
          },
          {
            "title": "Fecha de la Consulta",
            "value": "fechaConsulta",
            "description": "Fecha en la que se realizó la atención médica."
          },
          {
            "title": "Motivo de Consulta",
            "value": "motivoConsulta",
            "description": "Razón principal por la que el paciente acudió al centro médico."
          },
          {
            "title": "Antecedentes Médicos",
            "value": "antecedentesMedicos",
            "description": "Enfermedades previas o condiciones relevantes del paciente."
          },
          {
            "title": "Diagnóstico",
            "value": "diagnostico",
            "description": "Conclusión médica respecto al problema de salud del paciente."
          },
          {
            "title": "Tratamiento Prescrito",
            "value": "tratamientoPrescrito",
            "description": "Medicación o procedimiento indicado al paciente."
          },
          {
            "title": "Resultados de Exámenes",
            "value": "resultadosExamenes",
            "description": "Datos o conclusiones de pruebas complementarias (laboratorio, imágenes, etc.)."
          },
          {
            "title": "Nombre del Profesional Médico",
            "value": "nombreProfesionalMedico",
            "description": "Nombre completo del médico responsable de la atención."
          },
          {
            "title": "Número de Colegiado",
            "value": "numeroColegiado",
            "description": "Identificación profesional del médico (colegiado o registro)."
          },
          {
            "title": "Firma del Profesional",
            "value": "firmaProfesional",
            "description": "Firma (digital o manuscrita) del médico responsable."
          },
          {
            "title": "Fecha de Elaboración",
            "value": "fechaElaboracion",
            "description": "Fecha en la que fue redactada la historia clínica."
          },
          {
            "title": "Observaciones Generales",
            "value": "observacionesGenerales",
            "description": "Comentarios adicionales sobre el estado o evolución del paciente."
          },
          {
            "title": "Expand",
            "value": "",
            "description": ""
          },
          {
            "title": "GoodBad",
            "value": "",
            "description": ""
          }
        ]
      }
    ]
  },
  "DocumentosDeRegistroYCertificacin": {
    "icon": "🧾",
    "title": "Documentos de Registro y Certificación",
    "value": "DocumentosDeRegistroYCertificacin",
    "items": [
      {
        "icon": "🧑‍⚖️",
        "title": "Esc. Notarial",
        "value": "notarialDeed",
        "items": [
          {
            "title": "Fecha de la Escritura",
            "value": "fechaEscritura",
            "description": "Fecha en la que se firma la escritura notarial"
          },
          {
            "title": "Nombre del Notario",
            "value": "nombreNotario",
            "description": "Nombre completo del notario que autoriza el documento"
          },
          {
            "title": "Número de Protocolo",
            "value": "numeroProtocolo",
            "description": "Número de protocolo asignado al documento por la notaría"
          },
          {
            "title": "Nombre de las Partes",
            "value": "nombrePartes",
            "description": "Nombres completos de todas las partes intervinientes en el acto notarial"
          },
          {
            "title": "DNI/NIE/CIF de las Partes",
            "value": "dniNifCifPartes",
            "description": "Número de identificación de todas las partes intervinientes"
          },
          {
            "title": "Dirección de las Partes",
            "value": "direccionPartes",
            "description": "Dirección de domicilio de cada parte interviniente"
          },
          {
            "title": "Tipo de Acto",
            "value": "tipoActo",
            "description": "Tipo de acto jurídico (compraventa, poder, herencia, hipoteca, etc.)"
          },
          {
            "title": "Objeto del Acto",
            "value": "objetoActo",
            "description": "Descripción breve del bien o derecho objeto del acto"
          },
          {
            "title": "Testigos",
            "value": "testigos",
            "description": "Nombres y DNI de los testigos, si es requerido"
          },
          {
            "title": "Observaciones/Cláusulas",
            "value": "observacionesClausulas",
            "description": "Observaciones adicionales o cláusulas específicas incluidas"
          },
          {
            "title": "Sello y Firma del Notario",
            "value": "selloFirmaNotario",
            "description": "Existencia del sello y la firma del notario que acredita validez"
          },
          {
            "title": "Referencia Catastral",
            "value": "referenciaCatastral",
            "description": "Código de referencia del bien inmueble, si aplica"
          },
          {
            "title": "Datos Registrales",
            "value": "datosRegistrales",
            "description": "Información sobre inscripción en el registro, en caso de bienes inmuebles"
          }
        ]
      },
      {
        "icon": "📄",
        "title": "Solicitud de Subvención",
        "value": "grantApplication",
        "items": [
          {
            "title": "DNI/NIF del Solicitante",
            "value": "dniSolicitante",
            "description": "Documento Nacional de Identidad o Número de Identificación Fiscal del solicitante."
          },
          {
            "title": "Dirección del Solicitante",
            "value": "direccionSolicitante",
            "description": "Dirección completa del solicitante, incluyendo calle, número, ciudad, provincia y código postal."
          },
          {
            "title": "Teléfono de Contacto",
            "value": "telefonoSolicitante",
            "description": "Número de teléfono para contactar con el solicitante."
          },
          {
            "title": "Correo Electrónico",
            "value": "emailSolicitante",
            "description": "Correo electrónico del solicitante para notificaciones y comunicaciones."
          },
          {
            "title": "Nombre de la Entidad (si aplica)",
            "value": "nombreEntidad",
            "description": "Nombre de la entidad o empresa en caso de que la solicitud no sea individual."
          },
          {
            "title": "CIF de la Entidad",
            "value": "cifEntidad",
            "description": "Código de Identificación Fiscal de la entidad solicitante."
          },
          {
            "title": "Tipo de Subvención",
            "value": "tipoSubvencion",
            "description": "Especificación del tipo de subvención solicitada (ej. educativa, vivienda, empleo, etc)."
          },
          {
            "title": "Importe Solicitado",
            "value": "importeSolicitado",
            "description": "Cantidad de dinero solicitada en la subvención."
          },
          {
            "title": "Finalidad/Descripción del Proyecto",
            "value": "finalidadProyecto",
            "description": "Explicación del motivo por el que se solicita la subvención o detalles del proyecto presentado."
          },
          {
            "title": "Fecha de Solicitud",
            "value": "fechaSolicitud",
            "description": "Fecha en la que se presenta la solicitud de subvención."
          },
          {
            "title": "Documentación Adjunta",
            "value": "documentacionAdjunta",
            "description": "Enumeración o referencia a los documentos adjuntados a la solicitud."
          },
          {
            "title": "Firma del Solicitante",
            "value": "firmaSolicitante",
            "description": "Espacio para la firma del solicitante que valida la autenticidad de la solicitud."
          },
          {
            "title": "Lugar de Presentación",
            "value": "lugarPresentacion",
            "description": "Lugar físico o digital donde se entrega la solicitud."
          }
        ]
      },
      {
        "icon": "🧾",
        "title": "Ficha Cliente",
        "value": "clientProfile",
        "items": [
          {
            "title": "Documento de identidad",
            "value": "documentoIdentidad",
            "description": "Número de identificación (DNI, NIE, pasaporte, etc.)"
          },
          {
            "title": "Fecha de nacimiento",
            "value": "fechaNacimiento",
            "description": "Fecha de nacimiento del cliente"
          },
          {
            "title": "Dirección",
            "value": "direccion",
            "description": "Dirección de residencia del cliente"
          },
          {
            "title": "Teléfono",
            "value": "telefono",
            "description": "Número de teléfono de contacto"
          },
          {
            "title": "Email",
            "value": "email",
            "description": "Correo electrónico del cliente"
          },
          {
            "title": "Nacionalidad",
            "value": "nacionalidad",
            "description": "Nacionalidad del cliente"
          },
          {
            "title": "Estado civil",
            "value": "estadoCivil",
            "description": "Estado civil del cliente (soltero, casado, etc.)"
          },
          {
            "title": "Ocupación",
            "value": "ocupacion",
            "description": "Profesión u ocupación del cliente"
          },
          {
            "title": "Fecha de alta",
            "value": "fechaAlta",
            "description": "Fecha en la que el cliente ha sido dado de alta o registrado"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Comentarios adicionales relevantes sobre el cliente"
          }
        ]
      },
      {
        "icon": "📝",
        "title": "Resolución Judicial",
        "value": "judicialResolution",
        "items": [
          {
            "title": "Fecha de Resolución",
            "value": "fechaResolucion",
            "description": "Fecha en la que se emite la resolución judicial."
          },
          {
            "title": "Juzgado o Tribunal",
            "value": "juzgadoOTribunal",
            "description": "Nombre y datos del juzgado o tribunal que emite la resolución."
          },
          {
            "title": "Nombre del Juez/Magistrado",
            "value": "nombreJuezMagistrado",
            "description": "Nombre completo del juez o magistrado responsable de dictar la resolución."
          },
          {
            "title": "Partes Involucradas",
            "value": "partesInvolucradas",
            "description": "Nombres o denominaciones de las personas físicas o jurídicas involucradas en el proceso judicial."
          },
          {
            "title": "Tipo de Proceso",
            "value": "tipoProceso",
            "description": "Especifica la naturaleza del procedimiento (penal, civil, laboral, administrativo, etc.)."
          },
          {
            "title": "Antecedentes de Hecho",
            "value": "antecedentesHecho",
            "description": "Resumen o narración de los hechos que motivan la resolución."
          },
          {
            "title": "Fundamentos de Derecho",
            "value": "fundamentosDerecho",
            "description": "Explicación legal que justifica la decisión del juzgador."
          },
          {
            "title": "Parte Dispositiva",
            "value": "parteDispositiva",
            "description": "Decisión o fallo concreto emitido por el juzgado o tribunal."
          },
          {
            "title": "Notificación",
            "value": "notificacion",
            "description": "Forma y fecha en que las partes son notificadas de la resolución."
          },
          {
            "title": "Firmas",
            "value": "firmas",
            "description": "Firmas de jueces/magistrados y/o secretarios que validan la resolución."
          },
          {
            "title": "Recursos Disponibles",
            "value": "recursosDisponibles",
            "description": "Información sobre posibilidad de apelación u otros recursos legales."
          },
          {
            "title": "Fecha de Notificación",
            "value": "fechaNotificacion",
            "description": "Fecha en la que se notifica formalmente la resolución a las partes."
          }
        ]
      },
      {
        "icon": "📂",
        "title": "Acta de Reunión",
        "value": "meetingAct",
        "items": [
          {
            "title": "Fecha de la reunión",
            "value": "fechaReunion",
            "description": "Día en que se llevó a cabo la reunión"
          },
          {
            "title": "Lugar",
            "value": "lugarReunion",
            "description": "Localización donde se realizó la reunión"
          },
          {
            "title": "Hora de inicio",
            "value": "horaInicio",
            "description": "Hora de comienzo de la reunión"
          },
          {
            "title": "Hora de finalización",
            "value": "horaFinalizacion",
            "description": "Hora en que terminó la reunión"
          },
          {
            "title": "Presente(s)",
            "value": "asistentes",
            "description": "Lista de asistentes o participantes en la reunión"
          },
          {
            "title": "Presidió la reunión",
            "value": "quienPreside",
            "description": "Persona que preside o dirige la reunión"
          },
          {
            "title": "Secretario/a",
            "value": "secretario",
            "description": "Persona encargada de tomar el acta"
          },
          {
            "title": "Orden del día",
            "value": "ordenDia",
            "description": "Temas o puntos a tratar en la reunión"
          },
          {
            "title": "Desarrollo de la reunión",
            "value": "desarrolloReunion",
            "description": "Relato o resumen detallado de lo discutido"
          },
          {
            "title": "Acuerdos",
            "value": "acuerdos",
            "description": "Decisiones o acuerdos alcanzados durante la reunión"
          },
          {
            "title": "Tareas asignadas",
            "value": "tareasAsignadas",
            "description": "Responsables y actividades a realizar según lo acordado"
          },
          {
            "title": "Fecha próxima reunión",
            "value": "fechaProximaReunion",
            "description": "Fecha acordada para la próxima reunión"
          },
          {
            "title": "Firma de los presentes",
            "value": "firmaPresentes",
            "description": "Firmas de los asistentes, presidente y secretario"
          }
        ]
      },
      {
        "icon": "🕒",
        "title": "Registro de Horas",
        "value": "workHoursLog",
        "items": [
          {
            "title": "ID del Empleado",
            "value": "idEmpleado",
            "description": "Identificador único o número de empleado"
          },
          {
            "title": "Fecha",
            "value": "fecha",
            "description": "Día en que se registran las horas"
          },
          {
            "title": "Hora de Entrada",
            "value": "horaEntrada",
            "description": "Hora exacta en que el empleado inicia la jornada"
          },
          {
            "title": "Hora de Salida",
            "value": "horaSalida",
            "description": "Hora exacta en que el empleado termina la jornada"
          },
          {
            "title": "Horas Trabajadas",
            "value": "horasTrabajadas",
            "description": "Total de horas efectivas trabajadas en el día"
          },
          {
            "title": "Proyecto",
            "value": "proyecto",
            "description": "Nombre o código del proyecto al que se asignan las horas"
          },
          {
            "title": "Departamento",
            "value": "departamento",
            "description": "Área o sector de la empresa donde trabaja el empleado"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Comentarios adicionales o incidencias respecto al registro de la jornada"
          },
          {
            "title": "Autorización Supervisor",
            "value": "autorizacionSupervisor",
            "description": "Firma o confirmación del supervisor que valida el registro de horas"
          }
        ]
      }
    ]
  },
  "DiseoProyectosProfesionales": {
    "icon": "🛠️",
    "title": "Diseño / Proyectos / Profesionales",
    "value": "DiseoProyectosProfesionales",
    "items": [
      {
        "icon": "🧰",
        "title": "WireFrame",
        "value": "wireframe",
        "items": [
          {
            "title": "Versión",
            "value": "version",
            "description": "Número o identificación de la versión del wireframe"
          },
          {
            "title": "Fecha de creación",
            "value": "creationDate",
            "description": "Fecha en la que se creó el wireframe"
          },
          {
            "title": "Autor",
            "value": "author",
            "description": "Nombre de la persona que creó el wireframe"
          },
          {
            "title": "Página o sección",
            "value": "pageOrSection",
            "description": "Sección específica o página del sistema representada en el wireframe"
          },
          {
            "title": "Objetivo del Diseño",
            "value": "designObjective",
            "description": "Breve descripción del objetivo del wireframe o problema que busca solucionar"
          },
          {
            "title": "Elementos Clave",
            "value": "keyElements",
            "description": "Descripción de los elementos visuales o componentes principales"
          },
          {
            "title": "Notas/Anotaciones",
            "value": "notes",
            "description": "Observaciones adicionales que añaden contexto al wireframe"
          },
          {
            "title": "Estado de aprobación",
            "value": "approvalStatus",
            "description": "Estado del wireframe (borrador, en revisión, aprobado)"
          },
          {
            "title": "Enlace al archivo",
            "value": "fileLink",
            "description": "URL o ruta al archivo del wireframe digital o imagen referencia"
          }
        ]
      },
      {
        "icon": "🧾",
        "title": "Parte de Trabajo",
        "value": "jobSheet",
        "items": [
          {
            "title": "Fecha de Emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que se genera el parte de trabajo"
          },
          {
            "title": "Nombre del Técnico",
            "value": "nombreTecnico",
            "description": "Nombre completo de la persona que realiza el trabajo"
          },
          {
            "title": "ID del Técnico",
            "value": "idTecnico",
            "description": "Identificación oficial o código del trabajador/técnico"
          },
          {
            "title": "Cliente",
            "value": "cliente",
            "description": "Nombre o razón social del cliente para quien se realiza el trabajo"
          },
          {
            "title": "Dirección del Servicio",
            "value": "direccionServicio",
            "description": "Lugar donde se presta el servicio/trabajo"
          },
          {
            "title": "Descripción del Trabajo Realizado",
            "value": "descripcionTrabajoRealizado",
            "description": "Detalle de las tareas llevadas a cabo"
          },
          {
            "title": "Materiales Utilizados",
            "value": "materialesUtilizados",
            "description": "Listado y cantidad de materiales empleados en el trabajo"
          },
          {
            "title": "Fecha de Inicio",
            "value": "fechaInicio",
            "description": "Fecha en la que se inicia el trabajo"
          },
          {
            "title": "Hora de Inicio",
            "value": "horaInicio",
            "description": "Hora en la que se inicia el trabajo"
          },
          {
            "title": "Fecha de Finalización",
            "value": "fechaFinalizacion",
            "description": "Fecha en la que se termina el trabajo"
          },
          {
            "title": "Hora de Finalización",
            "value": "horaFinalizacion",
            "description": "Hora en la que se termina el trabajo"
          },
          {
            "title": "Firma del Técnico",
            "value": "firmaTecnico",
            "description": "Firma del responsable técnico que realizó el trabajo"
          },
          {
            "title": "Firma del Cliente",
            "value": "firmaCliente",
            "description": "Firma del cliente que certifica la realización del trabajo"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Notas adicionales o comentarios relevantes al trabajo"
          },
          {
            "title": "Total de Horas Trabajadas",
            "value": "totalHorasTrabajadas",
            "description": "Tiempo total invertido en la realización del trabajo"
          },
          {
            "title": "Coste del Servicio",
            "value": "costeServicio",
            "description": "Monto a cobrar por los servicios prestados"
          },
          {
            "title": "Número de Orden de Trabajo",
            "value": "numeroOrdenTrabajo",
            "description": "Referencia interna para relacionar con un sistema de órdenes/trabajos"
          }
        ]
      },
      {
        "icon": "📑",
        "title": "Cronograma",
        "value": "projectSchedule",
        "items": [
          {
            "title": "Responsable",
            "value": "responsable",
            "description": "Persona o entidad encargada de supervisar el cronograma"
          },
          {
            "title": "Fecha de inicio",
            "value": "fechaInicio",
            "description": "Día en el que comienza la ejecución del cronograma"
          },
          {
            "title": "Fecha de finalización",
            "value": "fechaFinalizacion",
            "description": "Día en el que termina el cronograma o proyecto"
          },
          {
            "title": "Actividad/Tarea",
            "value": "actividadTarea",
            "description": "Descripción de la actividad o tarea programada"
          },
          {
            "title": "Fecha de la actividad",
            "value": "fechaActividad",
            "description": "Día previsto para la realización de la actividad/tarea"
          },
          {
            "title": "Duración",
            "value": "duracion",
            "description": "Tiempo estimado de ejecución de cada actividad/tarea (días, horas, etc.)"
          },
          {
            "title": "Estado",
            "value": "estado",
            "description": "Situación actual de la actividad (pendiente, en curso, finalizada, etc.)"
          },
          {
            "title": "Recursos necesarios",
            "value": "recursosNecesarios",
            "description": "Materiales, personas o herramientas requeridos para cada actividad"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Espacio para anotar comentarios, incidencias o requerimientos especiales"
          }
        ]
      },
      {
        "icon": "📒",
        "title": "Póliza de Responsibilid Civil",
        "value": "civilLiabilityPolicy",
        "items": [
          {
            "title": "Nombre del Tomador",
            "value": "nombreTomador",
            "description": "Nombre completo de la persona o entidad que contrata la póliza."
          },
          {
            "title": "DNI / CIF del Tomador",
            "value": "dniCifTomador",
            "description": "Documento nacional de identificación o CIF del tomador de la póliza."
          },
          {
            "title": "Dirección del Tomador",
            "value": "direccionTomador",
            "description": "Dirección física del tomador de la póliza."
          },
          {
            "title": "Teléfono de Contacto",
            "value": "telefonoContacto",
            "description": "Número de teléfono para contactar al tomador o asegurado."
          },
          {
            "title": "Email del Tomador",
            "value": "emailTomador",
            "description": "Dirección de correo electrónico del tomador."
          },
          {
            "title": "Compañía Aseguradora",
            "value": "companiaAseguradora",
            "description": "Nombre de la entidad aseguradora emisora de la póliza."
          },
          {
            "title": "Fecha de Emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que se emite la póliza."
          },
          {
            "title": "Fecha de Inicio de Vigencia",
            "value": "fechaInicioVigencia",
            "description": "Fecha desde la cual entra en vigor la póliza."
          },
          {
            "title": "Fecha de Finalización de Vigencia",
            "value": "fechaFinVigencia",
            "description": "Fecha en la que finaliza la vigencia de la póliza."
          },
          {
            "title": "Actividad Asegurada",
            "value": "actividadAsegurada",
            "description": "Descripción de la actividad cubierta por la póliza de responsabilidad civil."
          },
          {
            "title": "Suma Asegurada",
            "value": "sumaAsegurada",
            "description": "Monto máximo de cobertura que ofrece la póliza en caso de siniestro."
          },
          {
            "title": "Límites por siniestro",
            "value": "limitesPorSiniestro",
            "description": "Límites establecidos para cobertura en cada siniestro."
          },
          {
            "title": "Franquicia",
            "value": "franquicia",
            "description": "Importe que debe asumir el asegurado en caso de siniestro."
          },
          {
            "title": "Ámbito Territorial",
            "value": "ambitoTerritorial",
            "description": "Detalle de la cobertura geográfica de la póliza."
          },
          {
            "title": "Exclusiones",
            "value": "exclusiones",
            "description": "Lista de situaciones o riesgos que no están cubiertos por la póliza."
          },
          {
            "title": "Prima Total",
            "value": "primaTotal",
            "description": "Importe total a pagar por la póliza, impuestos incluidos."
          },
          {
            "title": "Periodicidad del Pago",
            "value": "periodicidadPago",
            "description": "Frecuencia con la que se debe abonar la prima (mensual, anual, etc.)."
          },
          {
            "title": "Beneficiarios",
            "value": "beneficiarios",
            "description": "Personas o entidades que recibirán la indemnización en caso de siniestro."
          },
          {
            "title": "Coberturas Incluidas",
            "value": "coberturasIncluidas",
            "description": "Detalle de las coberturas adicionales incluidas en la póliza."
          }
        ]
      }
    ]
  },
  "LogsticaOperaciones": {
    "icon": "📦",
    "title": "Logística / Operaciones",
    "value": "LogsticaOperaciones",
    "items": [
      {
        "icon": "📦",
        "title": "Entregas",
        "value": "deliveries",
        "items": [
          {
            "title": "Fecha de Entrega",
            "value": "fechaEntrega",
            "description": "Fecha en la que se realizó o realizará la entrega"
          },
          {
            "title": "Hora de Entrega",
            "value": "horaEntrega",
            "description": "Hora prevista o real de la entrega"
          },
          {
            "title": "Nombre del Destinatario",
            "value": "nombreDestinatario",
            "description": "Nombre completo de la persona o entidad que recibe la entrega"
          },
          {
            "title": "Dirección de Entrega",
            "value": "direccionEntrega",
            "description": "Domicilio o lugar exacto donde se realiza la entrega"
          },
          {
            "title": "Teléfono de Contacto",
            "value": "telefonoContacto",
            "description": "Número de teléfono de la persona responsable de recibir la entrega"
          },
          {
            "title": "Producto Entregado",
            "value": "productoEntregado",
            "description": "Descripción o identificación del producto entregado"
          },
          {
            "title": "Cantidad Entregada",
            "value": "cantidadEntregada",
            "description": "Número de unidades entregadas"
          },
          {
            "title": "Estado de la Entrega",
            "value": "estadoEntrega",
            "description": "Indica si la entrega está pendiente, realizada, parcial o con incidencias"
          },
          {
            "title": "Firma del Receptor",
            "value": "firmaReceptor",
            "description": "Firma de la persona que recibe los productos o servicios entregados"
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Espacio para observaciones, comentarios o incidencias sobre la entrega"
          }
        ]
      },
      {
        "icon": "🛑",
        "title": "Incidencias",
        "value": "incidents",
        "items": [
          {
            "title": "Fecha de apertura",
            "value": "fechaApertura",
            "description": "Fecha en la que se reportó/abrió la incidencia."
          },
          {
            "title": "Fecha de cierre",
            "value": "fechaCierre",
            "description": "Fecha en la que se cerró o resolvió la incidencia."
          },
          {
            "title": "Estado",
            "value": "estado",
            "description": "Estado actual de la incidencia (abierta, cerrada, en proceso, etc.)."
          },
          {
            "title": "Tipo de incidencia",
            "value": "tipoIncidencia",
            "description": "Clasificación o tipo de incidencia (técnica, administrativa, reclamación, etc.)."
          },
          {
            "title": "Descripción",
            "value": "descripcion",
            "description": "Detalle o resumen de lo ocurrido o del problema reportado."
          },
          {
            "title": "Nombre del solicitante",
            "value": "nombreSolicitante",
            "description": "Nombre de la persona que reportó la incidencia."
          },
          {
            "title": "Contacto del solicitante",
            "value": "contactoSolicitante",
            "description": "Teléfono y/o email de la persona que reportó la incidencia."
          },
          {
            "title": "Responsable",
            "value": "responsable",
            "description": "Persona o departamento encargado de gestionar la incidencia."
          },
          {
            "title": "Solución aplicada",
            "value": "solucionAplicada",
            "description": "Medidas o acciones tomadas para resolver la incidencia."
          },
          {
            "title": "Prioridad",
            "value": "prioridad",
            "description": "Nivel de urgencia o prioridad asignado a la incidencia (alta, media, baja, crítica, etc.)."
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Comentarios adicionales o notas relevantes relacionadas con la incidencia."
          }
        ]
      },
      {
        "icon": "🛍️",
        "title": "Lista de Compra",
        "value": "shoppingList",
        "items": [
          {
            "title": "Nombre del comprador",
            "value": "nombreComprador",
            "description": "Nombre de la persona que realiza la compra"
          },
          {
            "title": "Dirección del comprador",
            "value": "direccionComprador",
            "description": "Dirección de la persona que realiza la compra"
          },
          {
            "title": "Nombre del producto",
            "value": "nombreProducto",
            "description": "Nombre de cada producto incluido en la lista de compra"
          },
          {
            "title": "Cantidad",
            "value": "cantidad",
            "description": "Cantidad de cada producto comprado"
          },
          {
            "title": "Unidad de medida",
            "value": "unidadMedida",
            "description": "Unidad (kg, litros, unidades, etc.) para cada producto"
          },
          {
            "title": "Precio unitario",
            "value": "precioUnitario",
            "description": "Precio por una unidad o medida del producto"
          },
          {
            "title": "Precio total del producto",
            "value": "precioTotalProducto",
            "description": "Precio final por cada producto (cantidad x precio unitario)"
          },
          {
            "title": "Total de la compra",
            "value": "totalCompra",
            "description": "Suma total a pagar por la lista de productos"
          },
          {
            "title": "Método de pago",
            "value": "metodoPago",
            "description": "Modo de pago utilizado (efectivo, tarjeta, transferencia)"
          },
          {
            "title": "Observaciones/Notas",
            "value": "observaciones",
            "description": "Cualquier comentario adicional relacionado con la compra"
          }
        ]
      }
    ]
  },
  "DocumentosVarios": {
    "icon": "🧾",
    "title": "Documentos Varios",
    "value": "DocumentosVarios",
    "items": [
      {
        "icon": "📑",
        "title": "Formulario",
        "value": "form",
        "items": [
          {
            "title": "Número de formulario",
            "value": "numeroFormulario",
            "description": "Identificador único o número asignado al formulario."
          },
          {
            "title": "Fecha",
            "value": "fecha",
            "description": "Fecha de emisión o llenado del formulario."
          },
          {
            "title": "Nombre completo",
            "value": "nombreCompleto",
            "description": "Nombre y apellido del solicitante o persona que completa el formulario."
          },
          {
            "title": "Documento de identidad",
            "value": "documentoIdentidad",
            "description": "Número y tipo de identificación del solicitante (DNI, pasaporte, etc.)."
          },
          {
            "title": "Dirección",
            "value": "direccion",
            "description": "Dirección completa del solicitante."
          },
          {
            "title": "Teléfono",
            "value": "telefono",
            "description": "Número de teléfono de contacto."
          },
          {
            "title": "Email",
            "value": "email",
            "description": "Dirección de correo electrónico del solicitante."
          },
          {
            "title": "Firma",
            "value": "firma",
            "description": "Firma del solicitante o responsable."
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Campo para comentarios adicionales u observaciones relevantes al formulario."
          }
        ]
      },
      {
        "icon": "🎟️",
        "title": "Entrada Eventos",
        "value": "eventTicket",
        "items": [
          {
            "title": "Nombre del Evento",
            "value": "nombreEvento",
            "description": "Nombre completo del evento al que da acceso la entrada."
          },
          {
            "title": "Fecha del Evento",
            "value": "fechaEvento",
            "description": "Fecha en que se realiza el evento."
          },
          {
            "title": "Hora del Evento",
            "value": "horaEvento",
            "description": "Hora de inicio del evento."
          },
          {
            "title": "Lugar del Evento",
            "value": "lugarEvento",
            "description": "Dirección o nombre del lugar donde se realiza el evento."
          },
          {
            "title": "Nombre del Titular",
            "value": "nombreTitular",
            "description": "Nombre de la persona a la que está asignada la entrada."
          },
          {
            "title": "Identificador del Titular",
            "value": "identificadorTitular",
            "description": "DNI, NIF, pasaporte u otro documento identificativo del asistente (si aplica)."
          },
          {
            "title": "Tipo de Entrada",
            "value": "tipoEntrada",
            "description": "Especifica si es general, VIP, preferente, etc."
          },
          {
            "title": "Número de Asiento",
            "value": "numeroAsiento",
            "description": "Número de asiento asignado (si aplica)."
          },
          {
            "title": "Zona o Sección",
            "value": "zonaSeccion",
            "description": "Zona, sector o sección del recinto asignada al portador de la entrada."
          },
          {
            "title": "Precio",
            "value": "precio",
            "description": "Importe pagado por la entrada, especificado con moneda."
          },
          {
            "title": "Código de Barras/QR",
            "value": "codigoBarrasQR",
            "description": "Código único impreso o digital (código de barras o QR) para el control de acceso."
          },
          {
            "title": "Fecha y Hora de Emisión",
            "value": "fechaHoraEmision",
            "description": "Fecha y hora en la que fue emitida la entrada."
          },
          {
            "title": "Punto de Venta",
            "value": "puntoVenta",
            "description": "Lugar o plataforma donde se adquirió la entrada."
          }
        ]
      },
      {
        "icon": "📋",
        "title": "Nota Simple",
        "value": "basicPropertyInfo",
        "items": [
          {
            "title": "Fecha de Expedición",
            "value": "fechaExpedicion",
            "description": "Fecha en la que se emite la nota simple."
          },
          {
            "title": "Registro de la Propiedad",
            "value": "registroPropiedad",
            "description": "Nombre y número del Registro de la Propiedad donde está inscrito el inmueble."
          },
          {
            "title": "Número de Finca",
            "value": "numeroFinca",
            "description": "Número identificativo de la finca registral."
          },
          {
            "title": "Titular/es",
            "value": "titulares",
            "description": "Nombre(s) completo(s) del/los titular(es) de la propiedad."
          },
          {
            "title": "DNI/NIF del Titular",
            "value": "dniTitular",
            "description": "Documento nacional de identidad o NIF del titular de la finca."
          },
          {
            "title": "Dirección de la Finca",
            "value": "direccionFinca",
            "description": "Dirección completa del inmueble descrito en la nota simple."
          },
          {
            "title": "Referencia Catastral",
            "value": "referenciaCatastral",
            "description": "Referencia catastral asociada a la propiedad."
          },
          {
            "title": "Descripción de la Propiedad",
            "value": "descripcionPropiedad",
            "description": "Detalles y características físicas del inmueble."
          },
          {
            "title": "Cargas / Gravámenes",
            "value": "cargasGravamenes",
            "description": "Anotaciones sobre deudas, hipotecas u otras cargas sobre la finca."
          },
          {
            "title": "Titularidad",
            "value": "titularidad",
            "description": "Régimen de titularidad (pleno dominio, usufructo, nuda propiedad, etc.)"
          },
          {
            "title": "Linderos",
            "value": "linderos",
            "description": "Límites y colindantes de la finca inscritos."
          },
          {
            "title": "Superficie",
            "value": "superficie",
            "description": "Metros cuadrados registrados en la nota simple."
          },
          {
            "title": "Derechos inscritos",
            "value": "derechosInscritos",
            "description": "Derechos y limitaciones inscritos sobre la finca, como servidumbres."
          },
          {
            "title": "Observaciones",
            "value": "observaciones",
            "description": "Información adicional o anotaciones relevantes."
          }
        ]
      },
      {
        "icon": "📂",
        "title": "Extraco Bancario",
        "value": "bankStatement",
        "items": [
          {
            "title": "Nombre del Titular",
            "value": "nombreTitular",
            "description": "Nombre completo del titular de la cuenta"
          },
          {
            "title": "Documento de Identidad",
            "value": "documentoIdentidad",
            "description": "DNI, NIF o identificación asociada al titular"
          },
          {
            "title": "Fecha de Emisión",
            "value": "fechaEmision",
            "description": "Fecha en la que se emite el extracto"
          },
          {
            "title": "Periodo de Extracto",
            "value": "periodoExtracto",
            "description": "Fecha inicio y fin del periodo reflejado en el extracto"
          },
          {
            "title": "Saldo Inicial",
            "value": "saldoInicial",
            "description": "Saldo disponible al inicio del periodo"
          },
          {
            "title": "Saldo Final",
            "value": "saldoFinal",
            "description": "Saldo disponible al final del periodo"
          },
          {
            "title": "Detalle de Movimientos",
            "value": "detalleMovimientos",
            "description": "Listado de transacciones (fecha, concepto, importe, saldo)"
          },
          {
            "title": "Tipo de Movimiento",
            "value": "tipoMovimiento",
            "description": "Clasificación de las transacciones (cargo, abono, transferencia…)"
          },
          {
            "title": "Fecha de Movimiento",
            "value": "fechaMovimiento",
            "description": "Fecha individual de cada movimiento"
          },
          {
            "title": "Concepto del Movimiento",
            "value": "conceptoMovimiento",
            "description": "Descripción o concepto asociado a cada movimiento"
          },
          {
            "title": "Importe del Movimiento",
            "value": "importeMovimiento",
            "description": "Cantidad de dinero en cada movimiento (positivo o negativo)"
          },
          {
            "title": "Oficina/Código IBAN",
            "value": "oficinaIban",
            "description": "Código de la oficina o IBAN completo"
          },
          {
            "title": "Entidad Bancaria",
            "value": "entidadBancaria",
            "description": "Nombre de la entidad bancaria"
          },
          {
            "title": "Dirección del Banco",
            "value": "direccionBanco",
            "description": "Dirección física de la sucursal o central bancaria"
          }
        ]
      }
    ]
  }
}