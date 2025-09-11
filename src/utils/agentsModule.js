const { workflowAgent } = require("./agents/workflow.js")

const { facturaGPTAgent } = require("./agents/facturaGPT.js")
const { gmailAgent } = require("./agents/gmail.js");
const { outlookAgent } = require("./agents/outlook.js");
const { smtpAgent } = require("./agents/smtp.js");
const { googleDriveAgent } = require("./agents/googleDrive.js");

const { oneDriveAgent } = require("./agents/oneDrive.js")
const { whatsappAgent } = require("./agents/whatsapp.js");


const { ftpAgent } = require("./agents/ftp.js");
const { a3Agent } = require("./agents/a3.js");
const { whatsappOutAgent } = require("./agents/whatsappOut.js");
const { googleSheetAgent } = require("./agents/googleSheet.js");
const { telematelAgent } = require("./agents/telematel.js");
const { xmlAgent } = require("./agents/xml.js");
const { agenciaTributariaAgent } = require("./agents/agenciaTributaria.js")
const { odooAgent } = require("./agents/odoo.js");
const { holdedAgent } = require("./agents/holded.js");




const defaultAgents = {
    "workflow": {
        ...workflowAgent,
        id: 1,
    },

    "FacturaGPT": {
        ...facturaGPTAgent,
        id: 2,
    },
    "WhatsApp": {
        ...whatsappAgent,
        id: 1,
    },
    "Gmail": {
        ...gmailAgent,
        id: 2,
    },
    "Outlook": {
        ...outlookAgent,
        id: 3,
    },
    "SMTP": {
        ...smtpAgent,
        id: 5,
    },
    "Google Drive": {
        ...googleDriveAgent,
        id: 6,
    },
    "One Drive": {
        ...oneDriveAgent,
        id: 6,
    },

    "Telamatel": {
        ...telematelAgent,
        id: 4,
    },
    "Odoo": {
        ...odooAgent,
        id: 7,
    },
    "XML": {
        ...xmlAgent,
        id: 8,
    },
    "Holded": {
        ...holdedAgent,
        id: 9,
    },
    "FTP": {
        ...ftpAgent,
        id: 10,
    },
    "A3": {
        ...a3Agent,
        id: 11,
    },
    "WhatsappOut": {
        ...whatsappOutAgent,
        id: 12,
    },
    "GoogleSheet": {
        ...googleSheetAgent,
        id: 13,
    },
    "Agencia Tributaria": {
        ...agenciaTributariaAgent,
        id: 10,
    },
}

module.exports = {
    defaultAgents
}