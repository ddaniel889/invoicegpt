import { whatsappAgent } from "./agents/whatsapp.js";
import { gmailAgent } from "./agents/gmail.js";
import { outlookAgent } from "./agents/outlook.js";
import { telematelAgent } from "./agents/telematel.js";
import { smtpAgent } from "./agents/smtp.js";
import { googleDriveAgent } from "./agents/googleDrive.js";
import { odooAgent } from "./agents/odoo.js";
import { xmlAgent } from "./agents/xml.js";
import { holdedAgent } from "./agents/holded.js";
import { agenciaTributariaAgent } from "./agents/agenciaTributaria.js";


export const defaultAgents = {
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