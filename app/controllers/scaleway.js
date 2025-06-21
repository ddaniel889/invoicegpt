const { catchedAsync } = require("../utils/err");
const { v4: uuidv4 } = require("uuid");
const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  accessKeyId: "SCW8EPCVF1YTQXK0AC7P",
  secretAccessKey: "cd4ea464-15e8-4baf-848d-8db28cd880cf",
  endpoint: "https://s3.fr-par.scw.cloud",
  s3ForcePathStyle: true,
});

// Add these helper functions
const doesFolderExist = async (bucketName, folderKey) => {
  try {
    const params = {
      Bucket: bucketName,
      Prefix: folderKey,
      MaxKeys: 1,
    };
    const response = await s3.listObjectsV2(params).promise();
    return response.Contents.length > 0;
  } catch (error) {
    console.error("Error checking folder existence:", error);
    throw error;
  }
};

const putFolderObject = async (bucketName, folderKey) => {
  try {
    const params = {
      Bucket: bucketName,
      Key: folderKey,
      Body: "",
    };
    await s3.putObject(params).promise();
  } catch (error) {
    console.error("Error creating folder:", error);
    throw error;
  }
};

const getFolderData = async (bucketName, folderKey) => {
  try {
    const params = {
      Bucket: bucketName,
      Prefix: folderKey,
      MaxKeys: 1,
    };
    const response = await s3.listObjectsV2(params).promise();
    if (response.Contents && response.Contents.length > 0) {
      return response.Contents[0];
    }
    return null;
  } catch (error) {
    console.error("Error getting folder data:", error);
    throw error;
  }
};

// Also add this helper function that's used in other controllers
const copyObject = async (bucketName, sourceKey, destinationKey) => {
  try {
    const params = {
      Bucket: bucketName,
      CopySource: `${bucketName}/${sourceKey}`,
      Key: destinationKey,
    };
    await s3.copyObject(params).promise();
  } catch (error) {
    console.error("Error copying object:", error);
    throw error;
  }
};

const deleteObject = async (bucketName, key) => {
  try {
    const params = {
      Bucket: bucketName,
      Key: key,
    };
    await s3.deleteObject(params).promise();
  } catch (error) {
    console.error("Error deleting object:", error);
    throw error;
  }
};

const checkOrCreateUserBucketController = async (req, res) => {
  try {
    const { userId } = req.params;

    // const response = await checkOrCreateUserBucket(userId);
    // return res.status(200).send(response);

    const bucketName = "factura-gpt";
    const userFolder = `${userId}/`;
    const facturasFolder = `${userFolder}facturas/`;
    const recibosFolder = `${userFolder}recibos/`;

    // Función para verificar si una "carpeta" existe
    const folderExists = async (folderKey) => {
      try {
        const params = {
          Bucket: bucketName,
          Prefix: folderKey,
          MaxKeys: 1,
        };
        const data = await s3.listObjectsV2(params).promise();
        return data.Contents.length > 0;
      } catch (error) {
        console.error(
          `Error verificando la existencia de ${folderKey}:`,
          error
        );
        return false;
      }
    };

    // Función para crear una "carpeta"
    const createFolder = async (folderKey) => {
      try {
        const params = {
          Bucket: bucketName,
          Key: folderKey,
          Body: "",
        };
        await s3.putObject(params).promise();
      } catch (error) {
        console.error(`Error creando la carpeta ${folderKey}:`, error);
      }
    };

    // Verificar y crear las carpetas si es necesario
    if (!(await folderExists(userFolder))) {
      await createFolder(userFolder);
    }
    if (!(await folderExists(facturasFolder))) {
      await createFolder(facturasFolder);
    }
    if (!(await folderExists(recibosFolder))) {
      await createFolder(recibosFolder);
    }

    return res.status(200).send("Bucket created successfully");
  } catch (err) {
    console.error("Error in checkOrCreateUserBucketController:", err);
    return res.status(500).send("Error checking for user bucket");
  }
};

const getUserFilesController = async (req, res) => {
  try {
    const { userId } = req.params;

    const bucketName = "factura-gpt";
    const userPrefix = `${userId}/`;

    const params = {
      Bucket: bucketName,
      Prefix: userPrefix,
    };

    try {
      const data = await s3.listObjectsV2(params).promise();
      const userData = data.Contents.filter((item) => item.Key !== userPrefix);

      return res.status(200).send(userData);
    } catch (error) {
      console.error("Error fetching user data:", error);
      throw error;
    }
  } catch (err) {
    console.error("Error in getUserFilesController:", err);
    return res.status(500).send("Error getting user files");
  }
};


const updateNameFileController = async (req, res) => {
  try {
    const { newName, path, oldKey } = req.body;

    const bucket = "factura-gpt";

    
    const newKey = path.includes("FILE-")
  ? `${path}${newName}`
  : path.endsWith("/")
    ? `${path}${newName}`
    : `${path}/${newName}`;



    const encodedCopySource = `${bucket}/${encodeURIComponent(oldKey)}`;



    // Copiar el archivo al nuevo nombre
    await s3
      .copyObject({
        Bucket: bucket,
        CopySource: encodedCopySource,
        Key: newKey,
      })
      .promise();

    // Eliminar el archivo original
    await s3
      .deleteObject({
        Bucket: bucket,
        Key: oldKey,
      })
      .promise();

    return res.status(200).send({
      message: "Archivo renombrado correctamente",
      newKey,
    });
  } catch (err) {
    console.error("Error in updateNameFileController:", err);
    return res.status(500).send("Error renombrando archivo");
  }
};

const createFolderController = async (req, res) => {
  try {
    const { folderPath } = req.body;

    if (!folderPath) {
      return res.status(400).json({
        success: false,
        message: "folderPath is required",
      });
    }

    try {
      const bucketName = "factura-gpt";

      let fullFolderKey = folderPath;
      if (!fullFolderKey.endsWith("/")) {
        fullFolderKey += "/";
      }

      const folderExists = await doesFolderExist(bucketName, fullFolderKey);
      if (!folderExists) {
        await putFolderObject(bucketName, fullFolderKey);

        const newFolderData = await getFolderData(bucketName, fullFolderKey);

        const data = newFolderData ? [newFolderData] : [];
        return res.status(200).send(data);
      } else {
        const existingFolderData = await getFolderData(
          bucketName,
          fullFolderKey
        );

        const data = existingFolderData ? [existingFolderData] : [];
        return res.status(200).send(data);
      }
    } catch (error) {
      console.error("Error in createFolderService:", error);
      throw new Error(error.message);
    }
  } catch (err) {
    console.error("Error in createFolderController:", err);
    return res
      .status(500)
      .json({ success: false, message: "Error creating folder" });
  }
};


const renameFolderController = async (req, res) => {
  try {
    const { userId } = req.params;
    const { oldFolder, newFolder } = req.body;

    const bucket = "factura-gpt";
    const oldPrefix = `${userId}/${oldFolder}/`;
    const newPrefix = `${userId}/${newFolder}/`;

    // 1. Listar todos los objetos bajo el prefijo viejo (paginado)
    let isTruncated = true;
    let continuationToken = null;
    let allObjects = [];

    while (isTruncated) {
      const params = {
        Bucket: bucket,
        Prefix: oldPrefix,
        ContinuationToken: continuationToken,
      };
      const response = await s3.listObjectsV2(params).promise();
      allObjects.push(...response.Contents);
      isTruncated = response.IsTruncated;
      continuationToken = response.NextContinuationToken;
    }

    if (allObjects.length === 0) {
      return res.status(404).json({ message: "No se encontraron archivos en la carpeta original." });
    }

    // 2. Copiar todos los objetos al nuevo prefijo
    await Promise.all(
      allObjects.map(async (object) => {
        const oldKey = object.Key;
        const relativePath = oldKey.slice(oldPrefix.length);
        const newKey = `${newPrefix}${relativePath}`;

        await s3.copyObject({
          Bucket: bucket,
          CopySource: `${bucket}/${oldKey}`,
          Key: newKey,
        }).promise();
      })
    );

    // 3. Eliminar objetos en lotes de 1000
    const deleteInChunks = async (objects) => {
      const chunkSize = 1000;
      for (let i = 0; i < objects.length; i += chunkSize) {
        const chunk = objects.slice(i, i + chunkSize).map((obj) => ({ Key: obj.Key }));
        const deleteParams = {
          Bucket: bucket,
          Delete: {
            Objects: chunk,
          },
        };

        const deleteResponse = await s3.deleteObjects(deleteParams).promise();

        if (deleteResponse.Errors && deleteResponse.Errors.length > 0) {
          console.warn("Errores al eliminar objetos:", deleteResponse.Errors);
          return res.status(500).json({
            message: "Error al eliminar algunos archivos de la carpeta antigua.",
            errors: deleteResponse.Errors,
          });
        }
      }
    };

    await deleteInChunks(allObjects);

    return res.status(200).json({
      message: "Carpeta renombrada correctamente",
      newPrefix,
    });
  } catch (err) {
    console.error("Error renombrando carpeta:", err);
    return res.status(500).send("Error renombrando carpeta");
  }
};


const moveObjectController = async (req, res) => {
  try {
    const { sourceKey, destinationKey, isFolder } = req.body;


    if (!sourceKey || !destinationKey) {
      return res.status(400).json({
        success: false,
        message: "sourceKey and destinationKey are required",
      });
    }

    const bucketName = "factura-gpt";

    if (!destinationKey.endsWith("/")) {
      destinationKey += "/";
    }

    if (!isFolder) {
      const fileName = sourceKey.split("/").pop();
      const newKey = `${destinationKey}${fileName}`;

      await copyObject(bucketName, sourceKey, newKey);
      await deleteObject(bucketName, sourceKey);

      return { success: true, message: "File moved", newKey };
    } else {
      if (!sourceKey.endsWith("/")) {
        sourceKey += "/";
      }

      const folderSegments = sourceKey.split("/").filter(Boolean);
      const folderName = folderSegments[folderSegments.length - 1];

      const targetFolderKey = `${destinationKey}${folderName}/`;
      await putFolderObject(bucketName, targetFolderKey);

      const data = await s3
        .listObjectsV2({
          Bucket: bucketName,
          Prefix: sourceKey,
        })
        .promise();

      if (!data.Contents || data.Contents.length === 0) {
        await deleteObject(bucketName, sourceKey);
        return { success: true, message: "Empty folder moved" };
      }

      const itemsMoved = [];
      for (const obj of data.Contents) {
        const oldKey = obj.Key;
        const relativePath = oldKey.slice(sourceKey.length);

        const newKey = `${targetFolderKey}${relativePath}`;

        if (oldKey === sourceKey) {
          continue;
        }

        await copyObject(bucketName, oldKey, newKey);
        await deleteObject(bucketName, oldKey);

        itemsMoved.push({ oldKey, newKey });
      }

      await deleteObject(bucketName, sourceKey);

      return res.status(200).send({
        success: true,
        message: "Folder moved",
        targetFolderKey,
        itemsMoved,
      });
    }
  } catch (err) {
    console.error("Error in moveObjectController:", err);
    return res
      .status(500)
      .json({ success: false, message: "Error moving object" });
  }
};

const deleteObjectController = async (req, res) => {
  try {
    const { key, isFolder } = req.body;

    if (!key) {
      return res
        .status(400)
        .json({ success: false, message: "key is required" });
    }

    const bucketName = "factura-gpt";

    if (!isFolder) {
      await deleteObject(bucketName, key);
      return { success: true, message: "File deleted", deletedKey: key };
    } else {
      let folderKey = key;
      if (!folderKey.endsWith("/")) {
        folderKey += "/";
      }

      const listParams = {
        Bucket: bucketName,
        Prefix: folderKey,
      };
      const data = await s3.listObjectsV2(listParams).promise();
      if (!data.Contents || data.Contents.length === 0) {
        await deleteObject(bucketName, folderKey);
        return { success: true, message: "Folder was empty or not found" };
      }

      const deletedItems = [];
      for (const obj of data.Contents) {
        await deleteObject(bucketName, obj.Key);
        deletedItems.push(obj.Key);
      }

      return res.status(200).send({
        success: true,
        message: "Folder and all nested objects deleted",
        folderKey,
        deletedItems,
      });
    }
  } catch (err) {
    console.error("Error in deleteObjectController:", err);
    return res
      .status(500)
      .json({ success: false, message: "Error deleting object" });
  }
};

const changeLocation = async (req, res) => {
  // 1. Copiar el objeto a la nueva clave
  const { oldKey, newKey } = req.body;

  await s3
    .copyObject({
      Bucket: "factura-gpt",
      CopySource: `${"factura-gpt"}/${oldKey}`, // tiene que ser "bucket/key"
      Key: newKey,
    })
    .promise();

  // 2. Eliminar el objeto original
  await s3
    .deleteObject({
      Bucket: "factura-gpt",
      Key: oldKey,
    })
    .promise();

  return res.status(200).send({
    success: true,
    message: "files changed location",
  });
};



const uploadUserFileController = async (req, res) => {
  try {
    const { userId } = req.params;
    const { folder } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).send("No file provided");
    }

    // const response = await uploadUserFile(userId, folder, file);

    const path = `${userId}/${folder}/`;

    const bucketName = "factura-gpt";
    const uploadPromises = files.map((file) => {
      const params = {
        Bucket: bucketName,
        Key: `${path}${file.originalname}`,
        Body: file.buffer,
        ContentType: file.mimetype,
      };

      return s3.upload(params).promise();
    });

    try {
      const results = await Promise.all(uploadPromises);
      return results;
    } catch (error) {
      console.error("Error uploading files to Scaleway:", error);
      throw error;
    }

    return res.status(200).send(response);
  } catch (err) {
    console.error("Error in uploadUserFileController:", err);
    return res.status(500).send("Error uploading user file");
  }
};

const uploadFilesController = async (req, res) => {
  try {
    const { path } = req.body;
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).send("No files uploaded.");
    }

    const bucketName = "factura-gpt";
    const uploadPromises = files.map((file) => {
      const params = {
        Bucket: bucketName,
        Key: `${path}${file.originalname}`,
        Body: file.buffer,
        ContentType: file.mimetype,
      };

      return s3.upload(params).promise();
    });

    try {
      const results = await Promise.all(uploadPromises);

      return res.status(200).send(results);
    } catch (error) {
      console.error("Error uploading files to Scaleway:", error);
      throw error;
    }
  } catch (error) {
    console.error("Error in uploadFilesController:", error);
    return res.status(500).send("Error uploading files");
  }
};









const duplicateUserFolderController = async (req, res) => {
  try {
    const { userId } = req.params;
    const { sourceFolder, destinationFolder } = req.body;

    if (!sourceFolder || !destinationFolder) {
      return res.status(400).send("Both source and destination folders are required");
    }

    const bucketName = "factura-gpt";
    const sourcePath = `${userId}/${sourceFolder}`;
    const destinationPath = `${userId}/${destinationFolder}Nuevo`;

    // Paso 1: Listar los objetos en la carpeta original
    const listParams = {
      Bucket: bucketName,
      Prefix: sourcePath,  // Obtiene los archivos que están dentro de esta carpeta
    };

    const data = await s3.listObjectsV2(listParams).promise();

    if (!data.Contents || data.Contents.length === 0) {
      return res.status(404).send("No files found in the source folder");
    }

    // Paso 2: Copiar cada archivo a la nueva carpeta
    const copyPromises = data.Contents.map(async (file) => {
      try {
        // Paso 1: Obtener el archivo desde la carpeta original
        const getObjectParams = {
          Bucket: bucketName,
          Key: file.Key,  // La ruta original del archivo
        };
    
        const fileData = await s3.getObject(getObjectParams).promise();
    
        // Paso 2: Subir el archivo a la nueva carpeta
        const uploadParams = {
          Bucket: bucketName,
          Key: file.Key.replace(sourcePath, destinationPath),  // Cambia el prefijo de la carpeta
          Body: Buffer.from(fileData.Body),  // <-- Así te aseguras que es un nuevo objeto Buffer
          ContentType: fileData.ContentType,  // Tipo de contenido del archivo original
        };
    
        // Usar upload para subir el archivo a la nueva carpeta
        return s3.upload(uploadParams).promise();
      } catch (error) {
        console.error("Error duplicating file:", error);
        throw error;
      }
    });
    
    // await Promise.all(copyPromises);

    // return res.status(200).send("Files duplicated successfully");





    const results = await Promise.all(copyPromises);

    return res.status(200).send(results);
  } catch (err) {
    console.error("Error duplicating folder:", err);
    return res.status(500).send("Error duplicating folder");
  }
};


const duplicateFileController = async (req, res) => {
  try {
    const { userId } = req.params;
    const { sourceKey } = req.body;

    if (!sourceKey) {
      return res.status(400).send("sourceKey is required");
    }

    const bucketName = "factura-gpt";

    // Extraer carpeta base y nombre del archivo
    const parts = sourceKey.split("/");
    const originalFilename = parts.pop(); // nombre del archivo
    const basePath = parts.join("/");     // carpeta del archivo

    // Separar nombre y extensión (si tiene)
    const dotIndex = originalFilename.lastIndexOf('.');
    let baseName = originalFilename;
    let extension = '';

    if (dotIndex > 0 && dotIndex < originalFilename.length - 1) {
      baseName = originalFilename.slice(0, dotIndex);
      extension = originalFilename.slice(dotIndex); // incluye el punto
    }

    // Detectar y reemplazar UUID en nombres que empiecen con FILE-
    if (baseName.startsWith("FILE-")) {
      const afterUuid = baseName.split("_").slice(1).join("_"); // todo después del primer "_"
      const newUuid = uuidv4();
      baseName = `FILE-${newUuid}_${afterUuid}`;
    }

    // Buscar archivos existentes con mismo patrón
    const listParams = {
      Bucket: bucketName,
      Prefix: `${basePath}/${baseName}`,
    };

    const listResult = await s3.listObjectsV2(listParams).promise();

    let maxCopyNumber = 0;
    const extensionEscaped = extension.replace('.', '\\.');
    const copyRegex = new RegExp(`^${baseName} \\((\\d+)\\)${extensionEscaped}$`);

    listResult.Contents.forEach(obj => {
      const filename = obj.Key.split("/").pop();
      const match = filename.match(copyRegex);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxCopyNumber) maxCopyNumber = num;
      }
    });

    const newCopyNumber = maxCopyNumber + 1;
    const newFilename = `${baseName} (${newCopyNumber})${extension}`;
    const destinationKey = `${basePath}/${newFilename}`;

    // Obtener archivo original
    const fileData = await s3.getObject({
      Bucket: bucketName,
      Key: sourceKey,
    }).promise();

    // Subir copia
    const uploadResult = await s3.upload({
      Bucket: bucketName,
      Key: destinationKey,
      Body: fileData.Body,
      ContentType: fileData.ContentType || "application/pdf",
    }).promise();

    return res.status(200).send({
      message: "File duplicated successfully",
      newKey: destinationKey,
      result: uploadResult,
    });
  } catch (err) {
    console.error("Error duplicating file:", err);
    return res.status(500).send("Error duplicating file");
  }
};



module.exports = {
  uploadUserFileController: catchedAsync(uploadUserFileController),
  deleteObjectController: catchedAsync(deleteObjectController),
  moveObjectController: catchedAsync(moveObjectController),
  createFolderController: catchedAsync(createFolderController),
  getUserFilesController: catchedAsync(getUserFilesController),
  checkOrCreateUserBucketController: catchedAsync(
    checkOrCreateUserBucketController
  ),
  uploadFilesController: catchedAsync(uploadFilesController),
  changeLocation: catchedAsync(changeLocation),
  updateNameFileController: catchedAsync(updateNameFileController),
  duplicateUserFolderController: catchedAsync(duplicateUserFolderController),
  duplicateFileController: catchedAsync(duplicateFileController),
  renameFolderController: catchedAsync(renameFolderController),
};
