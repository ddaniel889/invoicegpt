const sharp = require('sharp')
const { default: axios } = require("axios");
const fs = require('fs');
const path = require('path');

// const {
//   // getProductsGPT,
//   documentGPT
// } = require('./gpt')

const {
  extractCodeBlocks
} = require('./utils')



const getProductsGPT = async ({
  token,
  image,
  imageSize = "1536x2048",
  previousData = null,
}) => {

  const {
    calculateCost
  } = require('./gpt')


  let systemPrompt;


  systemPrompt =
    `Extrae únicamente los productos reales ignorando encabezados, títulos o líneas que no contengan información de producto.

Reglas generales:
1. Ignora filas que no sean productos, como aquellas que contienen la palabra "albarán", encabezados de columnas, subtotales, etc.
2. Todas las propiedades deben extraerse con precisión exacta: no omitas ceros, comas, puntos, espacios, cambies el orden de los caracteres, u otros caracteres visibles.
3. Los campos deben respetar el mismo orden de columnas y te filas. Si una referencia (productRef) está en una columna, la siguiente debe estar en la misma columna exacta.
4. Tener en cuenta todos los productos que se encuentren en la imagen, incluso si se repiten.
5. Devuelve solo un array JSON sin texto adicional.
6. El **productAlbaran** debe ser obligatorio que este por encima de la linea que del producto, nunca poner el número de albaran de abajo.

Para cada producto válido, extrae las siguientes propiedades:
json
[
  {
    "productRef": "Referencia del producto o artículo, suele estar a la izquierda en cada linea de productos, no es el número del documento (Ej: '1001621', 'ABC123', 'REF. XXX'). No saltarse ningun carácter, es tu mayor objetivo. ",
    "productDescription": "Descripción detallada del producto, sin incluir la palabra 'albarán'.",
    "productQuantity": "Cantidad (numérica) del producto.",
    "productImportUnit": "Precio unitario en euros. Si no existe, usa '0.00'.",
    "productDiscount": "Porcentaje de descuento (%). Ej: 10.00 = 10%. Esta en la columna 'Dto.', 'DTO' o 'DESCUENTO'. Suele estar después del importe unitario y entre el importe total. Si no existe, usa '0.00'.",
    "productImportTotal": "Importe total final tras aplicar cantidad y descuentos. Si no se encuentra, usar '0.00'.",
    "productAlbaran": "Número de albarán más cercano (de arriba) y anterior (formato 'R-XXXXXXXXXX', 'OBRA XXX', etc). Esta arriba de la linea de productos. Priorizar el número del albarán. Si no se encuentra, dejar como ''.",
    "productRAEE": "Importe de la tasa RAEE, si existe, de lo contrario '0.00'.",
  }
]`



  if (previousData.length > 0) {
    systemPrompt =
      `Obtuve esta informacion en la iteracion anterior: 
    ${JSON.stringify(previousData)}

    REALIZA UNA BUSQUEDA INTENSIVA PARA ASEGURAR DE QUE NO HAYA MAS PRODUCTOS. 
    Mejora la precisión de los campos, si ves inconsistencias.
    Sobre todo que la referencia del articulo sea exacta a la imagen,
    si ves algo cambialo.
    
    ${systemPrompt}
    `
  }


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
      temperature: 0.9,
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

    let [codeType, cleanedCode] = await extractCodeBlocks(result);

    const inputTokens = systemPrompt.split(/\s+/).length;
    const outputTokens = result.split(/\s+/).length;
    const totalTokens = inputTokens + outputTokens;

    const { totalCost } = calculateCost({
      inputTokens,
      outputTokens,
      imageSize,
    });



    return {
      products: cleanedCode,
      tokens: totalTokens,
      price: totalCost,
    };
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


const processImageSections = async (
  imageBuffer,
  token,
  searchCompanyCif = false,
  // searchCif = false,
  // searchNif = false
) => {

  const {
    // getProductsGPT,
    documentGPTTelematel
  } = require('./gpt')

  try {
    // if (!searchCif) {
    //   throw new Error("At least one of searchCif or searchNif must be true.");
    // }

    const image = sharp(imageBuffer);
    const metadata = await image.metadata();

    if (!metadata.width || !metadata.height) {
      throw new Error("Invalid image dimensions.");
    }

    const { width, height } = metadata;

    // console.log("Image dimensions", width, height);
    let sections = [];
    if (searchCompanyCif) {
      sections = [
        {
          name: "Top Company Cif",
          left: 0,
          top:  Math.round(height * 0.10),
          width: Math.round(width),
          height: Math.round(height * 0.40),
        },
      ];
    } else {
      sections = [
        {
          name: "Left Side",
          left: 0,
          top: Math.round(height * 0.2),
          width: Math.round(width * 0.15),
          height: Math.round(height * 0.6),
          rotate: true,
        },
        {
          name: "Bottom",
          left: Math.round(width * 0.1),
          top: Math.round(height * 0.9),
          width: Math.round(width * 0.9),
          height: Math.round(height * 0.1 - 1),
          rotate: false,
        },
        {
          name: "Right Side",
          left: Math.round(width * 0.85 - 1),
          top: Math.round(height * 0.2),
          width: Math.round(width * 0.15),
          height: Math.round(height * 0.6),
          rotate: true,
        },
        {
          name: "Top",
          left: Math.round(width * 0.1),
          top: Math.round(height * 0),
          width: Math.round(width * 0.9),
          height: Math.round(height * 0.2 - 1),
          rotate: false,
        },
      ];
    }

    for (const section of sections) {
      // console.log('search cif', section.name)
      const sectionImage = sharp(imageBuffer);


      const validSection = {
        left: Math.max(0, Math.min(section.left, width)),
        top: Math.max(0, Math.min(section.top, height)),
        width: Math.max(1, Math.min(section.width, width - section.left)),
        height: Math.max(1, Math.min(section.height, height - section.top)),
      };


      if (validSection.width <= 0 || validSection.height <= 0) {
        console.warn(`Skipping invalid section: ${section.name}`);
        continue;
      }

      try {
        let sectionBuffer = await sectionImage.extract(validSection).toBuffer();
        if (section.rotate) {
          sectionBuffer = await sharp(sectionBuffer).rotate(90).toBuffer();
        }

        // if (section.name === 'Top Company Cif') {
        //   // Save section image for debugging
        //   const fs = require('fs');
        //   const path = require('path');
        //   const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        //   const filename = `section-${section.name}-${timestamp}.png`;
        //   const filepath = path.join(__dirname, './', filename);

        //   await sharp(sectionBuffer)
        //     .png()
        //     .toFile(filepath)
        //     .then(() => {
        //       // console.log(`Section ${section.name} saved successfully:`, filepath);
        //     })
        //     .catch(err => {
        //       console.error(`Error saving section ${section.name}:`, err);
        //     });
        // }

        const sectionImageUrl = `data:image/png;base64,${sectionBuffer.toString("base64")}`;

        const imageSize = `${validSection.width}x${validSection.height}`;

        // console.log('sectionImageUrl', documentGPT)
        const result = await documentGPTTelematel({
          token,
          image: sectionImageUrl,
          searchCif: searchCompanyCif ? false : true,
          searchCifCompany: searchCompanyCif,
          // searchNif,
          imageSize,
        });

        if (result.error) {
          console.warn(
            `Error in documentGPT for section "${section.name}": ${result.error}`
          );
          continue;
        }

        if (searchCompanyCif && result.companyCif && result.companyCif !== "NOT FOUND") {
          return result;
        } else if (!searchCompanyCif && result.clientCif && result.clientCif !== "NOT FOUND") {
          return result;
        }


      } catch (sectionError) {
        console.error(
          `Error processing section "${section.name}":`,
          sectionError
        );
      }
    }

    console.warn("Client CIF or NIF not found in any image section.");
    return { error: "Client CIF or NIF not found in any image section" };
  } catch (error) {
    console.error("Error in processImageSections:", error);
    return { error: error.message || "Failed to process image sections" };
  }
};


const processProductsSection = async (imageBuffer, token) => {
  try {
    const image = sharp(imageBuffer);
    const metadata = await image.metadata();

    if (!metadata.width || !metadata.height) {
      throw new Error("Invalid image dimensions.");
    }

    const { width, height } = metadata;

    const sectionImage = sharp(imageBuffer);
    const validSection = {
      // left: 50,
      left: 25,
      top: Math.round(height * 0.2),
      width: Math.round(width - 50),
      height: Math.round(height * 0.6),
    };


    try {
      const rawSectionBuffer = await sectionImage
        .extract(validSection)
        .toBuffer();

      const sectionBuffer = await sharp(rawSectionBuffer)
        .png({ quality: 100 })
        .toBuffer();

      // fs.writeFileSync("products_section.png", sectionBuffer);
      // console.log("Saved converted section as products_section.png");

      const sectionImageUrl = `data:image/png;base64,${sectionBuffer.toString("base64")}`;
      const imageSize = `${validSection.width}x${validSection.height}`;

      // console.log('imageSize', imageSize)
      let allProducts = [];
      let previousProducts = [];
      let attempts = 0;
      let consecutiveNoNewProducts = 0;
      const requiredConsecutiveNoNew = 2; // Requerimos 2 intentos consecutivos sin nuevos productos


      let totalTokens = 0;
      let totalPrice = 0;

      while (consecutiveNoNewProducts < requiredConsecutiveNoNew) {
        attempts++;
        console.log(`Attempt ${attempts} (Consecutive no new products: ${consecutiveNoNewProducts})`);

        const { products, tokens, price } = await getProductsGPT({
          token,
          image: sectionImageUrl,
          imageSize,
          previousData: previousProducts
        });

        totalTokens += tokens;
        totalPrice += price;

        let currentProducts = [];
        try {
          currentProducts = JSON.parse(products);
        } catch (parseError) {
          console.error("Could not parse JSON:", parseError);
          return products;
        }

        // Si es el primer intento, guardamos todos los productos
        if (attempts === 1) {
          allProducts = currentProducts;
          previousProducts = currentProducts;
          continue;
        }

        // Comparamos con los productos anteriores
        const newProducts = currentProducts.filter(newProduct => {
          // Buscamos si el producto ya existe en los anteriores
          // Comparamos tanto la referencia como el albarán
          return !previousProducts.some(existingProduct =>
            existingProduct.productRef === newProduct.productRef &&
            existingProduct.productAlbaran === newProduct.productAlbaran
          );
        });

        // Si encontramos productos nuevos, los añadimos y reseteamos el contador
        if (newProducts.length > 0) {
          console.log(`Found ${newProducts.length} new products in attempt ${attempts}`);
          // Log de los productos nuevos para debugging
          newProducts.forEach(product => {
            console.log(`New product found - Ref: ${product.productRef}, Albaran: ${product.productAlbaran}`);
          });
          allProducts = [...allProducts, ...newProducts];
          previousProducts = currentProducts;
          consecutiveNoNewProducts = 0; // Reseteamos el contador porque encontramos productos nuevos
        } else {
          consecutiveNoNewProducts++;
          console.log(`No new products found in attempt ${attempts}. Consecutive attempts without new products: ${consecutiveNoNewProducts}`);
        }
      }

      console.log(`Search completed after ${attempts} attempts. Total products found: ${allProducts.length}`);
      return {
        products: JSON.stringify(allProducts),
        tokens: totalTokens,
        price: totalPrice,
      };

    } catch (sectionError) {
      console.error("Error processing document:", sectionError);
      return { error: sectionError.message };
    }
  } catch (error) {
    console.error("Error in processProductsSection:", error);
    return { error: error.message || "Failed to process image sections" };
  }
};



module.exports = {
  // processDataAndAppend,
  processItems,
  processImageSections,
  processProductsSection
}