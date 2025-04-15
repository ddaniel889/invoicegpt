const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils");
const { v4: uuidv4 } = require("uuid");
const Imap = require("imap");
const nodemailer = require("nodemailer");
const msal = require("@azure/msal-node");
const { Client } = require("@microsoft/microsoft-graph-client");
require('isomorphic-fetch')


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
        console.log("doc 111 =>", doc);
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
    const { emailId } = req.body;
    const user = req.user;
    const id = user._id.split("_").pop();

    const importedAttachment = {
      emailId,
      userId: id,
    };

    const dbDocs = await connectDB(`db_${id}_docs`);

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

/* Start outlook auth controllers */
const msalConfig = {
  auth: {
    clientId: "951cc346-b296-4b65-bbd3-642b247d11f1",
    authority: "https://login.microsoftonline.com/a8a3bd57-266e-497c-845c-304ea8ee1bd2",
    clientSecret: "lb88Q~qTRnnxVctAmUN9gyBNkOtFWHDqR8osidhj",
  },
};

const cca = new msal.ConfidentialClientApplication(msalConfig);

async function getEmails(accessToken) {
  const client = Client.init({
    authProvider: (done) => done(null, accessToken),
  });

  const response = await client.api("/me/messages").top(10).get();
  return response.value;
}

const outlookAuthController = async (req, res) => {
  console.log("outlookAuthController");
  const authCodeUrlParams = {
    scopes: ["user.read", "mail.read"],
    redirectUri: "http://localhost:3006/api/automate/outlookRedirect",
  };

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
    .then((response) => {
      console.log("Token response:", response);
      req.session.accessToken = response.accessToken;
      req.session.user = response.account;
      res.redirect("http://localhost:3005"); // Redirige al frontend
    })
    .catch((err) => res.status(500).send(err.message));
};

const outlookIsAuthenticatedController = async (req, res) => {
  if (req.session.accessToken) {
    res.json({
      success: true,
      data: req.session,
      isAuthenticated: true,
    });
  } else {
    res.json({ success: false, isAuthenticated: false });
  }
};

const outlookEmails = async (req, res) => {
  const accessToken = req.session.accessToken;

  console.log("Access token 123:", accessToken);

  if (!accessToken) {
    return res
      .status(401)
      .json({ error: "No autenticado. Visita /auth primero." });
  }

  try {
    const emails = await getEmails(accessToken);
    res.json(emails);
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
/* End outlook auth controllers */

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

  outlookAuthController: catchedAsync(outlookAuthController),
  outlookRedirectController: catchedAsync(outlookRedirectController),
  outlookIsAuthenticatedController: catchedAsync(
    outlookIsAuthenticatedController
  ),
  outlookLogOutController: catchedAsync(outlookLogOutController),
  outlookEmails: catchedAsync(outlookEmails),

  updateAutomationController: catchedAsync(updateAutomationController),
  deleteAutomationController: catchedAsync(deleteAutomationController),
  getAllUserAutomationsByInputSeachController: catchedAsync(
    getAllUserAutomationsByInputSeachController
  ),
  filterGptController: catchedAsync(filterGptController),
};
