import Telematel from "../../../../assets/telematel.svg";

export const json = [
  {
    endpoint: "url1/url2",
    method: "POST",
    name: "Crea una notificación de factura de compra",
    description: `Este método permitirá que se puedan registrar notificaciones que 
    provienen de albaranes y notificacaciones de facturas directas que incluyan 
    líneas de gastos /servicios y textos (estas facturas no proceden de ningún albarán).
Las líneas de notificaciones que provienen de albaranes se registrarán en la tabla gcnflin 
asignando el tipo de línea "A".
Las líneas de notificaciones de facturas directas (servicios/gastos) se registrarán en la tabla 
gcnflin asignando el tipo de línea "S" (servicios) ó "T" (texto).`,
    type: "Telematel",
    image: Telematel,
    data: [
      {
        type: "character",
        required: true,
        description: "CIF Proveedor",
        title: "vat_number",
      },
      {
        type: "date",
        required: true,
        description: "Fecha Notifiación",
        title: "date",
      },
      {
        type: "character",
        required: true,
        description: "Referencia",
        title: "reference",
      },
      {
        type: "json",
        required: true,
        description: "Líneas de la notificación",
        title: "lines",
      },
      {
        type: "json",
        required: true,
        description: "Vencimientos de Notificaciones",
        title: "receipts",
      },
      {
        type: "json",
        required: true,
        description: "Impuestos de Notificaciones",
        title: "taxes",
      },
      {
        type: "decimal",
        required: false,
        description: "Importe Bruto B2B",
        title: "gross_amount",
      },
      {
        type: "decimal",
        required: false,
        description: "UsrChar1_gcnfcab",
        title: "user_char1",
      },
      {
        type: "character",
        required: false,
        description: "UsrChar2_gcnfcab",
        title: "user_char2",
      },
      {
        type: "character",
        required: false,
        description: "CIF Cliente G2G",
        title: "customer_vat_id",
      },
      {
        type: "character",
        required: false,
        description: "Medio Pago",
        title: "mean_payment",
      },
      {
        type: "character",
        required: false,
        description: "Observaciones",
        title: "notes",
      },
      {
        type: "character",
        required: false,
        description: "Punto Venta",
        title: "sale_point",
      },
      {
        type: "character",
        required: false,
        description: "Situación",
        title: "status",
      },
      {
        type: "character",
        required: false,
        description: "Solicitante",
        title: "applicant",
      },
      {
        type: "character",
        required: false,
        description: "Tipo Factura",
        title: "invoice_type",
      },
      {
        type: "decimal",
        required: false,
        description: "Importe Total B2B",
        title: "amount",
      }
    ],
  },
  {
    endpoint: "url1/url2",
    method: "GET",
    name: "Crea una notificación de factura de compra",
    description: `Este método permitirá que se puedan registrar notificaciones que provienen de albaranes y notificacaciones de facturas directas que incluyan líneas de gastos /servicios y textos (estas facturas no proceden de ningún albarán).

Las líneas de notificaciones que provienen de albaranes se registrarán en la tabla gcnflin asignando el tipo de línea "A".
Las líneas de notificaciones de facturas directas (servicios/gastos) se registrarán en la tabla gcnflin asignando el tipo de línea "S" (servicios) ó "T" (texto).
Crea notificación de factura de compra`,
    type: "Telematel",
    image: Telematel,
    data: [
      {
        type: "character",
        required: true,
        description: "CIF Proveedor",
        title: "vat_number",
      }
    ],
  },
  
];
