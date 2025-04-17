const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils");
const { v4: uuidv4 } = require("uuid");
const Imap = require("imap");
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
      .top(5)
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

  const data = await dbDocs.insert({ userId });

  console.log("data 00=>", data);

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
      console.log("Token response:", response);
      const dbDocs = await connectDB(`db_${req.session.userId}_docs`);
      console.log("req.session.userId", req.session.userId);
      const result = await dbDocs.find({
        selector: { userId: req.session.userId },
      });
      if (result.docs.length > 0) {
        // Si ya existe, actualiza el documento
        const doc = result.docs[0];
        doc.accessToken = response.accessToken;
        doc.account = response.account;
        await dbDocs.insert(doc); // insert actúa como upsert si incluyes _id y _rev
        console.log("result doc 123", doc);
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
    selector: { userId: id },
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
  "EwBIBMl6BAAUBKgm8k1UswUNwklmy2v7U/S+1fEAAagAqHtbvJEV5wb9aBRhrRx6DVglmmpy73FvpzyQJN9RMKi8WmzOFLZ3nN25d0VZvnhCJGj/SzKfScseJGvTBsubgJtjIThjUj/67/orWcVkE5fgPqhlxb28kCWsh9GNFVzcGCl7j3ffI0dVh7g93F4h1LpPU49mcN4uOev4kqVuBiUDJR5w/gmbUyg2UXBDDg50huDy4YIZ7f5sTVADpm/oMPseCHKahcGyKhP9VsK/WRTierONptMq3E6xVGlQItDputcUj3D7YIshCndqbdTIET+Cw2l9+WgeBTKm4ZSNbpVd2Pr7bJ3wtVIQzywwsjxG1gLuXXFqFMcu984zKFQQZgAAEANBT81Uu+I0/2dnyFN5LjcQA1Q5oQj9RumjTc69diwFmgivZgR80x5Ddk75PGoZmpVyGhH5YFhoeo67TOptMGbiNnro/bCASu+I94FWdsW+rs1LDXGSeDZDbfmiVEcABK6TuZBQ/sCLiWGoGmIo/ANDFU/UVxGfV0zx9C2Aquifved2qfkeO6a7BCdiWd6znCuFAU6yQYBF+pS4d1vk/RAx9AMaMyba4d72yjAbpG9b3hggmbVDHlE4l4yzCLW2V0QryX3mAvD38aYel28yJN1DDWIE9F4cjAHXgdxLxR6WrBAHe4yuNoEtzNXJSiONvUPkpCpUsn6Xrs/0KRTM8n9rRy+6Ni9DTeJGHZXlu/QEMmyUOAtNtDU/FqoagGNHrwR4XzQpStS5hIrgKdObVqmgu8xUVGB9QBX07enbp3/j1O1wjbP3lyveFqAefI1sA9A2hjyUFIg0N3FOUesRSb2zJn3MXW05LbcQwlutQuD/0nCbWZejaqpp9xA4ozpRUTvoKJlE9YzGCQZ6ad4C4RvTpWVDErfblAQRR7rMX4BkpDQOAT1xX3XnPBXeSqWyrk3d6Cx/3bk5uxO5Z5KclZz5XIm/+E59/v+bZsPJ59hLGdLdkSUMP7+mnf7ypLOcoKiKqD06rxi+jM/peVpwzauebct9W02yZDjSmZtInTTPKjRZ+CWLGxhC1/IuUy4TEqK4sJaRxzB2Fd1hw4cQ5PVqzeZe7nMlAOrbLb6aJaH72VQeYpa8EVuuAgb2cPPp6fJiLicqmJdTdzx9ZvBaO6MO8ogI196C4jhAQQXkFlUsC2NGlbcbpgiH0m1b1lAypZiNfkPMydchzL1PYKsV+pODmNu0o/x0ileYg5VGjXgk3TVlWI/nse5JbmAf5ISnJTP1dEBP2MQPisSJlKIkBOkIYdcqw0D1FZLa/K4qnHxhBlgwkH2sfUjVA9sgZZ2xhhrEc+Leh7/KYodugXfYW1O4f3CkW2+2leWau+GlER6kXc9pzEkyy1yTPrfSqAB59wU6yReaS804kUGvhdDpfVLN6gPhv2XTmOgA4mPzp/ikhVtcAw==";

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
