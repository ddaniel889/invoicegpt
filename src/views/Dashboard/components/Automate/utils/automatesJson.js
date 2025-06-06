import mail from "../../../assets/gmail.svg";
import outlook from "../../../assets/outlook.svg";
import email from "../../../assets/email.svg";
import drive from "../../../assets/drive.svg";
import telematel from "../../../assets/telematel.svg";
import dropbox from "../../../assets/droopbox.svg";
import whatsApp from "../../../assets/whatsappIcon.svg";
// import WhatsAppIcon  from "../../../assets/whatsappCircle.svg";
import esPublico from "../../../assets/WhiteGestionaEsPublicoCircle.svg";
import googleSheets from "../../../assets/excelCircle.svg";
import xml from "../../../assets/XmlsCircle.svg";
import stripe from "../../../assets/WhiteStripeCircle.svg";
import odoo from "../../../assets/WhiteOddoCircle.svg";
import wolters from "../../../assets/wolters-icon.svg";
import holded from "../../../assets/WhiteHoldedCircle.svg";
// import holded from "../../../assets/holded-icon.svg";
import agencyTribut from "../../../assets/agencia.svg";
import acrobat from "../../../assets/acrobat.svg";
import ftp from "../../../assets/WhiteFTPCircle.svg";
// import FTPIcon  from "../../../assets/ftp.svg";
import onedrive from "../../../assets/oneDriveCircle.svg";
import sharepoint from "../../../assets/sharePointCircle.svg";
import hubspot from "../../../assets/HubSportCircleWhite.svg";
import emailRecurrent from "../../../assets/emailRecurrente.svg";
import fichaje from "../../../assets/fichajeRecurrente.svg";
import { useTranslation } from "react-i18next";
export const AutomateDataComponent = () => {
  
const [t] = useTranslation('Automate')
 return [
  {
    id: 1,
    automateName: t('uploadYourGmailDocuments'),
    image: mail,
    contactType: "example@gmail.com",
    type: "Gmail",
    role: "input",
    available: true,
    description: t('importWithAdvanceFilters'),
  },
  {
    id: 2,
    automateName: t('uploadYourOutlookDocuments'),
    image: outlook,
    contactType: "example@gmail.com",
    type: "Outlook",
    role: "input",
    available: true,
    description: t('extractFiles'),
  },
  {
    id: 22,
    automateName: 'Sube tus documentos de Email',
    image: email,
    contactType: "example@gmail.com",
    type: "SMTP",
    role: "input",
    available: true,
    description: 'Extra correos automáticamente',
  },
  {
    id: 3,
    automateName: t('uploadYourGoogleDriveDocuments'),
    image: drive,
    contactType: "example@gmail.com",
    type: "Google Drive",
    role: "input",
    available: true,
    description: t('filterAndImportCloud'),
  },
  {
    id: 5,
    automateName: t('receiveFilesFromWhatsapp'),
    image: whatsApp,
    // image: WhatsAppIcon,
    contactType: "+00000000",
    type: "WhatsApp",
    role: "input",
    available: true,
    description: t('importFilesViaWhatsapp'),
  },
  {
    id: 18,
    automateName: t('automateTelematel'),
    image: telematel,
    contactType: t('directToTelematel'),
    type: "Telematel",
    role: "output",
    available: true,
    description: t('syncDataTelematel'),
  },

  {
    id: 7,
    automateName: t('updateGoogleSheets'),
    image: googleSheets,
    contactType: t('sheetTitle'),
    type: "Google Sheets",
    role: "output",
    available: true,
    description: t('exportDataSpreadSheet'),
  },
  {
    id: 16,
    automateName: t('exportToYourFtpServer'),
    image: ftp,
    // image: FTPIcon,
    contactType: "682",
    type: "FTP",
    role: "output",
    available: true,
    description: t('filterAndExportCloud'),
  },
  {
    id: 8,
    automateName: t('generateXmlFiles'),
    image: xml,
    contactType: "example@gmail.com",
    type: "XML",
    role: "output",
    available: true,
    description: t('convertDataIntoXml'),
  },
  {
    id: 11,
    automateName: t('antiFraudLaw'),
    image: agencyTribut,
    contactType: "example@gmail.com ",
    type: "Agencia Tributaria",
    role: "output",
    available: true,
    description: t('exportTaxAgencyPortal'),
  },
  {
    id: 9,
    automateName: t('exportToOdoo'),
    image: odoo,
    contactType: "example@gmail.com ",
    type: "Odoo",
    role: "output",
    available: true,
    description: t('sendDataAccountingAdministrative'),
  },
  {
    id: 10,
    automateName: t('exportWoltersA3'),
    image: wolters,
    contactType: "example@gmail.com ",
    type: "Wolters",
    role: "output",
    available: true,
    description: t('connectToWolters'),
  },

  {
    id: 12,
    automateName: t('whatsappMessages'),
    image: whatsApp,
    // image: WhatsAppIcon,
    contactType: "+00000000",
    type: t('whatsAppNotifications'),
    role: "output",
    available: true,
    description: t('sendNotificationViaWhatsapp'),
  },
  {
    id: 14,
    automateName: t('connectToHolded'),
    image: holded,
    contactType: "+00000000",
    type: "Holded",
    role: "output",
    available: true,
    description: t('syncInformationBillingAccounting'),
  },
  {
    id: 6,
    automateName: t('automateEsPublico'),
    image: esPublico,
    contactType: "example@gmail.com",
    type: "esPúblico Gestiona",
    role: "output",
    available: false,
    description: t('integrationStreamline'),
  },
  {
    id: 17,
    automateName: t('uploadDocumentsOneDrive'),
    image: onedrive,
    contactType: "+00000000",
    type: "One Drive",
    role: "input",
    available: true,
    description: t('filterAndImportCloud'),
  },
  {
    id: 4,
    automateName: t('uploadYourDropboxDocuments'),
    image: dropbox,
    contactType: "example@gmail.com",
    type: "Dropbox",
    role: "input",
    available: false,
    description: t('filterAndImportCloud'),
  },
  {
    id: 13,
    automateName: t('processPaymentsStripe'),
    image: stripe,
    contactType: "+00000000",
    type: "Stripe",
    role: "output",
    available: false,
    description: t('automateCollectionsAndPayments'),
  },
  {
    id: 15,
    automateName: t('generatePdfFiles'),
    image: acrobat,
    contactType: "+00000000",
    type: "Acrobat",
    role: "output",
    available: false,
    description: t('createDocumentsPdf'),
  },
  {
    id: 16,
    automateName: t('uploadSharepointDocuments'),
    image: sharepoint,
    contactType: "+00000000",
    type: "Sharepoint",
    role: "input",
    available: false,
    description: t('importOrganizeFiles'),
  },

  {
    id: 17,
    automateName: t('exportHubspot'),
    image: hubspot,
    contactType: "+00000000",
    type: "HubSpot",
    role: "output",
    available: false,
    description: t('automateDataForMarketingCrm'),
  },
  {
    id: 18,
    automateName: t('sendRecurringEmail'),
    image: emailRecurrent,
    contactType: "+00000000",
    type: t('recurringEmail'),
    role: "output",
    available: false,
    description: t('scheduleAutomaticEmails'),
  },
  {
    id: 19,
    automateName: t('hrTimeClockSystem'),
    image: fichaje,
    contactType: "+00000000",
    type: t('hrSignin'),
    role: "output",
    available: false,
    description: t('configureAndManageEmployeeTime'),
  },
];
}
export default AutomateDataComponent