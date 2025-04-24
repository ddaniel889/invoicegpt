const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode");
const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils"); // Tu configuración de conexión a CouchDB
const path = require("path");
const fs = require("fs").promises;

/**
 * Controlador para crear un token de WhatsApp y generar un código QR para múltiples dispositivos
 * Modificado para usar el patrón Fetch-Modify-Save y prevenir errores 409 de CouchDB.
 */
const createWhatsappTokenController = async (req, res) => {
  const { userId, deviceId } = req.body;
  const user = req.user;
  const id = user._id.split("_").pop();

  console.log("userId y deviceId", { userId, deviceId });

  if (!userId || !deviceId) {
    return res
      .status(400)
      .json({ error: "Se requiere ID de usuario y ID de dispositivo." });
  }

  // Construir el ID del documento esperado
  const docId = `whatsapp_${userId}_${deviceId}`;

  try {
    // Conectar a la base de datos de autenticación del usuario
    const dbAuth = await connectDB(`db_${id}_auth`);

    let deviceDoc = null;

    // Intentar obtener el documento existente
    try {
      deviceDoc = await dbAuth.get(docId);
      console.log(
        `Documento existente encontrado para ${docId} con rev ${deviceDoc._rev}`
      );
      // Si el dispositivo existe y ya está autenticado, devolvemos un mensaje
      if (
        deviceDoc.status === "authenticated" ||
        deviceDoc.status === "ready"
      ) {
        return res.status(200).json({
          message: "Dispositivo ya autenticado y listo",
          authenticated: true,
        });
      }
      // Si tiene un QR en proceso y válido, lo devolvemos
      if (
        deviceDoc.qrCode &&
        deviceDoc.qrExpiry &&
        deviceDoc.qrExpiry > Date.now()
      ) {
        console.log(`Devolviendo QR existente para ${docId}`);
        return res.json({
          qr: deviceDoc.qrCode,
          authenticated: false,
        });
      }
    } catch (err) {
      if (err.statusCode === 404) {
        console.log(`Documento ${docId} no encontrado. Se creará uno nuevo.`);
        // Si no existe, inicializamos el objeto para crearlo
        deviceDoc = {
          _id: docId,
          type: "WhatsApp",
          userId: id,
          deviceId,
          status: "initializing", // Estado inicial antes de generar QR
          registeredPhoneNumber: null,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          qrCode: null,
          qrExpiry: null,
        };
        // No tiene _rev aún
      } else {
        // Otro error al intentar obtener el documento
        console.error(`Error al buscar documento ${docId}:`, err);
        throw err; // Relanzar para que lo capture el catch principal
      }
    }

    console.log(`Iniciando cliente para ${userId}, ${deviceId}`);
    // Crear cliente de WhatsApp
    const sessionFolderName = `${userId}_${deviceId}`.replace(
      /[^a-zA-Z0-9_-]/g,
      "_"
    ); // Crear un nombre de carpeta seguro
    const client = new Client({
      authStrategy: new LocalAuth({
        clientId: sessionFolderName,
        dataPath: path.resolve(__dirname, "../whatsapp_sessions"), // Ruta donde guardar los datos de sesión
      }),
      puppeteer: {
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      },
    });

    // --- Manejo de Eventos con Fetch-Modify-Save ---

    client.on("qr", async (qr) => {
      console.log(`Evento QR recibido para ${docId}`);
      try {
        const qrDataUrl = await qrcode.toDataURL(qr);

        // Fetch-Modify-Save
        let currentDoc;
        try {
          currentDoc = await dbAuth.get(docId);
        } catch (getErr) {
          if (getErr.statusCode === 404) {
            console.warn(
              `Documento ${docId} no encontrado al actualizar QR. Usando datos base.`
            );
            // Si no se encuentra (inesperado si se creó/encontró antes), usar el objeto base
            currentDoc = {
              _id: docId,
              type: "WhatsApp",
              userId,
              deviceId,
              createdAt: deviceDoc?.createdAt || new Date().toISOString(), // Usar fecha original si existe
            };
            // NO incluimos _rev aquí, nano lo tratará como inserción si no existe, o dará error si sí existe.
          } else {
            throw getErr; // Relanzar otros errores de get
          }
        }

        // Modificar
        currentDoc.qrCode = qrDataUrl;
        currentDoc.qrExpiry = Date.now() + 600000; // 10 minutos de validez
        currentDoc.status = "pending_qr"; // Estado: esperando escaneo
        currentDoc.updatedAt = new Date().toISOString();

        // Guardar
        const updateResult = await dbAuth.insert(currentDoc);
        console.log(
          `QR actualizado en BD para ${docId}, nuevo rev: ${updateResult.rev}`
        );
        // Actualizar la variable local (opcional, pero bueno para la respuesta final)
        deviceDoc = { ...currentDoc, _rev: updateResult.rev }; // Actualizar con la versión guardada
      } catch (error) {
        if (error.statusCode === 409) {
          console.error(
            `CONFLICTO (409) al actualizar QR para ${docId}. Reintentar podría ser necesario. Error: ${error.message}`
          );
        } else {
          console.error(
            `Error grave al manejar evento QR y actualizar BD para ${docId}:`,
            error
          );
        }
        // Considerar cómo notificar este error si es crítico
      }
    });

    client.on("authenticated", async () => {
      console.log(`Evento AUTHENTICATED recibido para ${docId}`);
      try {
        // Fetch-Modify-Save
        let currentDoc = await dbAuth.get(docId); // Asumimos que ya debe existir

        // Modificar
        currentDoc.status = "authenticated";
        currentDoc.qrCode = null; // Limpiar QR
        currentDoc.qrExpiry = null;
        currentDoc.updatedAt = new Date().toISOString();
        currentDoc.lastAuthenticated = new Date().toISOString();

        // Guardar
        const updateResult = await dbAuth.insert(currentDoc);
        console.log(
          `Estado AUTHENTICATED guardado en BD para ${docId}, nuevo rev: ${updateResult.rev}`
        );
        deviceDoc = { ...currentDoc, _rev: updateResult.rev };
      } catch (error) {
        if (error.statusCode === 404) {
          console.error(
            `Error CRÍTICO: Documento ${docId} no encontrado al intentar marcar como AUTHENTICATED.`
          );
        } else if (error.statusCode === 409) {
          console.error(
            `CONFLICTO (409) al actualizar estado AUTHENTICATED para ${docId}. Reintentar podría ser necesario. Error: ${error.message}`
          );
        } else {
          console.error(
            `Error grave al manejar evento AUTHENTICATED y actualizar BD para ${docId}:`,
            error
          );
        }
      }
    });

    client.on("ready", async () => {
      console.log(`Evento READY recibido para ${docId}`);
      let currentPhoneNumber = null;
      try {
        // 1. Obtener información del cliente, incluyendo el número
        if (client.info && client.info.wid) {
          currentPhoneNumber = client.info.wid.user; // Formato: '15551234567'
          // const fullWid = client.info.wid._serialized; // Formato: '15551234567@c.us'
          console.log(
            `Cliente ${docId} listo. Número detectado: ${currentPhoneNumber}`
          );
        }
        // Fetch-Modify-Save
        let currentDoc = await dbAuth.get(docId);

        // Modificar
        currentDoc.status = "ready";
        currentDoc.updatedAt = new Date().toISOString();
        // Opcional: Limpiar QR si aún estuviera por alguna razón
        currentDoc.qrCode = null;
        currentDoc.qrExpiry = null;
        currentDoc.registeredPhoneNumber = currentPhoneNumber;

        // Guardar
        const updateResult = await dbAuth.insert(currentDoc);
        console.log(
          `Estado READY guardado en BD para ${docId}, nuevo rev: ${updateResult.rev}`
        );
        deviceDoc = { ...currentDoc, _rev: updateResult.rev };
      } catch (error) {
        if (error.statusCode === 404) {
          console.error(
            `Error CRÍTICO: Documento ${docId} no encontrado al intentar marcar como READY.`
          );
        } else if (error.statusCode === 409) {
          console.error(
            `CONFLICTO (409) al actualizar estado READY para ${docId}. Reintentar podría ser necesario. Error: ${error.message}`
          );
        } else {
          console.error(
            `Error grave al manejar evento READY y actualizar BD para ${docId}:`,
            error
          );
        }
      }
    });

    client.on("disconnected", async (reason) => {
      console.log(
        `Evento DISCONNECTED recibido para ${docId}. Razón: ${reason}`
      );
      try {
        // Fetch-Modify-Save
        let currentDoc = await dbAuth.get(docId);

        // Modificar
        if (
          currentDoc.status !== "disconnected" ||
          currentDoc.disconnectedReason !== reason
        ) {
          currentDoc.status = "disconnected";
          currentDoc.disconnectedReason = reason;
          currentDoc.updatedAt = new Date().toISOString();
          currentDoc.qrCode = null; // Asegurarse de limpiar QR
          currentDoc.qrExpiry = null;

          // Guardar
          const updateResult = await dbAuth.insert(currentDoc);
          console.log(
            `Estado DISCONNECTED guardado en BD para ${docId}, nuevo rev: ${updateResult.rev}`
          );
          deviceDoc = { ...currentDoc, _rev: updateResult.rev }; // Actualizar estado local si es necesario
        } else {
          console.log(
            `El estado para ${docId} ya era 'disconnected' con la misma razón.`
          );
        }

        // Detener cliente
        // NOTA: Destruir el cliente aquí puede prevenir reconexiones automáticas
        // si la librería las soporta. Decide si quieres destruir o solo actualizar estado.
        // await client.destroy().catch(e => console.error(`Error al destruir cliente ${docId} en disconnect: ${e.message}`));
      } catch (error) {
        if (error.statusCode === 404) {
          console.error(
            `Error: Documento ${docId} no encontrado al intentar marcar como DISCONNECTED.`
          );
        } else if (error.statusCode === 409) {
          console.error(
            `CONFLICTO (409) al actualizar estado DISCONNECTED para ${docId}. Error: ${error.message}`
          );
        } else {
          console.error(
            `Error grave al manejar evento DISCONNECTED y actualizar BD para ${docId}:`,
            error
          );
        }
      }
      // Opcional: eliminar la sesión guardada (descomentar si es necesario)
      // try {
      //     const sessionPath = path.resolve(__dirname, `../whatsapp_sessions/session-${sessionFolderName}`);
      //     await fs.rm(sessionPath, { recursive: true, force: true });
      //     console.log(`Carpeta de sesión eliminada para ${sessionFolderName}`);
      // } catch (rmErr) {
      //     if (rmErr.code !== 'ENOENT') { // Ignorar si no existe
      //         console.warn(`No se pudo eliminar la carpeta de sesión para ${sessionFolderName}: ${rmErr.message}`);
      //     }
      // }
    });

    // --- Fin Manejo de Eventos ---

    // Si el documento era nuevo (status 'initializing'), guardarlo ahora antes de initialize
    if (deviceDoc && deviceDoc.status === "initializing" && !deviceDoc._rev) {
      try {
        const insertResult = await dbAuth.insert(deviceDoc);
        deviceDoc._rev = insertResult.rev; // Guardar el primer rev
        console.log(
          `Documento inicial ${docId} insertado con rev ${deviceDoc._rev}`
        );
      } catch (initialInsertErr) {
        console.error(
          `Error CRÍTICO al insertar documento inicial ${docId}:`,
          initialInsertErr
        );
        // Si falla la inserción inicial, los listeners no funcionarán correctamente
        await client.destroy().catch(() => {}); // Intentar limpiar cliente
        return res
          .status(500)
          .json({ error: "Error interno al registrar el dispositivo." });
      }
    }

    // Inicializar el cliente (esto dispara los eventos QR, auth, etc.)
    await client.initialize();

    // Esperar un poco para que el evento QR se procese y actualice deviceDoc
    // Esta espera es un poco heurística, el estado real lo manejan los eventos.
    // Podríamos basarnos en el estado guardado en la BD.
    let attempts = 0;
    const maxAttempts = 15; // Esperar hasta 7.5 segundos
    while (
      deviceDoc &&
      !deviceDoc.qrCode &&
      deviceDoc.status !== "authenticated" &&
      deviceDoc.status !== "ready" &&
      attempts < maxAttempts
    ) {
      console.log(
        `Esperando QR o estado autenticado para ${docId}... (Intento ${attempts + 1}) Status actual: ${deviceDoc.status}`
      );
      await new Promise((resolve) => setTimeout(resolve, 500));
      attempts++;
      // Refrescar el estado desde la BD para asegurarnos
      try {
        const refreshedDoc = await dbAuth.get(docId);
        deviceDoc = refreshedDoc; // Actualizar estado local con el de la BD
      } catch (refreshErr) {
        if (refreshErr.statusCode !== 404) {
          console.error(
            `Error al refrescar estado de ${docId} durante espera:`,
            refreshErr
          );
        }
        // Si es 404, significa que algo raro pasó, el doc debería existir.
      }
    }

    if (
      attempts >= maxAttempts &&
      !deviceDoc.qrCode &&
      deviceDoc.status !== "authenticated" &&
      deviceDoc.status !== "ready"
    ) {
      console.warn(`Timeout esperando QR o autenticación para ${docId}`);
      // No necesariamente un error, podría estar tardando mucho
    }

    // Devolver el QR si existe y no está autenticado/listo
    // O un mensaje si ya está listo/autenticado
    const finalStatus = deviceDoc?.status;
    const isAuthenticated =
      finalStatus === "authenticated" || finalStatus === "ready";

    console.log(
      `Respondiendo para ${docId}. Status final: ${finalStatus}, Autenticado: ${isAuthenticated}`
    );

    res.json({
      qr: !isAuthenticated ? deviceDoc?.qrCode : null, // Solo devolver QR si no está auth/ready
      authenticated: isAuthenticated,
      status: finalStatus, // Devolver el estado actual
    });
  } catch (error) {
    console.error(
      `Error general en createWhatsappTokenController para ${userId}/${deviceId}:`,
      error
    );
    // Asegurarse de no dejar clientes zombie si hubo un error temprano
    // if (client && typeof client.destroy === 'function') {
    //     client.destroy().catch(e => console.error(`Error al destruir cliente en catch general: ${e.message}`));
    // }
    return res
      .status(500)
      .json({ error: `Error al iniciar la sesión: ${error.message}` });
  }
};

/**
 * Controlador para obtener todos los dispositivos de un usuario
 */
const getUserDevicesController = async (req, res) => {
  const { userId } = req.params;

  const id = userId.split("_").pop();

  console.log("esto es id para getUserDevices", id);

  if (!id) {
    return res
      .status(400)
      .json({ error: "Se requiere ID de usuario.", success: false });
  }

  try {
    // Conectar a la base de datos de autenticación del usuario
    const dbAuth = await connectDB(`db_${id}_auth`);

    // Obtener todos los documentos de tipo WhatsApp para el usuario
    const result = await dbAuth.find({
      selector: {
        userId: id,
        type: "WhatsApp",
      },
    });

    // Transformar resultados para la respuesta
    const devicesList = result.docs.map((device) => ({
      deviceId: device.deviceId,
      status: device.status,
      lastUpdated: device.updatedAt,
      authenticated:
        device.status === "authenticated" || device.status === "ready",
      lastAuthenticated: device.lastAuthenticated, // Añadir cuándo fue la última vez autenticado
      disconnectedReason: device.disconnectedReason, // Añadir razón de desconexión si existe
      id: device._id,
      type: device.type,
      userId: device.userId,
    }));

    res.json({ id, devices: devicesList, success: true });
  } catch (error) {
    console.error(`Error al obtener dispositivos para ${id}:`, error);
    // Podría ser un error 404 si la BD no existe (usuario sin dispositivos/nuevo)
    if (error.statusCode === 404) {
      return res.json({ id, devices: [] }); // Devolver lista vacía si la BD no existe
    }
    return res.status(500).json({ error: "Error al obtener dispositivos." });
  }
};

/**
 * Controlador para desconectar un dispositivo
 * Modificado para usar Fetch-Modify-Save
 */
const disconnectDeviceController = async (req, res) => {
  const { userId, deviceId } = req.params;

  if (!userId || !deviceId) {
    return res
      .status(400)
      .json({ error: "Se requieren ID de usuario y dispositivo." });
  }

  const docId = `whatsapp_${userId}_${deviceId}`;
  const sessionFolderName = `${userId}_${deviceId}`.replace(
    /[^a-zA-Z0-9_-]/g,
    "_"
  ); // Nombre de carpeta seguro

  try {
    const dbAuth = await connectDB(`db_${userId}_auth`);

    // Fetch-Modify-Save
    let currentDoc;
    try {
      currentDoc = await dbAuth.get(docId);
    } catch (getErr) {
      if (getErr.statusCode === 404) {
        return res.status(404).json({ error: "Dispositivo no encontrado." });
      }
      throw getErr; // Relanzar otros errores
    }

    // Modificar (solo si no está ya desconectado)
    if (currentDoc.status !== "disconnected") {
      currentDoc.status = "disconnected";
      currentDoc.updatedAt = new Date().toISOString();
      currentDoc.disconnectedReason = "manual_disconnect";
      currentDoc.qrCode = null; // Limpiar QR por si acaso
      currentDoc.qrExpiry = null;

      // Guardar
      await dbAuth.insert(currentDoc);
      console.log(
        `Dispositivo ${docId} marcado como desconectado manualmente en BD.`
      );
    } else {
      console.log(`Dispositivo ${docId} ya estaba desconectado.`);
    }

    // Eliminar la sesión guardada independientemente del estado en BD
    try {
      const sessionPath = path.resolve(
        __dirname,
        `../whatsapp_sessions/session-${sessionFolderName}`
      );
      await fs.rm(sessionPath, { recursive: true, force: true });
      console.log(`Carpeta de sesión eliminada para ${sessionFolderName}`);
    } catch (rmErr) {
      if (rmErr.code !== "ENOENT") {
        // Ignorar si no existe
        console.warn(
          `No se pudo eliminar la carpeta de sesión para ${sessionFolderName}: ${rmErr.message}`
        );
      }
    }

    res.json({
      success: true,
      message:
        "Dispositivo desconectado correctamente y sesión local eliminada.",
    });
  } catch (error) {
    console.error(`Error al desconectar dispositivo ${docId}:`, error);
    if (error.statusCode === 409) {
      return res.status(409).json({
        error:
          "Conflicto al actualizar el estado del dispositivo, intente nuevamente.",
      });
    }
    return res.status(500).json({ error: "Error al desconectar dispositivo." });
  }
};

/**
 * Controlador para enviar un mensaje de WhatsApp
 * NOTA: Este controlador crea una instancia NUEVA del cliente CADA VEZ.
 * Esto puede ser ineficiente si se envían muchos mensajes seguidos.
 * Considera mantener instancias de cliente activas si el rendimiento es crítico.
 */
const sendWhatsappMessageController = async (req, res) => {
  const { userId, deviceId, phoneNumber, message } = req.body;

  if (!userId || !deviceId || !phoneNumber || !message) {
    return res.status(400).json({
      error:
        "Se requieren ID de usuario, ID de dispositivo, número de teléfono y mensaje.",
    });
  }

  const docId = `whatsapp_${userId}_${deviceId}`;
  const sessionFolderName = `${userId}_${deviceId}`.replace(
    /[^a-zA-Z0-9_-]/g,
    "_"
  ); // Nombre de carpeta seguro

  let client = null; // Mantener referencia para destruir en caso de error

  try {
    const dbAuth = await connectDB(`db_${userId}_auth`);

    // Verificar si el dispositivo está registrado y listo
    let deviceDoc;
    try {
      deviceDoc = await dbAuth.get(docId);
    } catch (getErr) {
      if (getErr.statusCode === 404) {
        return res.status(404).json({ error: "Dispositivo no registrado." });
      }
      throw getErr;
    }

    // Comprobar el estado
    if (deviceDoc.status !== "authenticated" && deviceDoc.status !== "ready") {
      return res.status(400).json({
        error: `El dispositivo no está listo (estado: ${deviceDoc.status}). Requiere autenticación.`,
      });
    }

    // Crear cliente de WhatsApp USANDO la sesión guardada
    client = new Client({
      authStrategy: new LocalAuth({
        clientId: sessionFolderName,
        dataPath: path.resolve(__dirname, "../whatsapp_sessions"),
      }),
      puppeteer: {
        // Opciones de Puppeteer pueden variar según el entorno
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
        // headless: true, // Asegúrate de que corra headless en servidor
        // executablePath: '/usr/bin/google-chrome-stable' // Opcional: especificar path si es necesario
      },
    });

    let ready = false;
    client.once("ready", () => {
      console.log(`Cliente ${docId} listo para enviar mensaje.`);
      ready = true;
    });

    // Manejar desconexión inesperada durante la inicialización/envío
    client.once("disconnected", (reason) => {
      console.error(
        `Cliente ${docId} desconectado INESPERADAMENTE antes de enviar mensaje. Razón: ${reason}`
      );
      // No intentar enviar si se desconecta
    });

    console.log(`Inicializando cliente ${docId} para enviar mensaje...`);
    await client.initialize(); // Esperar a que inicialice y esté listo

    // Esperar un momento corto por el evento 'ready' si initialize() retorna antes
    let waitReadyAttempts = 0;
    while (!ready && waitReadyAttempts < 10) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      waitReadyAttempts++;
    }

    if (!ready) {
      console.error(
        `Cliente ${docId} no llegó a estado 'ready' a tiempo para enviar.`
      );
      await client.destroy().catch(() => {});
      return res.status(503).json({
        error: "El cliente de WhatsApp no pudo prepararse para enviar.",
      });
    }

    // Formatear número de teléfono (añadir @c.us si no está)
    const formattedNumber = phoneNumber.includes("@")
      ? phoneNumber
      : `${phoneNumber.replace(/\D/g, "")}@c.us`;

    console.log(`Enviando mensaje a ${formattedNumber} desde ${docId}`);
    // Enviar mensaje
    const result = await client.sendMessage(formattedNumber, message);

    console.log(`Mensaje enviado con éxito. ID: ${result.id.id}`);

    // Cerrar cliente después de enviar
    await client.destroy();
    client = null; // Limpiar referencia

    res.json({
      success: true,
      messageId: result.id.id,
      ack: result.ack, // Información de Acknowledge (0: pending, 1: sent, 2: received, 3: read, -1: error)
      timestamp: result.timestamp,
    });
  } catch (error) {
    console.error(
      `Error al enviar mensaje desde ${docId} a ${phoneNumber}:`,
      error
    );
    // Intentar destruir el cliente si aún existe
    if (client && typeof client.destroy === "function") {
      await client
        .destroy()
        .catch((e) =>
          console.error(
            `Error al destruir cliente en catch de envío: ${e.message}`
          )
        );
    }
    // Proveer un mensaje de error más específico si es posible
    let errorMessage = "Error al enviar mensaje.";
    if (error.message && error.message.includes("Evaluation failed")) {
      errorMessage =
        "Error interno del navegador al enviar mensaje (Evaluation failed).";
    } else if (error.message && error.message.includes("Session closed")) {
      errorMessage = "La sesión de WhatsApp se cerró inesperadamente.";
    }
    return res
      .status(500)
      .json({ error: errorMessage, details: error.message });
  }
};

// Exportar controladores envueltos en catchedAsync si se usa para manejo de errores global
module.exports = {
  createWhatsappTokenController: catchedAsync(createWhatsappTokenController),
  getUserDevicesController: catchedAsync(getUserDevicesController),
  disconnectDeviceController: catchedAsync(disconnectDeviceController),
  sendWhatsappMessageController: catchedAsync(sendWhatsappMessageController),
};

// Exportar controladores sin catchedAsync (si prefieres manejar errores localmente)
// module.exports = {
//   createWhatsappTokenController,
//   getUserDevicesController,
//   disconnectDeviceController,
//   sendWhatsappMessageController,
// };
