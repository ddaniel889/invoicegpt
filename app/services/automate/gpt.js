const { default: axios } = require("axios");
const sharp = require('sharp');


const { convertPDFToPNG, mergeResults } = require("./utils");

const calculateCost = ({ inputTokens, outputTokens, imageSize }) => {
  const pricePerToken = {
    input: 0.00000015,  
    output: 0.0000006   
  };

  const textCost = (inputTokens * pricePerToken.input) + (outputTokens * pricePerToken.output);

  const [widthStr, heightStr] = imageSize.split("x");
  const imageWidth = parseInt(widthStr, 10);
  const imageHeight = parseInt(heightStr, 10);

  const maxDimension = Math.max(imageWidth, imageHeight);
  const minDimension = Math.min(imageWidth, imageHeight);

  let scaledWidth, scaledHeight;

  if (maxDimension <= 2048) {
    const scaleFactor = 768 / minDimension;
    scaledWidth = Math.floor(imageWidth * scaleFactor);
    scaledHeight = Math.floor(imageHeight * scaleFactor);
  } else {
    const scaleFactor = 2048 / maxDimension;
    const initialWidth = Math.floor(imageWidth * scaleFactor);
    const initialHeight = Math.floor(imageHeight * scaleFactor);

    const minScaledDimension = Math.min(initialWidth, initialHeight);
    const secondScaleFactor = 768 / minScaledDimension;
    scaledWidth = Math.floor(initialWidth * secondScaleFactor);
    scaledHeight = Math.floor(initialHeight * secondScaleFactor);
  }

  const tilesX = Math.ceil(scaledWidth / 512);
  const tilesY = Math.ceil(scaledHeight / 512);
  const totalTiles = tilesX * tilesY;

  const imageTokens = (totalTiles * 170) + 85;

  const imageCost = imageTokens * pricePerToken.input;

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

    const inputTokens = systemPrompt.split(/\s+/).length;
    const outputTokens = result.split(/\s+/).length;
    const totalTokens = inputTokens + outputTokens;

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


const automateGPT = async ({
  token,
  prompt,
}) => {

  console.log('prompt', prompt) 
  console.log('token', token)
 
  let systemPrompt = `Tu tarea es crear una configuración de automatización basada en el prompt del usuario. Debes generar un objeto JSON completo con todos los campos necesarios para configurar una automatización en el sistema.

**INSTRUCCIONES ESPECÍFICAS:**

**Título de la Automatización** (inputValue): 
- "inputValue" Genera un título descriptivo basado en el prompt del usuario "Automatización para procesar facturas de Gmail".

**Email de destino**:
- "filesArrayEmails": ["destinatario@email.com"], es un array []

**Palabras Clave del Asunto**:
- "filesArrayKeyWords": ["subject"], es un array []

**Palabras Clave del Cuerpo**:
- "bodyArrayKeyWords": Array con palabras clave relevantes al prompt ["factura", "billing", "invoice"]

**Configuración de Exportación**:
- "selectStandardExport" true (siempre true para exportaciones estándar)

**Configuración de Fechas**:
- "date": Una opción de los siguientes valores, Ejemplos:"1 Day", "2 Days", "3 Days", "4 Days", "5 Days", "6 Days", "7 Days", "1 Week"]

**Frecuencia de Acción**:
- "selectedActionFrequency": Array con opciones ["Default", "30 Minutes", "1 Hour", "6 Hours", "12 Hours"]

**Ruta de la carpeta**:
- "folderLocation": ruta de la carpeta donde se guardarán los archivos ["/Users/juan/Desktop/test"]

**Formato de Archivo**:
- "fileFormat": Array con formatos relevantes ["XML", "PDF", "JSON", "CSV"]
  
**Renombrado de Archivos**:
- "renameFile": "nombre_archivo_automatico"

**Configuración de Notas**:
- "noteEnabled": true/false
- "noteText": "Texto de la nota personalizada"
  
**Nombre de la Automatización**:
- "automateName": "Nombre descriptivo de la automatización"
  
**Configuración de Outlook**:
- "mailBoxOutlook": true/false según el tipo de automatización
- "outlookBody": "Mensaje personalizado para Outlook"
- "outlookSubject": "Asunto del email de Outlook"
- "outlookTo": ["destinatario@email.com"], es un array []

**Configuración de Gmail**:
- "mailBoxGmail": true/false según el tipo de automatización
- "gmailBody": "Mensaje personalizado para Gmail"
- "gmailSubject": "Asunto del email de Gmail"
- "gmailTo": ["destinatario@email.com"], es un array []

**Errroes**:
- "notificateErrors": true/false según el tipo de automatización

**phoneListNotificate**:
- "phoneListNotificate": ["+34666666666"], es un array []
- "whatsAppMessage": "whatsapp00458<div><br></div>"





**PROMPT DEL USUARIO:**
${prompt}


**FORMATO DE RESPUESTA:**
Devuelve ÚNICAMENTE un objeto JSON válido con todos los campos mencionados, adaptados al contexto del prompt del usuario. No incluyas explicaciones adicionales, solo el JSON.`;


  const conversation0 = [
    {
      role: "user",
      content: [
        {
          type: "text",
          text: systemPrompt,
        },
      ],
    },
  ];



  systemPrompt = `**Filtros y Condiciones**:
- "labels": Es un array de etiquetas que contiene información sobre las variables que va a filtrar []
  - "labels[].name": Titulo de la etiqueta
  **Parametros de la etiqueta aquí viene un array de variables, "conditionCurrency" es un array []**
    - "labels[].conditionCurrency[].title": "Nombre de la etiqueta"
    - "labels[].conditionCurrency[].value": "Valor en camelcase como variable"
    - "labels[].conditionCurrency[].description": "Descripción de la etiqueta"
  **Condiciones de la etiqueta, son unos prompts que permtien dar operaciones logicas a las variables "conditions" es un array []**
    - "labels[].conditions[].title": "Nombre de la etiqueta"
    - "labels[].conditions[].value": "Nombre de la etiqueta"
    - "labels[].conditions[].description": "Nombre de la etiqueta"
  **Condiciones de la etiqueta, "filters" es un array []**
    - "labels[].filters[]": "SQL para filtrar los emails"`



  const conversation1 = [{
      role: "user",
      content: [
        {
          type: "text",
          text: systemPrompt,
        },
      ],
    }];


  try {
    const response0 = await axios.post( "https://api.openai.com/v1/chat/completions", {
        model: "gpt-4o-mini",
        temperature: 0.7,
        max_tokens: 12096,
        messages: conversation0,
      }, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const response1 = await axios.post( "https://api.openai.com/v1/chat/completions", {
        model: "gpt-4o-mini",
        temperature: 0.7,
        max_tokens: 12096,
        messages: conversation1,
      }, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
  

    // 




  let [codeType0, cleanedCode0] = await extractCodeBlocks(response0.data.choices[0].message.content);
  let [codeType1, cleanedCode1] = await extractCodeBlocks(response1.data.choices[0].message.content);

    let parsedResponse;
    try {
      parsedResponse = {
        ...JSON.parse(cleanedCode0),
        ...JSON.parse(cleanedCode1),
      }
    } catch (parseError) {
      return { error: 'Failed to parse JSON response' };
    }

    if (parsedResponse.error) {
      return {
        error: parsedResponse?.error,
        // totalTokens,
        // totalPrice: totalCost
      };
    }

    return { ...parsedResponse };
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

    if (
      attach.mimetype === "application/pdf" ||
      attach.mimeType === "application/pdf"
    ) {
      imageBuffers = await convertPDFToPNG(fileBuffer);
    } else if (attach && (attach.mimetype?.startsWith("image/") || attach.mimeType?.startsWith("image/"))) {
      if (attach.mimetype === "image/webp" || attach.mimeType === "image/webp") {
        const pngBuffer = await sharp(fileBuffer)
          .png()
          .toBuffer();
        imageBuffers.push(pngBuffer);
      } else {
        imageBuffers.push(fileBuffer);
      }
    }


    let [sheetName, items] = await documentTypeGPT(imageBuffers[0].toString("base64"), token);

     return { sheetName, items }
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


    for (const [index, imageBuffer] of imageBuffers.entries()) {
      const imageUrl = `data:image/png;base64,${imageBuffer.toString("base64")}`;

      let result = {};

      let attemptResult = await documentGPT({
        token,
        image: imageUrl,
        items,
      });


      totalTokens += attemptResult.totalTokens || 0;
      totalPrice += attemptResult.totalPrice || 0;

      if (attemptResult.error) {
        console.warn(
          `Error for page ${index + 1}/${imageBuffers?.length}: ${attemptResult.error}`
        );
        continue;
      }


      allResults.push(attemptResult);
    }

    let mergedResult = mergeResults(allResults);
    return {
      ...mergedResult,
      sheetName,
      totalTokens,
      totalPrice,
      attachFromEmail: attach.emailId,
      attachFileName: attach.filename,
    };
  } catch (error) {
    console.error("\n\nERROR ON GETATTACHMENTDATA", error);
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

  Object.entries(filterDocs).forEach(([docKey, docValue]) => {
    docValue.items.forEach(item => {
      categories.push([item.title, item.value, docKey, item.items]);
    });
  });

  return categories;
};

const documentTypeGPT = async (image, token) => {
  const documentTypes = getDocumentTypes();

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

    const validNames = documentTypes.map(([, value]) => value);
    if (validNames.includes(result)) {
      const foundItem = documentTypes.find(([, value]) => value === result);

      if (foundItem) {
        const [, value, , items] = foundItem;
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


    const inputTokens = systemPrompt.split(/\s+/).length;
    const outputTokens = result.split(/\s+/).length;
    const totalTokens = inputTokens + outputTokens;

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
    }

    if (parsedResponse.error) {
      return {
        error: parsedResponse?.error,
        totalTokens,
        totalPrice: totalCost,
      };
    }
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
  getGPTData,
  documentGPT,
  automateGPT,
  
  filterGpt,
  filterImageGpt
};



async function extractCodeBlocks(fullCode) {
  const regexTripleQuotes = /```(\w+)[\s\S]+?```/g;
  let matchesTripleQuotes = [...fullCode.matchAll(regexTripleQuotes)];

  if (matchesTripleQuotes.length > 0) {
    const codeBlock = matchesTripleQuotes[0][0];
    const codeType = matchesTripleQuotes[0][1].toLowerCase();

    const cleanedCodeBlock = codeBlock
      .replace(/```(\w+)/, "")
      .replace(/```$/, "")
      .trim();

    const cleanedCodeWithoutComments = cleanedCodeBlock
      .split("\n")
      .filter((line) => !line.trim().startsWith("//"))
      .join("\n");

    return [codeType, cleanedCodeWithoutComments];
  } else {
    const regexComments = /^\/\/.*$/gm;
    const cleanedCodeWithoutComments = fullCode
      .replace(regexComments, "")
      .trim();

    return ["plaintext", cleanedCodeWithoutComments];
  }
}
