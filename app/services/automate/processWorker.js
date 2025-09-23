// const { connectDB } = require("../../controllers/utils");
const { parentPort, workerData } = require('worker_threads');
const { getGPTDataTelematel } = require('./pdf');
// const { getGPTData } = require('./gpt')
const { saveNotificationData, saveAttachmentData } = require("./utils");

const { v4: uuidv4 } = require('uuid');

const { sendEmailWithOutlook } = require('./api/outlook')


// const { filterGoogleSheet } = require('./api/googlesheet')

const { createFolder, putFile } = require('../../controllers/scaleway')

// const { processItems } = require('./pdf')
const { flattenTextNodes, connectDB } = require('../../controllers/utils')

const axios = require('axios');
const fs = require("fs");
const path = require("path");

const facturaXMLPath = path.join(__dirname, "../telematel/fac_data.txt");
const albaranXMLPath = path.join(__dirname, "../telematel/alb_data.txt");

const facturaXML = fs.readFileSync(facturaXMLPath, "utf-8");
const albaranXML = fs.readFileSync(albaranXMLPath, "utf-8");

const convert = require("xml-js");



const originalConsoleLog = console.log;
console.log = function (...args) {
  if (args[0]?.startsWith('\n') || args[0]?.includes('❌')) {
    originalConsoleLog.apply(console, args);
  }
};


const logWithColor = (message, color = COLORS.WHITE, bgColor = '') => {
  console.log(`${bgColor}${color}${message}${COLORS.RESET}`);
};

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
}

parentPort.on('message', async (message) => {
  try {
    console.log('📥 Worker recibió mensaje:', message.type);
    switch (message.type) {
      case 'NEW_TASKS':
        console.log(`📦 Procesando ${message.tasks.length} tareas nuevas`);

        // Concurrency control: run multiple CHAT tasks in parallel up to chatConcurrency
        const chatConcurrency = (workerData && workerData.chatConcurrency) || 8;
        const running = new Set();

        const runTask = async (task) => {
          running.add(task.id);

          logWithColor(`\n📧 Procesando tarea (${task.name})\n`, COLORS.MAGENTA);

          if (task.type === 'AUTOMATION') {
            const { result, tokenGPT, userId, selectedWorkspace, emailSender, db, auth, automate, pageCost = 0.20 } = task.data;

            const file = {
              buffer: result.buffer,
              originalname: result.name,
              mimetype: result.contentType,
              size: result.size
            };


            let processedData = null;
            let telematel = null;


            processedData = await getGPTDataTelematel({
              attach: file,
              token: tokenGPT
            });

            // console.log(`\n 555555555555555555 ${JSON.stringify(processedData)}`)

            // if (processedData.documentType === 'NOT FOUND') {
            //   return parentPort.postMessage({
            //     type: 'TASK_COMPLETED',
            //     taskId: task.id,
            //     metrics: {
            //       cost: 0,
            //       // processedData: processedData
            //     }
            //   })
            // }


            const day = new Date().getDate();
            const month = new Date().getMonth() + 1;
            const year = new Date().getFullYear();
            const documentType = processedData?.documentType || 'documento';
            const documentFileName = file.originalname;
            const documentStatus = 'false';

            if (processedData.error) {

              await sendEmailWithOutlook({
                userId: userId,
                selectedWorkspace: selectedWorkspace,
                automate: automate,
                emailHtml: `1-[${emailSender}] ha enviado un email y se ha detectado un ${documentType} [${documentFileName}] el día ${day} de ${month} del ${year}. La conexión a GoManager ha sido ${documentStatus} \n [${processedData.error}]`,
                emailTo: automate?.selectedEmailConnection?.email,
                emailSubject: 'Notificación FacturaGPT'
              })


              const dbDoc = await connectDB(`db_${selectedWorkspace}_docs`);
              let updatedDoc = await dbDoc.find({
                selector: {
                  // _id: db._id
                  id: db.id
                }
              });

              if (updatedDoc.docs.length > 0) {
                updatedDoc = updatedDoc.docs[0];
                updatedDoc.status = 'processed';
                updatedDoc.statusAt = new Date().toISOString();
                await dbDoc.insert(updatedDoc);

                console.log(`\n updatedDoc ${JSON.stringify(updatedDoc)}`);
              }


              return parentPort.postMessage({
                type: 'TASK_COMPLETED',
                taskId: task.id,
                metrics: {
                  cost: processedData.pages * pageCost,
                  processedData: processedData
                }
              })
            }

            const { telematelFilter } = require('./api/telematel')



            if(processedData.documentType === 'NOT FOUND') {
             
            }

            telematel = await telematelFilter({
              processedData: processedData,
              config: {
                host: auth.host,
                port: auth.port,
                username: auth.j_username,
                password: auth.j_password,
              }
            });

            console.log(`\n 111send message ${JSON.stringify(processedData)}`)
            console.log(`\n 222222222222222222 send message ${JSON.stringify(telematel)}`)



            const today = new Date();
            const dateFolder = `${String(today.getDate()).padStart(2, '0')}-${String(today.getMonth() + 1).padStart(2, '0')}-${today.getFullYear()}`;
            const nameFolder = processedData.clientCif || 'default';
            const folderPath = `${userId}/${dateFolder}/${nameFolder}/`;

            await createFolder(
              'factura-gpt',
              folderPath
            )


            await putFile(
              'factura-gpt',
              `${userId}/FILE-${uuidv4()}_${result.name}`,
              result.buffer,
              result.contentType
            )


            await saveNotificationData({
              userId: userId
            })

            await saveAttachmentData({
              docId: db._id,
              data: processedData,
              user: {
                _id: userId,
                selectedWorkspace: selectedWorkspace
              }
            });




            if (telematel.error) {
              await sendEmailWithOutlook({
                userId: userId,
                selectedWorkspace: selectedWorkspace,
                automate: automate,
                emailHtml: `2-[${emailSender}] ha enviado un email y se ha detectado un ${documentType} [${documentFileName}] el día ${day} de ${month} del ${year}. La conexión a GoManager ha sido ${documentStatus} \n [${processedData.error}]`,
                emailTo: automate?.selectedEmailConnection?.email,
                emailSubject: 'Notificación FacturaGPT'
              })
            }


            const dbDoc = await connectDB(`db_${selectedWorkspace}_docs`);
            let updatedDoc = await dbDoc.find({
              selector: {
                // _id: db._id
                id: db.id
              }
            });

            if (updatedDoc.docs.length > 0) {
              updatedDoc = updatedDoc.docs[0];
              updatedDoc.status = 'processed';
              updatedDoc.statusAt = new Date().toISOString();
              await dbDoc.insert(updatedDoc);

              console.log(`\n updatedDoc ${JSON.stringify(updatedDoc)}`);
            }


            parentPort.postMessage({
              type: 'TASK_COMPLETED',
              taskId: task.id,
              metrics: {
                cost: processedData.pages * pageCost,
                telematel: telematel.data
              }
            });

            console.log(`✅ Tarea ${task.id} completada y mensaje enviado al proceso principal`);
          }

          if (task.type === 'CHAT') {
            try {
              const { token, systemPrompt, meta, conf, emailSender } = task.data || {};
              if (!token || !systemPrompt) {
                throw new Error('CHAT task missing token or systemPrompt');
              }

              const response = await axios({
                method: 'post',
                url: 'https://api.openai.com/v1/chat/completions',
                headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
                },
                data: {
                  model: 'gpt-4o-mini',
                  messages: systemPrompt,
                  stream: true
                },
                responseType: 'stream'
              });

              let finalText = '';
              let buffer = '';
              const MIN_CHUNK_SIZE = 30;
              let timestamp = new Date().toISOString();

              await new Promise((resolve, reject) => {
                response.data.on('data', chunk => {
                  const lines = chunk.toString().split('\n').filter(line => line.trim() !== '');
                  for (const line of lines) {
                    if (!line.startsWith('data: ')) continue;
                    const jsonStr = line.replace('data: ', '');
                    if (jsonStr === '[DONE]') continue;
                    try {
                      const json = JSON.parse(jsonStr);
                      const content = json.choices?.[0]?.delta?.content;
                      if (content) {
                        buffer += content;
                        if (buffer.length >= MIN_CHUNK_SIZE) {
                          parentPort.postMessage({
                            type: 'CHAT_STREAM',
                            taskId: task.id,
                            chunk: { text: buffer, timestamp },
                          });
                          finalText += buffer;
                          buffer = '';
                        }
                      }
                    } catch (e) {
                    }
                  }
                });

                response.data.on('end', () => {
                  if (buffer) {
                    parentPort.postMessage({
                      type: 'CHAT_STREAM',
                      taskId: task.id,
                      chunk: { text: buffer, timestamp },
                    });
                    finalText += buffer;
                    buffer = '';
                  }
                  resolve();
                });
                response.data.on('error', (err) => reject(err));
              });

              parentPort.postMessage({
                type: 'TASK_COMPLETED',
                taskId: task.id,
                task: { type: 'CHAT', id: task.id },
                metrics: { finalText }
              });

              const memoryUsage = process.memoryUsage();
              parentPort.postMessage({
                type: 'MEMORY_UPDATE',
                memoryUsage: memoryUsage.heapUsed / 1024 / 1024
              });

            } catch (err) {
              parentPort.postMessage({
                type: 'ERROR',
                error: err.message || String(err)
              });
            }
          }

          const memoryUsage = process.memoryUsage();
          parentPort.postMessage({
            type: 'MEMORY_UPDATE',
            memoryUsage: memoryUsage.heapUsed / 1024 / 1024
          });

          running.delete(task.id);
        };

        const queue = [...message.tasks];
        const launchNext = async () => {
          while (running.size < chatConcurrency && queue.length) {
            const next = queue.shift();
            runTask(next);
          }
          if (queue.length || running.size) {
            setTimeout(launchNext, 10);
          }
        };

        launchNext();
        break;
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

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Promesa rechazada no manejada:', reason);
  parentPort.postMessage({
    type: 'ERROR',
    error: reason.message || reason
  });
});




















