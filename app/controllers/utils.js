const nano = require("nano")("http://admin:1234@127.0.0.1:5984");

const connectDB = async (tableName) => {
  let db;
  try {
    await nano.db.get(tableName);
    db = nano.db.use(tableName);
    return db;
  } catch (error) {
    if (error.statusCode === 404) {
      try {
        await nano.db.create(tableName);
        db = nano.db.use(tableName);
        return db;
      } catch (createError) {
        console.log("Error al crear la base de datos:", createError);
        throw createError;
      }
    } else {
      console.log("Error al obtener información de la base de datos:", error);
      throw error2;
    }
  }
};

const flattenTextNodes = (obj) => {
  if (typeof obj !== 'object' || obj === null) return obj;

  if ((Object.keys(obj).length === 1 && obj._text !== undefined) || obj._attributes?.type ) {
    const value = obj._text;

    if (obj._attributes?.type === 'string') {
      return value;
    } else if (obj._attributes?.type === 'number' || obj._attributes?.type === 'integer') {
      const num = parseInt(value, 10);
      return isNaN(num) ? 0 : num;
    } else if (obj._attributes?.type === 'float') {
      const num = parseFloat(value);
      return isNaN(num) ? 0 : num;
    } else if (obj._attributes?.type === 'logical' || obj._attributes?.type === 'boolean') {
      const num = parseFloat(value);
      return isNaN(num) ? 0 : num;
    } 

    return value;
  }

  const result = Array.isArray(obj) ? [] : {};
  for (const key in obj) {
    const value = flattenTextNodes(obj[key]);
    if (Array.isArray(result)) {
      result.push(value);
    } else {
      // Mantener la propiedad 'lines' sin importar si está vacía
      if (key === 'lines' || typeof value !== 'object' || Object.keys(value).length > 0) {
        result[key] = value;
      }
    }
  }

  return result;
}

module.exports = {
  connectDB,
  flattenTextNodes
};
