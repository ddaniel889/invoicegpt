const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils");
const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  accessKeyId: "SCW8EPCVF1YTQXK0AC7P",
  secretAccessKey: "cd4ea464-15e8-4baf-848d-8db28cd880cf",
  endpoint: "https://s3.fr-par.scw.cloud",
  s3ForcePathStyle: true,
});

const addDoc = async (req, res) => {
  try {
    const { doc } = req.body;
    const user = req.user;
    const id = user._id.split("_").pop();
    const files = req.files;

    const parsedDoc = JSON.parse(doc); 

        const now = new Date().toISOString();
    const docWithDate = {...parsedDoc,createdAt: now, updatedAt: now}

    if (files && files.length > 0 && docWithDate.location) {
      const path = docWithDate.location.endsWith('/') 
  ? docWithDate.location 
  : `${docWithDate.location}/`;

      const bucketName = "factura-gpt";

      const uploadPromises = files.map((file) => {
        const params = {
          Bucket: bucketName,
          Key: `${path}${docWithDate.documentTitle}.pdf`,
          Body: file.buffer,
          ContentType: file.mimetype,
        };

        return s3.upload(params).promise();
      });

      try {
        const results = await Promise.all(uploadPromises);

        // Guardar URLs en el doc
        docWithDate.uploadedFiles = results.map((r) => r.Location);

        // Tomar el ETag del primer archivo subido (sin comillas)
        const ETag = results[0].ETag.replace(/"/g, "");
        // Reemplazar el _id con el ETag
        docWithDate._id = ETag;

      } catch (err) {
        console.error("Error uploading to S3:", err);
        return res.status(500).send("Error uploading file(s) to S3");
      }
    }

    // Guardar el doc en CouchDB
    const db = await connectDB(`db_${id}_docs`);
    const response = await db.insert(docWithDate);

    return res.status(200).json({
      success: true,
      message: "Transacción agregada correctamente",
      data: response,
      etag: docWithDate._id,  // también lo devuelvo explícito
    });
  } catch (error) {
    console.error("Error al agregar la transacción:", error);
    return res.status(500).send("No se pudo agregar la transacción");
  }
};



const getAllDocsByContactController = async (req, res) => {
  try {
    const user = req.user
    const { limit = 99999, skip, search } = req.query;
    const id = user._id.split('_').pop()

    const { contactId ,sortAlpha, statusFilter, sortQuantity, sortDate, dateOrder} = req.body;

    if (!contactId) {
      return res
        .status(400)
        .json({ error: "Se requiere un id de cliente válido" });
    }

    const db = await connectDB(`db_${id}_docs`)
    let selector = {};


// 🗓️ Filtro por fecha
    if (sortDate) {
      const now = new Date();
      let limitDate = new Date();
      switch (sortDate) {
        case "1month": limitDate.setMonth(now.getMonth() - 1); break;
        case "3month": limitDate.setMonth(now.getMonth() - 3); break;
        case "6month": limitDate.setMonth(now.getMonth() - 6); break;
        case "1year": limitDate.setFullYear(now.getFullYear() - 1); break;
        default: limitDate = null;
      }

      if (limitDate) {
        selector.$or = [
          { createdAt: { $gt: limitDate.toISOString() } },
          { updatedAt: { $gt: limitDate.toISOString() } },
        ];
      }
    }

// Solo agregar contactId si no es "allDocs"
if (contactId && contactId !== "allDocs") {
  selector.contactId = contactId;
}

    
    if (search) {
      selector._id = {
        $regex: `(?i)${search}`
      };
    }
    let doc
    let totalDocs = []
    if(search || sortDate){
       totalDocs = await db.find({
        selector,
      })
       doc = await db.find({
        selector,
        limit:parseInt(limit),
        skip: parseInt(skip),
      })
    }
    else if(selector.status){
       totalDocs = await db.find({
        selector,
      })
       doc = await db.find({
        selector,
        limit:parseInt(limit),
        skip: parseInt(skip),
      })
    }
    else{
       doc = await db.find({
        selector,
        limit: parseInt(limit),
        skip: parseInt(skip),
      })
    }
   

    // if (search && search.trim()) {
    //   const searchLower = search.toLowerCase();
    //   doc.docs = doc.docs.filter(doc =>
    //     doc._id?.toLowerCase().includes(searchLower) || 
    //     doc.description?.toLowerCase().includes(searchLower)
    //   );
    // }
    let filteredDocs = doc.docs;

    if(filteredDocs.length == 0) {
      return res.status(200).json({
        success: false,
        docs: []
      });
    }
    if (sortAlpha) {
      filteredDocs.sort((a, b) => {
        const aName = a._id?.toLowerCase() || "";
        const bName = b._id?.toLowerCase() || "";
        return sortAlpha === "A-Z"
          ? aName.localeCompare(bName)
          : bName.localeCompare(aName);
      });
    }

    if (dateOrder) {
      filteredDocs.sort((a, b) => {
        const aDate = a.createdAt?.toLowerCase() || "";
        const bDate = b.createdAt?.toLowerCase() || "";
        return dateOrder === "falling"
          ? aDate.localeCompare(bDate)
          : bDate.localeCompare(aDate);
      });
    }

        

    const total = await db.find({
      selector: {contactId :contactId},
      fields: ['_id']  // Solo necesitamos los ids para contar el total
    });


    let localSkip = skip
    let localTotal = total.docs.length
    if(statusFilter === "Todos" || statusFilter === null){
      if(search){
        if( totalDocs.docs.length) {
          localSkip = 1
          localTotal = totalDocs.docs.length
        }
      }
    }
      else {
        if(statusFilter){
    if( totalDocs.docs.length) {
      localSkip = 1
      localTotal = totalDocs.docs.length
    }}}

    return res.status(200).json({
      success: true,
      skip: localSkip,
      docs: filteredDocs,
      total: localTotal,
    });


    // const allDatabases = await nano.db.list();
    // const processedDbNames = allDatabases.filter((dbName) =>
    //   dbName.includes("_processedemails")
    // );
    // let matchingDocuments = [];
    // const processedEmails = await db.list({
    //   include_docs: true,
    // });
    // const matchingProcessedDocs = processedEmails.rows.filter(
    //   (processedEmailDoc) => idsEmails.includes(processedEmailDoc.doc._id)
    // );
    // matchingDocuments = [...matchingDocuments, ...matchingProcessedDocs];


  } catch (error) {
    console.error("Error en getAllTransactionsByClientController:", error);
    return res.status(500).json({
      success: false,
      error: "Error al obtener las bases de datos",
    });
  }
};

const getDocByIdController = async (req, res) => {
  try {
    const { docId } = req.params;

    // Validación del docId
    if (!docId || typeof docId !== "string") {
      return res
        .status(400)
        .json({ error: "Se requiere un docId válido" });
    }


    try {
      const user = req.user
      const id = user._id.split('_').pop()

      const db_doc = await connectDB(`db_${id}_docs`)
      const db_contact = await connectDB(`db_${id}_contacts`)
      const db_asset = await connectDB(`db_${id}_assets`)

      // let matchingDocuments = [];


      try {
        const dbDoc = await db_doc.find({
          selector: {
            _id: docId
          }
        });

        if(dbDoc.docs.length == 0){
          return res.status(404).send({
            success: false
          })
        }

        const clientId = dbDoc.docs[0].contactId

        const dbContact = await db_contact.find({
          selector: {
            _id: clientId
          }
        })

console.log('dbContact',dbContact)
        // const dbContact = await dbContacts.find({
        //   selector: {
        //     _id: dbDoc.docs[0].contactId
        //   }
        // });

        let contact = {}
        if(dbContact.docs.length !== 0){
          contact = dbContact.docs[0]
        }

        const dbAsset = await db_asset.find({
          selector: {
            docId: docId
          }
        });

        // if (doc) {
        //   matchingDocuments.push({
        //     id: doc._id,
        //     key: doc._id,
        //     value: { rev: doc._rev },
        //     doc, // Incluye el documento completo
        //   });
        // }

        return res.status(200).send({
          success: true,
          doc: dbDoc.docs[0],
          contact: contact,
          assets: dbAsset.docs
        })
      } catch (docError) {
        if (docError.status !== 404) {
          console.error(
            `Error al obtener el documento ${docId} en la base de datos`,
            // docError
          );
        }
      }
      // if (matchingDocuments.length === 0) {

      //   return {
      //     success: false,
      //     message: `No se encontró el documento con ID ${docId}.`,
      //     matchingDocuments,
      //   };
      // }

      // return {
      //   success: true,
      //   matchingDocuments,
      // };

      // if (!matchingDocuments.success) {
      //   return res.status(404).json({
      //     success: false,
      //     message: matchingDocuments,
      //     matchingDocuments: [],
      //   });
      // }


    } catch (error) {
      console.error("Error al obtener la transacción:", error);
      // throw new Error("No se pudo obtener la transacción");
      return res.status(500).send({
        success: false
      })
    }


    // Llamar al servicio para obtener la transacción
    // const result = await getTransactionById(docId);

    // Si la transacción no se encuentra


    // Retornar la transacción encontrada
    // return res.status(200).json({
    //   success: true,
    //   message: "Transacción obtenida correctamente",
    //   matchingDocuments: result.matchingDocuments, // Ahora es un array
    // });
  } catch (error) {
    console.error("Error en getTransactionByIdController:", error);
    return res.status(500).json({
      success: false,
      error: "Error al obtener la transacción",
    });
  }
};

const deleteDocsController = async (req, res) => {
  try {
    let { docsIds } = req.body;
    const user = req.user
    const id = user._id.split('_').pop()

    if (typeof docsIds === "string") {
      docsIds = [docsIds];
    }
    
    try {
      
      const db = await connectDB(`db_${id}_docs`)

      const docsToDelete = await Promise.all(
        docsIds.map(async (docId) => {
          const docDocument = await db.get(docId);
          return { _id: docDocument._id, _rev: docDocument._rev, _deleted: true };
        })
      );
      const response = await db.bulk({ docs: docsToDelete });

      return res.status(200).json({ message: "Assets eliminados correctamente", data: response });
    } catch (error) {
      console.error("Error al procesar las transacciones:", error);
      throw new Error("Falló la eliminación de transacciones.");
    }


  } catch (err) {
    console.error("Error en deleteTransactionController:", err);
    return res
      .status(500)
      .send("Ocurrió un error al intentar eliminar las transacciones.");
  }
};

const deleteAssetFromDocsController = async (req, res) => {
  try {
    const { docId, productRef } = req.body;

 
    // Llamar a la función para eliminar las transacciones
    // const response = await deleteProductFromTransactions({
    //   docId,
    //   productRef,
    // });

    // return res.status(200).json({
    //   message: "Transacciones eliminadas exitosamente.",
    //   data: response,
    // });



    try {

      const user = req.user
      const id = user._id.split('_').pop()

      const db = await connectDB(`db_${id}_docs`)

      try {
        const doc = await db.get(docId);

        // if (
        //   !doc ||
        //   !doc.totalData ||
        //   !Array.isArray(doc.totalData.productList)
        // ) {
        //   continue;
        // }

        const updatedProductList = doc.totalData.productList.filter(
          (product) => product.productRef !== productRef
        );

        // if (updatedProductList.length === doc.totalData.productList.length) {

        //   continue;
        // }

        doc.totalData.productList = updatedProductList;

        await db.insert(doc);
      } catch (docError) {
        console.error(
          `Error al procesar el documento ${docId} en la base de datos ${dbName}:`,
          docError
        );
      }

      // return {
      //   success: true,
      //   message:
      //     "Transacciones procesadas correctamente en las bases de datos seleccionadas.",
      // };


      return res.status(200).json({
        message: "Documento procesado correctamente en la base de datos.",
        data: {
          success: true,
          message:
            "Documento procesado correctamente en la base de datos.",
        }
      });

    } catch (error) {
      console.error("Error al procesar las transacciones:", error);
      throw new Error("Falló la eliminación de transacciones.");
    }


  } catch (err) {
    console.error("Error en deleteTransactionController:", err);
    return res
      .status(500)
      .send("Ocurrió un error al intentar eliminar las transacciones.");
  }
};

// const automateDocsController = async (req, res) => {
//   try {
//     // const { docId } = req.body;

//     if (global.automationJob) {
//       global.automationJob.cancel();
//     }


//     const db = await connectDB('db_accounts');

//     if (true) {

//       // Configurar la paginación
//       const batchSize = 100;
//       let currentPage = 0;
//       let accounts = [];

//       // Obtener todos los documentos con paginación en CouchDB usando Nano
//       try {
//         const result = await db.find({
//           selector: {},
//           limit: batchSize,
//           skip: currentPage * batchSize,
//           fields: ['_id', 'email', 'automations']
//         });


//         accounts = result.docs;
//       } catch (error) {
//         console.error('Error al obtener documentos:', error);
//         throw error;
//       }


//       global.automationJob = schedule.scheduleJob({ rule: '*/10 * * * * *' }, async () => {
//         try {
//           // await automateTransactions();
//           try {
//           } catch (error) {
//             console.error("Error en automateTransactions:", error);
//           }
//         } catch (error) {
//           console.error('Error en la automatización programada:', error);
//         }
//       });
//     }



//     return res.status(200).json({
//       success: true,
//       message: "Automating docs",
//     });
//   } catch (error) {
//     console.error("Error en automateTransactionsController:", error);
//   }
// };




const updateContactId = async (req, res) => {
  try {
    const { docId, contactId } = req.body;
    const user = req.user;
    const id = user._id.split("_").pop();
    if (!docId || !contactId) {
      return res.status(400).json({
        success: false,
        message: "Faltan datos necesarios: docId o contactId",
      });
    }

    const db = await connectDB(`db_${id}_docs`);
    const doc = await db.get(docId); // Obtener documento actual

    const updatedDoc = {
      ...doc,
      contactId,
    };

    const response = await db.insert(updatedDoc); // Actualiza el documento con el nuevo contactId

    return res.status(200).json({
      success: true,
      message: "contactId actualizado correctamente",
      data: response,
    });
  } catch (error) {
    console.error("Error al actualizar el contactId:", error);
    return res.status(500).json({
      success: false,
      message: "No se pudo actualizar el contactId",
      error: error.message,
    });
  }
};

const updateDoc = async (req, res) => {
  try {
    console.log("updateDoc called with body:", req.body);
    const { docId, updates } = req.body;  // Recibe un objeto con múltiples campos
    const user = req.user;
    const id = user._id.split("_").pop();
    
    console.log("updateDoc: docId =", docId);
    console.log("updateDoc: updates =", JSON.stringify(updates));
    console.log("updateDoc: user id =", id);
    
    // Validación de los datos necesarios
    if (!docId || !updates || typeof updates !== 'object' || Object.keys(updates).length === 0) {
      console.log("updateDoc validation failed");
      return res.status(400).json({
        success: false,
        message: "Faltan datos necesarios: docId o updates (objeto con campos a actualizar)",
      });
    }
      // Conectar a la base de datos correspondiente
    const db = await connectDB(`db_${id}_docs`);
    
    // Try to get the document, but handle the case where it doesn't exist
    let doc;    try {
      doc = await db.get(docId); // Obtener documento actual
      console.log(`Successfully retrieved document with ID: ${docId}`);
    } catch (error) {
      // If document doesn't exist, create a new one with the given ID
      if (error.statusCode === 404) {
        doc = { _id: docId };
        console.log(`Document with ID ${docId} not found, creating a new one`);
      } else {
        // For other errors, provide more details and re-throw
        console.error(`Error getting document with ID ${docId}:`, error);
        console.error("Error details:", {
          message: error.message,
          name: error.name,
          code: error.code || 'unknown',
          statusCode: error.statusCode || 'unknown'
        });
        error.message = `Error getting document: ${error.message}`;
        throw error;
      }
    }

    // Iterar sobre las claves del objeto `updates` para verificar si cada campo existe

    // Actualizar los campos dinámicamente
    const updatedDoc = {
      ...doc,
      ...updates,  // Extendemos el documento con los campos que se deben actualizar
    };    // Insertar el documento actualizado
    try {
      console.log(`Attempting to insert/update document with ID: ${docId}`);
      const response = await db.insert(updatedDoc);
      console.log(`Document inserted/updated successfully: ${docId}`);
      
      return res.status(200).json({
        success: true,
        message: "Campos actualizados correctamente",
        data: response,
      });
    } catch (insertError) {
      console.error(`Error inserting/updating document with ID ${docId}:`, insertError);
      console.error("Insert error details:", {
        message: insertError.message,
        name: insertError.name,
        code: insertError.code || 'unknown',
        statusCode: insertError.statusCode || 'unknown'
      });
      throw insertError;
    }} catch (error) {
    console.error("Error al actualizar los campos:", error);
    console.log("Error details:", {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: error.code,
      statusCode: error.statusCode
    });
    return res.status(500).json({
      success: false,
      message: "No se pudo actualizar los campos",
      error: error.message,
    });
  }
};



module.exports = {
  addDoc: catchedAsync(addDoc),
  getDocByIdController: catchedAsync(getDocByIdController),
  getAllDocsByContactController: catchedAsync(getAllDocsByContactController),
  deleteDocsController: catchedAsync(deleteDocsController),
  updateContactId: catchedAsync(updateContactId),
  updateDoc: catchedAsync(updateDoc),
  
  deleteAssetFromDocsController: catchedAsync(deleteAssetFromDocsController),
  // getAllProducts: catchedAsync(getAllProducts),

  // automateDocsController: catchedAsync(automateDocsController),

};
