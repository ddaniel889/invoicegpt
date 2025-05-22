const { connectDB } = require("../../../controllers/utils");
const axios = require("axios");

const CLIENT_ID_MICROSOFT = "e0e4034a-b833-47f3-bf09-ad710802c396";
const CLIENT_SECRET_MICROSOFT = "HeP8Q~5ssMzYkynnefzwdn7Ak-vAVLRRVOh0JcYg";

const getFiltersFromAutomationOutlook = async (selectedEmailConnection) => {
  let date = [];
  if (
    selectedEmailConnection.startDate &&
    selectedEmailConnection.endDate
  ) {
    date = [
      selectedEmailConnection.startDate,
      selectedEmailConnection.endDate,
    ];
  }

  return {
    remitentes:
      (selectedEmailConnection.filesArrayEmails &&
        selectedEmailConnection.filesArrayEmails) ||
      [],
    asunto:
      (selectedEmailConnection.filesArrayKeyWords &&
        selectedEmailConnection.filesArrayKeyWords) ||
      [],
    body:
      (selectedEmailConnection.bodyArrayKeyWords &&
        selectedEmailConnection.bodyArrayKeyWords) ||
      [],
    tiposArchivo:
      (selectedEmailConnection.selectedFileTypes &&
        selectedEmailConnection.selectedFileTypes) ||
      [],
    fecha: date,
  };
};

const accessTokenOutlook = async (
  userId,
  selectedEmailConnection,
  sendEmail
) => {
  // console.log('324543456',selectedEmailConnection)
  const dbAuth = await connectDB(`db_${userId}_auth`);

  // console.log(
  //   "selectedEmailConnection 1021 =>",
  //   selectedEmailConnection
  // );

  let dataFromAuth;
  if (sendEmail) {
    dataFromAuth = await dbAuth.find({
      selector: {
        userId: selectedEmailConnection.selectedOutlookCustomNotify.userId,
        type: selectedEmailConnection.selectedOutlookCustomNotify.type,
        _id: selectedEmailConnection.selectedOutlookCustomNotify.id,
      },
    });
  } else {
    dataFromAuth = await dbAuth.find({
      selector: {
        userId: selectedEmailConnection.selectedEmailConnection.userId,
        type: selectedEmailConnection.selectedEmailConnection.type,
        _id: selectedEmailConnection.selectedEmailConnection.id,
      },
    });
  }


  // console.log("dataFromAuth 101 =>", dataFromAuth)

  let accessToken = dataFromAuth.docs[0].accessToken;
  let refreshToken = dataFromAuth.docs[0].refreshToken;
  let expiresIn = dataFromAuth.docs[0].expiresIn;

  // console.log("dataFromAuth 101 =>", dataFromAuth);

  if (Date.now() > expiresIn - 5 * 60 * 1000) {
    console.log("refreshing token", expiresIn - 5 * 60 * 1000, Date.now());
    const tokenResponse = await axios.post(
      "https://login.microsoftonline.com/common/oauth2/v2.0/token",
      new URLSearchParams({
        client_id: CLIENT_ID_MICROSOFT,
        client_secret: CLIENT_SECRET_MICROSOFT,
        refresh_token: refreshToken,
        grant_type: "refresh_token",
        scope: "Mail.Read Mail.Send User.Read offline_access",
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

  // console.log("accessToken 1023", accessToken);

  return accessToken;
};

async function getEmailsFromOutlook(automate) {
  const userId = automate.selectedEmailConnection.userId;
  // console.log("userId 10111 =>", automate.selectedEmailConnection)
  const id = userId.split("_").pop();
  const accessToken = await accessTokenOutlook(id, automate);
  const filtros = await getFiltersFromAutomationOutlook(automate);

  const functionSearchAttachments = async (emailList) => {
    let emails = emailList;
    // console.log("emails 10111 =>", emails)
    emails = await Promise.all(
      emails.map(async (email, index) => {
        if (index < 5) {
          // console.log("email 101 =>", email);
        }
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

  if (
    filtros &&
    !filtros.remitentes?.length &&
    !filtros.asunto?.length &&
    !filtros.body?.length &&
    !filtros.tiposArchivo?.length &&
    !filtros.fecha?.length
  ) {
    console.log("entro en filtros adjuntosRes");
    const today = new Date();
    const thirtyDaysAgo = new Date(
      today.setFullYear(today.getFullYear() - 1)
    ).toISOString();
    const adjuntosRes = await fetch(
      `https://graph.microsoft.com/v1.0/me/mailFolders/inbox/messages?$top=50&$filter=receivedDateTime ge ${thirtyDaysAgo} and hasAttachments eq true`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/json",
        },
      }
    );

    const adjuntosData = await adjuntosRes.json();

    const getAttachments = await functionSearchAttachments(adjuntosData.value);

    return getAttachments;
  }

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

  try {
    if (
      filtros.body.length &&
      !filtros.remitentes.length &&
      !filtros.asunto.length &&
      !filtros.fecha.length &&
      !filtros.tiposArchivo.length
    ) {
      // console.log("filtros.body 111 =>", filtros.body);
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

      emails = await functionSearchAttachments(emails);

      return emails;
    } else {
      // console.log("query 111 =>", query);
      url = `https://graph.microsoft.com/v1.0/me/messages?$filter=${encodeURIComponent(query)}&$top=50`;
      // console.log("query 222 =>", url);
    }

    // aqui se obtienen los correos filtrados por "user email" y "asunto"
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
      // console.log("mensajesFiltrados length =>", mensajesFiltrados);
      mensajesFiltrados = await functionSearchAttachments(mensajesFiltrados);
      // console.log("entro en functionSearchAttachments 103");
      mensajesFiltrados = await mensajesFiltrados.map((email, index) => {
        const attachments = email.adjuntos.filter((attachment) => {
          const nombreArchivo = attachment.name || attachment.displayName;
          const extension = nombreArchivo.split(".").pop().toUpperCase();
          return filtros.tiposArchivo.includes(extension);
        });
        // if (index < 5) {
        //   console.log("email =>", email);
        // }
        return {
          ...email,
          adjuntos: attachments,
        };
      });

      // Eliminamos los null y dejamos solo los mensajes con adjuntos permitidos
    } else {
      // console.log(
      //   "mensajesFiltrados 106 =>",
      //   mensajesFiltrados.adjuntos.length
      // );
      if (filtros.body?.length) {
        mensajesFiltrados = mensajesFiltrados.filter((email) => {
          return filtros.body.some((text) =>
            email.body?.content.toLowerCase().includes(text.toLowerCase())
          );
        });
        mensajesFiltrados = await functionSearchAttachments(mensajesFiltrados);
      } else {
        mensajesFiltrados = await functionSearchAttachments(mensajesFiltrados);
      }
    }

    return mensajesFiltrados;
  } catch (error) {
    console.error("Error al obtener correos:", error.message);
    return [];
  }
}

async function sendEmailWithOutlook({
  userId,
  automate,
  emailHtml,
  emailTo, // Ahora es un array: ["mail1@example.com", "mail2@example.com", ...]
  emailSubject = "Notificacion personalizada",
}) {
  try {
    const accessToken = await accessTokenOutlook(userId, automate, true);

    // Convertir array de correos a formato requerido por Graph API
    const toRecipients = emailTo.map((email) => ({
      emailAddress: {
        address: email,
      },
    }));

    const emailData = {
      message: {
        subject: emailSubject,
        body: {
          contentType: "HTML",
          content: emailHtml,
        },
        toRecipients: toRecipients,
      },
      saveToSentItems: true,
    };

    const sendResponse = await axios.post(
      "https://graph.microsoft.com/v1.0/me/sendMail ",
      emailData,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    // console.log("Correo enviado correctamente:", sendResponse.status);
  } catch (error) {
    console.error(
      "Error al enviar el correo:",
      error.response?.data || error.message
    );
  }
}


const filterOutlook = async (automate) => {
  const emails = await getEmailsFromOutlook(automate);
  // console.log("emails 101 =>", emails)

  const attachments = [];

  for (const email of emails) { 
    // console.log("email 101 =>", email)
    for (const adjunto of email.adjuntos) {
      // console.log("adjunto 101 =>", adjunto)
      attachments.push(adjunto)
    }
  }

  // console.log("adjuntos 101 =>", adjuntos)

  return attachments;
}

module.exports = {
  getEmailsFromOutlook,
  accessTokenOutlook,
  getFiltersFromAutomationOutlook,
  sendEmailWithOutlook,
  filterOutlook,
};
