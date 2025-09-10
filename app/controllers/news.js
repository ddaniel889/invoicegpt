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
  const dbName = `db_${getFormattedDate()}_notices`;
  const db = await connectDB(dbName);
  try {
    const response = await db.list({ include_docs: true });
    const allNews = response.rows.map(row => row.doc);
    console.log("ALLNEWS",allNews)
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
    const dbName = `db_${getFormattedDate()}_notices`;
    const db = await connectDB(dbName);

    const user_category =  "General";

    const newsArray = req.body;

    // Si el array está vacío
    if (newsArray.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No se recibieron noticias para guardar",
        count: 0,
        data: [],
        db: dbName
      });
    }
    const docsToInsert = newsArray.map((item, index) => {
      return {
        _id: item._id || `news_${Date.now()}_${index}_${Math.floor(Math.random() * 1000)}`,
        type: item.type || "news",
        ...item
      };
    });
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
       docsToInsert,
      db: dbName,
      failed: failedCount
    });

  } catch (error) {
    console.error("❌ Error general en syncNews:", error.message);
    res.status(500).json({ error: "Error al sincronizar noticias" });
  }
};

module.exports = {
  syncNews,
  getNews
};



