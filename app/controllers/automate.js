const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils");
const { v4: uuidv4 } = require("uuid");
const Imap = require("imap");
const { google } = require("googleapis");
const nodemailer = require("nodemailer");
const msal = require("@azure/msal-node");
const { Client } = require("@microsoft/microsoft-graph-client");
require("isomorphic-fetch");

const { filterGpt } = require("../services/automate/gpt");

const { searchGmail } = require("../services/automate/api/gmail");

const addAuthController = async (req, res) => {
  try {
    console.log("addAuthController");
    const user = req.user;
    const id = user._id.split("_").pop();

    const dbAutomations = await connectDB(`db_${id}_auth`);

    const auth = req.body;

    console.log("auth", auth);

    if (!auth.type) {
      return res.status(400).send("Type is required");
    }

    /* Verificacion Imao */

    const imapConfig = {
      user: auth.email,
      password: auth.appPassword,
      host: "imap.gmail.com",
      port: 993,
      tls: true,
      tlsOptions: { rejectUnauthorized: false },
    };

    // Crear una promesa para manejar la conexión IMAP
    const imapConnectionPromise = new Promise((resolve, reject) => {
      const imap = new Imap(imapConfig);

      imap.once("ready", () => {
        console.log("Conexión IMAP a Gmail establecida con éxito");
        imap.end();
        resolve(true);
      });

      imap.once("error", (err) => {
        console.error("Error en la conexión IMAP:", err);
        // Personaliza el error antes de rechazar la promesa
        const customError = new Error(
          `Error de autenticación IMAP: ${err.message}`
        );
        customError.originalError = err;
        reject(customError);
      });

      imap.once("end", () => {
        console.log("Conexión IMAP terminada");
      });

      console.log("Intentando conectar a Gmail mediante IMAP...");
      imap.connect();
    });

    // Crear una promesa para verificar Nodemailer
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
          console.log("Servidor Nodemailer está listo para enviar mensajes");
          resolve(true);
        }
      });
    });

    // Esperar a que ambas conexiones se verifiquen
    await Promise.all([imapConnectionPromise, nodemailerPromise]);

    // if(auth.type == 'Gmail'){
    //   getImapConfig(email, password)
    // }

    // Check if auth with same email already exists
    const existingAuth = await dbAutomations.find({
      selector: {
        email: auth.email,
        type: auth.type,
      },
    });

    if (existingAuth.docs.length > 0) {
      return res.status(400).send("Auth with this email already exists");
    }

    await dbAutomations.insert(auth);

    const automations = await dbAutomations.find({
      selector: {
        type: auth.type,
      },
    });

    console.log("authInserted", automations);

    return res.status(200).send(automations.docs);
  } catch (err) {
    console.log("err", err);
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

    console.log("automations 123 ==>1", automations);

    return res.status(200).send(automations.docs);
  } catch (err) {
    console.log("err", err);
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

    // Obtener el documento con CouchDB
    const auth = await dbAutomations.get(authId).catch(() => null);

    if (!auth) {
      return res.status(404).json({ error: "Auth no encontrado" });
    }

    // Verificar si el auth pertenece al usuario
    // if (auth.userId !== user._id) {
    //   return res.status(403).json({ error: "No autorizado para eliminar este auth" });
    // }

    // Eliminar el documento (se necesita el _rev)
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

    console.log(
      "userId, email, automationData ==>",
      userId,
      email,
      automationData
    );
    // const resp = await createAutomation({ userId, email, automationData });
    // return res.status(200).send(resp);
    // try {
    const dbAutomations = await connectDB("db_automations");
    const dbAccounts = await connectDB("db_accounts");

    const automationId = uuidv4();
    const automationDoc = {
      _id: automationId,
      id: automationId,
      userId,
      email,
      ...automationData,
      // automationData: { ...automationData, id: automationId },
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

    // return automations.docs;

    return res.status(200).send(automations.docs);
    // } catch (error) {
    //   // throw new Error("Failed to create automation");
    // }
  } catch (err) {
    console.log("err", err);
    return res.status(500).send("Error on createAutomationController");
  }
};

const getAllUserAutomationsController = async (req, res) => {
  try {
    const { userId } = req.params;

    // const resp = await getAllUserAutomations({ userId });
    // return res.status(200).send(resp);

    try {
      const dbAutomations = await connectDB("db_automations");

      const automations = await dbAutomations.find({
        selector: { userId },
      });

      console.log(
        `Found ${automations.docs.length} automations for userId ${userId}`
      );

      const data = automations.docs.length > 0 ? automations.docs : [];
      return res.status(200).send(data);
    } catch (error) {
      throw new Error("Failed to fetch automations");
    }
  } catch (err) {
    console.log("err", err);
    return res.status(500).send("Error on getAllUserAutomationsController");
  }
};

const getAllUserAutomationsControllerWithFilter = async (req, res) => {
  try {
    const { user , userId} = req;
    const { limit = 99999, skip, search } = req.query;
    const { sortAlpha, statusFilter } = req.body;

    // const extractedId = user._id.split("_").pop();
    // const dbClients = await connectDB(`db_${extractedId}_contacts`);

    const dbAutomations = await connectDB("db_automations");

    // let automations = await dbAutomations.find({
    //   selector: { userId },
    // });
    // automations = automations.docs
console.log('estado',statusFilter)
    let selector = {userId};

    // Filtro de estado
    // console.log('estas son automations', automations)

    // Filtro de búsqueda con regex (insensible a mayúsculas)
    if (search) {
      selector.type = 
         {
          $regex: `(?i)${search}`,
        }
      }
    
    if (statusFilter && statusFilter !== "Todos") {
      selector.status = statusFilter;
    }
    const clients = await dbAutomations.find({
      selector,
      limit: parseInt(limit),
      skip: parseInt(skip),
    });
    console.log("clientes", clients);
    const total = await dbAutomations.find({
      selector: {userId},
      fields: ["_id"],
      limit: 10000,
    });

    let automations = clients.docs;

    // Ordenamiento alfabético si aplica
    if (sortAlpha) {
      automations.sort((a, b) => {
        const aName = a.contactName?.toLowerCase() || "";
        const bName = b.contactName?.toLowerCase() || "";
        return sortAlpha === "A-Z"
          ? aName.localeCompare(bName)
          : bName.localeCompare(aName);
      });
    }

    // Eliminar solo el campo 'image' de cada contacto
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
    console.log("err", err);
    return res.status(500).send("Error on getAllContactsController");
  }
};

const updateAutomationController = async (req, res) => {
  try {
    const { automationId } = req.params;
    const { userId, ...toUpdate } = req.body;

    // const resp = await updateAutomation({ automationId, toUpdate, userId });
    // return res.status(200).send(resp);

    try {
      const dbAutomations = await connectDB("db_automations");

      const automationDoc = await dbAutomations.get(automationId);

      console.log("toUpdatetoUpdatetoUpdate", toUpdate);
      const updatedDoc = {
        ...automationDoc,
        ...toUpdate,
      };

      await dbAutomations.insert(updatedDoc);
      console.log(`Automation ${automationId} updated successfully`);

      const automations = await dbAutomations.find({
        selector: { userId },
      });

      // return automations.docs;

      return res.status(200).send(automations.docs);
    } catch (error) {
      console.error("Error updating automation:", error);
      throw new Error("Failed to update automation");
    }
  } catch (err) {
    console.log("err", err);
    return res.status(500).send("Error on updateAutomationController");
  }
};

const deleteAutomationController = async (req, res) => {
  try {
    const { automationId } = req.params;
    const { userId } = req.body;

    // const resp = await deleteAutomation({ automationId, userId });
    // return res.status(200).send(resp);

    try {
      const dbAutomations = await connectDB("db_automations");
      const dbAccounts = await connectDB("db_accounts");

      const automationDoc = await dbAutomations.get(automationId);

      await dbAutomations.destroy(automationDoc._id, automationDoc._rev);

      let userDoc = await dbAccounts.get(automationDoc.userId);
      userDoc.automations = userDoc.automations.filter(
        (id) => id !== automationId
      );

      await dbAccounts.insert(userDoc);

      const automations = await dbAutomations.find({
        selector: { userId },
      });

      // return automations.docs;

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

const getAllUserAutomationsByInputSeachController = async (req, res) => {
  try {
    const { userId, inputValue } = req.body;

    console.log(
      "entro en con userId en getAllUserAutomationsByInputSeachController",
      { userId, inputValue }
    );

    const dbAutomations = await connectDB("db_automations");

    // Búsqueda por userId
    let query = {
      selector: { userId },
    };

    const automations = await dbAutomations.find(query);
    let data = automations.docs || [];

    // Si inputValue existe, filtramos los resultados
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

    console.log(`Found ${data.length} automations for userId ${userId}`);
    return res.status(200).send(data);
  } catch (err) {
    console.error("Error in getAllUserAutomationsController", err);
    return res.status(500).send("Error retrieving automations");
  }
};

const filterGptController = async (req, res) => {
  const { prompt, token } = req.body;
  console.log("prompt", prompt);
  console.log("token", token);
  const reponseGPT = await filterGpt(prompt, token);
  // const reponseGPT = await filterGpt(body.prompt, body.token);
  return res.status(200).send(reponseGPT);
};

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
    console.log("err", err);
    return res.status(500).send({
      success: false,
      message: "Error on tryConnectionAutomateController",
    });
  }
};

const importConnectionAttachmentController = async (req, res) => {
  try {
    const { attachmentId, automationId } = req.body;
    const user = req.user;
    const id = user._id.split("_").pop();

    const dbDocs = await connectDB(`db_${id}_docs`);
    const dbAutomations = await connectDB("db_automations");

    const automation = await dbAutomations.find({
      selector: { _id: automationId },
    });

    const automationBody = automation.docs[0];

    const importedAttachment = {
      emailId: attachmentId,
      userId: id,
      renameFile: automationBody.renameFile,
      folderLocation: automationBody.folderLocation,
    };

    const data = await dbDocs.insert(importedAttachment);

    return res.status(200).send({
      success: true,
      message: "Attachment imported successfully",
      data,
    });
  } catch (err) {
    console.log("err", err);
    return res.status(500).send({
      success: false,
      message: "Error on importConnectionAttachmentController",
    });
  }
};

/* <======> Start outlook auth controllers <======> */
const msalConfig = {
  auth: {
    clientId: "e0e4034a-b833-47f3-bf09-ad710802c396",
    authority:
      "https://login.microsoftonline.com/6885f260-9453-4875-b049-d99ecfed6c82",
    clientSecret: "HeP8Q~5ssMzYkynnefzwdn7Ak-vAVLRRVOh0JcYg",
  },
};

const cca = new msal.ConfidentialClientApplication(msalConfig);

async function getEmails(accessToken) {
  const client = Client.init({
    authProvider: (done) => done(null, accessToken),
  });

  let response;
  try {
    // Consulta los correos con archivos adjuntos
    response = await client
      .api("https://graph.microsoft.com/v1.0/me/messages")
      .get();

    // Filtrar correos que contengan adjuntos con extensiones .pdf o .png
    const filteredEmails = response.value.filter((email) => {
      if (!email.attachments || email.attachments.length === 0) return false;

      // Verificar si algún adjunto tiene extensión .pdf o .png
      return email.attachments.some((attachment) => {
        const fileName = attachment.name.toLowerCase();
        return fileName.endsWith(".pdf") || fileName.endsWith(".png");
      });
    });

    return response; // Devuelve solo los correos filtrados
  } catch (error) {
    console.log("Error Graph detallado:", {
      statusCode: error.statusCode,
      code: error.code,
      message: error.message,
      requestId: error.requestId,
    });
    throw error;
  }
}

const outlookAuthController = async (req, res) => {
  const { id } = req.params;
  const userId = id.split("_").pop();
  const authCodeUrlParams = {
    scopes: ["user.read", "mail.read"],
    redirectUri: "http://localhost:3006/api/automate/outlookRedirect",
  };

  const dbDocs = await connectDB(`db_${userId}_docs`);

  await dbDocs.insert({ userId, type: "Outlook" });

  req.session.userId = userId;

  cca
    .getAuthCodeUrl(authCodeUrlParams)
    .then((url) => res.redirect(url))
    .catch((err) => res.status(500).send(err.message));
};

const outlookRedirectController = async (req, res) => {
  const tokenRequest = {
    code: req.query.code,
    scopes: ["user.read", "mail.read"],
    redirectUri: "http://localhost:3006/api/automate/outlookRedirect",
  };

  cca
    .acquireTokenByCode(tokenRequest)
    .then(async (response) => {
      const dbDocs = await connectDB(`db_${req.session.userId}_docs`);
      const result = await dbDocs.find({
        selector: { userId: req.session.userId, type: "Outlook" },
      });
      if (result.docs.length > 0) {
        // Si ya existe, actualiza el documento
        const doc = result.docs[0];
        doc.accessToken = response.accessToken;
        doc.account = response.account;
        await dbDocs.insert(doc); // insert actúa como upsert si incluyes _id y _rev
      } else {
        // Si no existe, crea uno nuevo
        await dbDocs.insert({
          userId: req.session.userId,
          accessToken: response.accessToken,
          account: response.account,
        });
      }
      res.redirect("http://localhost:3005"); // Redirige al frontend
    })
    .catch((err) => res.status(500).send(err.message));
};

const outlookIsAuthenticatedController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();

  const dbDocs = await connectDB(`db_${id}_docs`);
  const result = await dbDocs.find({
    selector: { userId: id, type: "Outlook" },
  });

  if (result.docs.length > 0) {
    res.status(200).send({
      success: true,
      data: result.docs[0],
      isAuthenticated: true,
    });
  } else {
    res.json({ success: false, isAuthenticated: false });
  }
};

const token =
  "EwBYBMl6BAAUBKgm8k1UswUNwklmy2v7U/S+1fEAAeyS79sVE2Z74OrtDDf3aTcKKEneXOjZp5qsRkf8LSW6rPCPtTvWWhQ5/kR0OAHetrN5FaFcRfJSHmy7YZW8P6Z5+NN4Hz1FvvxMdPVHClJkAYX0nhHgvgxUMDMc8MmnAsa/w+hFeMNIzC7fXU4V64XAGgqlNDiUcycRl1bkkQrEdtDabwSMxsSvG/QePMTaEGsAf5XKoJqruPEZIs5LeIBePCHwWSH+e6echdxak4GeTfUcmUYQYWa2ge9yKjNLtxRQdycBjZMOxPuIGBfVEabribeCXt7VRmvEojJT6fqz1FadmCjjB8cHioskdP1of9tT98GxroYlKN1pdGIZr4EQZgAAECaNQHcCae80NtiRxbaO3QcgAxJgrN1dkOLaeoYt72VE6nNyOHawFMTyQi9LAh7WvDrDUldJmPwwzSTel2/1pN6gojr1xsYpV3ZCtTaDQ2BUWeeMDW4/zxEXx9+oyvHIwBkEAX4uGCkF3xdG39OC5uJZOtKiYTwRQ59He9MCqchJ5aTQA08dox7I0C4eWFxGZD0H21+8J8RFnO4wN2JgJ9RhDFquIu0fSha+m5Eanm3g5FNppqTIpWPKYgNVkV9jgV+E3mSw3PAV/8HP2Slgv8vUSG6tYWJAHZbw8cvFwBK6NBYH7qtIJSpRibxt2aiOcAGQR4WNvzfGGbHmQGN4b223QBEUAA/l2dCRw7p/I+oa+590FXDDMWAVmrkebSkHMokSAGEg5HpFrlNCBw93JekGCRUWvY/6q2bm7mASpcqW9DzpY+f/cGUmawoU8GxExpYXEQ7iYPtM8uaV0vf7i08+ZmQb/XYnULrz8hJPdHvIxqNKcPOSJH24iM1C35hQ3Rv1lufiH3wutvbD3EJWZ9Z/+ezrn5ZGLvFNV8Y8/mXz3yUdJIkebq8e81wzco8Xz3GDpL+uQK/1kVl6VGeiF/fsQndLbRaeXAHJLj69RLLBJjSArxGKK/aMStXLqIuaaH+IMhbRPStwKALVGn68jZafamQ0yurhMX2eUpb+3Depv9eZMynpRR2F8zwvzYwmJPhmcsFlguMFbwmDyu751/Mt8pAn4qTjvO5B/p80LUzupqh2KCGI1msiL/619BgYB+S3al8Z5TSVguIt4eeQNP89EkIgcBoHYFVeIB8L7h5p7BFmUwUG58oVbkxrEruIVOxbnSdjWwxHOLk/bnR0NpbcYtE0fhkZA8k5LzZYCqCCx5S4cY2uAiSArEg+AGONxC8blRt6piZiWAj3fH1cRtrTWMbyx1CWLVWdm9d2aLhoeOsaCdWHKcLPYm3iP7ev5rGPzC/o5HPmertdy3lSVVQKdGzBb9DEb7bnW3rKnDf1oh2nIS1qKqGq7J+kxC1oQN/clNSKh0QZCiV6JBNe/1IBV1D/gX1+JgATSAbKrv2HgiUkHKutgzTrVYGYWrRoFvCxXAM=";

const outlookEmails = async (req, res) => {
  try {
    const emails = await getEmails(token);
    console.log("emails 123 =>", emails);
    res.status(200).send({ data: emails.value, success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const outlookLogOutController = async (req, res) => {
  // Destruye la sesión del usuario
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Error al cerrar sesión");
    }
    res.redirect("http://localhost:3005"); // Redirige al frontend
  });
};
// ! <======> End outlook auth controllers <======> */

// ! =================== Drive auth controllers =================== */
const CLIENT_ID =
  "275497663350-adjhh8ito7s8d6ie632oeo5ig3kq72ba.apps.googleusercontent.com";
const CLIENT_SECRET = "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";
const REDIRECT_URI = "http://localhost:3006/api/automate/driveRedirect";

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
  console.log("inseertAndGetId 123 ==>",inseertAndGetId);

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
  console.log("Generated Auth URL:", authUrl);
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
    // -------------------------------

    const { data } = await oauth2.userinfo.get();

    const userEmail = data.email;
    const userName = data.name;
    const userPicture = data.picture;

    console.log("Información del usuario:", {
      email: userEmail,
      name: userName,
      picture: userPicture,
    });

    const dbAuth = await connectDB(`db_${req.session.userId}_auth`);
    const result = await dbAuth.find({
      selector: { userId: req.session.userId, type: "Google Drive", _id: req.session.authId },
    });
    if (result.docs.length > 0) {
      console.log("entro en if");
      const doc = result.docs[0];
      doc.accessToken = tokens;
      doc.email = userEmail;
      doc.name = userName;
      doc.picture = userPicture;
      await dbAuth.insert(doc);
    } else {
      console.log("entro en else");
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
        console.error('Error destroying session:', err);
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
  console.log("automateId 001 =>", automationId);
  const user = req.user;
  const id = user._id.split("_").pop();

  const dbAutomations = await connectDB("db_automations");
  const automation = await dbAutomations.find({
    selector: { id: automationId },
  });

  let response;

  const dbAuth = await connectDB(`db_${id}_auth`);
  const result = await dbAuth.find({
    selector: { userId: id, type: "Google Drive", _id: automation.docs[0].selectedEmailConnection.id },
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

    console.log(search);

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

  console.log("result 000 =>",result);
  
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
/* =================== End Drive auth controllers =================== */

/* <================> Start OneDrive auth controllers <================> */
async function getOneDriveFiles(accessToken) {
  const client = Client.init({
    authProvider: (done) => done(null, accessToken),
  });

  let response;
  try {
    // Obtener archivos en la raíz de OneDrive
    response = await client.api("https://graph.microsoft.com/v1.0/me/drive/root/children").get();
    console.log("response 111 =>", response)
    return response; // Devuelve los archivos de OneDrive
  } catch (error) {
    console.log("Error Graph detallado:", {
      statusCode: error.statusCode,
      code: error.code,
      message: error.message,
      requestId: error.requestId,
    });
    throw error;
  }
}

const oneDriveAuthController = async (req, res) => {
  const { id } = req.params;
  const userId = id.split("_").pop();
  const authCodeUrlParams = {
    scopes: ["Files.Read", "Files.ReadWrite"],
    redirectUri: "http://localhost:3006/api/automate/oneDriveRedirect",
  };

  const dbDocs = await connectDB(`db_${userId}_auth`);

  const inseertAndGetId = await dbDocs.insert({ userId, type: "OneDrive" });
  req.session.authId = inseertAndGetId.id;

  req.session.userId = userId;

  cca
    .getAuthCodeUrl(authCodeUrlParams)
    .then((url) => res.redirect(url))
    .catch((err) => res.status(500).send(err.message));
};

const oneDriveRedirectController = async (req, res) => {
  const tokenRequest = {
    code: req.query.code,
    scopes: ["Files.Read", "Files.ReadWrite"],
    redirectUri: "http://localhost:3006/api/automate/oneDriveRedirect",
  };

  cca
    .acquireTokenByCode(tokenRequest)
    .then(async (response) => {
      const dbDocs = await connectDB(`db_${req.session.userId}_auth`);
      const result = await dbDocs.find({
        selector: { userId: req.session.userId, type: "OneDrive", _id: req.session.authId },
      });

      if (result.docs.length > 0) {
        const doc = result.docs[0];
        doc.accessToken = response.accessToken;
        doc.account = response.account;
        await dbDocs.insert(doc);
      } else {
        await dbDocs.insert({
          userId: req.session.userId,
          accessToken: response.accessToken,
          account: response.account,
        });
      }

      res.redirect("http://localhost:3005");
    })
    .catch((err) => res.status(500).send(err.message));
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

const tokenOneDrive = "EwBYBMl6BAAUBKgm8k1UswUNwklmy2v7U/S+1fEAARbZkgA5gliCBKQdU8ZSq0hotbOx86d6y5baR/Ak9uicIUSNeWLhuk7PPAqDsKw6iA8dieJ/3mvdt4TNFZzdEO6AQjpqFp487X2CInnIbcCd19vaLQlfNNEoEWO1ZDYv08rXmYELFtZon+qvrzSOkEa5XIju2c5Pt/w7EoDkYWkAYiew2p2aGMgDofh9rbrYIDDg7WqljMzEWLnCUYFy/O0DMLbOPFlFC3/XvKcVm0L0LS9ho8rZwI4T3qHTxAzabKZdQCI7yjdU/0L4IumdQy5ZbUJ53QykHFrBVYnhRuObuHGmcfU+JS+4HGXaTrvjj7QPDpRK/dezuIGtSZzmcj4QZgAAEIf5uiYxLpaXzyStQ5ZIsfAgAxSDqxApRlJA7yD0mJcRIb8CqlT/pzQuJJnkA7icBpJ2e3MutRb/FrEGQaXN5RTgohmMYJwYe6aFGJuH/SNyyVrRbZFfxjdqdB6rliRDGqrv9sD+rPg24JruqzXARnZeZnUv10NU79osHKO7iG/Up2jE9KTJYmPqFmQ0gaPa1Xtv/tmGYXiBeVRQTgzu9wVG/yql059OPwAXZrmBCu1EIxqjngRkp+SW5IrrHyhyOygZuE2KSZSyeTQ2e0lmS5BwKnT2lxOyzwFAZnCpxOHhCe6VO1+fs1fDsFLNEIzUw/yuZXod0+9Q0eUjFsMDHI769eMFgLjqtZFr3sXOSHN4XPtfsPOwllq8aZ/uLf/WKotF/7G8c9zAAe4TDT9IgYelqWBQ0xz1vM5JrquMcjOThh7FUYW28IqLOoXBvJxydFLMpjl8c5+p7YWLW+THsQu53L+px1opgIkVSPMhtryWBwIhpCUBZoPPcWs6puKpwTx7aPs8/UhV+2SzMK++ko+jV3UumjYOQ8sOJwmzSIp1guvggtoYdvLeQGnz/6+iZ0ebljeLtYEsGpNiFFHKahvJfu+L+ZpXREKK9sDQjtSnx6O1t2nWyqDqO9cL2XWtF2hBH9shb5tJ2pmQOQ3pb60oCQaFz6vu7mquoDxyOHvGgCrwdbMepCuqLsDOdzYhnD1ta2F2/mBtQisIbem2XUI7BdbsmhDcjTTjr8GKxeBSwY6bpPxaClxqVDtoYeymS7qb0oFtOQFkTxyxsKz560AzqfRmdf1GLXDYg6q0NrwbR/vcOMg1uvVUGHT6U8/ayguph4vGJ8HWUj08B3nTYqEVBmb+Kf6+4rHVoalncbnjaIdtFJmqkfNYrORVC9Ys1dMoN2mnDpHpLLoyN/Z7Ct29X9TF77+RV4XeiM13ZHBR/xega4NuBkDzcWPc34YATorOzIOeumYXV2MFFhxl6yrKft+o/6NED7LPclq2FHOI/sdqeDZDbKxbbwU7b+roURHNHWAHkSdWbNesMtbIiQ2v0XTp0it/4JXNQAX6ecvnpEYzERY1PzE64GqX2fpoItcnZAM=";
const tokenOneDrive2 = "EwBIBMl6BAAUBKgm8k1UswUNwklmy2v7U/S+1fEAAbAK/fYm7GdbK6gMtGoCPH1wLy/mhbbjFeKDsbT/aWu1fOQelcx3C1RSWaleTTsI7NlqHdXsiPE06uBCAow0hCTKlndjbjzZB+QhZIjry3C2C8ISjd87M+DNzgmKXIGHlFCEEFWuXzszbXp5JRxjTn/03NhNysgT6EZC48aIC/xFD4FDRJd4gbEn0F10WY1r3/MqAvIlVvIdvy+kEA2XsBrp1Sd+/wqX3c9gQcgnCj0kMyrE2gjCknnsh+MpeO0V1JrNmkTKI6IC/v5SM0Ab351Hg0/szC82VEEYPsB21eVzPH7slzzfZ/1l1Oy2cwWhZNrmVdpq83JnLREWc4NqnhcQZgAAEALl2F/krK1jUbl8sZUnbFEQA8V6X+OHE/lpSBPwD3fZ5IREzyjX6RpR2eKeyXCnfW7UhBdV1XTm0Z8nvdPf0j7WuqZobaHzckZDMKuVeG/EZHLU9nOkhg5WFNbTpJHyCs2hfGuuNSTo4txmDxHES7GFaevO2jRFABb17XK92qIyoPo5rxmHJHpThvUDwtoA+5kzJ0BlybO1cnCMf9vsWuyXqpLQjR5uKRbf0sXIHWFtkHSNnYjyxmBR/IRbSLQPpWYsrgPfbrxKAvDt8PMVCPpDjij1kkHgMy7AkQzTCmIKbi/qtVwN1YQp6ljYWEsCq0zaJAIwncHMk+RPAWfVDb3krRJlRCHUb1a9yC+t0sPCSQEq6QSfKD79RdUMsFuVRpQjPUPHCJ+adM3L76PKvW3F2GZi7AwfF+RJV9OGPY8J0kAlllD3mMOnUFXG8QXonlYYY+Z2xwS5DSlywNwZFL96Tfzwj6eJ03EBTYz+7qXlDtQA6unE50jqUz3rEjd/ZoAO8SI25WkDAPNbecH0iJYUa+RIqargISimOUJlF9C60NJtagurccO2+S5v2kHHEEkEpQUZXZuCmOXVnhNQMfzB665S6zfA2qqS0//a9VjM6Foq8hrQ6/uFQP9459bgNd2N1sMI5UhRy0TG+Pxjv5asIRrDjs3dR6trKZvmx/j61OhFwrde9VN7w6blQy5dKTnPw6jD1lCa3pOGiszRYrZcqUy4JpRQFFdCueHUhVkPxCgRMr4pnfaA/zwye8Pe+e4YRBUJN3Sry1aXeJ5+O/mdcHXTbB73DW/bAlzI77Ta/TD6ZdZQ8rSWNoHTF/1Q1It4fRxQ8IebvwpkGaJqdoNEfdxYJ2wZ39EoDeXAeZ+Reu17wDoDIbD+pJbI7YGu7mHnxcU/lio6jrAB7Wae+ATQEWu/RzJ8hymMv/BTuAGHD1fzfrFd/b/7a7K+l8aJAHHPgZMR+GzhIYoJtNdi49OOB4SYiCWlgWt1DQahuU3261fjN95O5PFwMXQm//0W5+mBhImMDIgaTJaip/NHMLf/tsCrULpDlCZgb9wlDGTyTKBKAw=="

const oneDriveFiles = async (req, res) => {
  const { automationId } = req.body;
  console.log("entro en oneDrive", automationId)
  try {
    const files = await getOneDriveFiles(tokenOneDrive);
    console.log("Archivos OneDrive =>", files);
    res.status(200).send({ data: files.value, success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const oneDriveLogOutController = async (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Error al cerrar sesión");
    }
    res.redirect("http://localhost:3005");
  });
};
/* <=================> End OneDrive auth controllers <=================> */

module.exports = {
  addAuthController: catchedAsync(addAuthController),
  getAuthController: catchedAsync(getAuthController),
  deleteAuthController: catchedAsync(deleteAuthController),

  tryConnectionAutomateController: catchedAsync(
    tryConnectionAutomateController
  ),
  importConnectionAttachmentController: catchedAsync(
    importConnectionAttachmentController
  ),

  deleteAutomationController: catchedAsync(deleteAutomationController),
  createAutomationController: catchedAsync(createAutomationController),
  getAllUserAutomationsController: catchedAsync(
    getAllUserAutomationsController
  ),
  getAllUserAutomationsControllerWithFilter: catchedAsync(getAllUserAutomationsControllerWithFilter),


  outlookAuthController: catchedAsync(outlookAuthController),
  outlookRedirectController: catchedAsync(outlookRedirectController),
  outlookIsAuthenticatedController: catchedAsync(
    outlookIsAuthenticatedController
  ),
  outlookLogOutController: catchedAsync(outlookLogOutController),
  outlookEmails: catchedAsync(outlookEmails),

  driveAuthController: catchedAsync(driveAuthController),
  driveRedirectController: catchedAsync(driveRedirectController),
  driveIsAuthenticatedController: catchedAsync(driveIsAuthenticatedController),
  driveLogOutController: catchedAsync(driveLogOutController),
  driveFiles: catchedAsync(driveFiles),

  updateAutomationController: catchedAsync(updateAutomationController),
  deleteAutomationController: catchedAsync(deleteAutomationController),
  getAllUserAutomationsByInputSeachController: catchedAsync(
    getAllUserAutomationsByInputSeachController
  ),
  filterGptController: catchedAsync(filterGptController),

  /* <=================> Start OneDrive controllers <=================> */
  oneDriveAuthController: catchedAsync(oneDriveAuthController),
  oneDriveRedirectController: catchedAsync(oneDriveRedirectController),
  oneDriveIsAuthenticatedController: catchedAsync(
    oneDriveIsAuthenticatedController
  ),
  oneDriveLogOutController: catchedAsync(oneDriveLogOutController),
  oneDriveFiles: catchedAsync(oneDriveFiles),
  /* <=================> End OneDrive controllers <=================> */
};
