const { connectDB } = require("../../controllers/utils");
const { parentPort } = require('worker_threads');
const { getGPTDataTelematel } = require('./pdf');
const { getGPTData } = require('./gpt')
const { saveNotificationData, saveAttachmentData } = require("./utils");

// const { telematelFilter } = require("./api/telematel");
const { filterGoogleSheet } = require('./api/googlesheet')


// const { catchedAsync, response } = require("../../utils/err");
const { processItems } = require('./pdf')
const { flattenTextNodes } = require('../../controllers/utils')

const axios = require('axios');
const fs = require("fs");
const path = require("path");

const facturaXMLPath = path.join(__dirname, "../telematel/fac_data.txt");
const albaranXMLPath = path.join(__dirname, "../telematel/alb_data.txt");

const facturaXML = fs.readFileSync(facturaXMLPath, "utf-8"); // Leer como texto
const albaranXML = fs.readFileSync(albaranXMLPath, "utf-8"); // Leer como texto

const convert = require("xml-js");



// Suprimir mensajes de AWS SDK
// process.env.AWS_SDK_JS_SUPPRESS_MAINTENANCE_MODE_MESSAGE = '1';



// Configurar console.log para que solo muestre mensajes importantes
const originalConsoleLog = console.log;
console.log = function (...args) {
  // Solo mostrar logs que empiecen con emojis o sean errores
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
          // console.log(`\n🔄 Procesando tarea (${task.name})`);

          logWithColor(`\n📧 Procesando tarea (${task.name})\n`, COLORS.MAGENTA);

          if (task.type === 'AUTOMATION') {
            const { result,tokenGPT, userId, db, auth, pageCost = 0.20 } = task.data;
            
            // console.log('result 101 =>', JSON.stringify(result))
            const db_doc = await connectDB(`db_${userId}_docs`);
            // Procesar el documento con GPT

            // let fileBuffer = result.;
            // if (result.contentBytes) {
            //   fileBuffer = Buffer.from(result.contentBytes, 'base64');
            // } else if (result.buffer) {
            //   fileBuffer = result.buffer;
            // } else {
            //   throw new Error('No se encontró contenido del archivo');
            // }

            // Crear objeto de archivo similar a multer
            const file = {
              buffer: result.buffer,
              originalname: result.name,
              mimetype: result.contentType,
              size: result.size
            };

            
            let processedData = null;
            let telematel = null;

            // console.log('\n\nfile 101 =>', file)

            processedData = await getGPTDataTelematel({
              attach: file,
              token: tokenGPT
            });

            // console.log("\n\nprocessedData", processedData)

            // console.log('\nprocessedData 101 =>', file)
            // console.log('\nprocessedData 101 =>', processedData)

            if(processedData.error) {
              return parentPort.postMessage({
                type: 'TASK_COMPLETED',
                taskId: task.id,
                metrics: {
                  cost: processedData.pages * pageCost,
                  processedData: processedData
                }
              })
            }

            if (processedData.documentType !== 'factura' && processedData.documentType !== 'albarán') {
            // if (processedData.invoiceDate == 'NOT FOUND' || processedData.totalAmount == 'NOT FOUND') {
              await db_doc.insert({
                _id: db._id,
                _rev: db._rev,
                status: 'processed',
                statusAt: new Date().toISOString(),
                name: result.name,
                size: result.size,
                cost: processedData.pages * pageCost,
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
                  cost: processedData.pages * pageCost,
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




            // const telematel1 = await function_telematel()

            // console.log(`\ntelematel 10144 => ${JSON.stringify(telematel1)}`)

            // const { telematelFilter } = require("./api/telematel");
            telematel = await telematelFilter({
              processedData: processedData,
              config: {
                host: auth.host,
                port: auth.port,
                username: auth.j_username,
                password: auth.j_password,
              }
            });


          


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
                cost: processedData.pages * pageCost,
                // processedData: processedData,
                telematel: telematel.data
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























const telematelFilter = async ({
  processedData,
  config
}) => {
  // return "er5t6gfd"
  try {
    const { host, port, username, password } = config

    // console.log('\n\nprocessedData 101 =>', password)
    // return {
    //   success: true,
    //   data: '13456'
    // }

    let xmlFile;
    let xmlData;

    if (processedData?.documentType === "factura") {
      xmlFile = facturaXML;
    } else if (processedData?.documentType === "albarán") {
      xmlFile = albaranXML;
    }

    if (processedData?.documentType && xmlFile) {
      const json = convert.xml2json(xmlFile, {
        compact: true,
        spaces: 4,
      });

      xmlData = JSON.parse(json);
    }

    const obj = processItems(xmlData, processedData);
    let objFlatten = flattenTextNodes(obj)

    // console.log("\n\nobj", obj.delivery.lines[0])
    // console.log("\n\nobjFlatten", objFlatten.delivery)
    
    const tokenResponse = await axios.post(`http://${host}:${port}/gomanage/static/auth/j_spring_security_check`, {
      j_username: username,
      j_password: password
    }, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    }).catch(error => {
      throw new Error(`Error getting token: ${error.message}`);
    });

    if (!tokenResponse?.data?.access_token) {
      throw new Error('No access token received');
    }

    
    const documentType = processedData?.documentType || false
    
    let supplier = await getSupplier({
      token: tokenResponse.data.access_token,
      host: host,
      port: port,
      // id: processedData.clientCif
      id: processedData.clientCif.replace(/[\s-]/g,'')
    }).catch(error => {
      throw new Error(`Error getting supplier: ${error.message}`);
    });

    if (!supplier.success) {
      supplier = await getSupplier({
        token: tokenResponse.data.access_token,
        host: host,
        port: port,
        id: '12345678Z'
      }).catch(error => {
        throw new Error(`Error getting fallback supplier: ${error.message}`);
      });

      if (!supplier.success) {
        return {
          success: false,
          message: 'Supplier not found and create 9999'
        }
      }

      if (documentType === "factura") {
        objFlatten.invoice.vendor_id = '9999'
        objFlatten.invoice.vat_number = '12345678Z'
      } else if (documentType === "albarán") {
        objFlatten.delivery.vendor_id = '9999'
        objFlatten.delivery.vat_number = '12345678Z'
      }
    } else {
      if (documentType === "factura") {
        objFlatten.invoice.vendor_id = supplier?.supplier?.code
      } else if (documentType === "albarán") {
        objFlatten.delivery.vendor_id = supplier?.supplier?.code
      }
    }

    const supplierType = supplier?.supplier?.supplier_type || false

    if (documentType === "factura") {
      if (!supplierType) {
        const product = await getProduct({
          token: tokenResponse.data.access_token,
          host: host,
          port: port,
          reference: supplier?.supplier?.user_character4
        }).catch(error => {
          throw new Error(`Error getting product: ${error.message}`);
        });

        objFlatten.invoice.lines = [{
          product_id: supplier?.supplier?.user_character4,
          description: product?.product?.description_short,
          supplier_delivery_note_id: '',
          quantity: parseFloat(1.00),
          price_quantity: parseFloat(1.00),
          discount_1: parseFloat(0.00),
          notification_line_number: 1,
          line_order: 1,
          price: parseFloat(processedData.partialAmount.toString().replace(',', '.')),
          line_type: 'S'
        }]

        objFlatten.invoice.taxes = [{
          tax_id: 1,
          tax_type: 1,
          tax_base: parseFloat(processedData.partialAmount.toString().replace(',', '.')),
          tax_amount: parseFloat(processedData.taxesAmount.toString().replace(',', '.')),
          invoice_tax_amount: parseFloat(processedData.totalAmount.toString().replace(',', '.')),
          tax_rate: parseFloat(processedData.taxesRate.toString().replace(',', '.')),
          description_type_tax: 'IVA',
          type_tax: 'IVA'
        }]

        objFlatten.invoice.invoice_type = 'S'
      } else {
        const summedPrices = {};

        for (let line of objFlatten.invoice.lines) {
          const noteId = line.supplier_delivery_note_id?.replace('R-', '') || '';
          if (!summedPrices[noteId]) {
            summedPrices[noteId] = 0;
          }
          summedPrices[noteId] += (line.price * line.price_quantity);
        }

        const newLines = Object.entries(summedPrices).map(([noteId, totalPrice], index) => ({
          product_id: supplier.supplier.user_character4,
          supplier_delivery_note_id: noteId,
          quantity: 1.00,
          price_quantity: 1.00,
          discount_1: 0.00,
          notification_line_number: index + 1,
          line_order: index + 1,
          price: totalPrice,
          line_type: 'A'
        }));

        objFlatten.invoice.lines = newLines;
      }

      objFlatten.invoice.taxes = [{
        tax_line: 1,
        tax_id: 1,
        tax_type: 1,
        tax_base: parseFloat(processedData.partialAmount.toString().replace(',', '.')),
        tax_amount: parseFloat(processedData.taxesAmount.toString().replace(',', '.')),
        invoice_tax_amount: parseFloat(processedData.totalAmount.toString().replace(',', '.')),
        tax_rate: parseFloat(processedData.taxesRate.toString().replace(',', '.')),
        description_type_tax: 'IVA',
        type_tax: 'IVA'
      }]

      if (processedData.taxesAmountIRPF !== 'NOT FOUND') {
        objFlatten.invoice.taxes.push({
          tax_line: 2,
          tax_id: 1,
          tax_type: 1,
          tax_base: parseFloat(processedData.partialAmount.toString().replace(',', '.')),
          tax_amount: parseFloat(processedData.taxesAmountIRPF.toString().replace(',', '.')),
          invoice_tax_amount: parseFloat(processedData.totalAmount.toString().replace(',', '.')),
          tax_rate: parseFloat(processedData.taxesRateIRPF.toString().replace(',', '.')),
          description_type_tax: 'IRPF',
          type_tax: 'IRPF'
        })
      }

      delete objFlatten.invoice.vendor_id
      objFlatten.invoice.invoice_type = 'A'

      const api_factura = await axios.post(`http://${host}:${port}/gomanage/web/data/apitmt-purchases-invoicenotifications/`, {
        ...objFlatten.invoice
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${tokenResponse.data.access_token}`
        }
      }).catch(error => {
        console.log("\n\nERROR INVOICE", error);
        throw new Error(error);
      });

      return {
        success: true,
        // data: api_factura.data
        data: objFlatten.invoice
      }
      
    } else if (documentType === "albarán") {
      const products = []

      for (let line of objFlatten.delivery.lines) {
        if (!line.product_reference) {
          line.product_id = supplier?.supplier?.user_character4
        } else {
          const product = await getProduct({
            token: tokenResponse.data.access_token,
            host: host,
            port: port,
            id: objFlatten.delivery.vendor_id,
            reference: line.product_reference
          }).catch(error => {
            throw new Error(`Error getting product for delivery: ${error.message}`);
          });

          if (!product.success) {
            line.product_id = supplier?.supplier?.user_character4
          } else {
            line.product_id = product.product.product_id
            line.product_reference = product.product.product_reference
          }
        }

        products.push(line)
      }
      objFlatten.delivery.lines = products

      console.log("\n\nobjFlatten.delivery", objFlatten.delivery)
      const api_albaran = await axios.post(`http://${host}:${port}/gomanage/web/data/apitmt-purchases-deliverynotifications/`, {
        ...objFlatten.delivery
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${tokenResponse.data.access_token}`
        }
      }).catch(error => {
        throw new Error(`Error posting delivery: ${error}`);
      });

      return {
        success: true,
        // data: api_albaran.data
        data: objFlatten.delivery
      }
    }
  } catch (error) {
    // console.log("\n\nERROR ON XML FILTER", error.message);
    console.log("\n\nERROR ON XML FILTER", error);
    return {
      success: false,
      error: error.message
    }
  }
}



const getSupplier = async ({
  token,
  host,
  port,
  id,
}) => {
  try {


    const query = `query GetSupplier {
        master_files {
          suppliers(first: 1, where: {tax_identification_number: { equals: "${id}" }}) {
            totalCount
            nodes {
              tax_identification_number
              code
              supplier_type
              user_character4
            }
          }
        }
      }`

    const api_graphql = await axios.post(`http://${host}:${port}/gomanage/web/data/graphql/`, {
      query
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `OECP ${token}`
      }
    })

    const supplier = api_graphql.data.data.master_files.suppliers

    if (supplier.nodes.length === 0) {
      return {
        success: false,
      }
    }

    return {
      success: true,
      supplier: supplier.nodes[0]
    }

  } catch (error) {
    console.log('\nERROR ON GET SUPPLIER', error)
  }
}

const getProduct = async ({
  token,
  host,
  port,
  id,
  reference
}) => {
  try {
    let params = {}

    if (!id) {
      params = {
        product_id: reference
      }
    } else {
      params = {
        product_reference: reference,
        customer_id: parseInt(id)
      }
    }

    const api_product = await axios.get(`http://${host}:${port}/gomanage/web/data/apitmt-products/Get`, {
      params: params,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `OECP ${token}`
      }
    })

    const product = api_product.data
    if (!product?.product_id) {
      return {
        success: false,
      }
    }

    return {
      success: true,
      product: product
    }
  } catch (error) {
    console.log('\nERROR ON GET PRODUCT', error.response.data)
  }
}