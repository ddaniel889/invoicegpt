const axios = require("axios");
const sharp = require("sharp"); // npm install sharp
const { syncNews } = require("../controllers/news"); // Importamos tu controlador

// Tu API_KEY y URL base
const API_KEY = "728d826a-45f9-4cec-9d11-c7c12bdb231c";

// Formatear fecha a DDMMYYYY
const getFormattedDate = () => {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}${mm}${yyyy}`;
};

// Convertir DDMMYYYY → YYYY-MM-DD para la API
const convertDDMMYYYYToYYYYMMDD = (dateStr) => {
  const dd = dateStr.slice(0, 2);
  const mm = dateStr.slice(2, 4);
  const yyyy = dateStr.slice(4, 8);
  return `${yyyy}-${mm}-${dd}`;
};

// Descargar imagen como Buffer
const urlToBuffer = async (url) => {
  const response = await axios.get(url, { responseType: "arraybuffer" });
  return Buffer.from(response.data, "binary");
};

// Redimensionar imagen y convertir a base64
const resizeImageBuffer = async (buffer, width, height, quality = 0.7) => {
  try {
    const resizedBuffer = await sharp(buffer)
      .resize(width, height, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: Math.floor(quality * 100) })
      .toBuffer();
    return `data:image/jpeg;base64,${resizedBuffer.toString("base64")}`;
  } catch (error) {
    console.error("❌ Error al redimensionar imagen:", error.message);
    return "";
  }
};

// Función principal: obtiene y sincroniza noticias
const fetchAndSyncNews = async () => {
  try {
    const dateDDMMYYYY = getFormattedDate();
    const dateYYYYMMDD = convertDDMMYYYYToYYYYMMDD(dateDDMMYYYY);

    console.log(`📅 Procesando noticias para: ${dateDDMMYYYY}`);

    // Construir URL de la API
    const url = `https://newsapi.ai/api/v1/article/getArticles?lang=spa&sortBy=date&resultType=articles&articlesCount=50&include=keywords&apiKey=${API_KEY}&dateStart=${dateYYYYMMDD}&dateEnd=${dateYYYYMMDD}`;

    const response = await axios.get(url);
    const articles = response.data?.articles?.results || [];

    if (articles.length === 0) {
      console.warn("🟡 No se encontraron artículos para la fecha actual.");
      return;
    }

    // Procesar artículos
    const processedNews = await Promise.all(
      articles.map(async (article) => {
        let base64Image = "";
        if (article.image) {
          try {
            const imageBuffer = await urlToBuffer(article.image);
            base64Image = await resizeImageBuffer(imageBuffer, 500, 500, 0.7);
          } catch (error) {
            console.error(`❌ Error procesando imagen: ${article.image}`, error.message);
          }
        }

        return {
          _id: article.uri,
          title: article.title?.slice(0, 100) || "Sin título",
          description: article.body?.slice(0, 300) || article.summary?.slice(0, 300) || "",
          source: article.source?.title || "newsapi.ai",
          publishedAt: article.dateTimePub || article.dateTime || new Date().toISOString(),
          url: article.url,
          image: base64Image,
          language: article.lang || "es",
          category: "general", // ⚠️ Puedes personalizar esto
          type: "new",
        };
      })
    );

    // ✅ Usar tu endpoint syncNews para guardar
    // Creamos un "request mock" para llamar a syncNews como si fuera una petición
    const mockReq = {
      body: {
        data: processedNews,
        date: dateDDMMYYYY,
      },
    };

    const mockRes = {
      status: (code) => ({
        json: (data) => {
          if (code >= 400) {
            console.error("❌ Error en syncNews:", data);
          } else {
            console.log(`✅ ${data.count} noticias guardadas en db_${dateDDMMYYYY}_notices`);
          }
        },
      }),
    };

    await syncNews(mockReq, mockRes);

    console.log(`✅ Proceso completado para ${dateDDMMYYYY}`);

  } catch (error) {
    console.error("❌ Error en fetchAndSyncNews:", error.message);
  }
};

module.exports = { fetchAndSyncNews };