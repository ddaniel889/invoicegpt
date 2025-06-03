const path = require('path');
const fs = require('fs')
const { PDFDocument } = require("pdf-lib");
const { fromPath } = require('pdf2pic');
const { connectDB } = require("../../controllers/utils");
const { v4: uuidv4 } = require("uuid");
// const Imap = require('imap');
// const nodemailer = require('nodemailer');


const calculateTaxesAndDiscounts = (products) => {
    return products.map((product) => {
        let {
            productQuantity,
            productPartial,
            productDiscountRate,
            productImport,
        } = product;

        productQuantity = Number(productQuantity) || 0;
        productPartial = Number(productPartial) || 0;
        productDiscountRate = Number(productDiscountRate) || 0;
        productImport = Number(productImport) || 0;

        const productImportWithoutDiscount = parseFloat(
            (productQuantity * productPartial).toFixed(2)
        );
        const productDiscountAmount = parseFloat(
            (
                productImportWithoutDiscount -
                (productImportWithoutDiscount -
                    (productImportWithoutDiscount * productDiscountRate) / 100)
            ).toFixed(2)
        );
        const productImportWithTaxes = parseFloat(
            (productImport * 1.21).toFixed(2)
        );

        return {
            ...product,
            productImportWithoutDiscount: productImportWithoutDiscount.toFixed(2),
            productDiscountAmount: productDiscountAmount.toFixed(2),
            productImportWithTaxes: productImportWithTaxes.toFixed(2),
            productDiscountRate: productDiscountRate.toFixed(2),
        };
    });
};

const convertToNumber = (input) => {
    const number = parseFloat(input);

    if (isNaN(number)) {
        return 0;
    }

    return parseFloat(number.toFixed(2));
};

const mergeResults = (resultsArray) => {
    // console.log("resultsArray from mergeResults", resultsArray);
    const mergedResult = {};

    resultsArray.forEach((result) => {
        for (const key in result) {
            if (Array.isArray(result[key])) {
                mergedResult[key] = mergedResult[key] || [];
                mergedResult[key] = [...mergedResult[key], ...result[key]];
                mergedResult[key] = removeDuplicatesFromArray(mergedResult[key]);
            } else if (typeof result[key] === "object" && result[key] !== null) {
                mergedResult[key] = mergedResult[key] || {};
                mergedResult[key] = { ...mergedResult[key], ...result[key] };
            } else {
                if (!mergedResult[key]) {
                    mergedResult[key] = result[key];
                }
            }
        }
    });

    return mergedResult;
};

const removeDuplicatesFromArray = (array) => {
    const seen = new Set();
    return array.filter((item) => {
        const serializedItem = JSON.stringify(item);
        return seen.has(serializedItem) ? false : seen.add(serializedItem);
    });
};

const convertPDFToPNG = async (buffer) => {

    const tempDir = path.join(__dirname, "./temp");
    const tempPdfPath = path.join(tempDir, "temp.pdf");

    if (!fs.existsSync(tempDir)) {
        fs.mkdirSync(tempDir);
    }

    await fs.promises.writeFile(tempPdfPath, buffer);

    const pdfDoc = await PDFDocument.load(buffer);
    const totalPages = pdfDoc.getPageCount();

    const pdf2pic = fromPath(tempPdfPath, {
        density: 600,
        saveFilename: "temp",
        savePath: tempDir,
        format: "png",
        width: 1536,
        height: 2048,
    });

    const imageBuffers = [];

    for (let page = 1; page <= totalPages; page++) {
        try {
            const pageResult = await pdf2pic(page, { responseType: "image" });

            if (pageResult && pageResult.path) {
                const pngBuffer = await fs.promises.readFile(pageResult.path);
                imageBuffers.push(pngBuffer);

                await fs.promises.unlink(pageResult.path);
            } else {
                console.warn(`Failed to convert page ${page} to PNG`);
            }
        } catch (error) {
            console.error(`Error converting page ${page} to PNG:`, error);
        }
    }

    await fs.promises.unlink(tempPdfPath);

    return imageBuffers;
};

const replaceNotFoundWithEmptyString = (obj) => {
    for (const key in obj) {
        if (obj[key] === "NOT FOUND" || obj[key] === "notfound") {
            obj[key] = ""; // Cambia "NOT FOUND" por un string vacío
        } else if (typeof obj[key] === "object" && obj[key] !== null) {
            obj[key] = replaceNotFoundWithEmptyString(obj[key]);
        }
    }
    return obj;
};

const extractCIF = (inputString) => {
    if (!inputString) return "";

    const sanitizedString = inputString.replace(/[\s-]/g, "");

    const cifMatch = sanitizedString.match(/(?:ES)?([A-Z])(\d{8})/i);

    if (!cifMatch) {
        return inputString;
    }

    const [, letter, numbers] = cifMatch;

    return `${letter.toUpperCase()}${numbers}`;
};

const extractNIF = (inputString) => {
    const numbersMatch = inputString?.match(/\d{8}/);
    if (!numbersMatch) return inputString;

    const numbers = numbersMatch[0];
    const regex = /[A-Z]/;
    const after = inputString.slice(numbersMatch.index + 8).match(regex);

    return after ? `${numbers}${after[0]}` : inputString;
};



const extractCodeBlocks = (fullCode) => {
	// Expresión regular para detectar bloques de código con triple comillas invertidas
	const regexTripleQuotes = /```(\w+)[\s\S]+?```/g
	let matchesTripleQuotes = [...fullCode.matchAll(regexTripleQuotes)]

	// Si encontramos bloques de código con triple comillas invertidas
	if (matchesTripleQuotes.length > 0) {
		const codeBlock = matchesTripleQuotes[0][0]
		const codeType = matchesTripleQuotes[0][1].toLowerCase()

		// Eliminar las triple comillas invertidas del principio y del final
		const cleanedCodeBlock = codeBlock
			.replace(/```(\w+)/, '')
			.replace(/```$/, '')
			.trim()

		// Eliminar líneas qzue comienzan con "//"
		const cleanedCodeWithoutComments = cleanedCodeBlock
			.split('\n')
			.filter((line) => !line.trim().startsWith('//'))
			.join('\n')

		return [codeType, cleanedCodeWithoutComments]
	} else {
		// Si no se encuentra un bloque de código con triple comillas invertidas
		// Expresión regular para detectar bloques de código en líneas que comienzan con "//"
		const regexComments = /^\/\/.*$/gm
		const cleanedCodeWithoutComments = fullCode
			.replace(regexComments, '')
			.trim()

		return ['plaintext', cleanedCodeWithoutComments]
	}
}







const saveNotificationData = async ({ userId }) => {
    try {
      const dbNotifications = await connectDB(`db_${userId}_notifications`);
  
      let price = 0
      let dataCategory = []
      let dataOptions = []
      let icon = "https://facturagpt.com/assets/icon/logo.svg"
      let location = 'path>subpath'
      let email = 'me'
  
      const notifications = [{
        // icon,
        email,
        type: 'file',
        text: "Archivo encontrado",
        value: 10,
        location,
        category: [
          "excepcional",
          "current_lost",
          "social_security",
          "compensations"
        ],
        options: ["Compartir"]
      }, {
        // icon,
        email,
        type: 'data',
        text: "Datos procesados",
        value: 10,
        location,
        category: [
          "salary",
          "services",
          "supplies",
          "publicity",
          "banking",
        ],
        options: ["Compartir"]
      }, {
        // icon,
        email,
        type: 'auto',
        text: "Automatización procesada",
        value: 2,
        location,
        category: [],
        options: ["Compartir"]
      }]
  
  
      const dataNotification = notifications.map((item, index) => {
        price += item.value
  
        dataCategory = [...new Set([...dataCategory, item.category])];
        dataOptions = [...new Set([...dataOptions, item.options])];
  
        let icon = ''
  
        if (item.type == 'file') {
          icon = 'https://facturagpt.com/assets/icon/file.svg'
        } else if (item.type == 'data') {
          icon = 'https://facturagpt.com/assets/icon/data.svg'
        } else if (item.type == 'auto') {
          icon = 'https://facturagpt.com/assets/icon/auto.svg'
        }
  
        return {
          email,
          location,
          icon,
          text: item.text,
          value: item.value,
          category: item.category,
          options: item.options,
        }
      });
  
  
      const currentMonth = new Date().getMonth();
      const currentYear = new Date().getFullYear();
      const currentDate = new Date();
      const day = currentDate.getDate().toString().padStart(2, "0");
      const month = currentDate.toLocaleString("en-US", { month: "short" });
      const year = currentDate.getFullYear();
      const hours = currentDate.getHours();
      const minutes = currentDate.getMinutes();
      const period = hours >= 12 ? "PM" : "AM";
  
      const notificationId = uuidv4();
      // const docId = uuidv4()
  
      await dbNotifications.createIndex({
        index: {
          fields: ["createdAt"],
        },
      });
  
  
  
      dbNotifications.insert({
        // id: 1,
        id: notificationId,
        title: "Document procesado con éxito",
        date: `${day} ${month} ${year}`,
        time: `${hours}:${minutes} ${period}`,
        month: `${currentMonth}-${currentYear}`,
        icon: icon,
        notifications: dataNotification,
        options: dataOptions, // Solo 2 opciones
        category: dataCategory,
        type: "pay",
        value: price,
        currency: "EUR",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
  
    } catch (err) {
  
    }
  }
  
  const saveAttachmentData = async ({ userId, docId, dovRev, data }) => {
    try {
      const dbDocs = await connectDB(`db_${userId}_docs`);
      const dbContacts = await connectDB(`db_${userId}_contacts`);
      const dbAssets = await connectDB(`db_${userId}_assets`);
  
  
      if (data?.documentType == "factura") {
        console.log("EXITO ES UNA FACTURA");
      } else {
        console.log("IS DIGITAL TRASH!!");
      }
  
      let contactId = uuidv4();
      // let docId = uuidv4();
  
      let doc = {
        _id: docId,
        _rev: dovRev,
        status: 'processed',
        statusAt: new Date().toISOString(),
        name: data.name || "factuaaa.pdf",
        mymeType: 'pdf',
        //ref: gmailId de ese attachment
        contactId: contactId,
        date: data.invoiceDate,
        year: data.invoiceDate,
        month: data.invoiceDate,
        day: data.invoiceDate,
        number: data.numberDocument,
        total: data.totalAmount,
        discount: data.discountAmount,
        partial: data.partialAmount,
      };
  
      let contact = {
        _id: contactId,

        // // address: data.clientAddress,
        contactName: data.clientName || "",
        companyEmail: "",
        type: data.type || "",
        companyPhoneNumber: data.clientPhoneNumber ? [data.clientPhoneNumber] : [],
        codeCountry: "",
        webSite: "",
        billingEmail: "",
        contactZip: "",
        country: "",
        contactCif: data.clientCif || "",
        preferredCurrency: "",
        cardNumber: "",
        companyAddress: data.clientAddress || "",
        companyCity: "",
        companyProvince: "",
        companyCountry: "",
        infoBill: [],
        paymethod: [],
  
      };
  
      data.productList?.map(async (asset, index) => {
        let assetId = uuidv4();
        let assetDoc = {
          _id: assetId,
          docId: docId,
          contactId: contactId,
          ref: asset.productRef,
          name: "",
          type: "other",
          category: "other",
          taxe: "",
          provider_default: "",
          cost_production: "",
          retail_price: "",
          supplement: "",
          name_store: "",
          sku: "",
          tags: [],
          parameters: [],
          description: asset.productDescription,
          code: asset.code,
          generated: asset.generated,
          maxPrice: asset.maxPrice,
          minPrice: asset.minPrice,
          averagePrice: asset.averagePrice,
          supplier_name: asset.supplier_name,
          supplier_address: asset.supplier_address,
          quantity: asset.productQuantity,
          unit: asset.productUnit,
          partial: asset.productPartial,
          import: asset.productImport,
          discount: asset.productDiscount,
          rate: asset.productDiscountRate,
          partial: asset.productPartial,
        };
  
        await dbAssets.insert(assetDoc);
      });
  
      await dbDocs.insert(doc);
      await dbContacts.insert(contact);
    } catch (err) {
      console.log("err", err);
    }
  };


module.exports = {
    saveNotificationData,
    saveAttachmentData,

    calculateTaxesAndDiscounts,
    convertToNumber,
    mergeResults,
    removeDuplicatesFromArray,
    convertPDFToPNG,
    replaceNotFoundWithEmptyString,
    extractCIF,
    extractNIF,
    extractCodeBlocks
}