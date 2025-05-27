const { connectDB } = require("./utils");

const getAllNewsController = async (req, res) => {
  try {
    const db = await connectDB("db_news"); // crea la DB si no existe
    const response = await db.list({ include_docs: true });

    const news = response.rows.map(row => row.doc);

    return res.status(200).json({
      success: true,
      message: "Noticias obtenidas correctamente",
      data: news,
    });
  } catch (error) {
    console.error("Error en getAllNewsController:", error);
    return res.status(500).json({
      success: false,
      message: "Error al obtener noticias",
    });
  }
};

module.exports = {
  getAllNewsController
};
