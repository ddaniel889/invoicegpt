const nano = require("nano")("http://admin:1234@127.0.0.1:5984");
const { parse, format, isValid } = require("date-fns");
const { es } = require("date-fns/locale");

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
        console.error("Error al crear la base de datos:", createError);
        throw createError;
      }
    } else {
      console.error("Error al obtener información de la base de datos:", error);
    }
  }
};


const flattenTextNodes = (obj) => {
  if (typeof obj !== 'object' || obj === null) return obj;

  if ((Object.keys(obj).length === 1 && obj._text !== undefined) || obj._attributes?.type ) {
    const value = obj._text;

    if (obj._attributes?.type === 'string') {
      return value;
    } else if (obj._attributes?.type === 'cif') {
      return value.replace(/[\s-]/g,'');
    } else if (obj._attributes?.type === 'date') {
      const mask = obj._attributes.mask || 'DD-MM-AAAA';
    
      const date = formatDate(value, mask);
      return date;
    } else if (obj._attributes?.type === 'number' || obj._attributes?.type === 'integer') {
      const num = parseInt(value, 10);
      return isNaN(num) ? 0 : num;
    } else if (obj._attributes?.type === 'float') {
      const num = parseFloat(value.toString().replace(',', '.'));
      return isNaN(num) ? 0 : num;
    } else if (obj._attributes?.type === 'logical' || obj._attributes?.type === 'boolean') {
      const val = value.toLowerCase().trim();
      if (val === 'true' || val === 'yes' || val === '1') {
        return true;
      } else if (val === 'false' || val === 'no' || val === '0') {
        return false;
      }
      return false;
    }

    return value;
  }

  const result = Array.isArray(obj) ? [] : {};
  for (const key in obj) {
    if (key === '_attributes') continue;
    
    const value = flattenTextNodes(obj[key]);
    if (Array.isArray(result)) {
      result.push(value);
    } else {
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

const formatDate = (dateStr, mask) => {
  if (!dateStr || typeof dateStr !== 'string') return dateStr;

  const trimmedDate = dateStr.trim();

  // 1) Intentar con fechas en texto en español ("1 de abril de 2025", "01 Abril 2025", "1 abr 2025", etc.)
  const hasLetters = /[A-Za-zÁÉÍÓÚÜáéíóúüÑñ]/.test(trimmedDate);
  if (hasLetters) {
    const patterns = [
      "d 'de' MMMM 'de' yyyy",
      "d 'de' MMMM yyyy",
      "dd 'de' MMMM 'de' yyyy",
      "dd 'de' MMMM yyyy",
      "d MMMM yyyy",
      "dd MMMM yyyy",
      "d MMM yyyy",
      "dd MMM yyyy"
    ];

    for (const pattern of patterns) {
      const candidate = parse(trimmedDate, pattern, new Date(), { locale: es });
      if (isValid(candidate)) {
        return mask && mask.startsWith('AAAA')
          ? format(candidate, 'yyyy-MM-dd')
          : format(candidate, 'dd-MM-yyyy');
      }
    }
  }

  // 2) Fallback: formatos numéricos con separadores '/' o '-'
  let parts;
  if (trimmedDate.includes('/')) {
    parts = trimmedDate.split('/');
  } else if (trimmedDate.includes('-')) {
    parts = trimmedDate.split('-');
  } else {
    return trimmedDate;
  }

  let yearIndex = parts.findIndex(part => part.length === 4);
  if (yearIndex === -1) yearIndex = 2;

  const otherIndices = [0, 1, 2].filter(i => i !== yearIndex);
  const day = parts[otherIndices[0]].replace(/^0+/, '');
  const month = parts[otherIndices[1]].replace(/^0+/, '');
  const year = parts[yearIndex];

  return mask && mask.startsWith('AAAA')
    ? `${year}-${month}-${day}`
    : `${day}-${month}-${year}`;
};