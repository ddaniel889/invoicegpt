const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils");
const { v4: uuidv4 } = require("uuid");
const Imap = require("imap");
const { google } = require("googleapis");
const nodemailer = require("nodemailer");
// const msal = require("@azure/msal-node");
// const { Client } = require("@microsoft/microsoft-graph-client");
const axios = require("axios");

// require("isomorphic-fetch");

const {
  filterGpt, 
  filterImageGpt, 
  automateGPT 
} = require("../services/automate/gpt");

const {
  searchGmail,
  sendEmailWithGmail,
} = require("../services/automate/api/gmail");

const {
  getAttachmentFromEmail,
  getOneDriveFileData,
} = require("../services/getAttachmentFromGraph");

const uploadToScalewayS3FromBuffer = require("../services/upFileToS3");

const {
  getEmailsFromOutlook,
  sendEmailWithOutlook,
} = require("../services/automate/api/outlook");

const {
  getOneDriveFiles,
} = require("../services/automate/api/onedrive");


const { saveNotificationData, saveAttachmentData } = require("../services/automate/utils");


const importDataController = async (req, res) => {
  try {
    const user = req.user;
    const id = user._id.split("_").pop();

    const { data } = req.body;

    const resp1 = await saveNotificationData({ userId: id, data })
    const resp2 = await saveAttachmentData({ userId: id, data })

    return res.status(200).send({
      success: true,
      message: "Data imported successfully",
      resp1,
      resp2,
    })

  } catch (error) {
    console.error("Error in importDataController:", error);
    return res.status(500).send({
      success: false,
      message: "Error importing data",
    })
  }
}

const addAuthController = async (req, res) => {
  try {
    const user = req.user;
    const id = user._id.split("_").pop();

    const dbAuth = await connectDB(`db_${id}_auth`);

    const auth = req.body;

    if (!auth?.type) {
      return res.status(400).send("Type is required");
    }

    if (auth?.type === "Telematel") {
      const existingAuth = await dbAuth.find({
        selector: {
          email: auth.email,
          type: auth.type,
        },
      });

      if (existingAuth.docs.length > 0) {
        return res.status(400).send("Auth with this email already exists");
      }

      await dbAuth.insert(auth);

      const automations = await dbAuth.find({
        selector: {
          type: auth.type,
        },
      });

      return res.status(200).send({
        data: automations.docs,
        success: true,
        message: "Connection successful",
        type: "Telematel",
      });
    }


    const imapConfig = {
      user: auth.email,
      password: auth.appPassword,
      host: "imap.gmail.com",
      port: 993,
      tls: true,
      tlsOptions: { rejectUnauthorized: false },
    };


    const imapConnectionPromise = new Promise((resolve, reject) => {
      const imap = new Imap(imapConfig);

      imap.once("ready", () => {
        imap.end();
        resolve(true);
      });

      imap.once("error", (err) => {
        console.error("Error en la conexión IMAP:", err);

        const customError = new Error(
          `Error de autenticación IMAP: ${err.message}`
        );
        customError.originalError = err;
        reject(customError);
      });

      imap.once("end", () => {
        console.warn("Conexión IMAP terminada");
      });

      imap.connect();
    });


    const nodemailerPromise = new Promise((resolve, reject) => {
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
          user: auth.email,
          pass: auth.appPassword,
        },
      });

      transporter.verify((error, success) => {
        if (error) {
          console.error("Error en la verificación de Nodemailer:", error);
          reject(error);
        } else {
          resolve(true);
        }
      });
    });

    await Promise.all([imapConnectionPromise, nodemailerPromise]);


    const existingAuth = await dbAuth.find({
      selector: {
        email: auth.email,
        type: auth.type,
      },
    });

    if (existingAuth.docs.length > 0) {
      return res.status(400).send("Auth with this email already exists");
    }

    await dbAuth.insert(auth);

    const auths = await dbAuth.find({
      selector: {
        type: auth.type,
      },
    });

    return res.status(200).send(auths.docs);
  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on addAuthController");
  }
};

const getAuthController = async (req, res) => {
  try {
    const user = req.user;
    const { type } = req.params;

    const id = user._id.split("_").pop();

    const dbAutomations = await connectDB(`db_${id}_auth`);

    const automations = await dbAutomations.find({
      selector: {
        type: type,
      },
    });

    if (type === "Telematel") {
      return res.status(200).send({
        data: automations.docs,
        type: "Telematel",
        success: true,
        message: "Connection successful",
      });
    }

    return res.status(200).send(automations.docs);
  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on getAuthController");
  }
};

const deleteAuthController = async (req, res) => {
  try {
    const { authId } = req.params;
    const user = req.user;

    if (!user) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }

    const id = user._id.split("_").pop();
    const dbAutomations = await connectDB(`db_${id}_auth`);


    const auth = await dbAutomations.get(authId).catch(() => null);

    if (!auth) {
      return res.status(404).json({ error: "Auth no encontrado" });
    }



    await dbAutomations.destroy(authId, auth._rev);

    return res.status(200).json({ message: "Auth eliminado exitosamente" });
  } catch (err) {
    console.error("Error en deleteAuthController:", err);
    return res.status(500).json({ error: "Error al eliminar el auth" });
  }
};

const createAutomationController = async (req, res) => {
  try {
    const { userId, email, automationData } = req.body;


    const dbAutomations = await connectDB("db_automations");
    const dbAccounts = await connectDB("db_accounts");

    const automationId = uuidv4();
    const automationDoc = {
      _id: automationId,
      id: automationId,
      userId,
      email,
      ...automationData,
      createdAt: new Date().toISOString(),
    };

    await dbAutomations.insert(automationDoc);

    const userDoc = await dbAccounts.get(userId);
    if (!userDoc.automations) {
      userDoc.automations = [];
    }
    userDoc.automations.push(automationId);

    await dbAccounts.insert(userDoc);

    const automations = await dbAutomations.find({
      selector: { userId },
    });


    return res.status(200).send(automations.docs);

  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on createAutomationController");
  }
};

const getAllUserAutomationsController = async (req, res) => {
  try {
    const { userId } = req.params;



    try {
      const dbAutomations = await connectDB("db_automations");

      const automations = await dbAutomations.find({
        selector: { userId },
      });

      const data = automations.docs.length > 0 ? automations.docs : [];
      return res.status(200).send(data);
    } catch (error) {
      throw new Error("Failed to fetch automations");
    }
  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on getAllUserAutomationsController");
  }
};

const getAllUserAutomationsControllerWithFilter = async (req, res) => {
  try {
    const { user, userId } = req;
    const { limit = 99999, skip, search } = req.query;
    const { sortAlpha, statusFilter } = req.body;



    const dbAutomations = await connectDB("db_automations");


    let selector = { userId };


    if (search) {
      selector.type = {
        $regex: `(?i)${search}`,
      };
    }

    if (statusFilter && statusFilter !== "Todos") {
      selector.status = statusFilter;
    }
    const clients = await dbAutomations.find({
      selector,
      limit: parseInt(limit),
      skip: parseInt(skip),
    });

    const total = await dbAutomations.find({
      selector: { userId },
      fields: ["_id"],
      limit: 10000,
    });

    let automations = clients.docs;

    if (sortAlpha) {
      automations.sort((a, b) => {
        const aName = a.contactName?.toLowerCase() || "";
        const bName = b.contactName?.toLowerCase() || "";
        return sortAlpha === "A-Z"
          ? aName.localeCompare(bName)
          : bName.localeCompare(aName);
      });
    }

    const cleanedAutomations = automations.map(({ image, ...rest }) => rest);

    return res.status(200).send({
      success: true,
      automations: cleanedAutomations,
      total: total.docs.length,
      limit: parseInt(limit),
      skip: parseInt(skip),
      pages: Math.ceil(total.docs.length / limit),
    });
  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on getAllContactsController");
  }
};

const updateAutomationController = async (req, res) => {
  try {
    const { automationId } = req.params;
    const { userId, ...toUpdate } = req.body;



    try {
      const dbAutomations = await connectDB("db_automations");

      const automationDoc = await dbAutomations.get(automationId);

      const updatedDoc = {
        ...automationDoc,
        ...toUpdate,
        updatedAt: new Date().toISOString(),
      };

      await dbAutomations.insert(updatedDoc);

      const automations = await dbAutomations.find({
        selector: { userId },
      });



      return res.status(200).send(automations.docs);
    } catch (error) {
      console.error("Error updating automation:", error);
      throw new Error("Failed to update automation");
    }
  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on updateAutomationController");
  }
};

const deleteAutomationController = async (req, res) => {
  try {
    const { automationId } = req.params;
    const { userId } = req.body;

    try {
      const dbAutomations = await connectDB("db_automations");
      const dbAccounts = await connectDB("db_accounts");

      const automationDoc = await dbAutomations.get(automationId);

      console.log("automationDoc", automationDoc);
      await dbAutomations.destroy(automationDoc._id, automationDoc._rev);

      let userDoc = await dbAccounts.get(automationDoc.userId);
      userDoc.automations = userDoc.automations.filter(
        (id) => id !== automationId
      );

      await dbAccounts.insert(userDoc);

      const automations = await dbAutomations.find({
        selector: { userId },
      });



      return res.status(200).send(automations.docs);
    } catch (error) {
      console.error("Error deleting automation:", error);
      throw new Error("Failed to delete automation");
    }
  } catch (err) {
    console.error("Error on deleteAutomationController:", err);
    return res.status(500).send("Error on deleteAutomationController");
  }
};

const getAutomatesByIdsController = async (req, res) => {
  try {
    const user = req.user;
    const id = user._id.split("_").pop();
    const { ids } = req.body;

    const dbAutomations = await connectDB(`db_automations`);

    const automations = await dbAutomations.find({
      selector: { 
        _id: { $in: ids } 
      },
    });


    return res.status(200).send({
      success: true,
      automations: automations.docs,
    });
  } catch (err) {
    console.error("Error in getAllUserAutomationsController", err);
    return res.status(500).send("Error retrieving automations");
  }
};

const getAllUserAutomationsByInputSeachController = async (req, res) => {
  try {
    const { userId, inputValue } = req.body;

    const dbAutomations = await connectDB("db_automations");


    let query = {
      selector: { userId },
    };

    const automations = await dbAutomations.find(query);
    let data = automations.docs || [];


    if (inputValue) {
      const searchTerm = inputValue.toLowerCase();
      data = data.filter((doc) =>
        Object.values(doc).some(
          (value) =>
            typeof value === "string" &&
            value.toLowerCase().includes(searchTerm)
        )
      );
    }

    return res.status(200).send(data);
  } catch (err) {
    console.error("Error in getAllUserAutomationsController", err);
    return res.status(500).send("Error retrieving automations");
  }
};

const filterGptController = async (req, res) => {
  const { prompt, token } = req.body;

  const reponseGPT = await filterGpt(prompt, token);

  return res.status(200).send(reponseGPT);
};


const filterImageGptController = async (req, res) => {
  try {

    const file = req.file;
    const user = req.user;

    const attachmentData = await filetImageGPT({
      attach: file,
      token: user.tokenGPT,
    });


    return res.status(200).send(attachmentData.data[0]);

  } catch (error) {
    console.error("error", error);
    return res.status(200).json({ message: "error uploading file" });
  }
}



const tryConnectionAutomateController = async (req, res) => {
  try {
    const { id: automationId } = req.body;

    const user = req.user;
    const id = user._id.split("_").pop();

    const dbAutomations = await connectDB(`db_automations`);

    const automation = await dbAutomations.find({
      selector: { _id: automationId },
    });

    if (!automation.docs.length) {
      return res.status(404).send({
        success: false,
        message: "Automation not found",
      });
    }

    const automationBody = automation.docs[0];
    let search = [];
    if (automationBody.type === "Gmail") {
      const getEmails = await searchGmail(automationBody);
      console.log('getEmails',getEmails.length)
      const filterByAttachment = getEmails.filter(
        (item) => item.attachments.length > 0
      );
      const checkIfWasInported = filterByAttachment.map(async (mail) => {
        const dbDocs = await connectDB(`db_${id}_docs`);
        const doc = await dbDocs.find({
          selector: { emailId: mail.emailId },
        });
        return {
          ...mail,
          wasImported: doc.docs.length > 0,
        };
      });

      search = await Promise.all(checkIfWasInported);

    }

    return res.status(200).send({
      success: true,
      message: "Connection successful",
      data: search,
    });
  } catch (err) {
    console.error("err", err);
    return res.status(500).send({
      success: false,
      message: "Error on tryConnectionAutomateController",
    });
  }
};

const importConnectionAttachmentController = async (req, res) => {
  try {
    const { attachmentId, automationId, emailId, name } = req.body;
    const user = req.user;
    const id = user._id.split("_").pop();

    const dbDocs = await connectDB(`db_${id}_docs`);
    const dbAutomations = await connectDB("db_automations");
    const dbAuth = await connectDB(`db_${id}_auth`);

    const automation = await dbAutomations.find({
      selector: { id: automationId },
    });


    const automationBody = automation.docs[0];
    let dataFromAuth;
    let attachmentData;
    if (automationBody.type === "Outlook") {
      dataFromAuth = await dbAuth.find({
        selector: {
          userId: automationBody.selectedEmailConnection.userId,
          type: "Outlook",
          _id: automationBody.selectedEmailConnection.id,
        },
      });
      attachmentData = await getAttachmentFromEmail(
        emailId,
        attachmentId,
        dataFromAuth.docs[0].accessToken
      );
    } else if (automationBody.type === "One Drive") {
      dataFromAuth = await dbAuth.find({
        selector: {
          userId: automationBody.selectedEmailConnection.userId,
          type: "OneDrive",
          _id: automationBody.selectedEmailConnection.id,
        },
      });
      attachmentData = await getOneDriveFileData(
        attachmentId,
        dataFromAuth.docs[0].accessToken
      );
    }

    const buffer = attachmentData.buffer;
    const originalName = attachmentData.originalName;
    const mimeType = attachmentData.mimeType;

    const uploadToS3 = await uploadToScalewayS3FromBuffer(
      buffer,
      originalName,
      mimeType,
      user._id,
      automationBody.folderLocation
    );

    const importedAttachment = {
      attachmentId,
      emailId,
      userId: id,
      renameFile: automationBody.renameFile + "." + name.split(".")[1],
      folderLocation: uploadToS3.Key,
      dataFromS3: uploadToS3,
      automationId,
      date: new Date(),
      nameFile: name,
    };

    const data = await dbDocs.insert(importedAttachment);

    return res.status(200).send({
      success: true,
      message: "Attachment imported successfully",
      data,
      uploadToS3,
    });
  } catch (err) {
    console.error("err", err);
    return res.status(500).send({
      success: false,
      message: "Error on importConnectionAttachmentController",
    });
  }
};

const CLIENT_ID_MICROSOFT = "e0e4034a-b833-47f3-bf09-ad710802c396";
const CLIENT_SECRET_MICROSOFT = "HeP8Q~5ssMzYkynnefzwdn7Ak-vAVLRRVOh0JcYg";
const REDIRECT_URI_MICROSOFT_DEV =
  "http://localhost:3006/api/automate/outlookRedirect";

const REDIRECT_URI_MICROSOFT_PROD = "https://facturagpt.com/api/automate/outlookRedirect";

const outlookAuthController = async (req, res) => {
  const { id, from } = req.query;
  const userId = id.split("_").pop();

  const origin =
    from === "dev" ? REDIRECT_URI_MICROSOFT_DEV : REDIRECT_URI_MICROSOFT_PROD;
    // Codificar el objeto como string y luego URL encode

    const state = encodeURIComponent(JSON.stringify({ userId, origin, from }));
    
    const authUrl = `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=${CLIENT_ID_MICROSOFT}&response_type=code&redirect_uri=${origin}&scope=https://graph.microsoft.com/Mail.Read https://graph.microsoft.com/Mail.Send https://graph.microsoft.com/User.Read offline_access&prompt=select_account&state=${state}`;
    console.log("redirect_uri enviado a Microsoft:", origin);

    // console.log('se hara una redirreccion a ',authUrl)
  res.redirect(authUrl);
};

const outlookRedirectController = async (req, res) => {
  const code = req.query.code;
  const stateRaw = req.query.state;
  if (!code || !stateRaw) {
    return res.redirect("https://facturagpt.com/admin/error?error=outlook");
  }
  let state;
  try {
    state = JSON.parse(decodeURIComponent(stateRaw));
  } catch (e) {
    return res.status(400).send("Estado inválido");
  }

  const { userId, origin, from } = state;

  try {
    const dbAuth = await connectDB(`db_${userId}_auth`);

    const tokenResponse = await axios.post(
      "https://login.microsoftonline.com/common/oauth2/v2.0/token",
      new URLSearchParams({
        client_id: CLIENT_ID_MICROSOFT,
        client_secret: CLIENT_SECRET_MICROSOFT,
        redirect_uri: origin,
        grant_type: "authorization_code",
        code: code,
        scope: "Mail.Read Mail.Send User.Read offline_access",
      }).toString(),
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    const accessToken = tokenResponse.data.access_token;
    const refreshToken = tokenResponse.data.refresh_token;
    const expiresIn = tokenResponse.data.expires_in * 1000 + Date.now();

    const userResponse = await axios.get(
      "https://graph.microsoft.com/v1.0/me",
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    );

    const resultDbAuth = await dbAuth.find({
      selector: {
        userId: userId,
        type: "Outlook",
        account: { mail: userResponse.data.mail },
      },
    });

    if (resultDbAuth.docs.length > 0) {
      const doc = resultDbAuth.docs[0];
      doc.accessToken = accessToken;
      doc.refreshToken = refreshToken;
      doc.expiresIn = expiresIn;
      doc.account = userResponse.data;
      await dbAuth.insert(doc); 
      return res.redirect('https://facturagpt.com/admin/accounts');
    } else {
      await dbAuth.insert({
        userId: userId,
        accessToken: accessToken,
        refreshToken: refreshToken,
        expiresIn: expiresIn,
        account: userResponse.data,
        type: "Outlook",
      });
    }

    res.redirect('https://facturagpt.com/admin/accounts');
  } catch (error) {
    console.error(
      "Error al obtener el token:",
      error.response?.data || error.message
    );
    res.status(500).send("Error al obtener el token");
  }
};

const outlookIsAuthenticatedController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();

  const dbDocs = await connectDB(`db_${id}_auth`);
  const result = await dbDocs.find({
    selector: { userId: id, type: "Outlook" },
  });

  if (result.docs.length > 0) {
    res.status(200).send({
      success: true,
      data: result.docs,
      isAuthenticated: true,
    });
  } else {
    res.json({ success: false, isAuthenticated: false });
  }
};

const outlookEmails = async (req, res) => {
  const { automationId } = req.body;
  const user = req.user;
  const id = user._id.split("_").pop();
  try {
    const dbAutomations = await connectDB(`db_automations`);
    const automate = await dbAutomations.find({
      selector: { id: automationId },
    });



    const emails = await getEmailsFromOutlook(automate.docs[0]);
    const dbDocs = await connectDB(`db_${id}_docs`);
    const promises = emails.flatMap((email) =>
      email.attachments.map(async (attachment) => {
        const doc = await dbDocs.find({
          selector: { attachmentId: attachment.id },
        });
        
        return {
          ...attachment,
          emailId: email.id,
          createdDateTime: email.createdDateTime,
          emailSubject: email?.subject,
          emailSender: email?.sender,
          wasImported: doc.docs.length > 0,
        };
      })
    );
    
    const arrayWasImported = await Promise.all(promises);


    try {
      const outlookTo = automate.docs[0].outlookTo;
      const outlookSubject = automate.docs[0].outlookSubject;
      const outlookHtml = automate.docs[0].outlookHtml;
      const selectedEmailCustomNotify =
        automate.docs[0].selectedEmailCustomNotify;
      const gmailBody = automate.docs[0].gmailBody;
      const gmailSubject = automate.docs[0].gmailSubject;
      const gmailTo = automate.docs[0].gmailTo;


      if (outlookTo && outlookSubject && outlookHtml) {
        await sendEmailWithOutlook({
          userId: id,
          automate,
          emailHtml: outlookHtml,
          emailTo: outlookTo,
          emailSubject: outlookSubject,
        });
      }
      if (
        selectedEmailCustomNotify?.email &&
        selectedEmailCustomNotify?.appPassword &&
        gmailBody &&
        gmailSubject &&
        gmailTo
      ) {
        await sendEmailWithGmail({
          senderEmail: selectedEmailCustomNotify.email,
          appPassword: selectedEmailCustomNotify.appPassword,
          recipientEmails: gmailTo,
          subject: gmailSubject,
          htmlContent: gmailBody,
        });
      }
    } catch (error) {
      console.error("Error al enviar email:", error);
    }

    res.status(200).send({ data: arrayWasImported, success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const outlookLogOutController = async (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Error al cerrar sesión");
    }
    res.redirect("http://localhost:3005"); 
  });
};


const CLIENT_ID =
  "275497663350-adjhh8ito7s8d6ie632oeo5ig3kq72ba.apps.googleusercontent.com";
const CLIENT_SECRET = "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";
const REDIRECT_URI = "http://localhost:3006/api/automate/driveRedirect";
const REDIRECT_URI_PROD = "https://facturagpt.com/api/automate/driveRedirect";

const oauth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI
);

const driveAuthController = async (req, res) => {
  const { id } = req.params;
  const userId = id.split("_").pop();
  req.session.userId = userId;
  const dbAuth = await connectDB(`db_${userId}_auth`);
  const inseertAndGetId = await dbAuth.insert({ userId, type: "Google Drive" });
  req.session.authId = inseertAndGetId.id;

  const authUrl = await oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: [
      "https://www.googleapis.com/auth/userinfo.email",
      "https://www.googleapis.com/auth/userinfo.profile",
      "https://www.googleapis.com/auth/drive.readonly",
      "https://www.googleapis.com/auth/cloud-platform.read-only",
    ],
    prompt: "consent",
  });
  res.redirect(authUrl);
};

const driveRedirectController = async (req, res) => {
  const { code, error } = req.query;

  if (error) {
    console.error("Error en callback de Google:", error);
    return res
      .status(401)
      .send(`Error durante la autenticación de Google: ${error}`);
  }

  if (!code) {
    console.error("No se recibió código en el callback de Google.");
    return res.status(400).send("No se recibió código de autorización.");
  }

  try {
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);
    req.session.tokens = tokens;

    const oauth2 = google.oauth2({ version: "v2", auth: oauth2Client });


    const { data } = await oauth2.userinfo.get();

    const userEmail = data.email;
    const userName = data.name;
    const userPicture = data.picture;

    const dbAuth = await connectDB(`db_${req.session.userId}_auth`);
    const result = await dbAuth.find({
      selector: {
        userId: req.session.userId,
        type: "Google Drive",
        _id: req.session.authId,
      },
    });
    if (result.docs.length > 0) {
      const doc = result.docs[0];
      doc.accessToken = tokens;
      doc.email = userEmail;
      doc.name = userName;
      doc.picture = userPicture;
      await dbAuth.insert(doc);
    } else {
      await dbAuth.insert({
        userId: req.session.userId,
        accessToken: tokens,
        email: userEmail,
        name: userName,
        picture: userPicture,
      });
    }

    req.session.destroy((err) => {
      if (err) {
        console.error("Error destroying session:", err);
      }
      res.redirect("http://localhost:3005");
    });
  } catch (err) {
    console.error(
      "Error al obtener tokens o información del usuario:",
      err.response ? err.response.data : err.message
    );
    if (err.stack) {
      console.error(err.stack);
    }
    res
      .status(500)
      .send("Error interno al procesar la autenticación de Google.");
  }
};

const driveFiles = async (req, res) => {
  const { automationId } = req.body;
  const user = req.user;
  const id = user._id.split("_").pop();

  const dbAutomations = await connectDB("db_automations");
  const automation = await dbAutomations.find({
    selector: { id: automationId },
  });

  let response;

  const dbAuth = await connectDB(`db_${id}_auth`);
  const result = await dbAuth.find({
    selector: {
      userId: id,
      type: "Google Drive",
      _id: automation.docs[0].selectedEmailConnection.id,
    },
  });

  const doc = result.docs[0];
  const tokens = doc.accessToken;

  if (!tokens) {
    return res.status(401).send("No autenticado");
  }

  oauth2Client.setCredentials(tokens);
  const drive = google.drive({ version: "v3", auth: oauth2Client });

  const selectedFileTypes = automation.docs[0].selectedFileTypes;
  try {
    if (!selectedFileTypes.length) {
      response = await drive.files.list({
        pageSize: 10,
        fields: "nextPageToken, files(mimeType, name, id, createdTime)",
        q: `mimeType = "application/pdf" or mimeType = "image/png" or mimeType = "image/jpeg" or mimeType = "text/xml" or mimeType = "application/json" or mimeType = "text/html"`,
      });
    } else {
      const array2 = selectedFileTypes.map((item) => {
        if (item.toLowerCase() === "pdf" || item.toLowerCase() === "json") {
          return `mimeType = "application/${item}"`;
        } else if (
          item.toLowerCase() === "png" ||
          item.toLowerCase() === "jpeg" ||
          item.toLowerCase() === "jpg"
        ) {
          return `mimeType = "image/${item}"`;
        } else if (
          item.toLowerCase() === "xml" ||
          item.toLowerCase() === "html"
        ) {
          return `mimeType = "text/${item}"`;
        }
        return `mimeType = "application/${item}"`;
      });
      const union = array2.join(" or ");
      response = await drive.files.list({
        pageSize: 10,
        fields: "nextPageToken, files(mimeType, name, id, createdTime)",
        q: union,
      });
    }
    const files = response.data.files || [];
    const setNecesaryProps = files.map((file) => {
      return {
        emailId: file.id,
        attachments: [{ filename: file.name, mimeType: file.mimeType }],
        attrs: { date: file.createdTime },
      };
    });

    const checkIfWasInported = setNecesaryProps.map(async (mail) => {
      const dbDocs = await connectDB(`db_${id}_docs`);
      const doc = await dbDocs.find({
        selector: { emailId: mail.emailId },
      });
      return {
        ...mail,
        wasImported: doc.docs.length > 0,
      };
    });

    const search = await Promise.all(checkIfWasInported);

    res.status(200).send({
      success: true,
      data: search,
      message: "Archivos obtenidos correctamente",
    });
  } catch (error) {
    console.error(
      "Error al obtener archivos de Drive:",
      error.response ? error.response.data : error.message
    );
    if (
      error.response &&
      (error.response.status === 401 || error.response.status === 403)
    ) {
      return res.status(401).json({
        success: false,
        message:
          "Token inválido o expirado. Por favor, vuelve a iniciar sesión.",
      });
    }
    res.status(500).send("Error al obtener archivos de Google Drive.");
  }
};

const driveIsAuthenticatedController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();

  const dbAuth = await connectDB(`db_${id}_auth`);
  const result = await dbAuth.find({
    selector: { userId: id, type: "Google Drive" },
  });

  if (result.docs.length > 0) {
    res.status(200).send({
      success: true,
      data: result.docs,
      isAuthenticated: true,
    });
  } else {
    res.json({ success: false, isAuthenticated: false });
  }
};

const driveLogOutController = async (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Error al cerrar sesión");
    }
    res.redirect("http://localhost:3005");
  });
};


const REDIRECT_URI_MICROSOFT_ONEDRIVE_DEV =
  "http://localhost:3006/api/automate/oneDriveRedirect";
const REDIRECT_URI_MICROSOFT_ONEDRIVE_PROD =
  "https://facturagpt.com/api/automate/oneDriveRedirect";
const oneDriveAuthController = async (req, res) => {
  const { id, from } = req.params;
  const userId = id.split("_").pop();

  const origin =
    from === "dev"
      ? REDIRECT_URI_MICROSOFT_ONEDRIVE_DEV
      : REDIRECT_URI_MICROSOFT_ONEDRIVE_PROD;

  req.session.userId = userId;
  req.session.origin = origin;
  req.session.from =
    from === "dev" ? "http://localhost:3005" : "https://facturagpt.com";

  const authUrl = `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=${CLIENT_ID_MICROSOFT}&response_type=code&redirect_uri=${origin}&scope=https://graph.microsoft.com/Files.Read https://graph.microsoft.com/Files.Read.All https://graph.microsoft.com/User.Read offline_access&prompt=select_account`;
  res.redirect(authUrl);
};

const oneDriveRedirectController = async (req, res) => {
  const code = req.query.code;
  if (!code) {
    return res.status(400).send("Código de autorización no encontrado");
  }

  try {
    const dbAuth = await connectDB(`db_${req.session.userId}_auth`);

    const tokenResponse = await axios.post(
      "https://login.microsoftonline.com/common/oauth2/v2.0/token",
      new URLSearchParams({
        client_id: CLIENT_ID_MICROSOFT,
        client_secret: CLIENT_SECRET_MICROSOFT,
        redirect_uri: req.session.origin,
        grant_type: "authorization_code",
        code: code,
        scope:
          "https://graph.microsoft.com/Files.Read https://graph.microsoft.com/Files.Read.All https://graph.microsoft.com/User.Read offline_access",
      }).toString(),
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    const accessToken = tokenResponse.data.access_token;
    const refreshToken = tokenResponse.data.refresh_token;
    const expiresIn = tokenResponse.data.expires_in * 1000 + Date.now();

    const userResponse = await axios.get(
      "https://graph.microsoft.com/v1.0/me",
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    );

    const resultDbAuth = await dbAuth.find({
      selector: {
        userId: req.session.userId,
        type: "OneDrive",
        account: { mail: userResponse.data.mail },
      },
    });

    if (resultDbAuth.docs.length > 0) {
      const doc = resultDbAuth.docs[0];
      doc.accessToken = accessToken;
      doc.refreshToken = refreshToken;
      doc.expiresIn = expiresIn;
      doc.account = userResponse.data;
      await dbAuth.insert(doc); 
      return res.redirect(req.session.from);
    } else {
      await dbAuth.insert({
        userId: req.session.userId,
        accessToken: accessToken,
        refreshToken: refreshToken,
        expiresIn: expiresIn,
        account: userResponse.data,
        type: "OneDrive",
      });
    }

    res.redirect(req.session.from);
  } catch (error) {
    console.error(
      "Error al obtener el token:",
      error.response?.data || error.message
    );
    res.status(500).send("Error al obtener el token");
  }
};

const oneDriveIsAuthenticatedController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();

  const dbDocs = await connectDB(`db_${id}_auth`);
  const result = await dbDocs.find({
    selector: { userId: id, type: "OneDrive" },
  });

  if (result.docs.length > 0) {
    res.status(200).send({
      success: true,
      data: result.docs,
      isAuthenticated: true,
    });
  } else {
    res.json({ success: false, isAuthenticated: false });
  }
};

const oneDriveFiles = async (req, res) => {
  const { automationId } = req.body;
  const user = req.user;
  const id = user._id.split("_").pop();
  const deviceId = user._id.split("@")[0];
  const dbAutomations = await connectDB(`db_automations`);
  const dbDocs = await connectDB(`db_${id}_docs`);
  const automate = await dbAutomations.find({
    selector: { id: automationId },
  });

  const {
    gmailBody,
    gmailSubject,
    gmailTo,
    selectedEmailCustomNotify,
    outlookBody,
    outlookSubject,
    outlookTo,
    phoneListNotificate,
    whatsAppMessage,
    selectedNumberCustomNotify,
  } = automate.docs[0];

  try { 
    let attachments;
    try {
      attachments = await getOneDriveFiles(automate.docs[0]);
      if (outlookBody && outlookSubject && outlookTo) {
        await sendEmailWithOutlook({
          userId: id,
          automate,
          emailHtml: outlookBody,
          emailTo: outlookTo,
          emailSubject: outlookSubject,
        });
      }
      if (
        selectedEmailCustomNotify.email &&
        selectedEmailCustomNotify.appPassword &&
        gmailBody &&
        gmailSubject &&
        gmailTo
      ) {
        await sendEmailWithGmail({
          senderEmail: selectedEmailCustomNotify.email,
          appPassword: selectedEmailCustomNotify.appPassword,
          recipientEmails: gmailTo,
          subject: gmailSubject,
          htmlContent: gmailBody,
        });
      }

    } catch (error) {
      console.error("Error al obtener archivos de OneDrive:", error);
      return res.status(500).send("Error al obtener archivos de OneDrive");
    }
    const filteredWasImported = attachments.map(async (attachment) => {
      const doc = await dbDocs.find({
        selector: { attachmentId: attachment.id },
      });
      return {
        ...attachment,
        wasImported: doc.docs.length > 0,
      };
    });
    const arrayWasImported = await Promise.all(filteredWasImported);
    res.status(200).send({ data: arrayWasImported, success: true });
  } catch (err) {
    res.status(500).json({ error: err.message, success: false });
  }
};

const oneDriveLogOutController = async (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Error al cerrar sesión");
    }
    res.redirect(
      req.session.from === "http://localhost:3005"
        ? REDIRECT_URI_MICROSOFT_ONEDRIVE_DEV
        : REDIRECT_URI_MICROSOFT_ONEDRIVE_PROD
    );
  });
};


const getTelematelTokenController = async (req, res) => {
  const { host, port, j_username, j_password } = req.body;
  const user = req.user;
  const id = user._id.split("_").pop();

  try {
    const dbAuth = await connectDB(`db_${id}_auth`);

    const existingAuth = await dbAuth.find({
      selector: {
        j_username,
        j_password,
        host,
        port,
        type: "Telematel",
      },
    });

    console.log("→ existingAuth for telematel", existingAuth)
    if (existingAuth.docs.length > 0) {
      return res.status(400).send({
        success: false,
        message: "Auth with this email already exists",
      });
    }

    const response = await axios.post(
      `http://${host}:${port}/gomanage/static/auth/j_spring_security_check`,
      {
        j_username: j_username,
        j_password: j_password,
      },
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
        timeout: 3000, // 3 seconds timeout
      }
    );

    console.log("→ response for telematel", response)

    const authData = {
      j_username,
      j_password,
      host,
      port,
      telematelData: response.data,
      type: "Telematel",
      userId: id,
    };

    await dbAuth.insert(authData);

    const authDataTelametel = await dbAuth.find({
      selector: {
        j_username,
        j_password,
        host,
        port,
        type: "Telematel",
        userId: id,
      },
    });

    return res.status(200).send({
      data: authDataTelametel.docs,
      success: true,
      message: "Connection successful",
      type: "Telematel",
    });
  } catch (error) {
    // console.error("error", error);
    return res
      .status(500)
      .send({ message: "Error al obtener el token", success: false });
  }
};

const telematelIsAuthenticatedController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();

  try {
    const dbAuth = await connectDB(`db_${id}_auth`);
    const result = await dbAuth.find({
      selector: { userId: id, type: "Telematel" },
    });
    


    if (result.docs.length > 0) {
      res.status(200).send({
        success: true,
        data: result.docs,
        isAuthenticated: true,
      });
    } else {
      res.json({ success: false, isAuthenticated: false });
    }
  } catch (error) {
    console.error("error", error);
    return res
      .status(500)
      .send({ message: "Error al obtener el token", success: false });
  }
};

const telematelFilesController = async (req, res) => {
  const { automationIds } = req.body;
  const id = req.user._id.split("_").pop();
  try {
    const dbDocs = await connectDB(`db_${id}_docs`);
    const dbAutomations = await connectDB(`db_automations`);
    const automations = await dbAutomations.find({
      selector: { _id: { $in: automationIds } },
    });
    const allDocsFromId = await automationIds.map(async (automationId) => {
      const findAutomation = automations.docs.find(
        (automation) => automation._id === automationId
      );
      const result = await dbDocs.find({
        selector: { automationId },
      });
      return { data: result.docs, type: findAutomation.type };
    });
    const result = await Promise.all(allDocsFromId);


    if (result.length > 0) {
      res.status(200).send({
        success: true,
        data: result,
        isAuthenticated: true,
      });
    } else {
      res.json({ success: false, isAuthenticated: false });
    }
  } catch (error) {
    console.error("error", error);
    return res
      .status(500)
      .send({ message: "Error al obtener el token", success: false });
  }
};


const promptAutomateController = async (req, res) => {
  try {
    const { prompt } = req.body;
    const user = req.user;
    const id = user._id.split("_").pop();
    
    console.log('ert', prompt)


    const response = await automateGPT({
      prompt,
      token: user.tokenGPT,
    })

    console.log('response', response)

    return res.status(200).send({
      success: true,
      data: response
    });
  } catch (error) {
    console.error("error", error);
    return res
      .status(500)
      .send({ message: "Error al obtener el token", success: false });
  }
}




const getSelectedAutomationsController = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(200).json({
        success: false,
        error: 'Se requiere un arreglo no vacío de IDs',
        isAuthenticated: false,
        data:[]
      });
    }

    const dbAutomations = await connectDB(`db_automations`);
    
    const result = await dbAutomations.find({
      selector: { _id: { $in: ids } }
    });

    if (!result.docs || result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No se encontraron automatizaciones con los IDs proporcionados',
        isAuthenticated: true
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Automatizaciones obtenidas exitosamente',
      data: result.docs,
      isAuthenticated: true
    });

  } catch (error) {
    console.error('Error al obtener automatizaciones:', error);
    return res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message,
      isAuthenticated: false
    });
  }
};




module.exports = {
  importDataController: catchedAsync(importDataController),
  
  addAuthController: catchedAsync(addAuthController),
  getAuthController: catchedAsync(getAuthController),
  deleteAuthController: catchedAsync(deleteAuthController),

  tryConnectionAutomateController: catchedAsync( tryConnectionAutomateController ),
  importConnectionAttachmentController: catchedAsync( importConnectionAttachmentController ),
  deleteAutomationController: catchedAsync(deleteAutomationController),
  createAutomationController: catchedAsync(createAutomationController),
  getAllUserAutomationsController: catchedAsync( getAllUserAutomationsController ),
  getAllUserAutomationsControllerWithFilter: catchedAsync( getAllUserAutomationsControllerWithFilter ),

  outlookAuthController: catchedAsync(outlookAuthController),
  outlookRedirectController: catchedAsync(outlookRedirectController),
  outlookIsAuthenticatedController: catchedAsync( outlookIsAuthenticatedController ),
  outlookLogOutController: catchedAsync(outlookLogOutController),
  outlookEmails: catchedAsync(outlookEmails),

  driveAuthController: catchedAsync(driveAuthController),
  driveRedirectController: catchedAsync(driveRedirectController),
  driveIsAuthenticatedController: catchedAsync(driveIsAuthenticatedController),
  driveLogOutController: catchedAsync(driveLogOutController),
  driveFiles: catchedAsync(driveFiles),

  updateAutomationController: catchedAsync(updateAutomationController),
  deleteAutomationController: catchedAsync(deleteAutomationController),
  getAutomatesByIdsController: catchedAsync(getAutomatesByIdsController),
  getAllUserAutomationsByInputSeachController: catchedAsync( getAllUserAutomationsByInputSeachController ),
  filterGptController: catchedAsync(filterGptController),
  filterImageGptController: catchedAsync(filterImageGptController),

  oneDriveAuthController: catchedAsync(oneDriveAuthController),
  oneDriveRedirectController: catchedAsync(oneDriveRedirectController),
  oneDriveIsAuthenticatedController: catchedAsync( oneDriveIsAuthenticatedController ),
  oneDriveLogOutController: catchedAsync(oneDriveLogOutController),
  oneDriveFiles: catchedAsync(oneDriveFiles),

  getTelematelTokenController: catchedAsync(getTelematelTokenController),
  telematelIsAuthenticatedController: catchedAsync( telematelIsAuthenticatedController ),
  telematelFilesController: catchedAsync(telematelFilesController),
  getSelectedAutomationsController: catchedAsync(getSelectedAutomationsController),

  promptAutomateController: catchedAsync(promptAutomateController),
};
