const { connectDB } = require("../../controllers/utils");
const { parentPort } = require('worker_threads');
const { getGPTDataTelematel } = require('./pdf');
const { getGPTData } = require('./gpt')
const { saveNotificationData, saveAttachmentData } = require("./utils");

const { telematelFilter } = require("./api/telematel");
const { filterGoogleSheet } = require('./api/googlesheet')

// Suprimir mensajes de AWS SDK
process.env.AWS_SDK_JS_SUPPRESS_MAINTENANCE_MODE_MESSAGE = '1';

// Configurar console.log para que solo muestre mensajes importantes
const originalConsoleLog = console.log;
console.log = function (...args) {
  // Solo mostrar logs que empiecen con emojis o sean errores
  if (args[0]?.startsWith('\n') || args[0]?.includes('❌')) {
    originalConsoleLog.apply(console, args);
  }
};

console.log('🚀 Worker iniciado');

// Procesar tareas recibidas
parentPort.on('message', async (message) => {
  try {
    console.log('📥 Worker recibió mensaje:', message.type);
    switch (message.type) {
      case 'NEW_TASKS':
        console.log(`📦 Procesando ${message.tasks.length} tareas nuevas`);
        for (const task of message.tasks) {
          console.log(`\n🔄 Procesando tarea ${task.id} (${task.name})`);

          if (task.type === 'AUTOMATION') {
            const { result, tokenGPT, userId, db, auth, type } = task.data;

            const db_doc = await connectDB(`db_${userId}_docs`);
            // Procesar el documento con GPT

            let fileBuffer;
            if (result.contentBytes) {
              fileBuffer = Buffer.from(result.contentBytes, 'base64');
            } else if (result.buffer) {
              fileBuffer = result.buffer;
            } else {
              throw new Error('No se encontró contenido del archivo');
            }

            // Crear objeto de archivo similar a multer
            const file = {
              buffer: fileBuffer,
              originalname: result.name,
              mimetype: result.contentType,
              size: result.size
            };

            console.log(`es ${type}`)


            let processedData = null;
            let telematel = null;

            processedData = await getGPTDataTelematel({
              attach: file,
              token: tokenGPT
            });

            if (processedData.invoiceDate == 'NOT FOUND' || processedData.totalAmount == 'NOT FOUND') {
              await db_doc.insert({
                _id: db._id,
                _rev: db._rev,
                status: 'processed',
                statusAt: new Date().toISOString(),
                name: result.name,
                size: result.size,
                mimeType: result.contentType
              })
              
              processedData = await getGPTData({
                attach: file,
                token: tokenGPT
              });
              // console.log(`\n attachmentData sheetData ${JSON.stringify(processedData)}`)

              const spreadsheetId = "18ObbzTc5g-SzvFjw78PjOtwmZKdayqJcVr7_rwd4z5Q"

              let { sheetName = 'spam', ...sheetData } = processedData;
              // console.log(`\n attachmentData sheetname ${sheetName}`)
              const processedSheetData = Object.entries(sheetData).reduce((acc, [key, value]) => {
                acc[key] = typeof value === 'object' && value !== null ? JSON.stringify(value) : value;
                return acc;
              }, {});

              const result_sheet = await filterGoogleSheet(spreadsheetId, sheetName, [{
                processedData: processedSheetData
              }])

              // console.log("result_sheet", result_sheet)
              console.log('❌ Document skipped - Invalid invoice date or total amount');

              return parentPort.postMessage({
                type: 'TASK_COMPLETED',
                taskId: task.id,
                metrics: {
                  processedData: processedData,
                  googleSheets: result_sheet
                }
              });

              // return parentPort.postMessage({
              //   type: 'TASK_COMPLETED',
              //   taskId: task.id,
              //   status: 'skipped',
              //   message: 'Invalid invoice data - Required fields missing'
              // });
            }

            telematel = await telematelFilter({
              processedData: processedData,
              config: {
                host: auth.host,
                port: auth.port,
                username: auth.username,
                password: auth.password,
              }
            });

          



            // const updateDoc = {
            //   // _id: result.contentId,
            //   _id: db._id,
            //   _rev: db._rev,
            //   status: 'processed',
            //   statusAt: new Date().toISOString(),
            //   name: result.name,
            //   size: result.size,
            //   mimeType: result.contentType
            // };

            // const newDoc = await db_doc.insert(updateDoc);
            // console.log(`📄 Nuevo documento añadido: ${result.name}`);
            await saveNotificationData({
              userId: userId
            })
            /* Complicado */
            await saveAttachmentData({
              userId: userId,
              docId: db._id,
              dovRev: db._rev,
              data: processedData,
            });

            // Enviar mensaje al proceso principal con los resultados usando parentPort


            parentPort.postMessage({
              type: 'TASK_COMPLETED',
              taskId: task.id,
              metrics: {
                processedData: processedData,
                telematel: telematel
              }
            });

            // Log adicional para confirmar que se envió el mensaje
            console.log(`✅ Tarea ${task.id} completada y mensaje enviado al proceso principal`);
          }

          // Enviar métricas de memoria
          const memoryUsage = process.memoryUsage();
          parentPort.postMessage({
            type: 'MEMORY_UPDATE',
            memoryUsage: memoryUsage.heapUsed / 1024 / 1024 // Convertir a MB
          });
        }
        break;
    }
  } catch (error) {
    console.error('❌ Error no capturado en worker:', error);
    parentPort.postMessage({
      type: 'ERROR',
      error: error.message
    });
  }
});

// Manejar rechazos de promesas no manejados
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Promesa rechazada no manejada:', reason);
  parentPort.postMessage({
    type: 'ERROR',
    error: reason.message || reason
  });
}); 