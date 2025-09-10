const { whatsappAgent } = require("./agents/whatsapp.js");
const { gmailAgent } = require("./agents/gmail.js");
const { outlookAgent } = require("./agents/outlook.js");
const { telematelAgent } = require("./agents/telematel.js");
const { smtpAgent } = require("./agents/smtp.js");
const { googleDriveAgent } = require("./agents/googleDrive.js");
const { odooAgent } = require("./agents/odoo.js");
const { xmlAgent } = require("./agents/xml.js");
const { holdedAgent } = require("./agents/holded.js");
const { agenciaTributariaAgent } = require("./agents/agenciaTributaria.js")
const { workflowAgent } = require("./agents/workflow.js")


const defaultAgents = {
    "workflow": {
        ...workflowAgent,
        id: 1,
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
    "Telamatel": {
        ...telematelAgent,
        id: 4,
    },
    "SMTP": {
        ...smtpAgent,
        id: 5,
    },
    "Google Drive": {
        ...googleDriveAgent,
        id: 6,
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
    "Agencia Tributaria": {
        ...agenciaTributariaAgent,
        id: 10,
    },
}

module.exports = {
    defaultAgents
}