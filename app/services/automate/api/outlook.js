const { connectDB } = require("../../../controllers/utils");
const axios = require("axios");

const CLIENT_ID_MICROSOFT = "e0e4034a-b833-47f3-bf09-ad710802c396";
const CLIENT_SECRET_MICROSOFT = "HeP8Q~5ssMzYkynnefzwdn7Ak-vAVLRRVOh0JcYg";

const getFiltersFromAutomationOutlook = async (selectedEmailConnection) => {
  let date = [];
  if (selectedEmailConnection.startDate && selectedEmailConnection.endDate) {
    date = [selectedEmailConnection.startDate, selectedEmailConnection.endDate];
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
    // console.log("refreshing token", expiresIn - 5 * 60 * 1000, Date.now());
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

const buildDynamicFilter = (filters) => {
  const queryParts = [];
  // const defaultFileTypes = ["PDF", "JPG", "JPEG", "WEBP", ];
  const defaultFileTypes = ["PDF", "PNG", "JPG", "JPEG", "HTML", "XML", "JSON", "WEBP", ];

  // Filtro por remitentes
  if (filters.remitentes?.length) {
    const remitenteQuery = filters.remitentes
      .map((email) => `from/emailAddress/address eq '${email}'`)
      .join(" or ");
    queryParts.push(`(${remitenteQuery})`);
  }

  // Filtro por asunto
  if (filters.asunto?.length) {
    const asuntoQuery = filters.asunto
      .map((text) => `contains(subject, '${text}')`)
      .join(" or ");
    queryParts.push(`(${asuntoQuery})`);
  }

  // Filtro por fecha
  if (filters.fecha?.length === 2) {
    const [inicio, fin] = filters.fecha;
    queryParts.push(
      `(receivedDateTime ge ${inicio}T00:00:00Z and receivedDateTime le ${fin}T23:59:59Z)`
    );
  }

  // Solo correos con adjuntos
  queryParts.push(`hasAttachments eq true`);

  // Si no hay filtros específicos, usar fecha por defecto (últimos 4 años)
  if (queryParts.length === 1) {
    const today = new Date();
    const pastDate = new Date();
    pastDate.setFullYear(today.getFullYear() - 4);
    queryParts.push(`createdDateTime ge ${pastDate.toISOString()}`);
  }

  // Añadir filtro específico para el mensaje de error
  // queryParts.push(`contains(body/content, 'Invalid image_url')`);

  return {
    query: queryParts.join(" and "),
    fileTypes: filters.tiposArchivo?.length ? filters.tiposArchivo : defaultFileTypes
  };
};

const filterAttachments = (attachments, fileTypes) => {
  return attachments.filter(attachment => {
    // console.log('\n\nattachment', attachment)
    if (attachment.contentType) {
      const extension = attachment.contentType.split("/").pop().toUpperCase();
      return fileTypes.includes(extension);
    }
    return false;
  });
};

async function getEmailsFromOutlook(automate) {
  const userId = automate.selectedEmailConnection.userId;
  const id = userId.split("_").pop();
  const accessToken = await accessTokenOutlook(id, automate);
  const filtros = await getFiltersFromAutomationOutlook(automate);

  // const functionSearchAttachments = async (emailList) => {
  //   return Promise.all(
  //     emailList.map(async (email) => {
  //       const adjuntosRes = await fetch(
  //         `https://graph.microsoft.com/v1.0/me/messages/${email.id}/attachments`,
  //         {
  //           headers: {
  //             Authorization: `Bearer ${accessToken}`,
  //             Accept: "application/json",
  //           },
  //         }
  //       );

  //       const adjuntosData = await adjuntosRes.json();
  //       return {
  //         ...email,
  //         adjuntos: adjuntosRes.ok ? adjuntosData.value : [],
  //       };
  //     })
  //   );
  // };

  try {
    const { query, fileTypes } = buildDynamicFilter(filtros);
    let url = `https://graph.microsoft.com/v1.0/me/mailFolders/inbox/messages?$filter=${encodeURIComponent(query)}&$expand=attachments($select=name,contentType)&$select=subject,sender,createdDateTime&$top=50`;

    // console.log('url 101 =>', url)
    // // Caso especial para búsqueda en el cuerpo del correo
    // if (filtros.body?.length && !filtros.remitentes?.length && !filtros.asunto?.length && !filtros.fecha?.length) {
    //   const searchPromises = filtros.body.map((bodyTerm) => {
    //     const searchUrl = `https://graph.microsoft.com/v1.0/me/messages?$search="body:${bodyTerm}"&$top=50`;
    //     return fetch(searchUrl, {
    //       headers: {
    //         Authorization: `Bearer ${accessToken}`,
    //         Accept: "application/json",
    //       },
    //     }).then(async (response) => {
    //       const data = await response.json();
    //       if (!response.ok) {
    //         throw new Error(data.error?.message || "Error en la petición");
    //       }
    //       return data.value.filter((item) => item.hasAttachments === true);
    //     });
    //   });

    //   const allResults = await Promise.all(searchPromises);
    //   let emails = allResults.flat();
    //   emails = await functionSearchAttachments(emails);
    //   return emails;
    // }

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });

    // console.log('response 101 =>', response)
    
    // const data = await response.json();
    if (response.status !== 200) {
      throw new Error(response.data.error?.message || "Error en la petición");
    }
    
    // conso
    let mensajesFiltrados = response.data.value;
    // console.log('response 101 =>', mensajesFiltrados)

    // let data2 = await axios.get(url)

    // const data2 = await fetch(
    //   `https://graph.microsoft.com/v1.0/me/messages?$filter=${encodeURIComponent(query)}&$expand=attachments($select=name,contentType)&$select=subject,sender,createdDateTime&$top=50`,
    //   {
    //     headers: {
    //       Authorization: `Bearer ${accessToken}`,
    //       Accept: "application/json",
    //     },
    //   }
    // );
    // console.log('data 101 =>', mensajesFiltrados)

    // Procesar adjuntos y filtrar por tipo de archivo
    // mensajesFiltrados = await functionSearchAttachments(mensajesFiltrados);
    mensajesFiltrados = mensajesFiltrados.map(email => ({
      ...email,
      attachments: filterAttachments(email.attachments, fileTypes)
    }));

    // console.log('mensajesFiltrados 101 =>', mensajesFiltrados)
    // Filtrar por contenido del cuerpo si es necesario
    if (filtros.body?.length) {
      mensajesFiltrados = mensajesFiltrados.filter((email) => {
        return filtros.body.some((text) =>
          email.body?.content.toLowerCase().includes(text.toLowerCase())
        );
      });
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
    for (const attachment of email.attachments) {
      attachments.push({
        ...attachment,
        messageId: email.id
      });
    }
  }

  // console.log("attachments 101 =>", attachments)

  return attachments;
};

module.exports = {
  getEmailsFromOutlook,
  accessTokenOutlook,
  getFiltersFromAutomationOutlook,
  sendEmailWithOutlook,
  filterOutlook,
};
