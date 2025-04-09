import mail from "../../../assets/gmail.svg";
import outlook from "../../../assets/outlook.svg";
import drive from "../../../assets/drive.svg";
import telematel from "../../../assets/telematel.svg";
import dropbox from "../../../assets/droopbox.svg";
import whatsApp from "../../../assets/whatsappIcon.svg";
import esPublico from "../../../assets/WhiteGestionaEsPublicoCircle.svg";
import googleSheets from "../../../assets/excelCircle.svg";
import stripe from "../../../assets/WhiteStripeCircle.svg";
import xml from "../../../assets/XmlsCircle.svg";
import odoo from "../../../assets/WhiteOddoCircle.svg";
import wolters from "../../../assets/wolters-icon.svg";
import holded from "../../../assets/WhiteHoldedCircle.svg";
import agencyTribut from "../../../assets/agencia.svg";
import acrobat from "../../../assets/acrobat.svg";
import ftp from "../../../assets/WhiteFTPCircle.svg";
import onedrive from "../../../assets/oneDriveCircle.svg";
import sharepoint from "../../../assets/sharePointCircle.svg";
import hubspot from "../../../assets/HubSportCircleWhite.svg";
import emailRecurrent from "../../../assets/emailRecurrente.svg";
import fichaje from "../../../assets/fichajeRecurrente.svg";

export const data = [
  {
    id: 1,
    automateName: "Sube tus documentos de Gmail",
    image: mail,
    contactType: "example@gmail.com",
    type: "Gmail",
    role: "input",
    available: true,
    description: "Importa adjuntos con filtros avanzados.",
  },
  {
    id: 2,
    automateName: "Sube tus documentos de Outlook",
    image: outlook,
    contactType: "example@gmail.com",
    type: "Outlook",
    role: "input",
    available: true,
    description: "Extrae archivos automáticamente",
  },
  {
    id: 3,
    automateName: "Sube tus documentos de Google Drive",
    image: drive,
    contactType: "example@gmail.com",
    type: "Google Drive",
    role: "input",
    available: true,
    description: "Filtra e importa desde la nube",
  },
  {
    id: 5,
    automateName: "Recibe archivos de WhatsApp",
    image: whatsApp,
    contactType: "+00000000",
    type: "WhatsApp",
    role: "input",
    available: true,
    description: "Importa los archivos enviados por el chat de WhatsApp",
  },
  {
    id: 18,
    automateName: "Automatiza Telematel",
    image: telematel,
    contactType: "Directo a Telematel",
    type: "Telematel",
    role: "output",
    available: true,
    description: "Sincroniza datos con Telematel",
  },

  {
    id: 7,
    automateName: "Actualiza tu Google Sheets",
    image: googleSheets,
    contactType: "Título de la hoja.xls",
    type: "Google Sheets",
    role: "output",
    available: true,
    description: "Exporta los datos a una hoja de cálculo",
  },
  {
    id: 16,
    automateName: "Exporta a tu Servidor FTP",
    image: ftp,
    contactType: "682",
    type: "FTP",
    role: "output",
    available: true,
    description: "Filtra y exporta a la nube",
  },
  {
    id: 8,
    automateName: "Genera Archivos XML",
    image: xml,
    contactType: "example@gmail.com",
    type: "XML",
    role: "output",
    available: true,
    description: "Convierte datos en formato XML listo para exportación",
  },
  {
    id: 6,
    automateName: "Automatiza esPúblico Gestiona",
    image: esPublico,
    contactType: "example@gmail.com",
    type: "esPúblico Gestiona",
    role: "output",
    available: true,
    description: "Integración para agilizar procesos administrativos.",
  },
  {
    id: 11,
    automateName: "Configuración Ley Antifraude",
    image: agencyTribut,
    contactType: "example@gmail.com ",
    type: "Agencia Tributaria",
    role: "output",
    available: true,
    description: "Exporta al portal de la Agéncia Tributária",
  },
  {
    id: 9,
    automateName: "Exporta a Odoo",
    image: odoo,
    contactType: "example@gmail.com ",
    type: "Odoo",
    role: "output",
    available: true,
    description: "Envía datos para su gestión contable y administrativa.",
  },
  {
    id: 10,
    automateName: "Exporta Facturas a Wolters Kluwer A3",
    image: wolters,
    contactType: "example@gmail.com ",
    type: "Wolters",
    role: "output",
    available: true,
    description: "Conecta con A3 para gestión financiera y contable.",
  },

  {
    id: 12,
    automateName: "Mensajes por WhatsApp",
    image: whatsApp,
    contactType: "+00000000",
    type: "whatsApp notifications",
    role: "output",
    available: true,
    description: "Envía notificaciones automatizada a través de WhatsApp",
  },
  {
    id: 14,
    automateName: "Conecta Facturas con Holded",
    image: holded,
    contactType: "+00000000",
    type: "Holded",
    role: "output",
    available: true,
    description: "Sincroniza información para facturación y contabilidad.",
  },
  {
    id: 17,
    automateName: "Sube tus documentos de One Drive",
    image: onedrive,
    contactType: "+00000000",
    type: "One Drive",
    role: "input",
    available: true,
    description: "Filtra e importa desde la nube",
  },
  {
    id: 4,
    automateName: "Sube tus documentos de Dropbox",
    image: dropbox,
    contactType: "example@gmail.com",
    type: "Dropbox",
    role: "input",
    available: false,
    description: "Filtra e importa desde la nube",
  },
  {
    id: 13,
    automateName: "Procesa Pagos con Stripe",
    image: stripe,
    contactType: "+00000000",
    type: "Stripe",
    role: "output",
    available: false,
    description: "Automatiza cobros y pagos",
  },
  {
    id: 15,
    automateName: "Genera archivos PDF",
    image: acrobat,
    contactType: "+00000000",
    type: "Acrobat",
    role: "output",
    available: false,
    description: "Crea documentos en PDF de los datos procesados.",
  },
  {
    id: 16,
    automateName: "Sube tus documentos de Sharepoint",
    image: sharepoint,
    contactType: "+00000000",
    type: "Sharepoint",
    role: "input",
    available: false,
    description: "Importa y organiza archivos con herramientas avanzadas",
  },

  {
    id: 15,
    automateName: "Exporta a HubSpot",
    image: hubspot,
    contactType: "+00000000",
    type: "HubSpot",
    role: "output",
    available: false,
    description: "Automatiza datos para marketing y CRM",
  },
  {
    id: 15,
    automateName: "Enviar un Email Recurrente",
    image: emailRecurrent,
    contactType: "+00000000",
    type: "Email Recurrente",
    role: "output",
    available: false,
    description: "Programa correos automáticos",
  },
  {
    id: 15,
    automateName: "Sistema de fichaje de RH",
    image: fichaje,
    contactType: "+00000000",
    type: "Fichaje de RH",
    role: "output",
    available: false,
    description: "Configura y gestiona el control de fichajes de empleados.",
  },
];
