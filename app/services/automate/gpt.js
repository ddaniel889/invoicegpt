const { default: axios } = require("axios");
const sharp = require('sharp');

const { processImageSections, processProductsSection } = require("./pdf");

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

const ini_document = {
  prompt: `**INSTRUCCIONES**
    Tu tarea es analizar el contenido del documento proporcionado para extraer información relevante. Debes seguir estas reglas estrictamente:
    
    1. **Identificar el Tipo de Documento**
       - Determina si el documento es una **factura** o un **albarán**. En los casos en los que se encuentre la palabra "factura" en el documento, considera que es una factura. De caso contrario, considera que es un albarán. ESTA PROPIEDAD TIENE QUE TENER UNO DE LOS DOS VALORES OBLIGATORIOS: "factura" o "albarán".
       - Devuelve una propiedad llamada "documentType" con los valores "factura" o "albarán" según corresponda.
    
    2. **Valores Comunes para Ambos Tipos de Documento**
        - **Número de Pedido (numberOrder)**: Busca el número de pedido (puede aparecer como "Número de pedido:", "Pedido:", "Ped: " o variantes similares).
        - *Nota*: Este número no debe confundirse con el número de factura o albarán.
        - Si no encuentras este dato, devuelve "numberOrder": "NOT FOUND".
  
      - **Número de Cliente**: Este dato es confidencial. Siempre devuelve "clientNumber": "PRIVATE".
    
    3. **Reglas Generales**
       - Si no encuentras un valor esperado, asignale "NOT FOUND".
    
    4. **Datos Específicos por Tipo de Documento**
  
      - Extrae los siguientes datos:
      - "documentType": Si es un albaran o factura
      - "invoiceDate": Fecha de la factura
      - "invoiceIssueDate": Fecha de emisión de la factura en formato YYYY-MM-DD.
      - "expirationDateYear": Año de vencimiento de la factura.
      - "expirationDateMonth": Mes de vencimiento de la factura.
      - "expirationDateDay": Día de vencimiento de la factura.
      - "numberDocument": Número de la factura / albaran.
      - "refDocument": Referencia del documento.
      - "companyCif": CIF de la empresa.
      - "taxesRate": Valor de los impuestos e.g 21, es un entero.
      - Totales:
      - "totalAmount": Importe total de la factura.
      - "partialAmount": Importe parcial de la factura.
      - "discountAmount": Descuento aplicado en la factura.
      - "taxesAmount": Importe de los impuestos.
    
    5. **Formato de Respuesta Ejemplo**
  
    {
      "documentType": "factura",
      "invoiceDate": "DD/MM/YYYY",
      "numberDocument": "404302292",
      "clientCif": "B12345678",
      "companyCif": "12345678B",
      ...
    }
    
    Consideraciones Finales:
    Intentar buscar clientAddress, clientCity, clientProvince, clientZip, companyAddress, companyCity, companyProvince, companyZip. (Los del cliente suelen estar en la parte inferior del documento, mientras que los de la empresa en la parte superior).
    Convierte TODOS los numeros a numeros con 2 decimales, por mas que sea entero. Eliminar tipo de moneda y simbolo. (2,000.24€ -> 2000.24, 20€ -> 20.00)
    Evita confusiones entre el número de pedido, número de factura, y número de albarán.
    No incluyas datos confidenciales, como el número de cliente, más allá de lo especificado.
    `,
  agents: [],
};

const documentGPT = async ({
  token,
  image,
  items,
  imageSize = "1536x2048",
}) => {
  // Construir el prompt dinámicamente basado en los items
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
  
      - **Número de Cliente**: Este dato es confidencial. Siempre devuelve "clientNumber": "PRIVATE".
    
    3. **Reglas Generales**
       - Si no encuentras un valor esperado, asignale "NOT FOUND".
    
    4. **Datos Específicos por Tipo de Documento**
  
      - Extrae los siguientes datos:
      ${fields}
    
    5. **Formato de Respuesta**
      Devuelve un objeto JSON con los siguientes campos:
      ${items.map(item => `- "${item.name}": valor encontrado`).join('\n')}
    
    Consideraciones Finales:
    - Convierte TODOS los números a números con 2 decimales, por más que sea entero. Eliminar tipo de moneda y símbolo. (2,000.24€ -> 2000.24, 20€ -> 20.00)
    - Evita confusiones entre el número de pedido, número de factura, y número de albarán.
    - No incluyas datos confidenciales, como el número de cliente, más allá de lo especificado.
    - Para cada campo, asegúrate de seguir el formato especificado en su descripción.
    `;
  };

  const systemPrompt = buildDynamicPrompt(items);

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

    // console.log("result", result)
    const inputTokens = systemPrompt.split(/\s+/).length;
    const outputTokens = result.split(/\s+/).length;
    const totalTokens = inputTokens + outputTokens;

    // $0.150 per 1M input tokens = $0.00000015 per input token
    // $0.600 per 1M output tokens = $0.0000006 per output token
    const pricePerToken = {
      input: 0.00000015,
      output: 0.0000006,
    };

    const totalPriceTokens =
      inputTokens * pricePerToken.input + outputTokens * pricePerToken.output;

    // Baseline: 2048x2048 = 4,194,304 pixels → $0.003825 total
    const [widthStr, heightStr] = imageSize.split("x");
    const imageWidth = parseInt(widthStr, 10);
    const imageHeight = parseInt(heightStr, 10);

    const baselineWidth = 1536;
    const baselineHeight = 2048;
    const baselinePixels = baselineWidth * baselineHeight;
    const baselineCost = 0.003825; // cost for 1536x2048 image

    // Cost per pixel
    const costPerPixel = baselineCost / baselinePixels;

    const pixels = imageWidth * imageHeight;
    const imageCost = pixels * costPerPixel;

    const finalPrice = totalPriceTokens + imageCost;

    let [codeType, cleanedCode] = await extractCodeBlocks(result);

    let parsedResponse;
    try {
      parsedResponse = JSON.parse(cleanedCode);
    } catch (parseError) {
      return { error: 'Failed to parse JSON response', totalTokens, totalPrice: finalPrice };
    }

    if (parsedResponse.error) {
      return {
        error: parsedResponse?.error,
        totalTokens,
        totalPrice: finalPrice,
      };
    }

    return { ...parsedResponse, totalTokens, totalPrice: finalPrice };
  } catch (e) {
    console.error("Error in documentGPT:", e);
    return {
      error: e.message || "An error occurred in documentGPT",
      totalTokens: 0,
      totalPrice: 0,
    };
  }
};



const processItems = (obj, gpt) => {
  let forLines = {};
  function getDateComponent(dateString, opt) {
    const dateParts = dateString.split("/");
    let date;

    if (dateParts.length === 3) {
      const [day, month, year] = dateParts;
      date = new Date(`${year}-${month}-${day}`);
    } else {
      date = new Date(dateString);
    }

    if (isNaN(date)) {
      return "";
    }

    switch (opt) {
      case "day":
        return String(date.getDate());
      case "month":
        return String(date.getMonth() + 1);
      case "year":
        return String(date.getFullYear());
      default:
        return "";
    }
  }

  function replaceRecursive(variableName, innerGpt, gptTotal) {
    let gpt = innerGpt;
    let opt = variableName.split("::")[1];
    let name = variableName.split("::")[0];

    if (!gpt[name] && name === "invoiceDate") {
      gpt = gptTotal;

      if (gpt[name] && typeof gpt[name] === "string") {
        let dateResponse = getDateComponent(gpt[name], opt);
        return dateResponse;
      }
    }

    let updatedGPT = gpt[name];

    let replacementValue = "";

    // Handle number values
    if (typeof updatedGPT === "string") {
      let dateResponse = getDateComponent(updatedGPT, opt);
      return dateResponse;
    }
    if (typeof updatedGPT === "number" && Number.isFinite(updatedGPT)) {
      let operator = opt.charAt(0);
      let value = opt.slice(1);

      if (typeof value === "string" && gpt[value]) {
        value = parseFloat(gpt[value]);
      } else {
        value = parseFloat(value);
      }

      if (operator === "+") {
        replacementValue = (updatedGPT + value).toFixed(3);
      } else if (operator === "-") {
        replacementValue = (updatedGPT - value).toFixed(3);
      } else if (operator === "*" || operator === "x") {
        replacementValue = (updatedGPT * value).toFixed(3);
      } else if (operator === "/" || operator === ":" || operator === "%") {
        replacementValue = (updatedGPT / value).toFixed(3);
      } else {
        console.log("Operador no válido");
      }
    } else if (updatedGPT instanceof Date && !isNaN(updatedGPT.getTime())) {
      const year = updatedGPT.getFullYear();
      const month = updatedGPT.getMonth() + 1;
      const day = updatedGPT.getDate();

      if (opt === "quarter") {
        replacementValue = Math.floor((month - 1) / 3) + 1;
      } else if (opt === "year") {
        replacementValue = year;
      } else if (opt === "month") {
        replacementValue = month;
      } else if (opt === "day") {
        replacementValue = day;
      }
    }

    return replacementValue;
  }

  function searchRecursive(currentObj, parentKey = null, parentData = null) {
    let modifiedObj = { ...currentObj };

    function isNumericKeyedObject(obj) {
      return (
        Object.keys(obj).length > 0 &&
        Object.keys(obj).every((key) => !isNaN(key))
      );
    }

    for (let key in modifiedObj) {
      if (
        modifiedObj[key] &&
        modifiedObj[key]._attributes &&
        modifiedObj[key]._attributes["for-data"]
      ) {
        const variable = modifiedObj[key]._attributes["for-data"];

        if (!forLines[variable]) {
          forLines[variable] = { n: 0 };
        }

        delete modifiedObj[key]._attributes;
        let updatedArray = [];

        if (gpt[variable] && Array.isArray(gpt[variable])) {
          for (let i = 0; i < gpt[variable].length; i++) {
            let clonedItem = JSON.parse(JSON.stringify(modifiedObj[key]));
            clonedItem = searchRecursive(clonedItem, key, variable);

            clonedItem._attributes = { id: i + 1 };
            updatedArray.push(clonedItem);
            forLines[variable].n++;
          }
        }

        modifiedObj[key] = updatedArray;
      } else if (
        typeof modifiedObj[key] === "object" &&
        modifiedObj[key] !== null
      ) {
        if (isNumericKeyedObject(modifiedObj[key])) {
          let updatedArray = [];
          for (let i = 0; i < modifiedObj[key].length; i++) {
            let clonedItem = JSON.parse(JSON.stringify(modifiedObj[key][i]));
            clonedItem = searchRecursive(clonedItem, key, parentData);
            updatedArray.push(clonedItem);
          }

          modifiedObj[key] = updatedArray;
        } else {
          modifiedObj[key] = searchRecursive(modifiedObj[key], key, parentData);
        }
      } else if (
        typeof modifiedObj[key] === "string" &&
        modifiedObj[key].match(/^\%.*\%$/)
      ) {
        let variableName = modifiedObj[key].slice(1, -1);
        let replacementValue = "";
        let valueGPT = gpt;

        if (!gpt[variableName] && parentData && forLines[parentData]) {
          const n = forLines[parentData].n;
          valueGPT = {
            ...gpt[parentData][n],
            n: n + 1,
          };
        }

        replacementValue = valueGPT.hasOwnProperty(variableName)
          ? valueGPT[variableName]
          : "";
        // : 'notfound'

        if (variableName.includes("::")) {
          replacementValue = replaceRecursive(variableName, valueGPT, gpt);
        }
        modifiedObj[key] = replacementValue;
      }
    }

    return modifiedObj;
  }

  return searchRecursive(obj);
};

const getGPTData = async ({ attach, token }) => {
  try {
    const fileBuffer = attach.buffer;
    let imageBuffers = [];

    if (
      attach.mimetype === "application/pdf" ||
      attach.mimeType === "application/pdf"
    ) {
      imageBuffers = await convertPDFToPNG(fileBuffer);
    } else if (attach && (attach.mimetype.startsWith("image/") || attach.mimeType.startsWith("image/"))) {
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


    const [sheetName, items] = await documentTypeGPT(imageBuffers[0].toString("base64"), token);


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

      console.log("attemptResult", attemptResult)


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
    // console.log("mergedResult", mergedResult)
    return {
      ...mergedResult,
      sheetName,
      totalTokens,
      totalPrice,
      attachFromEmail: attach.emailId,
      attachFileName: attach.filename,
    };
  } catch (error) {
    console.log("ERROR ON GETATTACHMENTDATA", error);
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
      categories.push([item.title, item.name, docKey, item.items]);
    });
  });

  return categories;
};

const documentTypeGPT = async (image, token) => {
  const documentTypes = getDocumentTypes();
  const filterDocs = require('../../../src/views/Dashboard/components/Automate/Components/FileInput/selectInfoToProcces/filterDocs.json');

  const systemPrompt = `**INSTRUCCIONES**
  Tu tarea es analizar la imagen proporcionada para determinar qué tipo de documento es. 
  Debes seleccionar UNA SOLA opción de la siguiente lista de documentos disponibles:
  ${documentTypes.map(([title]) => `- ${title}`).join('\n')}
  
  IMPORTANTE:
  1. Solo puedes devolver el name en formato camelCase que corresponde al documento detectado
  2. Si no puedes identificar el documento con certeza, devuelve "404"
  3. No incluyas explicaciones ni texto adicional, solo el name o "404"
  4. Los names disponibles son: ${documentTypes.map(([, name]) => name).join(', ')}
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
    console.log("result document", result);

    // Verificar si el resultado es uno de los names válidos
    const validNames = documentTypes.map(([, name]) => name);
    if (validNames.includes(result)) {
      // Encontrar el documento al que pertenece el item
      const foundItem = documentTypes.find(([, name]) => name === result);
      if (foundItem) {
        const [, itemName, , items] = foundItem;
        // Devolver un array con el name del item y sus items
        return [itemName, items];
      }
    }

    return "404";
  } catch (error) {
    console.error("Error en documentTypeGPT:", error.message);
    return "404";
  }
};






const getGPTImageData = async ({ attach, token }) => {
  try {

    const fileBuffer = attach.buffer;
    let imageBuffers = [];

    if (
      attach.mimetype === "application/pdf" ||
      attach.mimeType === "application/pdf"
    ) {
      imageBuffers = await convertPDFToPNG(fileBuffer);
    } else if (attach && attach.mimetype.startsWith("image/")) {
      imageBuffers.push(fileBuffer);
    }

    // console.log("TOKEN", token);
    let allErrors = [];
    let totalTokens = 0; // Track total tokens consumed
    let totalPrice = 0; // Track total price in USD
    let allResults = []; // Store all results

    for (const [index, imageBuffer] of imageBuffers.entries()) {
      const imageUrl = `data:image/png;base64,${imageBuffer.toString("base64")}`;
      let attempts = 0;
      const maxAttempts = 1;

      while (attempts < maxAttempts) {
        attempts++;

        let attemptResult;

        attemptResult = await filterImageGpt({
          token,
          image: imageUrl
        });

        // console.log("attemptResult", attemptResult);

        totalTokens += attemptResult.totalTokens || 0;
        totalPrice += attemptResult.totalPrice || 0;

        if (attemptResult.error) {
          console.warn(
            `Error on attempt ${attempts} for page ${index + 1}/${imageBuffers?.length}: ${attemptResult.error}`
          );
          continue;
        }

        // Aplanar el array de resultados
        if (Array.isArray(attemptResult.data)) {
          allResults = [...allResults, ...attemptResult.data];
        } else {
          allResults.push(attemptResult.data);
        }
      }
    }

    return {
      data: allResults,
      totalTokens,
      totalPrice,
      attachFromEmail: attach.emailId,
      attachFileName: attach.filename,
    };
  } catch (error) {
    console.log("ERROR ON GETATTACHMENTDATA", error);
    return {
      error: error.message || "An unexpected error occurred",
      totalTokens: 0,
      totalPrice: 0,
    };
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



  let systemPrompt1 = `Tu objetivo es detectar atributos y devolver un bloque de código. 
      
      - **Formato de la Respuesta**:
        Si no encuentras ningún atributo, devuelve {"error": true}.
        Devuelve en formato JSON correcto:
        [{
          "param1": "valor encontrado",
          "param2": "valor encontrado",
          ...
        }]
      `;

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

    // Token pricing
    // $0.150 per 1M input tokens = $0.00000015 per input token
    // $0.600 per 1M output tokens = $0.0000006 per output token
    const pricePerToken = {
      input: 0.00000015,
      output: 0.0000006,
    };

    // Text token-based cost
    const totalPriceTokens =
      inputTokens * pricePerToken.input + outputTokens * pricePerToken.output;

    // Calculate image cost based on size
    // Baseline: 2048x2048 = 4,194,304 pixels → $0.003825 total
    const [widthStr, heightStr] = imageSize.split("x");
    const imageWidth = parseInt(widthStr, 10);
    const imageHeight = parseInt(heightStr, 10);

    const baselineWidth = 1536;
    const baselineHeight = 2048;
    const baselinePixels = baselineWidth * baselineHeight;
    const baselineCost = 0.003825; // cost for 1536x2048 image

    // Cost per pixel
    const costPerPixel = baselineCost / baselinePixels;

    // Calculate the cost for the given image size
    const pixels = imageWidth * imageHeight;
    const imageCost = pixels * costPerPixel;

    // Final price = token text cost + image cost
    const finalPrice = totalPriceTokens + imageCost;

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
        totalPrice: finalPrice,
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
  // getProductsGPT,
  documentGPT,
  processItems,

  getGPTData,
  getGPTImageData,

  filterGpt,
  filterImageGpt
};

//   const extractCodeBlocks = async (fullCode) => {
//     const regexTripleQuotes = /```(\w+)[\s\S]+?```/g;
//     let matchesTripleQuotes = [...fullCode.matchAll(regexTripleQuotes)];

//     if (matchesTripleQuotes.length > 0) {
//       const codeBlock = matchesTripleQuotes[0][0];
//       const codeType = matchesTripleQuotes[0][1].toLowerCase();

//       const cleanedCodeBlock = codeBlock.replace(/```(\w+)/, '').replace(/```$/, '').trim();

//       const cleanedCodeWithoutComments = cleanedCodeBlock.split('\n').filter(line => !line.trim().startsWith('//')).join('\n');

//       return [codeType, cleanedCodeWithoutComments];
//     } else {
//       const regexComments = /^\/\/.*$/gm;
//       const cleanedCodeWithoutComments = fullCode.replace(regexComments, '').trim();

//       return ["plaintext", cleanedCodeWithoutComments];
//     }
//   }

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
