const axios = require("axios");
const { connectDB } = require("./utils");

const getFormattedDate = () => {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}${mm}${yyyy}`;
};

const getNews = async (req, res) => {
  const dbName = `db_${getFormattedDate()}_notices`;
  let db;

  try {
    // 1. Intentar conectar
    db = await connectDB(dbName);
  } catch (err) {
    // 2. Si falla (no existe), llamar al endpoint de sincronización
    console.log(`⚠️ La base ${dbName} no existe. Sincronizando...`);
    try {
      const syncRes = await axios.get("http://localhost:3006/api/sync-news");
      console.log("✔️ Noticias sincronizadas:", syncRes.data.count);
      db = await connectDB(dbName); // volver a conectar ahora sí debe existir
    } catch (error) {
      console.error("❌ Error al sincronizar noticias:", error.message);
      return res.status(500).json({ error: "No se pudo sincronizar noticias" });
    }
  }

  // 3. Leer todos los documentos con type === "news"
  try {
    const view = await db.list({ include_docs: true });
    const news = view.rows
      .map(row => row.doc)
      .filter(doc => doc.type === "news");

    return res.status(200).json({
      success: true,
      message: "Noticias obtenidas correctamente",
      count: news.length,
      data: news
    });
  } catch (err) {
    console.error("❌ Error al leer noticias:", err.message);
    return res.status(500).json({ error: "Error al leer noticias" });
  }
};

module.exports = {
  getNews
};
