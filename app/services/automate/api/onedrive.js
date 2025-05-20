const { connectDB } = require("../../../controllers/utils");
const axios = require("axios");

const CLIENT_ID_MICROSOFT = "e0e4034a-b833-47f3-bf09-ad710802c396";
const CLIENT_SECRET_MICROSOFT = "HeP8Q~5ssMzYkynnefzwdn7Ak-vAVLRRVOh0JcYg";

const getTokenOnedrive = async (automate) => {
  const id = automate.docs[0].userId.split("_").pop();
  const dbAuth = await connectDB(`db_${id}_auth`);

  const dataFromAuth = await dbAuth.find({
    selector: {
      userId: automate.docs[0].selectedEmailConnection.userId,
      type: "OneDrive",
      _id: automate.docs[0].selectedEmailConnection.id,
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

  return accessToken;
};

async function getOneDriveFiles(automate) {
  const accessToken = await getTokenOnedrive(automate);
  const options = {
    ruta: automate.docs[0].filesArrayEmails
      ? automate.docs[0].filesArrayEmails
      : [],
    nombre: automate.docs[0].filesArrayKeyWords
      ? automate.docs[0].filesArrayKeyWords
      : [],
    tipos: automate.docs[0].selectedFileTypes
      ? automate.docs[0].selectedFileTypes
      : [],
    startDate:
      (automate.docs[0].filterByPeriod && automate.docs[0].startDate) || "",
    endDate:
      (automate.docs[0].filterByPeriod && automate.docs[0].endDate) || "",
  };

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

    // if (noRuta && noNombre && noTipos && noFechas) {
    //   return [];
    // }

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
      console.log("entro en noRuta");
      console.log("", noTipos);
      // Buscar por cada ruta
      for (const rutaActual of ruta) {
        let archivos = await obtenerArchivosDesdeRuta(rutaActual);

        if (!noNombre) {
          archivos = archivos.filter((item) =>
            nombre.some((n) =>
              item.name.toLowerCase().startsWith(n.toLowerCase())
            )
          );
        }
        if (!noTipos) {
          archivos = archivos.filter((item) => {
            console.log("item.file", item.file);
            console.log("tipos file", tipos);
            return (
              item.file &&
              tipos.includes(item.file.mimeType.split("/").pop().toUpperCase())
            );
          });
        }
        if (!noFechas) {
          const start = new Date(startDate);
          const end = new Date(endDate);
          archivos = archivos.filter((item) => {
            const modifiedDate = new Date(item.lastModifiedDateTime);
            return modifiedDate >= start && modifiedDate <= end;
          });
        }

        console.log("archivos 102", archivos);

        todosArchivos.push(...archivos);
      }
    } else {
      console.log("entro en else");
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

module.exports = {
  getOneDriveFiles,
  getTokenOnedrive,
};
