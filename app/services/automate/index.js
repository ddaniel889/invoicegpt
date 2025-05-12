const { catchedAsync, response } = require("../../utils/err");
const { connectDB } = require("../../controllers/utils");
const { v4: uuidv4 } = require("uuid");
const Imap = require('imap');

const nodemailer = require('nodemailer');

const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  accessKeyId: "SCW8EPCVF1YTQXK0AC7P",
  secretAccessKey: "cd4ea464-15e8-4baf-848d-8db28cd880cf",
  endpoint: "https://s3.fr-par.scw.cloud",
  s3ForcePathStyle: true,
});


const { ftpFilter } = require("./api/ftp");
const { xmlFilter } = require("./api/xml");
const { gmailFilter } = require("./api/gmail");
const { telematelFilter } = require("./api/telematel");

const {
  getGPTData,
} = require("./gpt");


const saveNotificationData = async ({userId}) => {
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

const saveAttachmentData = async ({ userId, docId, data }) => {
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
      // name: data.clientName,
      // cif: data.clientCif,
      // nif: data.clientCif,
      // email: '',
      // phone: data.clientPhoneNumber,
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

    const doc_resp = await dbDocs.insert(doc);
    const contact_resp = await dbContacts.insert(contact);
  } catch (err) {
    console.log("err", err);
  }
};

const goAutomate = async (req, res) => {
  try {
    let automate = false;

    const { pathKey } = req.body;
    const user = req.user;
    const id = user._id.split("_").pop();
    
    const docId = uuidv4()

    const dbAccounts = await connectDB("db_accounts");
    const dbAutomations = await connectDB("db_automations");
    const dbAuth = await connectDB(`db_${id}_auth`);

    // AUTOMATES
    const account = await dbAccounts.get(user._id);

    await dbAccounts.insert({
      ...account,
      tokenTotal: parseFloat(account.tokenTotal || 0) + 10,
      tokenMonth: parseFloat(account.tokenMonth || 0) + 30,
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

       const respuesta =  await s3.upload(params).promise();

        if (!user.tokenGPT) {
          return res.status(200).json({
            status: 301,
            message: "Token not authorizated",
          });
        }

        // const attachmentData = await getGPTData({
        //   attach: file,
        //   token: user.tokenGPT,
        // });

        // return false

        await saveNotificationData({
          userId: id
        })

        // await saveAttachmentData({
        //   userId: id,
        //   docId: docId,
        //   data: attachmentData,
        // });

        // console.log("file uploaded successfully", attachmentData);

        await telematelFilter({
          user: user,
          attach: file,
          // processedData: attachmentData,
          processedData: {},
        });

        // await xmlFilter({
        //   user: user,
        //   attach: file,
        //   processedData: attachmentData,
        // });


        // const params_filter = {
        //   // Key: `${path}${file.originalname}`,
        //   Bucket: bucketName,
        //   Key: `${path}FILE-${uuidv4()}_${file.originalname}`,
        //   Body: file.buffer,
        //   ContentType: file.mimetype,
        // };
    
        // await s3.upload(params_filter).promise();
  
        


        return res.status(200).json({
          success: true,
          status: 201,
          message: "ok, but not automations",
          data: respuesta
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

    for (const automation of automations) {
      const automationData = await dbAutomations.get(automation);

      if (automationData.type === "Gmail") {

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



module.exports = {
  goAutomate: catchedAsync(goAutomate),
};
