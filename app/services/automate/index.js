const { catchedAsync, response } = require("../../utils/err");
const { connectDB } = require("../../controllers/utils");
const { v4: uuidv4 } = require("uuid");
const Imap = require('imap');
const { simpleParser } = require('mailparser');
const nodemailer = require('nodemailer');

const { mergeResults } = require("./utils");

const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  accessKeyId: "SCW8EPCVF1YTQXK0AC7P",
  secretAccessKey: "cd4ea464-15e8-4baf-848d-8db28cd880cf",
  endpoint: "https://s3.fr-par.scw.cloud",
  s3ForcePathStyle: true,
});

const fs = require("fs");
const path = require("path");
const { fromPath } = require("pdf2pic");
const sharp = require("sharp");
const { PDFDocument } = require("pdf-lib");

// const { simpleParser } = require("mailparser");

const { ftpFilter } = require("./api/ftp");
const { gmailFilter } = require("./api/gmail");
const { xmlFilter } = require("./api/xml");

// const { updateClientService } = require("./emailManager");
// const tempDir = "./temp";
// const sheets = google.sheets("v4");
// const { mul } = require("@tensorflow/tfjs");

// const Imap = require("imap");

// const nano = require("nano")("http://admin:1234@127.0.0.1:5984");

const {
  // convertPDFToPNG
} = require("./utils");

const {
  // documentGPT,
  getGPTData,
} = require("./gpt");

const saveAttachmentData = async ({ userId, docId, data }) => {
  try {
    const dbClients = await connectDB(`db_${userId}_clients`);
    const dbDocs = await connectDB(`db_${userId}_docs`);
    const dbProducts = await connectDB(`db_${userId}_assets`);

    if (data?.documentType == "factura") {
      console.log("EXITO ES UNA FACTURA");
    } else {
      console.log("IS DIGITAL TRASH!!");
    }

    let clientId = uuidv4();
    // let docId = uuidv4();

    let doc = {
      _id: docId,
      clientId: clientId,
      date: data.invoiceDate,
      year: data.invoiceDate,
      month: data.invoiceDate,
      day: data.invoiceDate,
      number: data.numberDocument,
      total: data.totalAmount,
      discount: data.discountAmount,
      partial: data.partialAmount,
    };

    let client = {
      _id: clientId,
      // name: data.clientName,
      // cif: data.clientCif,
      // nif: data.clientCif,
      // email: '',
      // phone: data.clientPhoneNumber,
      // // address: data.clientAddress,


      clientName: data.clientName || "",
      companyEmail: "",
      companyPhoneNumber: data.clientPhoneNumber ? [data.clientPhoneNumber] : [],
      codeCountry: "",
      webSite: "",
      billingEmail: "",
      clientZip: "",
      country: "",
      clientCif: data.clientCif || "",
      preferredCurrency: "",
      cardNumber: "",
      companyAddress: data.clientAddress || "",
      companyCity: "",
      companyProvince: "",
      companyCountry: "",
      infoBill: [],
      paymethod: [],
  
    };

    data.productList?.map(async (product, index) => {
      let productId = uuidv4();
      let productDoc = {
        _id: productId,
        docId: docId,
        clientId: clientId,
        ref: product.productRef,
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
        parameters:[],
        description: product.productDescription,
        quantity: product.productQuantity,
        unit: product.productUnit,
        partial: product.productPartial,
        import: product.productImport,
        discount: product.productDiscount,
        rate: product.productDiscountRate,
        partial: product.productPartial,
      };

      await dbProducts.insert(productDoc);
    });

    const doc_resp = await dbDocs.insert(doc);
    console.log('eeee db doc insert', doc_resp)
    await dbClients.insert(client);
  } catch (err) {
    console.log("err", err);
  }
};

const goAutomate = async (req, res) => {
  try {
    let automate = false;
    console.log("33333333333333333333333333333333333333333");
    // const { userId, email, password, query, tokenGpt, logs, ftpData } =  req.body;
    // const { folder } = req.body
    const { pathKey } = req.body;
    console.log('pathKeypathKeyNew', pathKey);
    const user = req.user;
    console.log("user ==>", user);
    const id = user._id.split("_").pop();


    const dbAccounts = await connectDB("db_accounts");
    const dbAutomations = await connectDB("db_automations");
    const dbAuth = await connectDB(`db_${id}_auth`);
    const dbNotifications = await connectDB(`db_${id}_notifications`);

    // sales
    // expenses
    // benefits

    // month [0..11]

    // accounts
    // -exceptional
    // -current_lost
    // -social_security
    // -compensations
    // -salary
    // -services
    // -supplies
    // -publicity
    // -banking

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
    const docId = uuidv4()

    await dbNotifications.createIndex({
      index: {
        fields: ["createdAt"],
      },
    });



    // AUTOMATES
    const account = await dbAccounts.get(user._id);
    console.log("account AUTOMATIONS", account);

    await dbAccounts.insert({
      ...account,
      tokenTotal: parseFloat(account.tokenTotal || 0) + 10,
      tokenMonth: parseFloat(account.tokenMonth || 0) + 30,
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

    if (!automate) {
      try {

        const file = req.file;
        const path = `${user._id}/`;
        const bucketName = "factura-gpt";
const newPath = pathKey == '/Inicio/' ? path : pathKey
        const params = {
          Bucket: bucketName,
          // Key: `${path}${file.originalname}`,
          Key: `${newPath}FILE-${docId}_${file.originalname}`,
          Body: file.buffer,
          ContentType: file.mimetype,
        };

        await s3.upload(params).promise();

        if (!user.tokenGPT) {
          return res.status(200).json({
            status: 301,
            message: "Token not authorizated",
          });
        }

        const attachmentData = await getGPTData({
          attach: file,
          token: user.tokenGPT,
        });

        await saveAttachmentData({
          userId: id,
          docId: docId,
          data: attachmentData,
        });

        console.log("file uploaded successfully", attachmentData);

        const response = await xmlFilter({
          user: user,
          attach: file,
          processedData: attachmentData,
        });

        
        return res.status(200).json({
          success: true,
          status: 201,
          message: "ok, but not automations",
        });
      } catch (error) {
        console.log("error", error);
        return res.status(200).json({ message: "error uploading file" });
      }
    }


    if (!account.token) {
      return res.status(200).json({ message: "Token not authorizated" });
    }

    if (!account.automations || account.automations.length === 0) {
      return res.status(200).json({ message: "Not found automations" });
    }

    let { automations } = account;
    let docs = [];
    console.log("automations", automations);

    for (const automation of automations) {
      console.log("automation", automation);
      const automationData = await dbAutomations.get(automation);
      console.log("automation / data", automationData);

      if (automationData.type === "Gmail") {
        console.log("FILTER GMAIL");

        const token = await dbAuth.find({
          selector: {
            type: "gmail",
          },
        });

        console.log("token", token);

        if (token.docs.length === 0) {
          return res.status(200).json({ message: "Not found token" });
        }

        const tokenData = token.docs[0];

        console.log("tokenData", tokenData);

        docs = await gmailFilter({
          userId: user._id,
          email: tokenData?.email,
          password: tokenData?.appPassword,
          query: tokenData?.query,
          logs: tokenData?.logs,
          tokenGPT: user.tokenGPT,
          // ftpData: tokenData.ftpData
        });
      } else if (automationData.type === "Outlook") {
        console.log("FILTER OUTLOOK");
      } else if (automationData.type === "WhatsApp") {
        console.log("FILTER WHATSAPP");
      } else if (automationData.type === "Telegram") {
        console.log("FILTER TELEGRAM");
      } else if (automationData.type === "Discord") {
        console.log("FILTER DISCORD");
      } else if (automationData.type === "Slack") {
        console.log("FILTER SLACK");
      } else {
        console.log("FILTER NOT FOUND");
      }
    }

    // const resp = await updateAccount({
    //   id: user._id,
    //   text: 'hello world'
    // });

    console.log("resp update account", resp);

    // updateAccount({
    //   id: userId,
    //   tokensConsumed: totalTokensConsumed,
    //   totalTokensPrice: totalTokensPrice,
    // });
  } catch (error) {
    console.log("123123", error);
    return res.status(200).json({ message: "error uploading file" });
  }
};

const addConnectionByGmail = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Configuración IMAP
    const imapConfig = {
      user: email,
      password: password,
      host: 'imap.gmail.com',
      port: 993,
      tls: true,
      tlsOptions: { rejectUnauthorized: false }
    };

    // Crear una promesa para manejar la conexión IMAP
    const imapConnectionPromise = new Promise((resolve, reject) => {
      const imap = new Imap(imapConfig);

      imap.once('ready', () => {
        console.log('Conexión IMAP a Gmail establecida con éxito');
        imap.end();
        resolve(true);
      });

      imap.once('error', (err) => {
        console.error('Error en la conexión IMAP:', err);
        reject(err);
      });

      imap.once('end', () => {
        console.log('Conexión IMAP terminada');
      });

      console.log('Intentando conectar a Gmail mediante IMAP...');
      imap.connect();
    });

    // Crear una promesa para verificar Nodemailer
    const nodemailerPromise = new Promise((resolve, reject) => {
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: email,
          pass: password
        }
      });

      transporter.verify((error, success) => {
        if (error) {
          console.error('Error en la verificación de Nodemailer:', error);
          reject(error);
        } else {
          console.log('Servidor Nodemailer está listo para enviar mensajes');
          resolve(true);
        }
      });
    });

    // Esperar a que ambas conexiones se verifiquen
    await Promise.all([imapConnectionPromise, nodemailerPromise]);

    // Si llegamos aquí, ambas conexiones tuvieron éxito
    return res.status(200).json({
      success: true,
      message: 'Conexión a Gmail establecida con éxito',
      data: { email }
    });

  } catch (error) {
    console.error('Error al conectar con Gmail:', error);
    return res.status(400).json({
      success: false,
      message: 'Error al establecer conexión con Gmail',
      error: error.message
    });
  }
};

module.exports = {
  goAutomate: catchedAsync(goAutomate),
  addConnectionByGmail: catchedAsync(addConnectionByGmail),
};
