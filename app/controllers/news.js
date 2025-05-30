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

// const getNewsForCategory = async (category) => {
//   try {

//     const categoriesResponse = await axios.post('https://api.openai.com/v1/chat/completions', {
//       model: "gpt-4",
//       messages: [
//         {
//           role: "system",
//           content: "Eres un experto en análisis de tendencias y categorización de noticias. Tu tarea es identificar las 3 categorías más relevantes y usadas de una lista dada, considerando su impacto actual y relevancia en las noticias."
//         },
//         {
//           role: "user",
//           content: `De esta lista de categorías: ${categories.join(', ')}, identifica las 3 más relevantes y usadas actualmente. Considera su impacto en las noticias y tendencias actuales. Responde SOLO con las 3 categorías separadas por comas, sin explicaciones adicionales.`
//         }
//       ],
//       temperature: 0.3,
//       max_tokens: 50
//     }, {
//       headers: {
//         'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
//         'Content-Type': 'application/json'
//       }
//     });

//     const topCategories = categoriesResponse.data.choices[0].message.content
//       .split(',')
//       .map(cat => cat.trim())
//       .filter(cat => cat.length > 0);

//     console.log("🏆 Top 3 categorías identificadas:", topCategories);


//     const response = await axios.get(`https://newsapi.ai/api/v1/article/getArticles`, {
//       params: {
//         lang: 'spa',
//         sortBy: 'date',
//         resultType: 'articles',
//         articlesCount: 5,
//         page: 1,
//         apiKey: API_KEY,
//         keyword: topCategories
//       }
//     });
    
//     console.log('response', response.data?.articles?.results)
//     return response.data?.articles?.results || [];
//   } catch (error) {
//     console.error(`Error getting news for category ${category}:`, error);
//     return [];
//   }
// };

const syncNews = async (req, res) => {
  console.log("🔄 Sincronizando noticias...");

  try {
    const dbName = `db_${getFormattedDate()}_notices`;
    const db = await connectDB(dbName);

    const user_category = [
      "Noticias",
      "Finanzas",
    ];

    // Primero buscar noticias existentes que coincidan con las categorías del usuario
    try {
      const existingNews = await db.find({
        selector: {
          type: { $in: user_category }
        }
      });

      console.log(`📚 Noticias existentes encontradas para categorías del usuario: ${existingNews.docs.length}`);

      // Si ya hay noticias para estas categorías, las retornamos
      if (existingNews.docs.length > 0) {
        return res.status(200).json({
          success: true,
          message: "Noticias encontradas en la base de datos",
          count: existingNews.docs.length,
          data: existingNews.docs,
          db: dbName
        });
      }
    } catch (error) {
      console.log("No se encontraron noticias existentes, procediendo a buscar nuevas");
    }


    const response = await axios.get(`https://newsapi.ai/api/v1/article/getArticles`, {
      params: {
        lang: 'spa',
        sortBy: 'date',
        resultType: 'articles',
        articlesCount: 5,
        apiKey: API_KEY,
        keyword: categories
      }
    });

    console.log('response', response.data?.articles?.results)
    
    const allArticles = response.data?.articles?.results
    
    // Get news for each category
    // for (const category of categories) {
    //   console.log(`📰 Buscando noticias para categoría: ${category}`);
    //   // const articles = await getNewsForCategory(category);
      
    //   // Add category to each article
    //   const articlesWithCategory = articles.map(article => ({
    //     ...article,
    //     category: category
    //   }));
      
    //   allArticles = [...allArticles, ...articlesWithCategory];
    // }

    // console.log(`📄 Total de artículos encontrados: ${allArticles.length}`);

    // if (!allArticles.length) {
    //   return res.status(204).json({ message: "No se encontraron artículos." });
    // }

    const inserted = await Promise.all(
      allArticles.map((article, i) => {
        const doc = {
          type: user_category,
          _id: `news_${i}_${Date.now()}`,
          // type: "news",
          title: article.title?.slice(0, 100) || "Sin título",
          description: article.body?.slice(0, 300) || article.summary?.slice(0, 300) || "",
          source: article.source?.title || "newsapi.ai",
          publishedAt: article.dateTime || article.publishedAt || new Date().toISOString(),
          url: article.url,
          image: article.image || "",
          language: article.lang || "es",
          // category: article.category // Add category to the document
        };
        return db.insert(doc);
      })
    );

    // Filtrar las noticias insertadas por las categorías del usuario
    const userCategoryNews = inserted.filter(doc => user_category.includes(doc.category));

    res.status(200).json({
      success: true,
      message: "Noticias sincronizadas y almacenadas correctamente",
      count: inserted.length,
      userCategoryCount: userCategoryNews.length,
      userCategoryNews: userCategoryNews,
      db: dbName
    });

  } catch (error) {
    console.error("❌ Error:", error?.response?.data || error.message);
    res.status(500).json({ error: "Error al sincronizar noticias" });
  }
};

module.exports = {
  syncNews
};



