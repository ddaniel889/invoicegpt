
const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils");

const { v4: uuidv4 } = require("uuid");
const getAllAssets = async (req, res) => {
  try {
    const { user } = req;  // Obtener el usuario desde la sesión
    const { limit, skip } = req.query;  // Obtener los parámetros de límite y salto (skip) desde la consulta

    console.log("Fetching all assets", limit);
    console.log("Fetching all assets", skip);

    const extractedId = user._id.split('_').pop();  // Obtener el id del usuario
    console.log(`db_${extractedId}_assets`);

    const dbAssets = await connectDB(`db_${extractedId}_assets`);  // Conectar con la base de datos específica

    // Obtener los activos paginados
    const assets = await dbAssets.find({
      selector: {},
      limit: parseInt(limit),  // Usar el límite de la consulta
      skip: parseInt(skip)     // Usar el valor de skip para paginar
    });


    // Obtener el total de registros para la paginación
    const total = await dbAssets.find({
      selector: {},
      fields: ['_id']  // Solo necesitamos los ids para contar el total
    });

    // Enviar la respuesta con los activos paginados
    return res.status(200).send({
      success: true,
      assets: assets.docs,
      total: total.docs.length,  // El total de activos en la base de datos
      limit: parseInt(limit),  // El límite de la consulta
      skip: parseInt(skip),    // El valor de salto (skip)
      pages: Math.ceil(total.docs.length / limit)  // El número de páginas basado en el total de activos y el límite
    });
  } catch (err) {
    console.log("Error:", err);
    return res.status(500).send("Error on getAllAssets");
  }
};

const updateAsset = async (req, res) => {
  try {
    const { assetId } = req.params;
    const assetData = req.body; // Datos enviados en la petición
    const user = req.user;

    console.log('assetId:', assetId);
    console.log(assetData);

    const id = user._id.split("_").pop();
    console.log('id:', id);

    const dbAssets = await connectDB(`db_${id}_assets`);

    // Obtener el documento actual
    const assetDoc = await dbAssets.get(assetId);
    console.log('Documento actual:', assetDoc);

    // Crear el documento actualizado
    const updatedAsset = {
      ...assetDoc, // Mantiene los datos actuales
      ...assetData.assetData,
      _rev: assetDoc._rev,
    };

    // Guardar los cambios en la base de datos
    const response = await dbAssets.insert(updatedAsset);
    console.log('Respuesta de CouchDB:', response);

    return res.status(200).json({ message: 'Contacto actualizado', data: response });
  } catch (err) {
    console.error("Error en updateContactController:", err);
    return res.status(500).send("Error on updateContactController");
  }
};

const createAsset = async (req, res) => {
  try {
    const assetData = req.body; // Datos enviados en la petición
    const user = req.user;

    console.log('Datos recibidos para el nuevo asset:', assetData);

    const id = user._id.split("_").pop();
    console.log('id:', id);

    const dbAssets = await connectDB(`db_${id}_assets`);

    // Generar un nuevo ID para el asset, por ejemplo usando un UUID
    const newAssetId = uuidv4();  // Usando uuid para crear un nuevo ID único

    // Crear el documento para el nuevo asset
    const newAsset = {
      _id: newAssetId,  // Nuevo ID generado
      ...assetData.assetData,  // Datos recibidos en la petición
      userId: user._id, // Agregar ID de usuario si es necesario
    };

    // Guardar el nuevo documento en la base de datos
    const response = await dbAssets.insert(newAsset);
    console.log('Respuesta de CouchDB:', response);

    return res.status(201).json({ message: 'Activo creado exitosamente', data: response });
  } catch (err) {
    console.error("Error en createAsset:", err);
    return res.status(500).send("Error al crear activo");
  }
};
const deleteAsset = async (req, res) => {
  try {
    let { clientSelected } = req.body;
    const user = req.user;

    if (!clientSelected) {
      return res.status(400).json({ message: "clientSelected es requerido" });
    }

    // Si es un string, lo convertimos en un array
    if (typeof clientSelected === "string") {
      clientSelected = [clientSelected];
    }

    if (!Array.isArray(clientSelected)) {
      return res.status(400).json({ message: "clientSelected debe ser un array o un string" });
    }

    const id = user._id.split("_").pop();
    console.log("ID del usuario:", id);

    const dbAssets = await connectDB(`db_${id}_assets`);

    // Obtener los documentos a eliminar
    const assetsToDelete = await Promise.all(
      clientSelected.map(async (assetId) => {
        console.log('assetId',assetId)
        const assetDoc = await dbAssets.get(assetId);
        return { _id: assetDoc._id, _rev: assetDoc._rev, _deleted: true };
      })
    );

    // Eliminar todos los documentos en una sola operación
    const response = await dbAssets.bulk({ docs: assetsToDelete });
    console.log("Respuesta de CouchDB:", response);

    return res.status(200).json({ message: "Assets eliminados correctamente", data: response });
  } catch (err) {
    console.error("Error en deleteAsset:", err);
    return res.status(500).send("Error al eliminar los assets");
  }
};


  module.exports = {
    getAllAssets: catchedAsync(getAllAssets),
    updateAsset: catchedAsync(updateAsset),
    createAsset: catchedAsync(createAsset),
    deleteAsset: catchedAsync(deleteAsset),
 
  };