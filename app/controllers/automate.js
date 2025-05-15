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
const axios = require("axios");
const {
  getAttachmentFromEmail,
  getOneDriveFileData,
} = require("../services/getAttachmentFromGraph");
const uploadToScalewayS3FromBuffer = require("../services/upFileToS3");

const addAuthController = async (req, res) => {
  try {
    const user = req.user;
    const id = user._id.split("_").pop();

    const dbAuth = await connectDB(`db_${id}_auth`);

    const auth = req.body;

    if (!auth.type) {
      return res.status(400).send("Type is required");
    }

    if (auth.type === "Telematel") {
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

    if (type === "Telematel") {
      console.log("automations.docs", automations.docs);
      return res.status(200).send({
        data: automations.docs,
        type: "Telematel",
        success: true,
        message: "Connection successful",
      });
    }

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
      createdAt: new Date().toISOString(),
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
    const { user, userId } = req;
    const { limit = 99999, skip, search } = req.query;
    const { sortAlpha, statusFilter } = req.body;

    // const extractedId = user._id.split("_").pop();
    // const dbClients = await connectDB(`db_${extractedId}_contacts`);

    const dbAutomations = await connectDB("db_automations");

    // let automations = await dbAutomations.find({
    //   selector: { userId },
    // });
    // automations = automations.docs
    let selector = { userId };

    // Filtro de estado

    // Filtro de búsqueda con regex (insensible a mayúsculas)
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

      const updatedDoc = {
        ...automationDoc,
        ...toUpdate,
        updatedAt: new Date().toISOString(),
      };

      await dbAutomations.insert(updatedDoc);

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

    return res.status(200).send(data);
  } catch (err) {
    console.error("Error in getAllUserAutomationsController", err);
    return res.status(500).send("Error retrieving automations");
  }
};

const filterGptController = async (req, res) => {
  const { prompt, token } = req.body;

  const reponseGPT = await filterGpt(prompt, token);
  console.log('esto es reponseGPT',reponseGPT)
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
    const { attachmentId, automationId, emailId } = req.body;
    const user = req.user;
    const id = user._id.split("_").pop();

    const dbDocs = await connectDB(`db_${id}_docs`);
    const dbAutomations = await connectDB("db_automations");
    const dbAuth = await connectDB(`db_${id}_auth`);

    const automation = await dbAutomations.find({
      selector: { _id: automationId },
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
      renameFile: automationBody.renameFile,
      folderLocation: automationBody.folderLocation || uploadToS3.Key,
      dataFromS3: uploadToS3,
    };

    const data = await dbDocs.insert(importedAttachment);

    return res.status(200).send({
      success: true,
      message: "Attachment imported successfully",
      data,
      uploadToS3,
    });
  } catch (err) {
    console.log("err", err);
    return res.status(500).send({
      success: false,
      message: "Error on importConnectionAttachmentController",
    });
  }
};

// ! <======> Start outlook auth controllers <======> */
const CLIENT_ID_MICROSOFT = "e0e4034a-b833-47f3-bf09-ad710802c396";
const CLIENT_SECRET_MICROSOFT = "HeP8Q~5ssMzYkynnefzwdn7Ak-vAVLRRVOh0JcYg";
const REDIRECT_URI_MICROSOFT =
  "http://localhost:3006/api/automate/outlookRedirect";

// const REDIRECT_URI_MICROSOFT =
// "https://facturagpt.com/api/automate/outlookRedirect";

async function getEmails(accessToken, filtros) {
  if (
    !filtros ||
    (!filtros.remitentes?.length &&
      !filtros.asunto?.length &&
      !filtros.body?.length &&
      !filtros.tiposArchivo?.length &&
      !filtros.fecha?.length)
  ) {
    console.warn(
      "No se especificó ningún filtro. No se realizará la petición."
    );
    return [];
  }

  console.log("filtros", filtros);

  const queryParts = [];

  // Filtro por remitentes
  if (filtros.remitentes?.length) {
    const remitenteQuery = filtros.remitentes
      .map((email) => `from/emailAddress/address eq '${email}'`)
      .join(" or ");
    queryParts.push(`(${remitenteQuery})`);
  }

  // Filtro por asunto
  if (filtros.asunto?.length) {
    const asuntoQuery = filtros.asunto
      .map((text) => `contains(subject, '${text}')`)
      .join(" or ");
    queryParts.push(`(${asuntoQuery})`);
  }

  // Filtro por body
  if (filtros.body?.length) {
    const bodyQuery = filtros.body
      .map((text) => `contains(body/content, '${text}')`)
      .join(" or ");
    queryParts.push(`(${bodyQuery})`);
  }

  // Filtro por fecha
  if (filtros.fecha?.length === 2) {
    const [inicio, fin] = filtros.fecha;
    queryParts.push(
      `(receivedDateTime ge ${inicio}T00:00:00Z and receivedDateTime le ${fin}T23:59:59Z)`
    );
  }

  // Solo correos con adjuntos
  queryParts.push(`hasAttachments eq true`);

  const query = queryParts.join(" and ");

  let url = "";

  const functionSearchBody = async (emailList) => {
    let emails = emailList;
    emails = await Promise.all(
      emails.map(async (email) => {
        const adjuntosRes = await fetch(
          `https://graph.microsoft.com/v1.0/me/messages/${email.id}/attachments`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              Accept: "application/json",
            },
          }
        );

        const adjuntosData = await adjuntosRes.json();

        return {
          ...email,
          adjuntos: adjuntosRes.ok ? adjuntosData.value : [],
        };
      })
    );
    return emails;
  };

  try {
    if (
      filtros.body.length &&
      !filtros.remitentes.length &&
      !filtros.asunto.length &&
      !filtros.fecha.length &&
      !filtros.tiposArchivo.length
    ) {
      console.log("filtros.body 111 =>", filtros.body);
      let emails = [];
      for (let i = 0; i < filtros.body.length; i++) {
        url = `https://graph.microsoft.com/v1.0/me/messages?$search="body:${filtros.body[i]}"&$top=50`;
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: "application/json",
          },
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error?.message || "Error en la petición");
        }

        const filterByAttachment = data.value.filter(
          (item) => item.hasAttachments === true
        );

        emails = [...emails, ...filterByAttachment];
      }

      emails = await functionSearchBody(emails);

      return emails;
    } else {
      url = `https://graph.microsoft.com/v1.0/me/messages?$filter=${encodeURIComponent(query)}&$top=50`;
    }

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });

    const data = await response.json();

    if (!response.ok)
      throw new Error(data.error?.message || "Error en la petición");

    let mensajesFiltrados = data.value;

    // Filtrar por tipo de archivo (ya que no se puede con $filter directamente)
    if (filtros.tiposArchivo?.length) {
      mensajesFiltrados = await Promise.all(
        mensajesFiltrados.map(async (mensaje) => {
          const adjuntosRes = await fetch(
            `https://graph.microsoft.com/v1.0/me/messages/${mensaje.id}/attachments`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
                Accept: "application/json",
              },
            }
          );

          const adjuntosData = await adjuntosRes.json();

          console.log("adjuntosData 111 ==>", adjuntosData);

          if (adjuntosRes.ok && Array.isArray(adjuntosData.value)) {
            // Filtrar solo los adjuntos con tipos de archivo permitidos
            const adjuntosPermitidos = adjuntosData.value.filter((adjunto) =>
              filtros.tiposArchivo.some((ext) =>
                adjunto.name?.toLowerCase().endsWith(ext.toLowerCase())
              )
            );

            if (adjuntosPermitidos.length > 0) {
              return {
                ...mensaje,
                adjuntosFiltrados: adjuntosPermitidos, // añadimos los adjuntos permitidos
              };
            }
          }

          return null;
        })
      );

      // Eliminamos los null y dejamos solo los mensajes con adjuntos permitidos
      mensajesFiltrados = mensajesFiltrados.filter((m) => m !== null);
    } else {
      mensajesFiltrados = await functionSearchBody(mensajesFiltrados);
    }

    return mensajesFiltrados;
  } catch (error) {
    console.error("Error al obtener correos:", error.message);
    return [];
  }
}

const outlookAuthController = async (req, res) => {
  const { id } = req.params;
  const userId = id.split("_").pop();

  req.session.userId = userId;

  const authUrl = `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=${CLIENT_ID_MICROSOFT}&response_type=code&redirect_uri=${REDIRECT_URI_MICROSOFT}&scope=https://graph.microsoft.com/Mail.Read https://graph.microsoft.com/User.Read offline_access&prompt=select_account`;
  res.redirect(authUrl);
};

const outlookRedirectController = async (req, res) => {
  const code = req.query.code;
  if (!code)
    return res.status(400).send("Código de autorización no encontrado");

  try {
    const dbAuth = await connectDB(`db_${req.session.userId}_auth`);

    const tokenResponse = await axios.post(
      "https://login.microsoftonline.com/common/oauth2/v2.0/token",
      new URLSearchParams({
        client_id: CLIENT_ID_MICROSOFT,
        client_secret: CLIENT_SECRET_MICROSOFT,
        redirect_uri: REDIRECT_URI_MICROSOFT,
        grant_type: "authorization_code",
        code: code,
        scope:
          "https://graph.microsoft.com/Mail.Read https://graph.microsoft.com/User.Read offline_access",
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
        type: "Outlook",
        account: { mail: userResponse.data.mail },
      },
    });

    if (resultDbAuth.docs.length > 0) {
      // Si ya existe, actualiza el documento
      const doc = resultDbAuth.docs[0];
      doc.accessToken = accessToken;
      doc.refreshToken = refreshToken;
      doc.expiresIn = expiresIn;
      doc.account = userResponse.data;
      await dbAuth.insert(doc); // insert actúa como upsert si incluyes _id y _rev
      return res.redirect("http://localhost:3005");
    } else {
      // Si no existe, crea uno nuevo
      await dbAuth.insert({
        userId: req.session.userId,
        accessToken: accessToken,
        refreshToken: refreshToken,
        expiresIn: expiresIn,
        account: userResponse.data,
        type: "Outlook",
      });
    }

    // Redirigir al frontend con el token en la URL
    res.redirect("http://localhost:3005");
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
    const dbAuth = await connectDB(`db_${id}_auth`);
    const dbAutomations = await connectDB(`db_automations`);
    const selectedEmailConnection = await dbAutomations.find({
      selector: { id: automationId },
    });

    const dataFromAuth = await dbAuth.find({
      selector: {
        userId: selectedEmailConnection.docs[0].selectedEmailConnection.userId,
        type: selectedEmailConnection.docs[0].selectedEmailConnection.type,
        _id: selectedEmailConnection.docs[0].selectedEmailConnection.id,
      },
    });

    let accessToken = dataFromAuth.docs[0].accessToken;
    let refreshToken = dataFromAuth.docs[0].refreshToken;
    let expiresIn = dataFromAuth.docs[0].expiresIn;
    console.log("expiresIn 11 =>", Date.now() - (expiresIn - 5 * 60 * 1000));

    if (Date.now() > expiresIn - 5 * 60 * 1000) {
      console.log("refreshing token", expiresIn - 5 * 60 * 1000, Date.now());
      const tokenResponse = await axios.post(
        "https://login.microsoftonline.com/common/oauth2/v2.0/token",
        new URLSearchParams({
          client_id: CLIENT_ID_MICROSOFT,
          client_secret: CLIENT_SECRET_MICROSOFT,
          refresh_token: refreshToken,
          grant_type: "refresh_token",
          scope:
            "https://graph.microsoft.com/Mail.Read https://graph.microsoft.com/User.Read offline_access",
        }).toString(),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      );

      accessToken = tokenResponse.data.access_token;

      // Paso 1: Obtener el documento completo
      const docToUpdate = await dbAuth.get(dataFromAuth.docs[0]._id);

      // Paso 2: Actualizar los campos necesarios
      docToUpdate.accessToken = tokenResponse.data.access_token;
      docToUpdate.refreshToken = tokenResponse.data.refresh_token;
      docToUpdate.expiresIn = tokenResponse.data.expires_in * 1000 + Date.now();

      // Paso 3: Guardar el documento modificado (PUT)
      await dbAuth.insert(docToUpdate);
    }

    let date = [];
    if (
      selectedEmailConnection.docs[0].startDate &&
      selectedEmailConnection.docs[0].endDate
    ) {
      date = [
        selectedEmailConnection.docs[0].startDate,
        selectedEmailConnection.docs[0].endDate,
      ];
    }

    const filtros = {
      remitentes:
        (selectedEmailConnection.docs[0].filesArrayEmails &&
          selectedEmailConnection.docs[0].filesArrayEmails) ||
        [],
      asunto:
        (selectedEmailConnection.docs[0].filesArrayKeyWords &&
          selectedEmailConnection.docs[0].filesArrayKeyWords) ||
        [],
      body:
        (selectedEmailConnection.docs[0].bodyArrayKeyWords &&
          selectedEmailConnection.docs[0].bodyArrayKeyWords) ||
        [],
      tiposArchivo:
        (selectedEmailConnection.docs[0].selectedFileTypes &&
          selectedEmailConnection.docs[0].selectedFileTypes) ||
        [],
      fecha: date,
    };

    const emails = await getEmails(accessToken, filtros);
    const dbDocs = await connectDB(`db_${id}_docs`);
    const promises = emails.flatMap((email) =>
      email.adjuntos.map(async (adjunto) => {
        const doc = await dbDocs.find({
          selector: { attachmentId: adjunto.id },
        });

        return {
          ...adjunto,
          emailId: email.id,
          createdDateTime: email.createdDateTime,
          wasImported: doc.docs.length > 0,
        };
      })
    );

    // Aquí se espera a que todas las promesas se resuelvan
    const arrayWasImported = await Promise.all(promises);
    console.log("arrayWasImported 123 ==>", arrayWasImported);

    res.status(200).send({ data: arrayWasImported, success: true });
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
    // -------------------------------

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
/* =================== End Drive auth controllers =================== */

// ! <================> Start OneDrive auth controllers <================> */
const REDIRECT_URI_MICROSOFT_ONEDRIVE =
  "http://localhost:3006/api/automate/oneDriveRedirect";

async function getOneDriveFiles(accessToken, options = {}) {
  try {
    const {
      ruta = [],
      nombre = [],
      tipos = [],
      startDate = "",
      endDate = "",
    } = options;

    // Si todas las propiedades están vacías, no hacer nada
    const noRuta = ruta.length === 0;
    const noNombre = nombre.length === 0;
    const noTipos = tipos.length === 0;
    const noFechas = !startDate || !endDate;

    if (noRuta && noNombre && noTipos && noFechas) {
      return [];
    }

    let todosArchivos = [];

    // Función para obtener archivos de una ruta
    const obtenerArchivosDesdeRuta = async (rutaActual) => {
      let url = "https://graph.microsoft.com/v1.0/me/drive/root";
      if (rutaActual) {
        url += `:/${encodeURIComponent(rutaActual)}`;
      }

      if (rutaActual) {
        url += ":/children";
      } else {
        url += "/children";
      }

      const graphResponse = await axios.get(url, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      return graphResponse.data.value || [];
    };

    if (!noRuta) {
      // Buscar por cada ruta
      for (const rutaActual of ruta) {
        let archivos = await obtenerArchivosDesdeRuta(rutaActual);

        if (!noNombre) {
          archivos = archivos.filter((item) =>
            nombre.some((n) =>
              item.name.toLowerCase().startsWith(n.toLowerCase())
            )
          );
        } else if (!noTipos) {
          archivos = archivos.filter(
            (item) =>
              item.file &&
              tipos.includes(
                item.file.mimeType.split("/").pop().toLowerCase() ||
                  item.file.mimeType.split("/").pop().toUpperCase()
              )
          );
        } else if (!noFechas) {
          const start = new Date(startDate);
          const end = new Date(endDate);
          archivos = archivos.filter((item) => {
            const modifiedDate = new Date(item.lastModifiedDateTime);
            return modifiedDate >= start && modifiedDate <= end;
          });
        }

        todosArchivos.push(...archivos);
      }
    } else {
      // Buscar en la raíz
      let archivos = await obtenerArchivosDesdeRuta();

      if (!noNombre) {
        console.log("entro en nombre", archivos);
        archivos = archivos.filter((item) =>
          nombre.some((n) =>
            item.name.toLowerCase().startsWith(n.toLowerCase())
          )
        );
      } else if (!noTipos) {
        console.log("entro en tipos", archivos);
        archivos = archivos.filter(
          (item) =>
            item.file &&
            (tipos.includes(item.name.split(".").pop().toLowerCase()) ||
              tipos.includes(item.name.split(".").pop().toUpperCase()))
        );
      } else if (!noFechas) {
        console.log("entro en fechas", archivos);
        const start = new Date(startDate);
        const end = new Date(endDate);
        archivos = archivos.filter((item) => {
          const modifiedDate = new Date(item.lastModifiedDateTime);
          return modifiedDate >= start && modifiedDate <= end;
        });
      } else {
        console.log("entro en else", archivos);
        archivos = archivos.filter((item) => item.file);
        console.log("archivos filtrados", archivos);
      }

      todosArchivos = archivos;
    }

    return todosArchivos;
  } catch (error) {
    console.error("Error Graph:", error.response?.data || error.message);
    throw error;
  }
}

const oneDriveAuthController = async (req, res) => {
  const { id } = req.params;
  const userId = id.split("_").pop();

  req.session.userId = userId;

  const authUrl = `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=${CLIENT_ID_MICROSOFT}&response_type=code&redirect_uri=${REDIRECT_URI_MICROSOFT_ONEDRIVE}&scope=https://graph.microsoft.com/Files.Read https://graph.microsoft.com/Files.Read.All https://graph.microsoft.com/User.Read offline_access&prompt=select_account`;
  res.redirect(authUrl);
};

const oneDriveRedirectController = async (req, res) => {
  const code = req.query.code;
  if (!code)
    return res.status(400).send("Código de autorización no encontrado");

  try {
    const dbAuth = await connectDB(`db_${req.session.userId}_auth`);

    const tokenResponse = await axios.post(
      "https://login.microsoftonline.com/common/oauth2/v2.0/token",
      new URLSearchParams({
        client_id: CLIENT_ID_MICROSOFT,
        client_secret: CLIENT_SECRET_MICROSOFT,
        redirect_uri: REDIRECT_URI_MICROSOFT_ONEDRIVE,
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

    console.log("userResponse", userResponse.data);

    const resultDbAuth = await dbAuth.find({
      selector: {
        userId: req.session.userId,
        type: "OneDrive",
        account: { mail: userResponse.data.mail },
      },
    });

    if (resultDbAuth.docs.length > 0) {
      // Si ya existe, actualiza el documento
      const doc = resultDbAuth.docs[0];
      doc.accessToken = accessToken;
      doc.refreshToken = refreshToken;
      doc.expiresIn = expiresIn;
      doc.account = userResponse.data;
      await dbAuth.insert(doc); // insert actúa como upsert si incluyes _id y _rev
      return res.redirect("http://localhost:3005");
    } else {
      // Si no existe, crea uno nuevo
      await dbAuth.insert({
        userId: req.session.userId,
        accessToken: accessToken,
        refreshToken: refreshToken,
        expiresIn: expiresIn,
        account: userResponse.data,
        type: "OneDrive",
      });
    }

    // Redirigir al frontend con el token en la URL
    res.redirect("http://localhost:3005");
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
  const dbAuth = await connectDB(`db_${id}_auth`);
  const dbAutomations = await connectDB(`db_automations`);
  const selectedEmailConnection = await dbAutomations.find({
    selector: { id: automationId },
  });

  const dataFromAuth = await dbAuth.find({
    selector: {
      userId: selectedEmailConnection.docs[0].selectedEmailConnection.userId,
      type: "OneDrive",
      _id: selectedEmailConnection.docs[0].selectedEmailConnection.id,
    },
  });

  let accessToken = dataFromAuth.docs[0].accessToken;
  let refreshToken = dataFromAuth.docs[0].refreshToken;
  let expiresIn = dataFromAuth.docs[0].expiresIn;

  if (Date.now() > expiresIn - 5 * 60 * 1000) {
    console.log("refreshing token", expiresIn - 5 * 60 * 1000, Date.now());
    const tokenResponse = await axios.post(
      "https://login.microsoftonline.com/common/oauth2/v2.0/token",
      new URLSearchParams({
        client_id: CLIENT_ID_MICROSOFT,
        client_secret: CLIENT_SECRET_MICROSOFT,
        refresh_token: refreshToken,
        grant_type: "refresh_token",
        scope:
          "https://graph.microsoft.com/Files.Read https://graph.microsoft.com/Files.Read.All https://graph.microsoft.com/User.Read offline_access",
      }).toString(),
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    accessToken = tokenResponse.data.access_token;

    // Paso 1: Obtener el documento completo
    const docToUpdate = await dbAuth.get(dataFromAuth.docs[0]._id);

    // Paso 2: Actualizar los campos necesarios
    docToUpdate.accessToken = tokenResponse.data.access_token;
    docToUpdate.refreshToken = tokenResponse.data.refresh_token;
    docToUpdate.expiresIn = tokenResponse.data.expires_in * 1000 + Date.now();

    // Paso 3: Guardar el documento modificado (PUT)
    await dbAuth.insert(docToUpdate);
  }

  const options = {
    ruta: selectedEmailConnection.docs[0].filesArrayEmails
      ? selectedEmailConnection.docs[0].filesArrayEmails
      : [],
    nombre: selectedEmailConnection.docs[0].filesArrayKeyWords
      ? selectedEmailConnection.docs[0].filesArrayKeyWords
      : [],
    tipos: selectedEmailConnection.docs[0].selectedFileTypes
      ? selectedEmailConnection.docs[0].selectedFileTypes
      : [],
    startDate:
      (selectedEmailConnection.docs[0].filterByPeriod &&
        selectedEmailConnection.docs[0].startDate) ||
      "",
    endDate:
      (selectedEmailConnection.docs[0].filterByPeriod &&
        selectedEmailConnection.docs[0].endDate) ||
      "",
  };

  try {
    const files = await getOneDriveFiles(accessToken, options);
    console.log("files 111 ==>", files);
    res.status(200).send({ data: files, success: true });
  } catch (err) {
    res.status(500).json({ error: err.message, success: false });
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
  getAllUserAutomationsControllerWithFilter: catchedAsync(
    getAllUserAutomationsControllerWithFilter
  ),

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
