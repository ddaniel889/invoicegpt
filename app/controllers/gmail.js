// const { catchedAsync } = require("../utils/err");
// const { connectDB } = require("./utils");
// const { v4: uuidv4 } = require("uuid");
// const Imap = require("imap");
// const { google } = require("googleapis");
// const nodemailer = require("nodemailer");
// // const msal = require("@azure/msal-node");
// // const { Client } = require("@microsoft/microsoft-graph-client");
// const axios = require("axios");



// const CLIENT_ID =
// "605147855779-6ti5rm48vagp43n7tg28gf1g72dcadft.apps.googleusercontent.com";
// const CLIENT_SECRET = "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";
// const REDIRECT_URI = "http://localhost:3006/api/gmail/gmailRedirect";
// const REDIRECT_URI_PROD = "https://facturagpt.com/api/gmail/gmailRedirect";

// const oauth2Client = new google.auth.OAuth2(
// CLIENT_ID,
// CLIENT_SECRET,
// REDIRECT_URI_PROD
// );


// const gmailLogin = async (req, res) => {
//     const { id } = req.query;
//     const userId = id.split("_").pop();
  
//     const dbAuth = await connectDB(`db_${userId}_auth`);
//     const insertResult = await dbAuth.insert({ userId, type: "Gmail" });
//     const authId = insertResult.id;
  
//     const state = encodeURIComponent(
//       JSON.stringify({
//         userId,
//         authId,
//       })
//     );
  
//     const scopes = [
//       'https://www.googleapis.com/auth/userinfo.email',
//       'https://www.googleapis.com/auth/userinfo.profile',
//       'https://www.googleapis.com/auth/gmail.readonly',
//     ];
  
//     const url = oauth2Client.generateAuthUrl({
//       access_type: 'offline',
//       scope: scopes,
//       prompt: 'consent',
//       state,
//     });
  
//     res.redirect(url);
//   };
  

//   const gmailRedirectController = async (req, res) => {
//     const { code, error, state } = req.query;
  
//     if (error) {
//       console.error("Error en callback de Google:", error);
//       return res
//         .status(401)
//         .send(`Error durante la autenticación de Google: ${error}`);
//     }
  
//     if (!code) {
//       return res.status(400).send("No se recibió código de autorización.");
//     }
  
//     let parsedState;
//     try {
//       parsedState = JSON.parse(decodeURIComponent(state));
//     } catch (e) {
//       return res.status(400).send("Estado inválido");
//     }
  
//     const { userId, authId } = parsedState;
  
//     if (!userId || !authId) {
//       return res.status(400).send("Datos incompletos en el state");
//     }
  
//     try {
//       const { tokens } = await oauth2Client.getToken(code);
//       oauth2Client.setCredentials(tokens);
  
//       // Obtener información del usuario (email, nombre, foto)
//       const oauth2 = google.oauth2({ version: "v2", auth: oauth2Client });
//       const { data } = await oauth2.userinfo.get();
//       const userEmail = data.email;
//       const userName = data.name;
//       const userPicture = data.picture;
  
//       const dbAuth = await connectDB(`db_${userId}_auth`);
  
//       const result = await dbAuth.find({
//         selector: {
//           userId,
//           type: "Gmail",
//           _id: authId,
//         },
//       });
  
//       if (result.docs.length > 0) {
//         const doc = result.docs[0];
//         doc.accessToken = tokens;
//         doc.email = userEmail;
//         doc.name = userName;
//         doc.picture = userPicture;
//         await dbAuth.insert(doc);
//       } else {
//         await dbAuth.insert({
//           _id: authId,
//           userId,
//           accessToken: tokens,
//           email: userEmail,
//           name: userName,
//           picture: userPicture,
//           type: "Gmail",
//         });
//       }
  
//       // Redirigir al frontend
//       res.redirect("https://facturagpt.com/admin/workflow");
//     } catch (err) {
//       console.error(
//         "Error al obtener tokens o información del usuario:",
//         err.response ? err.response.data : err.message
//       );
//       res
//         .status(500)
//         .send("Error interno al procesar la autenticación de Google.");
//     }
//   };
  
//   const searchGmail = async (automation, user) => {
//     const id = user._id.split("_").pop();
//     const dbAuth = await connectDB(`db_${id}_auth`);
//     const result = await dbAuth.find({
//         selector: {
//             userId: id,
//             type: "Gmail", // o "Gmail" si los separaste
//             _id: automation.selectedEmailConnection._id,
//         },
//     });
    
//     const doc = result.docs[0];
//     const tokens = doc.accessToken;
  
//     if (!tokens) {
//       throw new Error("No autenticado con Google");
//     }
    
//     oauth2Client.setCredentials(tokens);
//     const gmail = google.gmail({ version: "v1", auth: oauth2Client });
  
//     const {
//       filesArrayEmails = [],
//       allRemitentes = false,
//       subjectExactMatch = false,
//       date = false,
//       filterByPeriod = false,
//       startDate = false,
//       endDate = false,
//       filesExactMatch = false,
//       filesArrayKeyWords = [],
//       bodyArrayKeyWords = [],
//     } = automation;
//     console.log('automation',automation)
  
//     // Construir la query
//     let query = "";
  

// // Filtrar por adjuntos con extensiones específicas
// query += "has:attachment ";

// const defaultTypes = ["xml", "json", "pdf", "png", "jpg", "html"];
// const typesToSearch =
//   automation.allowAllFileTypes || !automation.selectedFileTypes.length
//     ? defaultTypes
//     : automation.selectedFileTypes;

// if (typesToSearch.length) {
//   const fileQuery = typesToSearch
//     .map((ext) => `filename:${ext}`)
//     .join(" OR ");
//   query += `(${fileQuery}) `;
// }


// // Filtrar por remitentes si `allRemitentes` es false
// if (!allRemitentes && filesArrayEmails.length) {
//     const fromQuery = filesArrayEmails
//       .map((email) => `from:${email}`)
//       .join(" OR ");
//     query += `(${fromQuery}) `;
//   }
//   // Filtrar por palabras/frases en el asunto
// // if (filesArrayKeyWords.length) {
// //     console.log('filesExactMatch',filesExactMatch)
// //     const subjectQuery = filesArrayKeyWords
// //       .map((word) =>
// //         filesExactMatch ? `subject:"${word}"` : `subject:${word}`
// //       )
// //       .join(" OR ");
// //     query += `(${subjectQuery}) `;
// //   }
  
// // Generar el query de Gmail
// if (filesArrayKeyWords.length) {
//     const subjectQuery = filesArrayKeyWords
//       .map((word) => `subject:${word}`)
//       .join(" OR ");
//     query += `(${subjectQuery}) `;
//   }

//   const now = new Date();

// if (filterByPeriod && startDate && endDate) {
//   const startTimestamp = Math.floor(new Date(startDate).getTime() / 1000);
//   const endTimestamp = Math.floor(new Date(endDate).getTime() / 1000);

//   query += `after:${startTimestamp} before:${endTimestamp} `;
// } else if (date) {
//   const days = parseInt(date.replace("Day", "").replace("Days", ""));
//   if (!isNaN(days)) {
//     const pastDate = new Date();
//     pastDate.setDate(now.getDate() - days);
//     const pastTimestamp = Math.floor(pastDate.getTime() / 1000);
//     query += `after:${pastTimestamp} `;
//   }
// }

  
//     try {
//       const response = await gmail.users.messages.list({
//         userId: "me",
//         q: query.trim(),
//         maxResults: 10,
//       });
  
//       const messages = response.data.messages || [];
  
//       const fullMessages = await Promise.all(
//         messages.map(async (msg) => {
//           const full = await gmail.users.messages.get({
//             userId: "me",
//             id: msg.id,
//           });
      
//           const payload = full.data.payload;
//           const headers = payload.headers;
      
//           const subject = headers.find((h) => h.name === "Subject")?.value || "";
//           const from = headers.find((h) => h.name === "From")?.value || "";
//           const date = headers.find((h) => h.name === "Date")?.value || "";
      
//           // Obtener los attachments desde las partes del payload
//           const attachments = [];
//           const parts = payload.parts || [];
      
//           // Tipos permitidos
//           const defaultTypes = ["xml", "json", "pdf", "png", "jpg", "jpeg", "html"];
//           const allowedTypes =
//           automation.allowAllFileTypes ||
//           !(automation.selectedFileTypes && automation.selectedFileTypes.length)
//             ? defaultTypes
//             : automation.selectedFileTypes.map((t) => t.toLowerCase());
        
      
//           const extractAttachments = (parts) => {
//             for (const part of parts) {
//               if (part.filename && part.body?.attachmentId) {
//                 const fileExt = part.filename.split('.').pop().toLowerCase();
//                 if (allowedTypes.includes(fileExt)) {
//                   attachments.push({
//                     filename: part.filename,
//                     mimeType: part.mimeType,
//                     attachmentId: part.body.attachmentId,
//                     size: part.body.size,
//                   });
//                 }
//               }
//               if (part.parts) {
//                 extractAttachments(part.parts); // Recursivo si hay partes anidadas
//               }
//             }
//           };
      
//           extractAttachments(parts);
//       // Función para obtener texto del cuerpo (multipart/alternative, text/plain o text/html)
// const getBodyText = (payload) => {
//     const getText = (parts) => {
//       for (const part of parts) {
//         if (part.mimeType === "text/plain" && part.body?.data) {
//           return Buffer.from(part.body.data, "base64").toString("utf-8");
//         }
//         if (part.mimeType === "text/html" && part.body?.data) {
//           return Buffer.from(part.body.data, "base64").toString("utf-8");
//         }
//         if (part.parts) {
//           const nested = getText(part.parts);
//           if (nested) return nested;
//         }
//       }
//       return "";
//     };
  
//     return getText(payload.parts || []) || "";
//   };
  
//   const bodyText = getBodyText(payload);
  
//           // Solo retornar si tiene archivos adjuntos válidos
//           if (attachments.length === 0) return null;
      
//           return {
//             emailId: msg.id,
//             subject,
//             from,
//             date,
//             attachments,
//             body: bodyText,
//           };
//         })
//       );
      
//       // Filtrar mensajes nulos (sin adjuntos válidos)
// let filteredMessages = fullMessages.filter(Boolean);

// // Si hay keywords para el asunto, aplicar filtro por coincidencia exacta o parcial
// if (filesArrayKeyWords.length) {
//   filteredMessages = filteredMessages.filter((msg) => {
//     const subject = (msg.subject || "").toLowerCase();

//     if (filesExactMatch) {
//       return filesArrayKeyWords.some(
//         (kw) => subject === kw.toLowerCase()
//       );
//     } else {
//       return filesArrayKeyWords.some(
//         (kw) => subject.includes(kw.toLowerCase())
//       );
//     }
//   });
// }

// // Filtrar por palabras/frases en el cuerpo del correo
// if (bodyArrayKeyWords.length) {
//     filteredMessages = filteredMessages.filter((msg) => {
//       const body = (msg.body || "").toLowerCase();
  
//       if (automation.bodyCoincidenceExact) {
//         return bodyArrayKeyWords.some(
//           (kw) => body === kw.toLowerCase()
//         );
//       } else {
//         return bodyArrayKeyWords.some(
//           (kw) => body.includes(kw.toLowerCase())
//         );
//       }
//     });
//   }
  

// return filteredMessages;

//     //   // Filtrar mensajes nulos (sin adjuntos válidos)
//     //   const filteredMessages = fullMessages.filter(Boolean);
//     //   return filteredMessages;
      
//     } catch (error) {
//       console.error("Error al buscar correos en Gmail:2", error);
//       throw new Error("Error al buscar correos en Gmail");
//     }
//   };
  
// module.exports = {
  
//     gmailLogin: catchedAsync(gmailLogin),
//     gmailRedirectController: catchedAsync(gmailRedirectController),
//     searchGmail,
//   };
  