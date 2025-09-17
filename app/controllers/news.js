const axios = require("axios");
const { connectDB } = require("./utils");


const API_KEY = "728d826a-45f9-4cec-9d11-c7c12bdb231c";
const API_URL = `https://newsapi.ai/api/v1/article/getArticles?lang=spa&sortBy=date&resultType=articles&articlesCount=5&page=1&apiKey=${API_KEY}`;


const getFormattedDate = () => {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}${mm}${yyyy}`;
};

const getNews = async (req, res) => {
  const { category, date } = req.query;
  const dbName = `db_${date}_notices`;
  console.log('getFormattedDate',date)
  const db = await connectDB(dbName);
  try {
    const response = await db.list({ include_docs: true });
    let allNews = response.rows.map(row => row.doc);

    // const { category } = req.query;
    // if (category) {
    //   allNews = allNews.filter(news => 
    //     news.category && news.category.toLowerCase() === category.toLowerCase()
    //   );
    // }
    return res.status(200).json({
      success: true,
      message: "Noticias obtenidas correctamente",
      allNews
    });
  } catch (err) {
    console.error("❌ Error al leer noticias:", err.message);
    return res.status(500).json({ error: "Error al leer noticias de la base de datos" });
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
                console.log(`⚠️ ${stockDbName}: No se encontró documento principal (main: true). Saltando stock.`);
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





const categories = [
  "Lionel Messi",
  "Pelota de Futbol",
  "Bebidas alcoholicas",
  "Noticias",
  "Finanzas",
  "Tecnología",
  "Política",
  "Iphone",
  "Classico",
  "Madrid",
  "Leo Messi"
];




const syncNews = async (req, res) => {
  try {
    const { data: newsArray, date } = req.body;

    if (!date || typeof date !== 'string' || date.length !== 8) {
      return res.status(400).json({
        success: false,
        message: "Fecha inválida. Se espera formato DDMMYYYY.",
      });
    }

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

    const docsToInsert = newsArray.map((item) => ({
      _id: item._id,
      type: item.type || "news",
      ...item,
      syncedAt: new Date(),
      syncDate: date,
    }));

    const insertedResults = await Promise.all(
      docsToInsert.map(doc =>
        db.insert(doc).catch(err => {
          console.error(`❌ Error insertando documento ${doc._id}:`, err.message);
          return null;
        })
      )
    );

    const successfulInserts = insertedResults.filter(r => r !== null);
    const failedCount = docsToInsert.length - successfulInserts.length;

    if (failedCount > 0) {
      console.warn(`⚠️ ${failedCount} documentos no se pudieron insertar.`);
    }

    res.status(200).json({
      success: true,
      message: "Noticias sincronizadas y almacenadas correctamente",
      count: successfulInserts.length,
      db: dbName,
      failed: failedCount,
      date: date, // Devuelve la fecha para confirmación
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

module.exports = {
  syncNews,
  getNews,
  getStock
};



