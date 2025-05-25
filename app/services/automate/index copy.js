const { catchedAsync, response } = require("../../utils/err");
const { connectDB } = require("../../controllers/utils");
const { v4: uuidv4 } = require("uuid");

const schedule = require('node-schedule');

const { sendEmail } = require("../email");


// const Imap = require('imap');
// const nodemailer = require('nodemailer');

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
const { filterOutlook } = require("./api/outlook");
const { filterGoogleSheet } = require("./api/googlesheet");



const {
  getGPTData,
  getGPTImageData,
} = require("./gpt");

const {
  saveNotificationData,
  saveAttachmentData,
} = require("./utils");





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

        const respuesta = await s3.upload(params).promise();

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



        /******/

        console.log("attachmentData", attachmentData)
        const spreadsheetId = "1_3aJpwNArZx_ArhsBaU8YCnd-iNdunIE26_kahlGyCE"
        
        let { productList, ...sheetData } = attachmentData;

        let sheetDataProduct = productList.map(product => ({
          processedData: product
        }))

        console.log("sheetDataProduct", sheetDataProduct)
        
        const result_sheet_product = await filterGoogleSheet(spreadsheetId, 'Product1', sheetDataProduct)

        const result_sheet_data = await filterGoogleSheet(spreadsheetId, 'Sheet1', [{
          processedData: sheetData
        }])


        console.log("attachmentData google data", result_sheet_data)
        console.log("attachmentData google product", result_sheet_product)
        // return false

        return res.status(200).json({
          success: true,
          status: 201,
          message: "ok, but not automations",
          data: respuesta
        });


        await saveNotificationData({
          userId: id
        })

        await saveAttachmentData({
          userId: id,
          docId: docId,
          data: attachmentData,
        });

        // console.log("file uploaded successfully", attachmentData);

        await telematelFilter({
          // user: user,
          // attach: file,
          processedData: attachmentData,
          config: {
            host: '27.0.174.150',
            port: '8810',
            username: 'distri',
            password: 'GOtmt%',
          }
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


const goFilterAutomate = async (req, res) => {
  try {
    // const { pathKey } = req.body;
    // const user = req.user;
    // const id = user._id.split("_").pop();

    // const dbAccounts = await connectDB("db_accounts");
    // const dbAutomations = await connectDB("db_automations");
    // const dbAuth = await connectDB(`db_${id}_auth`);

    // const account = await dbAccounts.get(user._id);

    const file = req.file;
    const user = req.user;

    const attachmentData = await getGPTImageData({
      attach: file,
      token: user.tokenGPT,
    });

    console.log("filter image", attachmentData.data);

    // return res.status(200).json({ message: "ok", data: attachmentData }); 
    return res.status(200).send(attachmentData.data);

  } catch (error) {
    console.log("error", error);
    return res.status(200).json({ message: "error uploading file" });
  }
}


const getCronExpression = (interval) => {
  switch (interval) {
    case '10s':
      return '*/10 * * * * *';
    case '30s':
      return '*/30 * * * * *';
    case '1m':
      return '0 */1 * * * *';
    case '5m':
      return '0 */5 * * * *';
    case '15m':
      return '0 */15 * * * *';
    case '30m':
      return '0 */30 * * * *';
    case '1h':
      return '0 0 */1 * * *';
    case '3h':
      return '0 0 */3 * * *';
    case '6h':
      return '0 0 */6 * * *';
    case '12h':
      return '0 0 */12 * * *';
    case '1d':
      return '0 0 0 */1 * *';
    case '6d':
      return '0 0 0 */6 * *';
    case '14d':
      return '0 0 0 */14 * *';
    case '1m':
      return '0 0 0 1 */1 *';
    default:
      return '*/30 * * * * *'; // default a 30 segundos
  }
};



const sendEmailWarning = async ({ account }) => {
  try {
    const dbAccounts = await connectDB('db_accounts');
    // console.log('ended-premium', account.email)
    sendEmail("info@aythen.com", "ended-premium", {
      from: `Descubre el potencial de Aythen <info@aythen.com>`,
      subject: `🚀 Inteligencia artificial al alcance de tu negocio`,
    });
    // Save payment warning status and date
    const warningDate = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format

    // console.log('!account', account)

    account.paymentWarningDate = warningDate

    const updateAccount = await dbAccounts.get(account._id)

    await dbAccounts.insert({
      ...updateAccount,
      paymentWarningDate: warningDate
    });
  } catch (error) {
    console.log('error sendEmailWarning', error)
  }
}


const iniAutomate = async (req, res) => {
  try {
    console.log("iniAutomate")


    if (!global.automationActive) {
      // console.log('Iniciando automatización global')
      global.automationActive = true
      global.automationActiveTime = new Date().toISOString()

      const dbAccounts = await connectDB('db_accounts');

      const batchSize = 100;
      let currentPage = 0;
      let accounts = [];

      try {
        const result = await dbAccounts.find({
          selector: {
            email: 'info@aythen.com'
          },
          limit: batchSize,
          skip: currentPage * batchSize,
          fields: ['_id', 'email', 'automations']
        });

        accounts = result.docs;
      } catch (error) {
        console.error('Error al obtener documentos:', error);
        throw error;
      }

      // console.log('accounts', accounts)
      const dbAutomations = await connectDB(`db_automations`);
      const cronExpression = getCronExpression('10s');

      global.automationJob = schedule.scheduleJob({ rule: cronExpression }, async () => {
        try {
          for (let account of accounts) {
            if (!account.paymentStatus) {
              const today = new Date();
              const currentYearMonth = `${today.getFullYear()}-${(today.getMonth() + 1).toString().padStart(2, '0')}`;

              const lastWarningDate = account.paymentWarningDate ? account.paymentWarningDate.substring(0, 7) : null;

              if (!lastWarningDate || lastWarningDate !== currentYearMonth) {
                sendEmailWarning({ account })
              }
            } else if (account.paymentStatus === "unpaid") {
              continue;
            }

            const notExistAutomations = []

            if (account && account.automations && account.automations.length > 0) {
              for (const automation of account.automations) {
                try {
                  const id = account._id.split("_").pop();
                  let automationData = await dbAutomations.find({
                    selector: {
                      _id: automation
                    }
                  });

                  // console.log("automationData", automationData)

                  if (automationData.docs.length == 0) {
                    notExistAutomations.push(automation)
                  } else {
                    automationData = automationData.docs[0];

                    const now = new Date();
                    const timeStr = `${(now.getHours() + 2).toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
                    console.log(`[${timeStr}] 🚀 Iniciando automatización para: ${account.email} | Tipo: \x1b[36m${automationData.type}\x1b[0m | ID: \x1b[33m${automation}\x1b[0m`);




                    if (true) {
                      console.log("Google Sheet Demo")

                      const spreadsheetId = "1_3aJpwNArZx_ArhsBaU8YCnd-iNdunIE26_kahlGyCE"


                      automationData = [{
                        processedData: {
                          "name": "Juan Perez",
                          "email": "juan.perez@gmail.com",
                          "phone": "1234567890",
                          "address": "Calle 123, Ciudad",
                          "city": "Ciudad",
                          "state": "Estado",
                          "zip": "12345",
                          "country": "Country"
                        }
                      }]

                      const result = await filterGoogleSheet(spreadsheetId, 'Sheet1', automationData)
                      // console.log("result 101 =>", result[0])
                    } else if (automationData.type === "Gmail") {
                      // console.log('Gmail', )
                    } else if (automationData.type === "Outlook") {
                      console.log('Outlook')
                      const result = await filterOutlook(automationData)
                      console.log("result 101 =>", result[0])

                      // filterOutlook({
                      //   user: user,
                      //   attach: file,
                      //   processedData: attachmentData,
                      // })
                      /*
                      detectamos nuevos emails en la cuenta de outlook 
                      hay que usar el filtro para detectar filterGmail?
                      comprobamos que no han sido subidos
                      eniamos una notificacion, guardamos
                      pasamos a telematel con un if(true) => sera condicional
                      */

                    }
                  }
                } catch (error) {
                  console.error('Error en la automatización programada:', error);
                }
              }

              // Filter out non-existent automations and update account with valid ones
              if (notExistAutomations.length > 0) {
                const validAutomations = account.automations.filter(
                  automation => !notExistAutomations.includes(automation)
                );

                account.automations = validAutomations;

                const docToUpdate = await dbAccounts.get(account._id);
                // docToUpdate.automations = validAutomations;
                await dbAccounts.insert({
                  ...docToUpdate,
                  automations: validAutomations
                });
              }
            }
          }
        } catch (error) {
          console.error('Error en la automatización programada:', error);
        }
      });

      return res.status(200).json({
        success: true,
        message: "Automating docs",
      });

    } else {
      if (global.automationJob) {
        global.automationJob.cancel();
        global.automationJob = null;
      }

      return res.status(200).json({
        success: true,
        message: "Already active automate",
        time: global.automationActiveTime
      });
    }

  } catch (error) {
    console.log("error automation", error);
  }
}


module.exports = {
  goAutomate: catchedAsync(goAutomate),
  goFilterAutomate: catchedAsync(goFilterAutomate),
  iniAutomate: catchedAsync(iniAutomate),
};
