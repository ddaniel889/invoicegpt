const axios = require("axios");
const { connectDB } = require("./utils");

const getNews = async (req, res) => {
  const { date,category, langCode } = req.query;
  const dbName = `db_${date}_notices`;
  const db = await connectDB(dbName);

  try {
    const response = await db.find({
      selector: {
        language: langCode,
        category:category
      }, 
      limit : 1000
    });

    const allNews = response.docs || [];
   allNews.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

    return res.status(200).json({
      success: true,
      message: "Noticias obtenidas correctamente",
      allNews,
      count: allNews.length,
    });
  } catch (err) {
    console.error("❌ Error al leer noticias:", err.message);
    return res.status(500).json({ 
      success: false,
      error: "Error al leer noticias de la base de datos",
      message: err.message 
    });
  }
};
const getStock = async (req, res) => {
  const dbName = `db_workspaces`;
  let allWorkspace = [];

  try {
    const db = await connectDB(dbName);
    const response = await db.find({ selector: {} });
    allWorkspace = response.docs || [];

    const allStockPromises = allWorkspace.flatMap(async (workspace) => {
      const workspaceId = workspace._id;
      const tableDbName = `db_${workspaceId}_table`;

      try {
        const tableDb = await connectDB(tableDbName);
        const responseTable = await tableDb.find({ selector: {} });

        return Promise.all(
          responseTable.docs.map(async (productDoc) => {
            const productId = productDoc._id;
            const stockDbName = `db_${workspaceId}_table_${productId}`;

            try {
              const stockDb = await connectDB(stockDbName);
              const mainResponse = await stockDb.find({
                selector: { main: true, type: "assets", accessPermitType: "public"},
                limit: 1
              });

              if (mainResponse.docs.length === 0) {
                return [];
              }
              
             const stockResponse = await stockDb.find({
                selector: { main: { $exists: false } }
              });              
              return stockResponse.docs;

            } catch (error) {
              console.error(`❌ Error accediendo a ${stockDbName}:`, error.message);
              return;
            }
          })
        );
      } catch (error) {
        console.error(`❌ Error accediendo a ${tableDbName}:`, error.message);
        return; 
      }
    });

    const allStockArrays = await Promise.all(allStockPromises);
     const allStockData = allStockArrays.flat(2); 

    return res.status(200).json({
      success: true,
      message: "Datos de stock obtenidos correctamente",
      data: allStockData
    });

  } catch (err) {
    console.error("❌ Error al leer la base principal:", err.message);
    return res.status(500).json({
      success: false,
      message: "Error al leer la base de datos principal",
      data: []
    });
  }
};

const syncNews = async (req, res) => {
  try {
    const { data: newsArray, date } = req.body;

    // ✅ Validar fecha
    if (!date || typeof date !== 'string' || date.length !== 8) {
      return res.status(400).json({
        success: false,
        message: "Fecha inválida. Se espera formato DDMMYYYY.",
      });
    }

    // ✅ Validar que sea array
    if (!Array.isArray(newsArray)) {
      return res.status(400).json({
        success: false,
        message: "El campo 'data' debe ser un array de noticias.",
      });
    }

    const dbName = `db_${date}_notices`;
    const db = await connectDB(dbName);

    if (newsArray.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No se recibieron noticias para guardar",
        count: 0,
        data: [],
        db: dbName
      });
    }

    // ✅ PASO 1: Filtrar y validar noticias
    const validNews = newsArray.filter(item => {
      // ❌ Descartar si no tiene _id o title
      if (!item._id || typeof item._id !== 'string') {
        console.warn(`⚠️ Noticia descartada: _id inválido`, item._id);
        return false;
      }
      if (!item.title || typeof item.title !== 'string' || item.title.trim().length < 5) {
        console.warn(`⚠️ Noticia descartada: título inválido o muy corto`, item.title);
        return false;
      }

      if (!item.language || typeof item.language !== 'string') {
        console.warn(`⚠️ Noticia descartada: language inválido`, item.language);
        return false;
      }

      return true;
    });

    if (validNews.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Ninguna noticia pasó la validación. Revisa la estructura de los datos.",
      });
    }

    // ✅ PASO 2: Verificar existencia en BD (evitar duplicados)
    const existingDocs = await Promise.all(
      validNews.map(async (item) => {
        try {
          const existing = await db.get(item._id);
          return { _id: item._id, exists: true };
        } catch (err) {
          if (err.status === 404) {
            return { _id: item._id, exists: false };
          } else {
            // console.error(`❌ Error verificando existencia de ${item._id}:`, err.message);
            return { _id: item._id, exists: false }; 
          }
        }
      })
    );

    const existingIds = new Set(existingDocs.filter(doc => doc.exists).map(doc => doc._id));
    const newsToInsert = validNews.filter(item => !existingIds.has(item._id));

    if (newsToInsert.length === 0) {
      return res.status(200).json({
        success: true,
        message: "Todas las noticias ya existen en la base de datos.",
        count: 0,
        skipped: validNews.length,
        db: dbName
      });
    }

    // ✅ PASO 3: Preparar documentos para insertar
    const docsToInsert = newsToInsert.map((item) => ({
      _id: item._id,
      type: item.type || "news",
      ...item,
      syncedAt: new Date(),
      syncDate: date,
    }));

    // ✅ PASO 4: Insertar (con manejo de conflictos)
  const insertedResults = await Promise.all(
    docsToInsert.map(async (doc) => {
      try {
        const result = await db.insert(doc, doc._id);
        return result;
      } catch (err) {
        if (err.statusCode === 409) {
          console.warn(`⚠️ Documento ya existe (conflicto): ${doc._id}. Saltando.`);
          return null;
        } else {
          console.error(`❌ Error insertando documento ${doc._id}:`, err.message);
          return null;
        }
      }
    })
  );

    const successfulInserts = insertedResults.filter(r => r !== null);
    const failedCount = docsToInsert.length - successfulInserts.length;

    // if (failedCount > 0) {
    //   console.warn(`⚠️ ${failedCount} documentos no se pudieron insertar.`);
    // }

    res.status(200).json({
      success: true,
      message: "Noticias sincronizadas y almacenadas correctamente",
      count: successfulInserts.length,
      skipped: validNews.length - newsToInsert.length,
      db: dbName,
      failed: failedCount,
      date: date,
    });

  } catch (error) {
    console.error("❌ Error general en syncNews:", error.message);
    res.status(500).json({ 
      success: false,
      error: "Error al sincronizar noticias",
      message: error.message 
    });
  }
};

const checkNewsHour = async (req, res) => { // <-- 'res' es el de Express
  const { date, hour, category, langCode } = req.body;

  if (!date || !hour || !category || !langCode) {
    return res.status(400).json({
      success: false,
      message: "Faltan parámetros: date, hour, category, langCode",
    });
  }

  const dbName = "db_news_hour_registry";
  const db = await connectDB(dbName);

  try {
    // Construir _id compuesto
    const docId = `${date}_${hour}_${category}_${langCode}`;

    try {
      const docFromDB = await db.get(docId); // ✅ ¡NUEVO NOMBRE! No sobrescribe 'res'
      console.log(docFromDB, 'Documento encontrado en CouchDB');

      // Si llegamos aquí, el documento existe
      return res.status(200).json({ // ✅ Ahora 'res' es el de Express
        success: true,
        exists: true,
        message: "Registro de hora encontrado",
      });
    } catch (err) {
      if (err.status === 404) {
        return res.status(200).json({
          success: true,
          exists: false,
          message: "No existe registro para esta hora",
        });
      } else {
        console.error("❌ Error inesperado al obtener documento:", err);
        throw err; // otro error
      }
    }
  } catch (error) {
    console.error("❌ Error en checkNewsHour:", error.message);
    return res.status(500).json({
      success: false,
      message: "Error al verificar registro de hora",
      error: error.message,
    });
  }
};

const recordNewsHour = async (req, res) => {
  const { date, hour, category, langCode } = req.body;

  const dbName = "db_news_hour_registry";
  const db = await connectDB(dbName);

  try {
    // Construir _id único
    const docId = `${date}_${hour}_${category}_${langCode}`;
    const now = new Date();

    const doc = {
      _id: docId,
      date,
      hour: parseInt(hour, 10),
      category,
      langCode,
      recordedAt: now.toISOString(),
    };

    try {
      // Intentar insertar
      const result = await db.insert(doc);
      return res.status(201).json({
        success: true,
        message: "Registro de hora creado",
        docId: result.id,
        rev: result.rev,
      });
    } catch (err) {
      if (err.statusCode === 409) {
        // Ya existe → no es error, es normal
        return res.status(200).json({
          success: true,
          message: "Registro ya existía (conflicto esperado)",
          docId,
        });
      } else {
        throw err;
      }
    }
  } catch (error) {
    console.error("❌ Error en recordNewsHour:", error.message);
    return res.status(500).json({
      success: false,
      message: "Error al registrar hora",
      error: error.message,
    });
  }
};

const Replicate = require('replicate')
const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN, 
});
const autocompleteController = async (req, res) => {
  const { texto } = req.body;

  if (!texto || typeof texto !== 'string') {
    return res.status(400).json({ error: 'Texto requerido' });
  }

  try {

    const output = await replicate.run(
      "naklecha/search-autocomplete:727be041581f8fa1c05ef6b1772f5956a86f9adb31fcad489375c0091c951826",
      {
        input: {
          prompt: texto,
        },
      }
    );

    res.json({
      success: true,
      data: output || '',
    });

  } catch (error) {
    console.error('❌ Error en autocompleteController:', error.message);
    res.status(500).json({
      success: false,
      error: 'Error al generar autocompletado',
    });
  }
};

module.exports = { autocompleteController };

module.exports = {
  syncNews,
  getNews,
  getStock,
  checkNewsHour, 
  recordNewsHour,
  autocompleteController
};


