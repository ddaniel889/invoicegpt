const { default: axios } = require("axios");
const sharp = require('sharp');

// const { processItems, processImageSections, processProductsSection } = require("./pdf");

const { convertPDFToPNG, mergeResults } = require("./utils");

// - **CIF del Cliente**: Busca y extrae el CIF del cliente siguiendo estas reglas:

// El CIF puede aparecer precedido de etiquetas como "CIF", "C.I.F.", "CF" (o variantes similares). Estas etiquetas pueden estar en mayúsculas, minúsculas o una combinación de ambas.
// Formato esperado:
// Un CIF válido está compuesto de:
// 1 letra inicial (puede ser A, B, C, etc.).
// 8 números consecutivos.
// Pueden estar separados por guiones o espacios (por ejemplo, "A-12345678", "A 12345678").
// Puede incluir el prefijo "ES" antes del valor (por ejemplo, "ES A12345678").
// Validaciones:
// Si el valor encontrado tiene la letra A y los números 58861311, descártalo porque corresponde al vendedor, no al cliente.
// Si encuentras más de un CIF posible, selecciona el primero que cumpla con las reglas anteriores y que no sea del vendedor.
// Respuesta en caso de no encontrar un CIF válido:
// Si no encuentras ningún CIF del cliente, devuelve: {"clientCif": "NOT FOUND"}.
// NIF del Cliente: Busca y extrae el NIF del cliente siguiendo estas reglas:

// - **CIF de la compañia**:
// El CIF puede aparecer precedido de etiquetas como "CIF", "C.I.F." o variantes similares.
// Estas etiquetas pueden estar en mayúsculas, minúsculas o una combinación de ambas.

// Un CIF válido está compuesto de:
// Para ciudadanos españoles con DNI: 8 números consecutivos + 1 letra de control (por ejemplo, "12345678Z").
// Para otros casos: 1 letra inicial + 7 números consecutivos + 1 letra de control (por ejemplo, "X1234567L").
// Los números y letras pueden estar separados por guiones o espacios.
// Validaciones:
// Asegúrate de que el valor encontrado cumple estrictamente con el formato descrito.
// Si encuentras múltiples valores posibles, selecciona el primero que cumpla con las reglas.
// Respuesta en caso de no encontrar un CIF válido:
// Si no encuentras ningún Cif, devuelve: {"companyCif": "NOT FOUND"}.

// - "clientCif": CIF del cliente.
const calculateCost = ({ inputTokens, outputTokens, imageSize }) => {
  // Token pricing constants
  const pricePerToken = {
    input: 0.00000015,  // $0.150 per 1M input tokens
    output: 0.0000006   // $0.600 per 1M output tokens
  };

  // Calculate text token cost
  const textCost = (inputTokens * pricePerToken.input) + (outputTokens * pricePerToken.output);

  // Image size calculation
  const [widthStr, heightStr] = imageSize.split("x");
  const imageWidth = parseInt(widthStr, 10);
  const imageHeight = parseInt(heightStr, 10);

  // Calculate image tokens for high detail mode
  const maxDimension = Math.max(imageWidth, imageHeight);
  const minDimension = Math.min(imageWidth, imageHeight);

  let scaledWidth, scaledHeight;

  // If max dimension is less than 2048, no initial resize needed
  if (maxDimension <= 2048) {
    // Scale down to 768px on shortest side
    const scaleFactor = 768 / minDimension;
    scaledWidth = Math.floor(imageWidth * scaleFactor);
    scaledHeight = Math.floor(imageHeight * scaleFactor);
  } else {
    // If max dimension > 2048, initial resize needed
    const scaleFactor = 2048 / maxDimension;
    const initialWidth = Math.floor(imageWidth * scaleFactor);
    const initialHeight = Math.floor(imageHeight * scaleFactor);

    // Scale down to 768px on shortest side
    const minScaledDimension = Math.min(initialWidth, initialHeight);
    const secondScaleFactor = 768 / minScaledDimension;
    scaledWidth = Math.floor(initialWidth * secondScaleFactor);
    scaledHeight = Math.floor(initialHeight * secondScaleFactor);
  }

  // Calculate number of 512px tiles needed
  const tilesX = Math.ceil(scaledWidth / 512);
  const tilesY = Math.ceil(scaledHeight / 512);
  const totalTiles = tilesX * tilesY;

  // Each tile costs 170 tokens, plus 85 tokens base cost
  const imageTokens = (totalTiles * 170) + 85;

  // Calculate image cost based on tokens
  const imageCost = imageTokens * pricePerToken.input;

  // Calculate total cost
  const totalCost = textCost + imageCost;

  return {
    textCost,
    imageCost,
    totalCost,
    breakdown: {
      inputTokens,
      outputTokens,
      imageTokens,
      imageSize,
      scaledSize: `${scaledWidth}x${scaledHeight}`,
      tiles: `${tilesX}x${tilesY}`,
      pricePerToken
    }
  };
};



const documentGPT = async ({
  token,
  image,
  items = [],
  imageSize = "1536x2048",
}) => {
  //  el prompt dinámicamente basado en los items
  const buildDynamicPrompt = (items) => {
    const fields = items.map(item => {
      return `- "${item.name}": ${item.title}${item.description ? ` - ${item.description}` : ''}`;
    }).join('\n');

    return `**INSTRUCCIONES**
    Tu tarea es analizar el contenido del documento proporcionado para extraer información relevante. Debes seguir estas reglas estrictamente:
    
    1. **Identificar el Tipo de Documento**
       - Determina si el documento es una **factura** o un **albarán**. En los casos en los que se encuentre la palabra "factura" en el documento, considera que es una factura. De caso contrario, considera que es un albarán. ESTA PROPIEDAD TIENE QUE TENER UNO DE LOS DOS VALORES OBLIGATORIOS: "factura" o "albarán".
       - Devuelve una propiedad llamada "documentType" con los valores "factura" o "albarán" según corresponda.
    
    2. **Valores Comunes para Ambos Tipos de Documento**
        - **Número de Pedido (numberOrder)**: Busca el número de pedido (puede aparecer como "Número de pedido:", "Pedido:", "Ped: " o variantes similares).
        - *Nota*: Este número no debe confundirse con el número de factura o albarán.
        - Si no encuentras este dato, devuelve "numberOrder": "NOT FOUND".
      
    3. **Reglas Generales**
       - Si no encuentras un valor esperado, asignale "NOT FOUND".
    
    4. **Datos Específicos por Tipo de Documento**
  
      - Extrae los siguientes datos:
      ${fields}
    
    5. **Formato de Respuesta**
      Devuelve un objeto JSON con los siguientes campos:
      ${items.map(item => `- "${item.value}": valor encontrado`).join('\n')}
    
    Consideraciones Finales:
    - Convierte TODOS los números a números con 2 decimales, por más que sea entero. Eliminar tipo de moneda y símbolo. (2,000.24€ -> 2000.24, 20€ -> 20.00)
    - Evita confusiones entre el número de pedido, número de factura, y número de albarán.
    - No incluyas datos confidenciales, como el número de cliente, más allá de lo especificado.
    - Para cada campo, asegúrate de seguir el formato especificado en su descripción.
    `;
  };

  const systemPrompt = buildDynamicPrompt(items);
  // console.log(`\n systemPrompt ${systemPrompt}`)
  const conversation = [
    {
      role: "user",
      content: [
        {
          type: "image_url",
          image_url: {
            url: image,
            detail: "high",
            size: imageSize,
          },
        },
        {
          type: "text",
          text: systemPrompt,
        },
      ],
    },
  ];

  try {
    const body = {
      model: "gpt-4o-mini",
      temperature: 0.7,
      max_tokens: 12096,
      messages: conversation,
    };

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = response.data.choices[0].message.content;

    // Calculate token usage for text (input + output)
    const inputTokens = systemPrompt.split(/\s+/).length;
    const outputTokens = result.split(/\s+/).length;
    const totalTokens = inputTokens + outputTokens;

    // Calculate total cost using the utility function
    const { totalCost } = calculateCost({
      inputTokens,
      outputTokens,
      imageSize
    });

    let [codeType, cleanedCode] = await extractCodeBlocks(result);

    let parsedResponse;
    try {
      parsedResponse = JSON.parse(cleanedCode);
    } catch (parseError) {
      return { error: 'Failed to parse JSON response', totalTokens, totalPrice: totalCost };
    }

    if (parsedResponse.error) {
      return {
        error: parsedResponse?.error,
        totalTokens,
        totalPrice: totalCost
      };
    }

    return { ...parsedResponse, totalTokens, totalPrice: totalCost };
  } catch (e) {
    console.error("Error in documentGPT:", e);
    return {
      error: e.message || "An error occurred in documentGPT",
      totalTokens: 0,
      totalPrice: 0,
    };
  }
};





const getGPTData = async ({
  attach,
  token,
}) => {
  try {
    const fileBuffer = attach.buffer;
    let imageBuffers = [];

    console.log('\n\nattach', attach)
    if (
      attach.mimetype === "application/pdf" ||
      attach.mimeType === "application/pdf"
    ) {
      imageBuffers = await convertPDFToPNG(fileBuffer);
    } else if (attach && (attach.mimetype?.startsWith("image/") || attach.mimeType?.startsWith("image/"))) {
      // Si es webp, convertirlo a PNG
      if (attach.mimetype === "image/webp" || attach.mimeType === "image/webp") {
        const pngBuffer = await sharp(fileBuffer)
          .png()
          .toBuffer();
        imageBuffers.push(pngBuffer);
      } else {
        imageBuffers.push(fileBuffer);
      }
    }

    // console.log('\n\nimageBuffers', imageBuffers)

    let [sheetName, items] = await documentTypeGPT(imageBuffers[0].toString("base64"), token);

    // return { sheetName, items }
    // console.log(`sheetName ${sheetName}`)
    // console.log(`items ${JSON.stringify(items)}`)
    if (sheetName === "404") {
      return {
        status: 404,
        error: "Document type not found",
        totalTokens: 0,
        totalPrice: 0,
      };
    }


    let totalTokens = 0;
    let totalPrice = 0;
    let allResults = [];

    // let documentType = null


    for (const [index, imageBuffer] of imageBuffers.entries()) {
      const imageUrl = `data:image/png;base64,${imageBuffer.toString("base64")}`;

      let result = {};

      let attemptResult = await documentGPT({
        token,
        image: imageUrl,
        items,
      });

      // console.log("attemptResult", attemptResult)


      totalTokens += attemptResult.totalTokens || 0;
      totalPrice += attemptResult.totalPrice || 0;

      if (attemptResult.error) {
        console.warn(
          `Error for page ${index + 1}/${imageBuffers?.length}: ${attemptResult.error}`
        );
        continue;
      }

      // const keysToExclude = ["totalPrice", "totalTokens"];
      // const remainingKeys = Object.keys(attemptResult).filter(
      //   (key) => !keysToExclude.includes(key)
      // );

      // if (result.documentType && documentType && result.documentType !== documentType) {
      //   documentTypeChanged = true
      // } else if (result.documentType && !documentType) {
      //   documentType = result.documentType
      // }

      allResults.push(attemptResult);
    }

    let mergedResult = mergeResults(allResults);
    console.log("mergedResult", mergedResult)
    return {
      ...mergedResult,
      sheetName,
      totalTokens,
      totalPrice,
      attachFromEmail: attach.emailId,
      attachFileName: attach.filename,
    };
  } catch (error) {
    console.log("\n\nERROR ON GETATTACHMENTDATA", error);
    return {
      error: error.message || "An unexpected error occurred",
      totalTokens: 0,
      totalPrice: 0,
    };
  }
};







const getDocumentTypes = () => {
  const filterDocs = require('../../../src/views/Dashboard/components/Automate/Components/FileInput/selectInfoToProcces/filterDocs.json');
  const categories = [];

  // Iterar sobre cada key del documento
  Object.entries(filterDocs).forEach(([docKey, docValue]) => {
    // Iterar sobre los items de cada documento
    docValue.items.forEach(item => {
      categories.push([item.title, item.value, docKey, item.items]);
    });
  });

  return categories;
};

const documentTypeGPT = async (image, token) => {
  const documentTypes = getDocumentTypes();
  // const filterDocs = require('../../../src/views/Dashboard/components/Automate/Components/FileInput/selectInfoToProcces/filterDocs.json');

  console.log('documentTypes', documentTypes)
  const systemPrompt = `**INSTRUCCIONES**
  Tu tarea es analizar la imagen proporcionada para determinar qué tipo de documento es. 
  Debes seleccionar UNA SOLA opción de la siguiente lista de documentos disponibles:
  ${documentTypes.map(([title]) => `- ${title}`).join('\n')}
  
  IMPORTANTE:
  1. Solo puedes devolver el name en formato camelCase que corresponde al documento detectado
  2. Si no puedes identificar el documento con certeza, devuelve "404"
  3. No incluyas explicaciones ni texto adicional, solo el name o "404"
  4. Los names disponibles son: ${documentTypes.map(([, value]) => value).join(', ')}
  `;

  try {
    const body = {
      model: "gpt-4o-mini",
      temperature: 0.7,
      max_tokens: 5000,
      messages: [{
        role: "user",
        content: [{
          type: "image_url",
          image_url: {
            url: `data:image/png;base64,${image}`,
            detail: "high",
            size: "1536x2048"
          }
        }, {
          type: "text",
          text: systemPrompt
        }]
      }]
    };

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = response.data.choices[0].message.content.trim();

    // Verificar si el resultado es uno de los names válidos
    const validNames = documentTypes.map(([, value]) => value);
    if (validNames.includes(result)) {
      // Encontrar el documento al que pertenece el item
      const foundItem = documentTypes.find(([, value]) => value === result);

      if (foundItem) {
        const [, value, , items] = foundItem;
        // Devolver el título del documento y sus items
        return [value, items];
      }
    }

    return ["404", []];
  } catch (error) {
    console.error("Error en documentTypeGPT:", error.message);
    return ["404", []];
  }
};






const filterGpt = async (prompt, token) => {
  try {
    console.log("prompt", prompt);

    const systemPrompt = `
    Puedes recibir 3 tipos de mensajes: 

    1. Mensajes sobre tipos de documentos
    Si recibes un mensaje que especifica cualquier tipo de documento (ej: "factura de luz", "factura de agua", "certificado medico",  etc.),
    debes entender el tipo de documento y devolver una lista de campos relevantes o variables que se usan para ese tipo de documento.
    El objeto debe tener como pimer atributo el título del mensaje recibido, y luego un array de objetos con los campos relevantes.
    El titulo debe ser el mensaje recibido bien escrito si es que esta mal escrito y con un formato explicativo como por ejemplo: "Campos reelevantes para ...".
    Los objetos del array deben tener los siguientes atributos:
    - title: Nombre del campo relevante (ej: "CIF del cliente")
    - description: Descripción del campo relevante (ej: "CIF del cliente del documento")
    - value: Nombre de la variable en camelCase (ej: "clientCif")
    
    Por ejemplo, para una factura de luz, deberías buscar y devolver un array de json:
    - CIF/NIF del cliente
    - Nombre del cliente
    - Dirección
    - Email
    - Número de contrato
    - Potencia contratada
    - Consumo
    - Periodo de facturación
    - Importes (base, impuestos, total)

    **Formato de la Respuesta**:
    Devuelve en formato JSON correcto:
    { title:,
    data: [{
      "title", 
      "description",
      "value"
    }, 
    ...
    ]}
   
    

    2. Mensajes sobre variables específicas
    Si recibes un mensaje que solicita buscar variables específicas (ej: "agregar cif", "buscar email"),
    debes devolver información sobre cómo buscar esa variable en el documento.
    
    **Formato de la Respuesta**:
    Devuelve en formato JSON correcto:
    { title: "El mensaje recibido bien escrito si es que esta mal escrito",
    data: [{
      "title": "Búsqueda de CIF",
      "description": "Instrucciones para encontrar el CIF en el documento",
      "value": "nombre de la variable referente a title pero en camelcase"
    }, 
    ...
    ]}

    3. Otros mensajes
    Para cualquier otro tipo de mensaje que no coincida con los anteriores:
    
    **Formato de la Respuesta**:
    Devuelve en formato JSON correcto:
    { title: "El mensaje recibido bien escrito si es que esta mal escrito",
    data:[{
      "title": "not found",
      "description": "Prompt enviado incorrecto",
      "value": "El mensaje no coincide con ningún formato esperado"
    }, 
    ...
    ]}

    **Atributos a detectar**:
    ${prompt}
    `;

    const body = {
      model: "gpt-4o-mini",
      temperature: 0.7,
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: systemPrompt,
        },
      ],
    };

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const titleDescription =
      response.data.choices[0]?.message?.content || "No response";
    const [codeType, codeBlocks] = await extractCodeBlocks(titleDescription);
    const titleDescriptionParsed = JSON.parse(codeBlocks);
    console.log("titleDescriptionParsed", titleDescriptionParsed);
    return titleDescriptionParsed;
  } catch (error) {
    console.error("Error calling OpenAI API:", error);
    return "Error fetching response";
  }
};

const filterImageGpt = async ({
  token,
  image,
}) => {

  let systemPrompt = `Si recibes una imagen de un documento, debes detectar los atributos que se encuentran en el documento.
  Devuelve una lista de campos relevantes o variables que se usan para ese tipo de documento.

  Por ejemplo, para una factura de luz, deberías buscar y devolver un array de json:
  - CIF/NIF del cliente
  - Nombre del cliente
  - Dirección
  - Email

  **Formato de la Respuesta**:
  Devuelve en formato JSON correcto:
 { "title": "el tipo de documento que has detectado y la empresa emisora del mismo, por ejemplo: factura de luz",
  "data":
   [{
    "title": "Campos relevantes para factura de luz",
    "description": "Lista de campos que se deben extraer de una factura de luz",
    "value": "nombre de la variable referente a title pero en camelcase"
  }, 
  ...
  ]}`


  const imageSize = "1536x2048";

  const conversation = [
    {
      role: "user",
      content: [
        {
          type: "image_url",
          image_url: {
            url: image,
            detail: "high",
            size: imageSize,
          },
        },
        {
          type: "text",
          text: systemPrompt,
        },
      ],
    },
  ];

  try {
    const body = {
      model: "gpt-4o-mini",
      // model: "gpt-4",
      temperature: 0.7,
      max_tokens: 12096,
      messages: conversation,
    };

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = response.data.choices[0].message.content;

    console.log("result", result);

    // Calculate token usage for text (input + output)
    const inputTokens = systemPrompt.split(/\s+/).length;
    const outputTokens = result.split(/\s+/).length;
    const totalTokens = inputTokens + outputTokens;

    // Calculate total cost using the utility function
    const { totalCost } = calculateCost({
      inputTokens,
      outputTokens,
      imageSize
    });

    let [codeType, cleanedCode] = await extractCodeBlocks(result);

    let parsedResponse;
    try {
      parsedResponse = JSON.parse(cleanedCode);
    } catch (parseError) {
      // console.error('JSON parse error:', parseError);
      // return { error: 'Failed to parse JSON response', totalTokens, totalPrice: finalPrice };
    }

    if (parsedResponse.error) {
      return {
        error: parsedResponse?.error,
        totalTokens,
        totalPrice: totalCost,
      };
    }
    // console.log("parsedResponse", parsedResponse);
    return { data: parsedResponse, totalTokens, totalPrice: finalPrice };
  } catch (e) {
    console.error("Error in documentGPT:", e);
    return {
      error: e.message || "An error occurred in documentGPT",
      totalTokens: 0,
      totalPrice: 0,
    };
  }
};


module.exports = {
  calculateCost,
  // getProductsGPT,
  documentGPT,
  getGPTData,
  
  filterGpt,
  filterImageGpt
};



async function extractCodeBlocks(fullCode) {
  // Expresión regular para detectar bloques de código con triple comillas invertidas
  const regexTripleQuotes = /```(\w+)[\s\S]+?```/g;
  let matchesTripleQuotes = [...fullCode.matchAll(regexTripleQuotes)];

  // Si encontramos bloques de código con triple comillas invertidas
  if (matchesTripleQuotes.length > 0) {
    const codeBlock = matchesTripleQuotes[0][0];
    const codeType = matchesTripleQuotes[0][1].toLowerCase();

    // Eliminar las triple comillas invertidas del principio y del final
    const cleanedCodeBlock = codeBlock
      .replace(/```(\w+)/, "")
      .replace(/```$/, "")
      .trim();

    // Eliminar líneas que comienzan con "//"
    const cleanedCodeWithoutComments = cleanedCodeBlock
      .split("\n")
      .filter((line) => !line.trim().startsWith("//"))
      .join("\n");

    return [codeType, cleanedCodeWithoutComments];
  } else {
    // Si no se encuentra un bloque de código con triple comillas invertidas
    // Expresión regular para detectar bloques de código en líneas que comienzan con "//"
    const regexComments = /^\/\/.*$/gm;
    const cleanedCodeWithoutComments = fullCode
      .replace(regexComments, "")
      .trim();

    return ["plaintext", cleanedCodeWithoutComments];
  }
}

//   async function extractCodeBlocks(fullCode) {
//     try {
//       const regexTripleQuotes = /```(\w+)[\s\S]*?```/g;
//       let matchesTripleQuotes = [...fullCode.matchAll(regexTripleQuotes)];

//       if (matchesTripleQuotes.length > 0) {
//         const codeBlock = matchesTripleQuotes[0][0];
//         const codeType = matchesTripleQuotes[0][1].toLowerCase();

//         const cleanedCodeBlock = codeBlock
//           .replace(/```(\w+)/, "")
//           .replace(/```$/, "")
//           .trim();

//         const cleanedCodeWithoutComments = cleanedCodeBlock
//           .split("\n")
//           .filter((line) => !line.trim().startsWith("//"))
//           .join("\n");

//         return [codeType, cleanedCodeWithoutComments];
//       } else {
//         const regexComments = /^\/\/.*$/gm;
//         const cleanedCodeWithoutComments = fullCode
//           .replace(regexComments, "")
//           .trim();

//         return ["plaintext", cleanedCodeWithoutComments];
//       }
//     } catch (error) {
//       console.error("Error in extractCodeBlocks:", error);
//       return [
//         "error",
//         { error: error.message || "Error extracting code blocks" },
//       ];
//     }
//   }




