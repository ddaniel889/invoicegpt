
const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils");

const { v4: uuidv4 } = require("uuid");


const getAllAssets = async (req, res) => {
  try {
    const { user } = req;
    const { limit = 99999, skip, search } = req.query;
    const { sortAlpha, statusFilter, sortQuantity, sortDate, dateOrder } = req.body;


    const extractedId = user._id.split('_').pop();

    const dbAssets = await connectDB(`db_${extractedId}_assets`);

    // Construir el selector
    let selector = {};

    // Filtro de búsqueda por nombre o descripción (búsqueda por prefijo)

    // 🗓️ Filtro por fecha
    let limitDate = null;
    if (sortDate) {
      limitDate = new Date();
      const now = new Date();
      switch (sortDate) {
        case "1month": limitDate.setMonth(now.getMonth() - 1); break;
        case "3month": limitDate.setMonth(now.getMonth() - 3); break;
        case "6month": limitDate.setMonth(now.getMonth() - 6); break;
        case "1year": limitDate.setFullYear(now.getFullYear() - 1); break;
        default: limitDate = null;
      }

      // if (limitDate) {
      //   selector.$or = [
      //     { createdAt: { $gt: limitDate.toISOString() } },
      //     { updatedAt: { $gt: limitDate.toISOString() } },
      //   ];
      // }
    }

    const orConditions = [];

    if (limitDate) {
      orConditions.push(
        { createdAt: { "$gt": limitDate.toISOString() } },
        { updatedAt: { "$gt": limitDate.toISOString() } }
      );
    }

    if (search) {
      orConditions.push(
        { name: { $regex: `(?i)${search}` } },
        { description: { $regex: `(?i)${search}` } }
        // { name: { "$regex": search, "$options": "i" } },
        // { description: { "$regex": search, "$options": "i" } }
      );
    }

    // Importante: Mango no permite múltiples $or en raíz, así que los combinamos con $and
    if (orConditions.length > 0) {
      selector["$and"] = [
        {
          "$or": orConditions.filter(cond => "createdAt" in cond || "updatedAt" in cond)
        },
        {
          "$or": orConditions.filter(cond => "name" in cond || "description" in cond)
        }
      ];
    }

    // Filtro de estado
    if (statusFilter && statusFilter !== "Todos") {
      selector.status = statusFilter;
    }
    // if (search) {
    //   selector.$or = [
    //     { name: { $regex: `(?i)${search}` } },
    //     { description: { $regex: `(?i)${search}` } }
    //   ];
    // }
    // Obtener los assets con los filtros aplicados
    let assets
    let totalAssets
    if (search || sortDate) {
      totalAssets = await dbAssets.find({
        selector,
        limit: 999999,
      });

      assets = await dbAssets.find({
        selector,
        limit: parseInt(limit),
        skip: parseInt(skip),
      });

    }
    else if (selector.status) {
      totalAssets = await dbAssets.find({
        selector,
        limit: 999999,
      });

      assets = await dbAssets.find({
        selector,
        limit: parseInt(limit),
        skip: parseInt(skip),
      });
    }
    else {
      assets = await dbAssets.find({
        selector,
        limit: parseInt(limit),
        skip: parseInt(skip),
      });
    }

    // if (search && search.trim()) {
    //   const searchLower = search.toLowerCase();
    //   assets.docs = assets.docs.filter(asset =>
    //     asset.name?.toLowerCase().includes(searchLower) || 
    //     asset.description?.toLowerCase().includes(searchLower)
    //   );
    // }


    let filteredAssets = assets.docs;

    // Ordenar alfabéticamente por nombre
    if (sortAlpha) {
      filteredAssets.sort((a, b) => {
        const fieldA = a.name?.toLowerCase() || "";
        const fieldB = b.name?.toLowerCase() || "";

        if (sortAlpha === "A-Z") {
          return fieldA.localeCompare(fieldB); // Ascendente
        } else if (sortAlpha === "Z-A") {
          return fieldB.localeCompare(fieldA); // Descendente
        }
        return 0; // Sin orden si no coincide
      });
    }

    if (dateOrder) {
      filteredAssets.sort((a, b) => {
        const fieldA = a.createdAt?.toLowerCase() || "";
        const fieldB = b.createdAt?.toLowerCase() || "";

        if (dateOrder === "falling") {
          return fieldA.localeCompare(fieldB); // Ascendente
        } else if (dateOrder === "ascendant") {
          return fieldB.localeCompare(fieldA); // Descendente
        }
        return 0; // Sin orden si no coincide
      });
    }

    // Ordenar por cantidad (quantity)
    // Ordenar por cantidad (quantity)
    if (sortQuantity) {
      filteredAssets.sort((a, b) => {
        const valueA = a.quantity || 0;
        const valueB = b.quantity || 0;

        if (sortQuantity === "Menor a Mayor") {
          return valueA - valueB; // Ascendente
        } else if (sortQuantity === "Mayor a Menos") {
          return valueB - valueA; // Descendente
        }
        return 0; // Sin orden si no coincide
      });
    }


    // Obtener el total de registros que cumplen con el filtro
    const total = await dbAssets.find({
      selector: {},
      fields: ['_id'],  // Solo necesitamos los ids para contar el total
      limit: 999999
    });

    // Enviar la respuesta con los activos paginados
    // return res.status(200).send({
    //   success: true,
    //   assets: assets.docs,
    //   total: total.docs.length,  // El total de activos en la base de datos
    //   limit: parseInt(limit),  // El límite de la consulta
    //   skip: parseInt(skip),    // El valor de salto (skip)
    //   pages: Math.ceil(total.docs.length / limit)  // El número de páginas basado en el total de activos y el límite
    // });

    // Aplicar paginación manual después de ordenar
    let localSkip = skip
    let localTotal = total.docs.length
    if (statusFilter === "Todos" || statusFilter === null) {
      if (search) {
        localSkip = 1
        localTotal = totalAssets.docs.length
      }
    }
    else {
      localSkip = 1
      localTotal = totalAssets?.docs?.length || 0
    }

    return res.status(200).send({
      success: true,
      assets: filteredAssets,
      total: localTotal,
      limit: parseInt(limit),
      skip: parseInt(localSkip),
      pages: Math.ceil(total / limit),
    });

  } catch (err) {
    console.error("Error:", err);
    return res.status(500).send("Error on getAllAssets");
  }
};


const getAsset = async (req, res) => {
  try {
    const { assetId } = req.body;
    const user = req.user;


    const id = user._id.split("_").pop();

    const dbAssets = await connectDB(`db_${id}_assets`);

    // Obtener el documento actual
    const asset = await dbAssets.get(assetId);

    return res.status(200).json({ message: 'Asset encontrado', data: asset });
  } catch (err) {
    console.error("Error en getAssetController:", err);
    return res.status(500).send("Error on getAssetController");
  }
};


const updateAsset = async (req, res) => {
  try {
    const { assetId } = req.params;
    const assetData = req.body; // Datos enviados en la petición
    const user = req.user;


    const id = user._id.split("_").pop();

    const dbAssets = await connectDB(`db_${id}_assets`);

    // Obtener el documento actual
    const assetDoc = await dbAssets.get(assetId);

    // Crear el documento actualizado
    const updatedAsset = {
      ...assetDoc, // Mantiene los datos actuales
      ...assetData.assetData,
      _rev: assetDoc._rev,
    };

    // Guardar los cambios en la base de datos
    const response = await dbAssets.insert(updatedAsset);

    return res.status(200).json({ message: 'Contacto actualizado', data: response });
  } catch (err) {
    console.error("Error en updateContactController:", err);
    return res.status(500).send("Error on updateContactController");
  }
};
const setDocIdInAsset = async (req, res) => {
  try {
    const { assetId } = req.params;
    const { docId } = req.body;
    const user = req.user;

    const id = user._id.split("_").pop();

    const dbAssets = await connectDB(`db_${id}_assets`);

    // Obtener el documento actual
    const assetDoc = await dbAssets.get(assetId);

    // Actualizar solo el campo docId
    const updatedAsset = {
      ...assetDoc,
      docId, // se actualiza el campo docId
      _rev: assetDoc._rev,
    };

    // Guardar los cambios en la base de datos
    const response = await dbAssets.insert(updatedAsset);

    return res.status(200).json({ message: 'Asset actualizado con docId', data: response });
  } catch (err) {
    console.error("Error en setDocIdInAsset:", err);
    return res.status(500).send("Error en setDocIdInAsset");
  }
};

const createAsset = async (req, res) => {
  try {
    const assetData = req.body; // Datos enviados en la petición
    const user = req.user;


    const id = user._id.split("_").pop();

    const dbAssets = await connectDB(`db_${id}_assets`);

    // Generar un nuevo ID para el asset, por ejemplo usando un UUID
    const newAssetId = uuidv4();  // Usando uuid para crear un nuevo ID único

    const now = new Date().toISOString();
    // Crear el documento para el nuevo asset
    const newAsset = {
      _id: newAssetId,  // Nuevo ID generado
      ...assetData.assetData,  // Datos recibidos en la petición
      userId: user._id, // Agregar ID de usuario si es necesario
      createdAt: now,
      updatedAt: now
    };

    // Guardar el nuevo documento en la base de datos
    const response = await dbAssets.insert(newAsset);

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

    const dbAssets = await connectDB(`db_${id}_assets`);

    // Obtener los documentos a eliminar
    const assetsToDelete = await Promise.all(
      clientSelected.map(async (assetId) => {
        const assetDoc = await dbAssets.get(assetId);
        return { _id: assetDoc._id, _rev: assetDoc._rev, _deleted: true };
      })
    );

    // Eliminar todos los documentos en una sola operación
    const response = await dbAssets.bulk({ docs: assetsToDelete });

    return res.status(200).json({ message: "Assets eliminados correctamente", data: response });
  } catch (err) {
    console.error("Error en deleteAsset:", err);
    return res.status(500).send("Error al eliminar los assets");
  }
};

const deleteAllAssets = async (req, res) => {

  try {
    const user = req.user;
    const id = user._id.split("_").pop();

    const dbAssets = await connectDB(`db_${id}_assets`);

    // Obtener todos los documentos
    const result = await dbAssets.find({
      selector: {}, // Trae todos los assets
      limit: 9999999,
    });

    if (!result.docs.length) {
      return res.status(200).json({ message: "No hay assets para eliminar" });
    }

    // Preparar los documentos para ser eliminados
    const assetsToDelete = result.docs.map((doc) => ({
      _id: doc._id,
      _rev: doc._rev,
      _deleted: true,
    }));

    // Eliminar todos los documentos
    const response = await dbAssets.bulk({ docs: assetsToDelete });

    return res.status(200).json({
      message: "Todos los assets han sido eliminados correctamente",
      data: response,
    });
  } catch (err) {
    console.error("Error en deleteAllAssets:", err);
    return res.status(500).send("Error eliminando todos los assets");
  }
};

module.exports = {
  getAllAssets: catchedAsync(getAllAssets),
  updateAsset: catchedAsync(updateAsset),
  setDocIdInAsset: catchedAsync(setDocIdInAsset),
  createAsset: catchedAsync(createAsset),
  deleteAsset: catchedAsync(deleteAsset),
  deleteAllAssets: catchedAsync(deleteAllAssets),
  getAsset: catchedAsync(getAsset)
};