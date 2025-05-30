const { catchedAsync, response } = require("../../utils/err");
const { connectDB } = require("../../controllers/utils");
const { v4: uuidv4 } = require("uuid");
const { Worker } = require('worker_threads');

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

        if (attachmentData.error) {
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

// Performance monitoring system
const performanceMonitor = {
  metrics: {
    queueSize: [],
    processingTimes: [],
    memoryUsage: [],
    concurrentProcesses: [],
    successRate: [],
    errors: []
  },
  config: {
    targetMemoryGB: 2, // Target memory usage in GB
    minConcurrent: 2,
    maxConcurrent: 10,
    samplingInterval: 10000, // 10 segundos - Intervalo de recolección de métricas
    historySize: 100, // Keep last 100 samples
    memoryThreshold: 0.8, // 80% of target memory
    timeThreshold: 30000 // 5 seconds per process
  },
  startTime: null,

  initialize: function () {
    this.startTime = Date.now();
    this.startMonitoring();
    logWithColor(`📊 Performance monitoring started (sampling every ${this.config.samplingInterval/1000}s)`, COLORS.CYAN);
  },

  startMonitoring: function () {
    setInterval(() => {
      this.collectMetrics();
    }, this.config.samplingInterval);
  },

  collectMetrics: function () {
    const currentMemory = process.memoryUsage();
    const memoryMB = currentMemory.heapUsed / 1024 / 1024;

    this.metrics.memoryUsage.push(memoryMB);
    this.metrics.queueSize.push(automationQueue.queue.length);
    this.metrics.concurrentProcesses.push(automationQueue.activeProcesses);

    // Keep history size limited
    Object.keys(this.metrics).forEach(key => {
      if (this.metrics[key].length > this.config.historySize) {
        this.metrics[key].shift();
      }
    });
  },

  calculateOptimalConcurrency: function () {
    const avgMemory = this.getAverageMemory();
    const avgProcessingTime = this.getAverageProcessingTime();
    const successRate = this.getSuccessRate();

    // Calculate based on memory
    const memoryBasedConcurrency = Math.floor(
      (this.config.targetMemoryGB * 1024) / avgMemory
    );

    // Calculate based on processing time
    const timeBasedConcurrency = Math.floor(
      this.config.timeThreshold / avgProcessingTime
    );

    // Calculate based on success rate
    const successBasedConcurrency = Math.floor(
      this.config.maxConcurrent * successRate
    );

    // Take the minimum of all factors
    const optimalConcurrency = Math.min(
      memoryBasedConcurrency,
      timeBasedConcurrency,
      successBasedConcurrency,
      this.config.maxConcurrent
    );

    // Ensure we don't go below minimum
    return Math.max(optimalConcurrency, this.config.minConcurrent);
  },

  getAverageMemory: function () {
    if (this.metrics.memoryUsage.length === 0) return 0;
    return this.metrics.memoryUsage.reduce((a, b) => a + b) / this.metrics.memoryUsage.length;
  },

  getAverageProcessingTime: function () {
    if (this.metrics.processingTimes.length === 0) return 0;
    return this.metrics.processingTimes.reduce((a, b) => a + b) / this.metrics.processingTimes.length;
  },

  getSuccessRate: function () {
    if (this.metrics.successRate.length === 0) return 1;
    return this.metrics.successRate.reduce((a, b) => a + b) / this.metrics.successRate.length;
  },

  analyzePerformance: function () {
    const optimalConcurrency = this.calculateOptimalConcurrency();
    const avgMemory = this.getAverageMemory();
    const avgProcessingTime = this.getAverageProcessingTime();
    const successRate = this.getSuccessRate();

    // Calcular anchos de columna basados en el contenido
    const metrics = [
      { label: 'Queue Size', value: automationQueue.queue.length, icon: '📈' },
      { label: 'Active Processes', value: automationQueue.activeProcesses, icon: '🔄' },
      { label: 'Memory Usage', value: `${avgMemory.toFixed(2)} MB`, icon: '💾' },
      { label: 'Processing Time', value: `${avgProcessingTime.toFixed(2)} ms`, icon: '⏱️' },
      { label: 'Success Rate', value: `${(successRate * 100).toFixed(2)}%`, icon: '✅' },
      { label: 'Optimal Concurrency', value: optimalConcurrency, icon: '⚡' }
    ];

    // Calcular el ancho máximo para cada columna
    const labelWidth = Math.max(...metrics.map(m => m.label.length));
    const valueWidth = Math.max(...metrics.map(m => String(m.value).length));
    const totalWidth = labelWidth + valueWidth + 7; // 7 para iconos y espaciado

    // Crear tabla compacta
    const table = [
      '┌' + '─'.repeat(totalWidth) + '┐',
      '│' + ' '.repeat(Math.floor((totalWidth - 18) / 2)) + '📊 PERFORMANCE' + ' '.repeat(Math.ceil((totalWidth - 18) / 2)) + '│',
      '├' + '─'.repeat(totalWidth) + '┤'
    ];

    // Añadir métricas
    metrics.forEach(metric => {
      const padding = ' '.repeat(labelWidth - metric.label.length);
      const valuePadding = ' '.repeat(valueWidth - String(metric.value).length);
      table.push(`│ ${metric.icon} ${metric.label}${padding}: ${valuePadding}${metric.value} │`);
    });

    // Cerrar tabla
    table.push('└' + '─'.repeat(totalWidth) + '┘');

    // Imprimir tabla con colores
    console.log('\n' + COLORS.BRIGHT + COLORS.CYAN + table.join('\n') + COLORS.RESET + '\n');

    // Actualizar configuración de la cola
    automationQueue.maxConcurrent = optimalConcurrency;

    // Generar recomendaciones compactas
    const recommendations = [];

    if (avgMemory > this.config.targetMemoryGB * 1024 * this.config.memoryThreshold) {
      recommendations.push({
        icon: '⚠️',
        message: `High memory (${avgMemory.toFixed(2)} MB)`,
        suggestion: `Increase target from ${this.config.targetMemoryGB}GB`,
        color: COLORS.YELLOW
      });
    }

    if (avgProcessingTime > this.config.timeThreshold) {
      recommendations.push({
        icon: '⏰',
        message: `Slow processing (${avgProcessingTime.toFixed(2)} ms)`,
        suggestion: 'Optimize process logic',
        color: COLORS.YELLOW
      });
    }

    if (successRate < 0.95) {
      recommendations.push({
        icon: '❌',
        message: `Low success (${(successRate * 100).toFixed(2)}%)`,
        suggestion: 'Check error patterns',
        color: COLORS.RED
      });
    }

    if (recommendations.length > 0) {
      const recWidth = Math.max(...recommendations.map(r => r.message.length + r.suggestion.length + 5));
      console.log(COLORS.BRIGHT + COLORS.BLUE + '┌' + '─'.repeat(recWidth) + '┐' + COLORS.RESET);
      console.log(COLORS.BRIGHT + COLORS.BLUE + '│' + ' '.repeat(Math.floor((recWidth - 14) / 2)) + 'RECOMMENDATIONS' + ' '.repeat(Math.ceil((recWidth - 14) / 2)) + '│' + COLORS.RESET);
      console.log(COLORS.BRIGHT + COLORS.BLUE + '├' + '─'.repeat(recWidth) + '┤' + COLORS.RESET);
      
      recommendations.forEach(rec => {
        console.log(
          COLORS.BRIGHT + COLORS.BLUE + '│' + COLORS.RESET +
          `${rec.color}${rec.icon} ${rec.message} → ${rec.suggestion}` +
          ' '.repeat(recWidth - (rec.message.length + rec.suggestion.length + 5)) +
          COLORS.BRIGHT + COLORS.BLUE + '│' + COLORS.RESET
        );
      });
      
      console.log(COLORS.BRIGHT + COLORS.BLUE + '└' + '─'.repeat(recWidth) + '┘' + COLORS.RESET + '\n');
    }
  },

  logProcessStart: function () {
    this.startTime = Date.now();
  },

  logProcessEnd: function (success) {
    if (this.startTime) {
      const processingTime = Date.now() - this.startTime;
      this.metrics.processingTimes.push(processingTime);
      this.metrics.successRate.push(success ? 1 : 0);
    }
  }
};

// ANSI color codes
const COLORS = {
  RESET: '\x1b[0m',
  BRIGHT: '\x1b[1m',
  DIM: '\x1b[2m',
  RED: '\x1b[31m',
  GREEN: '\x1b[32m',
  YELLOW: '\x1b[33m',
  BLUE: '\x1b[34m',
  MAGENTA: '\x1b[35m',
  CYAN: '\x1b[36m',
  WHITE: '\x1b[37m',
  BG_RED: '\x1b[41m',
  BG_GREEN: '\x1b[42m',
  BG_YELLOW: '\x1b[43m',
  BG_BLUE: '\x1b[44m'
};

// Utility function for colored logs
const logWithColor = (message, color = COLORS.WHITE, bgColor = '') => {
  console.log(`${bgColor}${color}${message}${COLORS.RESET}`);
};

// Polling system for Outlook
const outlookPoller = {
  active: false,
  interval: null,
  lastCheck: null,
  checkInterval: 20000, // 2 segundos - Intervalo de revisión de correos
  activeAutomations: new Map(), // Map to store active automation checks

  start: function () {
    console.log('🚀 Iniciando sistema de polling...');
    if (!this.active) {
      this.active = true;
      this.interval = setInterval(() => this.checkAllAutomations(), this.checkInterval);
      logWithColor(`🚀 Outlook polling system started (checking every ${this.checkInterval/1000}s)`, COLORS.GREEN);
    }
  },

  addAutomation: function (automationId, { automate, tokenGPT, auth }) {
    console.log('\n🔍 Añadiendo automatización:');
    console.log(`- ID: ${automationId}`);
    console.log(`- Automatizaciones activas antes: ${this.activeAutomations.size}`);
    
    this.activeAutomations.set(automationId, { automate, tokenGPT, auth });
    
    console.log(`- Automatizaciones activas después: ${this.activeAutomations.size}`);
  },

  checkAllAutomations: async function () {
    const now = Date.now();
    this.lastCheck = now;

    logWithColor(`\n${COLORS.BRIGHT}=== Checking ${this.activeAutomations.size} automations at ${new Date().toISOString()} ===${COLORS.RESET}`, COLORS.BLUE);

    for (const [automationId, config] of this.activeAutomations) {
      try {
        console.log(`\n📧 Procesando automatización ${automationId}`);
        const files = await filterOutlook(config.automate);
        
        const id = config.automate.userId.split("_").pop();
        const db_doc = await connectDB(`db_${id}_docs`);

        let num = 0;

        for (const file of files) {
          try {
            const doc = await db_doc.find({
              selector: {
                _id: file.contentId
              }
            });

            if (doc.docs.length > 0) {
              logWithColor(`⏭️  File ${file.name} already processed`, COLORS.YELLOW);
              continue;
            }

            num++;

            const updateDoc = {
              _id: file.contentId,
              name: file.name,
              size: file.size,
              mimeType: file.contentType
            };

            const newDoc = await db_doc.insert(updateDoc);
            console.log(`📄 Nuevo documento añadido: ${file.name}`);

            // Añadir al sistema de procesamiento distribuido
            DistributedProcessManager.addTask({
              type: 'AUTOMATION',
              id: file.contentId,
              data: {
                result: file,
                tokenGPT: config.tokenGPT,
                auth: config.auth
              },
              priority: {
                score: 1,
                factors: {
                  timeInQueue: 0,
                  taskType: 1,
                  resourceIntensity: 0.5
                }
              }
            });
          } catch (fileError) {
            const errorLine = fileError.stack.split('\n')[1].trim();
            logWithColor(`❌ Error procesando archivo ${file.name} en automatización ${automationId}:`, COLORS.RED);
            logWithColor(`   Mensaje: ${fileError.message}`, COLORS.RED);
            logWithColor(`   Línea: ${errorLine}`, COLORS.RED);
          }
        }
        
        logWithColor(`📨 Found ${num} new files for automation ${automationId}`, COLORS.CYAN);
        logWithColor(`✨ Finished processing automation ${automationId}\n`, COLORS.GREEN);

      } catch (error) {
        const errorLine = error.stack.split('\n')[1].trim();
        logWithColor(`❌ Error checking automation ${automationId}:`, COLORS.RED);
        logWithColor(`   Mensaje: ${error.message}`, COLORS.RED);
        logWithColor(`   Línea: ${errorLine}`, COLORS.RED);
      }
    }
  }
};

// Sistema de Procesamiento Distribuido
const DistributedProcessManager = {
  config: {
    maxMemoryPerProcess: 200, // MB
    totalServerMemory: 8192,  // 8GB en MB
    minProcesses: 2,
    maxProcesses: 10,
    processCheckInterval: 5000, // 5 segundos
    memoryThreshold: 0.8, // 80% de uso máximo
  },

  state: {
    activeProcesses: new Map(),
    processQueue: [],
    totalMemoryUsed: 0,
    lastProcessId: 0,
  },

  metrics: {
    processCreationTimes: [],
    processCompletionTimes: [],
    memoryUsageHistory: [],
    queueSizeHistory: [],
  },

  initialize: function() {
    this.startMonitoring();
    this.initializeProcesses();
    logWithColor('🚀 Sistema de Procesamiento Distribuido Iniciado', COLORS.GREEN);
  },

  initializeProcesses: function() {
    // Crear procesos iniciales
    const initialProcessCount = this.config.minProcesses;
    
    logWithColor(`\n🔄 Inicializando ${initialProcessCount} procesos...`, COLORS.CYAN);
    
    for (let i = 0; i < initialProcessCount; i++) {
      this.createProcess();
    }

    // Mostrar tabla de estado inicial
    const statusTable = [
      '┌' + '─'.repeat(60) + '┐',
      '│' + ' '.repeat(20) + '📊 ESTADO INICIAL' + ' '.repeat(20) + '│',
      '├' + '─'.repeat(60) + '┤',
      '│' + ' '.repeat(60) + '│',
      '│ 🔄 Procesos Activos: ' + ' '.repeat(35 - String(this.state.activeProcesses.size).length) + this.state.activeProcesses.size + ' │',
      '│ 💾 Memoria por Proceso: ' + ' '.repeat(30 - String(this.config.maxMemoryPerProcess).length) + this.config.maxMemoryPerProcess + 'MB │',
      '│ 📈 Memoria Total: ' + ' '.repeat(35 - String(this.config.totalServerMemory/1024).length) + (this.config.totalServerMemory/1024).toFixed(1) + 'GB │',
      '│ ⏱️  Intervalo de Monitoreo: ' + ' '.repeat(25 - String(this.config.processCheckInterval/1000).length) + this.config.processCheckInterval/1000 + 's │',
      '│' + ' '.repeat(60) + '│',
      '└' + '─'.repeat(60) + '┘'
    ];

    console.log('\n' + COLORS.BRIGHT + COLORS.CYAN + statusTable.join('\n') + COLORS.RESET + '\n');
  },

  createProcess: function() {
    const processId = ++this.state.lastProcessId;
    const process = {
      id: processId,
      queue: [],
      active: true,
      memoryUsage: 0,
      startTime: Date.now(),
      tasksCompleted: 0,
      lastTaskTime: null,
    };

    const worker = new Worker(__dirname + '/processWorker.js');
    worker.on('message', (message) => this.handleWorkerMessage(processId, message));
    worker.on('error', (error) => this.handleWorkerError(processId, error));

    process.worker = worker;
    this.state.activeProcesses.set(processId, process);
    
    logWithColor(`✨ Nuevo proceso creado (ID: ${processId})`, COLORS.CYAN);
    
    // Mostrar métricas después de crear un proceso
    this.analyzeMetrics();
    
    return processId;
  },

  distributeTasks: function() {
    const availableProcesses = Array.from(this.state.activeProcesses.values())
      .filter(p => p.queue.length < 5); // Máximo 5 tareas por proceso

    if (availableProcesses.length === 0 && this.state.activeProcesses.size < this.config.maxProcesses) {
      this.createProcess();
      return;
    }

    const tasks = this.state.processQueue.splice(0, this.calculateOptimalBatchSize());
    const distribution = this.calculateOptimalDistribution(tasks, availableProcesses);

    for (const [processId, processTasks] of Object.entries(distribution)) {
      const process = this.state.activeProcesses.get(processId);
      process.queue.push(...processTasks);
      process.worker.postMessage({
        type: 'NEW_TASKS',
        tasks: processTasks
      });
    }
  },

  calculateOptimalBatchSize: function() {
    const availableMemory = this.config.totalServerMemory - this.state.totalMemoryUsed;
    const maxTasks = Math.floor(availableMemory / this.config.maxMemoryPerProcess);
    return Math.min(maxTasks, 10); // Máximo 10 tareas por batch
  },

  calculateOptimalDistribution: function(tasks, processes) {
    const distribution = {};
    const processLoads = new Map(processes.map(p => [p.id, p.queue.length]));

    tasks.forEach(task => {
      const leastLoadedProcess = Array.from(processLoads.entries())
        .sort((a, b) => a[1] - b[1])[0][0];
      
      distribution[leastLoadedProcess] = distribution[leastLoadedProcess] || [];
      distribution[leastLoadedProcess].push(task);
      processLoads.set(leastLoadedProcess, processLoads.get(leastLoadedProcess) + 1);
    });

    return distribution;
  },

  startMonitoring: function() {
    setInterval(() => {
      this.collectMetrics();
    }, this.config.processCheckInterval);
  },

  collectMetrics: function() {
    const currentMetrics = {
      timestamp: Date.now(),
      activeProcesses: this.state.activeProcesses.size,
      totalMemoryUsed: this.state.totalMemoryUsed,
      queueSize: this.state.processQueue.length,
      averageProcessLoad: this.calculateAverageProcessLoad(),
    };

    this.metrics.memoryUsageHistory.push(currentMetrics);
  },

  getLatestMetrics: function() {
    if (this.metrics.memoryUsageHistory.length === 0) {
      return {
        averageProcessLoad: 0,
        totalMemoryUsed: 0,
        queueSize: 0,
        activeProcesses: 0
      };
    }
    return this.metrics.memoryUsageHistory[this.metrics.memoryUsageHistory.length - 1];
  },

  analyzeMetrics: function() {
    const metrics = this.getLatestMetrics();
    
    // Crear tabla de métricas
    const metricsTable = [
      '┌' + '─'.repeat(60) + '┐',
      '│' + ' '.repeat(20) + '📊 MÉTRICAS DEL SISTEMA' + ' '.repeat(20) + '│',
      '├' + '─'.repeat(60) + '┤',
      '│' + ' '.repeat(60) + '│',
      '│ 🔄 Procesos Activos: ' + ' '.repeat(35 - String(metrics.activeProcesses).length) + metrics.activeProcesses + ' │',
      '│ 📦 Tamaño de Cola: ' + ' '.repeat(35 - String(metrics.queueSize).length) + metrics.queueSize + ' │',
      '│ 💾 Memoria en Uso: ' + ' '.repeat(35 - String((metrics.totalMemoryUsed/1024).toFixed(2)).length) + (metrics.totalMemoryUsed/1024).toFixed(2) + 'GB │',
      '│ 📈 Carga Promedio: ' + ' '.repeat(35 - String((metrics.averageProcessLoad * 100).toFixed(1)).length) + (metrics.averageProcessLoad * 100).toFixed(1) + '% │',
      '│' + ' '.repeat(60) + '│',
      '└' + '─'.repeat(60) + '┘'
    ];

    console.log('\n' + COLORS.BRIGHT + COLORS.CYAN + metricsTable.join('\n') + COLORS.RESET + '\n');
  },

  calculateAverageProcessLoad: function() {
    const processes = Array.from(this.state.activeProcesses.values());
    if (processes.length === 0) return 0;
    
    const totalLoad = processes.reduce((sum, p) => sum + p.queue.length, 0);
    return totalLoad / (processes.length * 5); // 5 es el máximo de tareas por proceso
  },

  optimizeProcesses: function() {
    const metrics = this.getLatestMetrics();
    
    if (metrics.averageProcessLoad > 0.8 && this.state.activeProcesses.size < this.config.maxProcesses) {
      this.createProcess();
    } else if (metrics.averageProcessLoad < 0.2 && this.state.activeProcesses.size > this.config.minProcesses) {
      this.terminateLeastLoadedProcess();
    }
  },

  handleWorkerMessage: function(processId, message) {
    const process = this.state.activeProcesses.get(processId);
    
    switch (message.type) {
      case 'TASK_COMPLETED':
        process.tasksCompleted++;
        process.lastTaskTime = Date.now();
        this.updateProcessMetrics(processId, message.metrics);
        logWithColor(`✅ Tarea completada en proceso ${processId}`, COLORS.GREEN);
        break;
      
      case 'MEMORY_UPDATE':
        this.updateProcessMemory(processId, message.memoryUsage);
        break;
      
      case 'ERROR':
        this.handleProcessError(processId, message.error);
        break;
    }
  },

  updateProcessMemory: function(processId, memoryUsage) {
    const process = this.state.activeProcesses.get(processId);
    const oldMemory = process.memoryUsage;
    process.memoryUsage = memoryUsage;
    this.state.totalMemoryUsed = this.state.totalMemoryUsed - oldMemory + memoryUsage;
  },

  handleProcessError: function(processId, error) {
    logWithColor(`❌ Error en proceso ${processId}: ${error}`, COLORS.RED);
    // Implementar lógica de recuperación si es necesario
  },

  terminateLeastLoadedProcess: function() {
    const processes = Array.from(this.state.activeProcesses.values());
    const leastLoaded = processes.sort((a, b) => a.queue.length - b.queue.length)[0];
    
    if (leastLoaded && leastLoaded.queue.length === 0) {
      leastLoaded.worker.terminate();
      this.state.activeProcesses.delete(leastLoaded.id);
      logWithColor(`🛑 Proceso ${leastLoaded.id} terminado por baja carga`, COLORS.YELLOW);
      
      // Mostrar métricas después de eliminar un proceso
      this.analyzeMetrics();
    }
  },

  addTask: function(task) {
    console.log('\n📥 Añadiendo nueva tarea al procesador distribuido:');
    console.log(`- ID: ${task.id}`);
    console.log(`- Tipo: ${task.type}`);
    console.log(`- Cola actual: ${this.state.processQueue.length}`);
    console.log(`- Procesos activos: ${this.state.activeProcesses.size}`);

    this.state.processQueue.push(task);
    this.distributeTasks();
    
    logWithColor(
      `📊 Estado actual (Cola: ${this.state.processQueue.length}, ` +
      `Procesos: ${this.state.activeProcesses.size}, ` +
      `Memoria: ${(this.state.totalMemoryUsed / 1024).toFixed(2)}GB)`,
      COLORS.BLUE
    );
  }
};

// Modificar el automationQueue existente para usar el sistema distribuido
const automationQueue = {
  addToQueue: function(item) {
    DistributedProcessManager.addTask({
      type: 'AUTOMATION',
      data: item,
      priority: this.calculatePriority(item)
    });
  },
  calculatePriority: function(item) {
    return {
      score: 0,
      factors: {
        timeInQueue: 0,
        taskType: 1,
        resourceIntensity: 0.5
      }
    };
  }
};

// Inicializar el sistema distribuido
DistributedProcessManager.initialize();
outlookPoller.start();

// Modify the validAutomate function to use the polling system
const validAutomate = async () => {
  try {
    if (!global.automationValidActive) {
      global.automationValidActive = true;
      global.automationValidActiveTime = new Date().toISOString();

      const dbAutomations = await connectDB(`db_automations`);

      try {
        const BATCH_SIZE = 1000;
        let automates = [];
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
            automates = automates.concat(batch.docs);
            lastId = batch.docs[batch.docs.length - 1]._id;
            hasMore = batch.docs.length === BATCH_SIZE;
          } else {
            hasMore = false;
          }
        }

        if (!automates.length) {
          logWithColor('ℹ️  No automations to process.', COLORS.YELLOW);
          return;
        }

        // Crear tabla de configuración
        let configTable = [
          '┌' + '─'.repeat(50) + '┐',
          '│' + ' '.repeat(15) + '🚀 SYSTEM CONFIGURATION' + ' '.repeat(15) + '│',
          '├' + '─'.repeat(50) + '┤',
          '│' + ' '.repeat(50) + '│',
          '│ 📊 Total Automations: ' + ' '.repeat(25 - String(automates.length).length) + automates.length + ' │',
          '│ ⏱️  Polling Interval: ' + ' '.repeat(25 - String(outlookPoller.checkInterval/1000).length) + outlookPoller.checkInterval/1000 + 's │',
          '│ 🔄 Batch Size: ' + ' '.repeat(30 - String(BATCH_SIZE).length) + BATCH_SIZE + ' │',
          '│' + ' '.repeat(50) + '│',
          '└' + '─'.repeat(50) + '┘'
        ];

        console.log('\n' + COLORS.BRIGHT + COLORS.CYAN + configTable.join('\n') + COLORS.RESET + '\n');

        let processed = 0;

        for (const automate of automates) {
          try {
            const id = automate.userId.split("_").pop();
            const dbAuth = await connectDB(`db_${id}_auth`);
            const dbAccounts = await connectDB(`db_accounts`);

            let user = await dbAccounts.find({
              selector: {
                _id: automate.userId,
                tokenGPT: { $exists: true }
              },
              fields: ['tokenGPT']
            });

            if (!user.docs.length) {
              console.log(`⚠️ Usuario sin token GPT: ${automate.userId}`);
              processed++;
              continue;
            }

            user = user.docs[0];
            const tokenGPT = user.tokenGPT;

            let auth = await dbAuth.find({
              selector: {
                userId: id,
                type: 'Telematel',
              },
              fields: ['j_username', 'j_password', 'host', 'port'],
              limit: 1
            });

            if (!auth.docs.length) {
              console.log(`⚠️ Usuario sin autenticación Telematel: ${automate.userId}`);
              processed++;
              continue;
            }
            auth = auth.docs[0];
            
            console.log(`\n🔄 Procesando automatización:`);
            console.log(`- ID: ${automate._id}`);
            console.log(`- Usuario: ${automate.userId}`);
            console.log(`- Automatizaciones activas antes: ${outlookPoller.activeAutomations.size}`);
            
            // Añadir al sistema de polling
            outlookPoller.addAutomation(automate._id, {
              automate,
              tokenGPT,
              auth
            });


            // console.log(`- Automatizaciones activas después: ${outlookPoller.activeAutomations.size}`);
            processed++;

            // Mostrar barra de progreso
            // const progress = Math.round((processed / totalAutomations) * 100);
            // const filledBlocks = Math.max(0, Math.floor(progress / 5));
            // const emptyBlocks = Math.max(0, 20 - filledBlocks);
            // const progressBar = '█'.repeat(filledBlocks) + '░'.repeat(emptyBlocks);
            // process.stdout.write(`\r${COLORS.CYAN}[${progressBar}] ${progress}% - Processing automation ${processed}/${totalAutomations}${COLORS.RESET}`);

          } catch (error) {
            console.error(`\n${COLORS.RED}❌ Error setting up automation ${automate._id}: ${error.message}${COLORS.RESET}`);
          }
        }

        console.log('\n\n' + COLORS.GREEN + '✨ All automations set up for polling.' + COLORS.RESET + '\n');

      } catch (error) {
        console.error(COLORS.RED + '❌ Error in automation setup: ' + error.message + COLORS.RESET);
        global.automationValidActive = false;
      }

      return {
        success: true,
        message: "Automations set up for polling",
      };

    } else {
      if (global.automationValidJob) {
        global.automationValidJob.cancel();
        global.automationValidJob = null;
      }

      return {
        success: true,
        message: "Already active automate",
        time: global.automationActiveTime
      };
    }

  } catch (error) {
    console.log(COLORS.RED + "❌ Error automation: " + error.message + COLORS.RESET);
    return {
      success: false,
      message: "Error validating automate",
    };
  }
};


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
