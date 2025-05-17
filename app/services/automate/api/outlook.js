
const { connectDB } = require("../../../controllers/utils");
const axios = require("axios");

const CLIENT_ID_MICROSOFT = "e0e4034a-b833-47f3-bf09-ad710802c396";
const CLIENT_SECRET_MICROSOFT = "HeP8Q~5ssMzYkynnefzwdn7Ak-vAVLRRVOh0JcYg";

const getFiltersFromAutomationOutlook = async (selectedEmailConnection) => {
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

  return {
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
};

const accessTokenOutlook = async (id, selectedEmailConnection) => {
  const dbAuth = await connectDB(`db_${id}_auth`);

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

  return accessToken;
};

async function getEmailsFromOutlook(automate) {
  const userId = automate.docs[0].selectedEmailConnection.userId;
  const id = userId.split("_").pop();
  const accessToken = await accessTokenOutlook(id, automate);
  const filtros = await getFiltersFromAutomationOutlook(automate);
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

module.exports = {
  getEmailsFromOutlook,
  accessTokenOutlook,
  getFiltersFromAutomationOutlook,
};
