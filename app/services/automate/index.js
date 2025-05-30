const { catchedAsync, response } = require("../../utils/err");
const { connectDB } = require("../../controllers/utils");
const { v4: uuidv4 } = require("uuid");

const schedule = require('node-schedule');

const { sendEmail } = require("../email");

// const itemsTelematel = require("./itemsTelematel");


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
  getGPTDataTelematel
  // getGPTImageData,
} = require("./gpt");

const {
  saveNotificationData,
  saveAttachmentData,
} = require("./utils");





const goAutomate = async (req, res) => {
  try {
    // const { pathKey } = req.body;
    const user = req.user;
    const id = user._id.split("_").pop();

    const docId = uuidv4()

    // const dbAccounts = await connectDB("db_accounts");

    // AUTOMATES
    // const account = await dbAccounts.get(user._id);

    // await dbAccounts.insert({
    //   ...account,
    //   tokenTotal: parseFloat(account.tokenTotal || 0) + 10,
    //   tokenMonth: parseFloat(account.tokenMonth || 0) + 30,
    // });

      try {

        const file = req.file;
        // const path = `${user._id}/`;
        // const bucketName = "factura-gpt";
        // const newPath = pathKey == '/Inicio/' ? path : pathKey
        // const params = {
        //   Bucket: bucketName,
        //   Key: `${newPath}FILE-${docId}_${file.originalname}`,
        //   Body: file.buffer,
        //   ContentType: file.mimetype,
        // };

        // const respuesta = await s3.upload(params).promise();

        if (!user.tokenGPT) {
          return res.status(200).json({
            status: 301,
            message: "Token not authorizated",
          });
        }

        const automateType = 'telematel'

        if (automateType === 'telematel') {
          console.log('telematellllll')
          const attachmentData = await getGPTDataTelematel({
            attach: file,
            token: user.tokenGPT,
            // items: itemsTelematel
          });

          console.log('1111111111', attachmentData)
         
          return false
          await telematelFilter({
            processedData: attachmentData,
            config: {
              host: '27.0.174.150',
              port: '8810',
              username: 'distri',
              password: 'GOtmt%',
            }
          });
        } else {
          const attachmentData = await getGPTData({
            attach: file,
            token: user.tokenGPT,
          });

          if(attachmentData.error) {
            return res.status(200).json({
              success: true,
              status: 201,
              message: "ok, but not automations",
            });
          }

          const spreadsheetId = "18ObbzTc5g-SzvFjw78PjOtwmZKdayqJcVr7_rwd4z5Q"

          let { sheetName, ...sheetData } = attachmentData;
          console.log("attachmentData", sheetName)
          const processedSheetData = Object.entries(sheetData).reduce((acc, [key, value]) => {
            acc[key] = typeof value === 'object' && value !== null ? JSON.stringify(value) : value;
            return acc;
          }, {});

          const result_sheet = await filterGoogleSheet(spreadsheetId, sheetName, [{
            processedData: processedSheetData
          }])

          console.log("result_sheet", result_sheet)

          await saveNotificationData({
            userId: id
          })
          /* Complicado */
          await saveAttachmentData({
            userId: id,
            docId: docId,
            data: attachmentData,
          });
        }

        return res.status(200).json({
          success: true,
          status: 201,
          message: "ok, but not automations",
          // data: respuesta
        });
      } catch (error) {
        console.log("error", error);
        return res.status(200).json({ message: "error uploading file" });
      }


  } catch (error) {
    console.log("123123", error);
    return res.status(200).json({ message: "error uploading file" });
  }
};


/* esto va en controllers */
// const goFilterAutomate = async (req, res) => {
//   try {
//     // const { pathKey } = req.body;
//     // const user = req.user;
//     // const id = user._id.split("_").pop();

//     // const dbAccounts = await connectDB("db_accounts");
//     // const dbAutomations = await connectDB("db_automations");
//     // const dbAuth = await connectDB(`db_${id}_auth`);

//     // const account = await dbAccounts.get(user._id);

//     const file = req.file;
//     const user = req.user;

//     const attachmentData = await getGPTImageData({
//       attach: file,
//       token: user.tokenGPT,
//     });

//     console.log("filter image", attachmentData.data[0]);

//     // return res.status(200).json({ message: "ok", data: attachmentData }); 
//     return res.status(200).send(attachmentData.data[0]);

//   } catch (error) {
//     console.log("error", error);
//     return res.status(200).json({ message: "error uploading file" });
//   }
// }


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



global.automationValidActive = false
global.automationValidActiveTime = null
global.automationValidJob = null

const validAutomate = async () => {
  try {
    if (!global.automationValidActive) {
      global.automationValidActive = true
      global.automationValidActiveTime = new Date().toISOString()

      const dbAutomations = await connectDB(`db_automations`);
      const cronExpression = getCronExpression('30s');

      let isProcessing = false;
      let lastExecutionTime = null;

      global.automationValidJob = schedule.scheduleJob({ rule: cronExpression }, async () => {
        try {
          // Si está procesando, no ejecutar
          if (isProcessing) {
            console.log('Previous task still running, skipping...');
            return;
          }

          // Si la última ejecución fue hace menos de 30 segundos y no hay nada que procesar, esperar
     

          isProcessing = true;

          const BATCH_SIZE = 1000;
          let allAutomates = [];
          let lastId = null;
          let hasMore = true;

          while (hasMore) {
            const query = {
              selector: {
                type: 'Outlook',
                selectedEmailConnection: { $exists: true }
              },
              fields: ['_id', 'selectedEmailConnection', 'userId', 'filesArrayKeyWords'],
              limit: BATCH_SIZE
            };

            if (lastId) {
              query.selector._id = { $gt: lastId };
            }

            const batch = await dbAutomations.find(query);
            if (batch.docs.length > 0) {
              allAutomates = allAutomates.concat(batch.docs);
              lastId = batch.docs[batch.docs.length - 1]._id;
              hasMore = batch.docs.length === BATCH_SIZE;
            } else {
              hasMore = false;
            }
          }

          const automates = allAutomates;
          if(!automates.length) {
            console.log('No automations to process.');
            isProcessing = false;
            return;
          }

          console.log(`\nProcessing ${automates.length} automations...`);
          let processed = 0;

          for(const automate of automates) {
            try {
              const id = automate.userId.split("_").pop()
              const dbAuth = await connectDB(`db_${id}_auth`)
              const dbAccounts = await connectDB(`db_accounts`)

              let user = await dbAccounts.find({
                selector: {
                  _id: automate.userId,
                  tokenGPT: { $exists: true }
                },
                fields: ['tokenGPT']
              })
              
              if(!user.docs.length) {
                processed++;
                continue;
              }
              
              user = user.docs[0]
              const tokenGPT = user.tokenGPT

              let auth = await dbAuth.find({
                selector: {
                  userId: id,
                  type: 'Telematel',
                },
                fields: ['j_username', 'j_password', 'host', 'port'],
                limit: 1
              })

              if(!auth.docs.length) {
                processed++;
                continue;
              }
              auth = auth.docs[0]

              const result = await filterOutlook(automate)

              if(result.length) {
                const doc = {
                  id: result[0].id,
                  buffer: Buffer.from(result[0].contentBytes, 'base64'),
                  name: result[0].name,
                  size: result[0].size,
                  mimeType: result[0].contentType
                }

                console.log(`[${Math.round((processed/automates.length)*100)}%] Processed ${processed + 1}/${automates.length} - ${result[0].name}`);
                const attachmentData = await getGPTDataTelematel({
                  attach: doc,
                  token: tokenGPT
                });
                
              }
            } catch (error) {
              console.error(`Error processing automation ${automate._id}:`, error);
            }
            processed++;
          }

          console.log('\nAll automations processed.');
          isProcessing = false;

        } catch (error) {
          console.error('Error in automation job:', error);
          isProcessing = false;
        }
      });

      return {
        success: true,
        message: "Automating docs",
      }

    } else {
      if (global.automationValidJob) {
        global.automationValidJob.cancel();
        global.automationValidJob = null;
      }

      return {
        success: true,
        message: "Already active automate",
        time: global.automationActiveTime
      }
    }

  } catch (error) {
    console.log("error automation", error);
    return {
      success: false,
      message: "Error validating automate",
    }
  }
}


const controllerValidAutomate = async (req, res) => {
 try {
  const automate = await validAutomate()
  return res.status(200).json({
    success: true,
    message: "Validating automate",
  });
 } catch (error) {
  console.log("error automation", error);
  return res.status(200).json({
    success: false,
    message: "Error validating automate",
  });
 }
}


module.exports = {
  goAutomate: catchedAsync(goAutomate),
  // goFilterAutomate: catchedAsync(goFilterAutomate),
  validAutomate: catchedAsync(controllerValidAutomate),
  iniAutomate: catchedAsync(iniAutomate),
};
