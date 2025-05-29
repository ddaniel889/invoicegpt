const axios = require("axios");
const { connectDB } = require("./utils");

const getFormattedDate = () => {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}${mm}${yyyy}`;
};

const syncNewsController = async (req, res) => {
  console.log("🔄 Sincronizando noticias...");

  const API_KEY = "728d826a-45f9-4cec-9d11-c7c12bdb231c";
  const API_URL = `https://newsapi.ai/api/v1/article/getArticles?lang=spa&sortBy=date&resultType=articles&articlesCount=5&page=1&apiKey=${API_KEY}`;


  const dbName = `db_${getFormattedDate()}_notices`;

  try {
    const db = await connectDB(dbName);

    const response = await axios.get(API_URL);
    const articles = response.data?.articles?.results || [];

    console.log("📄 Artículos encontrados:", articles.length);

    if (!articles.length) {
      return res.status(204).json({ message: "No se encontraron artículos." });
    }

    const inserted = await Promise.all(
      articles.map((article, i) => {
        const doc = {
          _id: `news_${i}_${Date.now()}`,
          type: "news",
          title: article.title?.slice(0, 100) || "Sin título",
          description: article.body?.slice(0, 300) || article.summary?.slice(0, 300) || "",
          source: article.source?.title || "newsapi.ai",
          publishedAt: article.dateTime || article.publishedAt || new Date().toISOString(),
          url: article.url,
          image: article.image || "",
          language: article.lang || "es"
        };
        return db.insert(doc);
      })
    );

    res.status(200).json({
      success: true,
      message: "Noticias sincronizadas y almacenadas correctamente",
      count: inserted.length,
      db: dbName
    });

  } catch (error) {
    console.error("❌ Error:", error?.response?.data || error.message);
    res.status(500).json({ error: "Error al sincronizar noticias" });
  }
};

module.exports = {
  syncNewsController
};
