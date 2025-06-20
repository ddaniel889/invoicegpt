const fs = require("fs");
// const fs = require('fs/promises');  // Importar fs/promises al inicio del archivo

const path = require("path");
const nodemailer = require("nodemailer");
const {
  generateUniqueToken,
  calculateExpirationDateForOneDay,
} = require("../helpers/tokenGenerator");

const token = generateUniqueToken();
const expiration = calculateExpirationDateForOneDay();

const { getData } = require("../middlewares/emails/templates");
// const dataEventInvitation = require("../middlewares/emails/templates/event-invitation");
const {
  templateHtml,
} = require("../middlewares/emails/templates/templateHtml.js");

const getTemplate = async (name) => {
  try {
    const filePath = path.join(
      __dirname,
      "../middlewares/emails/templates/",
      name + ".html"
    );


    const html = await fs.readFile(filePath, "utf8");

    return { status: 200, html };
  } catch (error) {
    return { status: 404, error };
  }
};

const insertData = (htmlTemplate, data) => {
  try {
    const variableRegex = /\{{([^}]+)\}}/g;

    const replacedTemplate = htmlTemplate.replace(
      variableRegex,
      (match, variable) => {
        if (data.hasOwnProperty(variable)) {
          return data[variable];
        } else {
          return `not found ${variable}`;
        }
      }
    );

    return replacedTemplate;
  } catch (error) {
    throw new Error("Error during variable replacement");
  }
};

const setEmail = async (template, item) => {
  const resp = await getTemplate(template);
  if (resp.status == 404) {
    return false;
  }

  let data = getData(template, (lan = item?.lan || "es"));
  data = { backgroundColor: "red", ...data, ...item };

  data.footerHtml = templateHtml.footerHtml;

  const html = insertData(resp.html, data);
  return html;
};

async function sendEmail(email, template, data) {
  // https://myaccount.google.com/apppasswords
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "info@aythen.com",
      pass: "mpgy xkya lzkh guas",
    },
  });


  let mailOptions = {
    from: data.from || `info@aythen.com`,
    to: email,
    subject: data.subject || "Invitacion a mi workspace",
    text: `Hola, te invito a formar parte de mi espacio de trabajo`,
    html: await setEmail(template, data),
  };

  if (data.attachment) {
    mailOptions.attachments = [
      {
        filename: "attachment.pdf",
        content: data.attachment,
        encoding: "base64",
      },
      {
        filename: "GreenLogo.png",
        path: "./assets/GreenLogo.png",
        cid: "unique@logo.cid",
      },
    ];
  }

  try {
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Error al enviar el correo electrónico:", error);
      } 
    });
  } catch (error) {
    console.error("Error al enviar el correo electrónico:", error);
  }
}

// const setCalendarEmail = async (template, data) => {
//   const resp = await getTemplate(template);
//   if (resp.status === 404) {
//     return false;
//   }

//   const participantsList = data.participants
//     ? data.participants.map((participant) => `<li>${participant}</li>`).join("")
//     : "";

//   // const translations = dataEventInvitation[data.lan || "es"];
//   const translations = {}

//   const emailData = {
//     ...translations,
//     ...data,
//     participantsList,
//   };

//   const html = insertData(resp.html, emailData);
//   return html;
// };

// async function sendInvitationEmail({ email, data }) {
//   const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: "info@aythen.com",
//       pass: "azyx mpfz fveg bqlr",
//     },
//   });

//   const html = await setCalendarEmail("event-invitation", data);

//   const translations = dataEventInvitation[data.lan || "es"]; // Get translations for the email subject
//   const mailOptions = {
//     from: data.from || "info@aythen.com",
//     to: email,
//     subject: data.subject || translations.title,
//     html,
//   };

//   try {
//     await transporter.sendMail(mailOptions);
//   } catch (error) {
//     console.error("Error sending invitation email:", error);
//   }
// }

// const sendGoEmail = async (req, res) => {
//   const { id } = req.params;
//   sendEmail("info@aythen.com", id, {
//     from: `Descubre el potencial de Aythen <info@aythen.com>`,
//     subject: `🚀 Inteligencia artificial al alcance de tu negocio`,
//   });

//   const html = await setEmail(id);
//   return res.send(html);
// };

const getEmail = async (req, res) => {
  const { id } = req.params;
  const html = await setEmail(id);

  return res.send(html);
};

async function sendOtpEmail(nombre, email, otp, language = "Español",type="sendOtp") {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "info@aythen.com",
      pass: "fyin lnvb fapo ezfp",
    },
    tls: {
    rejectUnauthorized: false, // <-- Esto ignora el error de certificado autofirmado
  },
  });
  console.log('recibiendo este type',type)

  
  const templatePath = path.join(__dirname, `translations/${language||'Español'}`, `${type}.html`);
  let htmlTemplate = fs.readFileSync(templatePath, "utf8");

  // Reemplazar los placeholders {{nombre}}, {{otp}}
  const htmlContent = htmlTemplate
    .replace(/{{\s*nombre\s*}}/g, nombre)
    .replace(/{{\s*otp\s*}}/g, otp);
    const subjects = {
      sendOtp: {
        English: "Your OTP Code",
        Español: "Tu código OTP",
        普通话: "您的OTP验证码",
        日本語: "あなたのOTPコード",
        Italiano: "Il tuo codice OTP",
        Deutsch: "Ihr OTP-Code",
        Français: "Votre code OTP",
        Português: "Seu código OTP",
      },
      send2FA: {
        English: "Two-step authentication",
        Español: "Autenticación en dos pasos",
        普通话: "两步验证",
        日本語: "2段階認証",
        Italiano: "Autenticazione a due fattori",
        Deutsch: "Zwei-Faktor-Authentifizierung",
        Français: "Authentification en deux étapes",
        Português: "Autenticação em duas etapas",
      },
      welcome: {
        Español: "Bienvenido",
      },
      bill: {
        Español: "Factura",
      },
      impago: {
        Español: "Impago",
      },
      // Puedes agregar más tipos aquí...
    };
    const subjectMap = subjects[type] || subjects["sendOtp"]; // fallback
    const subject = subjectMap[language] || subjectMap["Español"]; // fallback idioma

  const mailOptions = {
    from: "info@aythen.com",
    to: email,
    subject:  subject,
    html: htmlContent,
    attachments: [
      {
        filename: "GreenLogo.png",
        path: path.join(__dirname, "assets/GreenLogo.png"),
        cid: "logo",
      },
    ],
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Error al enviar el OTP:", error);
    throw new Error("No se pudo enviar el OTP.");
  }
}

const sendRecoveryCode = async (email, recoveryCode, language = "es", name) => {
  const defaultNames = {
    English: "FacturaGPT user",
    Español: "usuario de FacturaGPT",
    普通话: "FacturaGPT 用户",
    日本語: "FacturaGPTのユーザー",
    Italiano: "utente di FacturaGPT",
    Deutsch: "FacturaGPT-Benutzer",
    Français: "utilisateur de FacturaGPT",
    Português: "usuário do FacturaGPT",
  };

  const safeName = name?.trim() ? name : defaultNames[language] || defaultNames["Español"];

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "info@aythen.com",
      pass: "fyin lnvb fapo ezfp",
    },
  });

  
  const templatePath = path.join(__dirname, `translations/${language}`, `sendRecoveryCode.html`);
  let htmlTemplate = fs.readFileSync(templatePath, "utf8");

  // Reemplazar los placeholders {{nombre}}, {{otp}}
  const htmlContent = htmlTemplate
    .replace(/{{\s*name\s*}}/g, safeName)
    .replace(/{{\s*recoveryCode\s*}}/g, recoveryCode);

    const subject = {
      English: "Your Recovery Code FacturaGPT",
      Español: "Tu Código de Recuperación FacturaGPT",
      普通话: "您的FacturaGPT恢复代码",
      日本語: "FacturaGPTの復元コード",
      Italiano: "Il tuo codice di recupero FacturaGPT",
      Deutsch: "Ihr Wiederherstellungscode für FacturaGPT",
      Français: "Votre code de récupération FacturaGPT",
      Português: "Seu código de recuperação FacturaGPT"
    };
    

  const mailOptions = {
    from: "info@aythen.com",
    to: email,
    subject:subject[language],
    html: htmlContent,
    attachments: [
      {
        filename: "GreenLogo.png",
        path: path.join(__dirname, "assets/GreenLogo.png"),
        cid: "logo", // ID usado en cid:logo
      },
    ],
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Error al enviar el código de recuperación:", error);
    throw new Error("No se pudo enviar el código de recuperación.");
  }
};


module.exports = {
  getTemplate: getTemplate,
  getEmail: getEmail,
  // sendGoEmail: sendGoEmail,
  sendEmail: sendEmail,
  // sendInvitationEmail: sendInvitationEmail,
  sendOtpEmail: sendOtpEmail,
  sendRecoveryCode: sendRecoveryCode,
};
