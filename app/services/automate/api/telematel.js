const { catchedAsync, response } = require("../../../utils/err");
const axios = require('axios');
const { v4: uuidv4 } = require('uuid');

const fs = require("fs");
const path = require("path");

const facturaXMLPath = path.join(__dirname, "../../telematel/fac_data.txt");
const albaranXMLPath = path.join(__dirname, "../../telematel/alb_data.txt");

const facturaXML = fs.readFileSync(facturaXMLPath, "utf-8"); // Leer como texto
const albaranXML = fs.readFileSync(albaranXMLPath, "utf-8"); // Leer como texto

const { processItems } = require('../gpt')

const { flattenTextNodes } = require('../../../controllers/utils')

const convert = require("xml-js");

const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  accessKeyId: "SCW8EPCVF1YTQXK0AC7P",
  secretAccessKey: "cd4ea464-15e8-4baf-848d-8db28cd880cf",
  endpoint: "https://s3.fr-par.scw.cloud",
  s3ForcePathStyle: true,
});

// 27.0.174.150
// distri
// GOtmt%

const telematelFilter = async ({
  user,
  attach,
  processedData
}) => {
  try {

    const host = '200.234.237.191'
    const username = 'apirest'
    const password = 'yKWNA1996$'

    let xmlFile;
    let xmlData;

    const file_xml = `${attach.originalname.split(".")[0]}.xml`;

    if (processedData?.documentType === "factura") {
      xmlFile = facturaXML;
      uploadType = "factura";
    } else if (processedData?.documentType === "albarán") {
      xmlFile = albaranXML;
      uploadType = "albaran";
    }

    if (processedData?.documentType && xmlFile) {
      const json = convert.xml2json(xmlFile, {
        compact: true,
        spaces: 4,
      });

      xmlData = JSON.parse(json);
    }

    console.log('process data', processedData)
    const obj = processItems(xmlData, processedData);

    let objFlatten = flattenTextNodes(obj)




    const token = await axios.post(`http://${host}:8810/gomanage/static/auth/j_spring_security_check`, {
      j_username: username,
      j_password: password
    }, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    })

    // console.log('token', token)

    console.log('1234')
    // console.log('objFlatten.invoice.customer_id', objFlatten.invoice)
    // const supplier = {}
   

    const supplier = await getSupplier({
      token: token.data.access_token,
      host: host,
      // id: "11111111h"
      // id: objFlatten.invoice.customer_id
      // id: processedData.clientCif
      // id: 'A78923125'
      id: 'A79057048'
    })

    console.log('supplier', supplier)

    return false
    // if (!supplier.success) {
    //   /* ¿Cómo se factura este caso? */
    //   return {
    //     success: true,
    //     message: 'Supplier not found',
    //     stopProcessing: true
    //   }
    // }


    // supplier.supplier.user_character3 => anomalia
    // supplier.supplier.user_character4 => servicios
    // supplier.supplier.user_character5 => servicios
    
    // objFlatten.supplierId = supplier?.supplier?.code
    // objFlatten.supplierId = 'A79057048'
    
    console.log('1234345')

    const documentType = processedData?.documentType || 'albarán'
    const supplierType = supplier?.supplier?.supplier_type || false

    console.log('documentType', documentType)
    if (documentType === "factura") {
      objFlatten.invoice.vendor_id = 516

      if (!supplierType) {
        objFlatten.invoice.lines = [{
          // supplier_delivery_note_id: '28-D5U1-007394',
          // notification_id: 520010,
          supplier_delivery_note_id: '',
          quantity: 1.00,

          // product_id: supplier?.supplier?.user_character5 || '$9999',
          product_id: supplier?.supplier?.user_character5 || 'TELEFONO',
          // description: supplier?.supplier?.user_character5,

          price_quantity: 1.00,
          discount_1: 0.00,
          notification_line_number: 1,
          line_order: 1,
          price: 398.95,
          line_type: 'S'
        }]

        objFlatten.invoice.taxes = [{
          tax_id: 1,
          tax_type: 1,
          tax_base: 398.95,
          tax_amount: 83.77,
          // invoice_tax_base: 83.00,
          // invoice_tax_amount: 101.00,
          description_type_tax: 'IVA',
          tax_rate: 21,
          type_tax: 'IVA'
        }]

        objFlatten.invoice.receipts = []
        console.log('ref_customer_3', 1111)
        objFlatten.invoice.vat_number = processedData.clientCif || ''
        objFlatten.invoice.invoice_type = 'S'
      } else {
        const products = []
        for (let line of objFlatten.invoice.lines) {
          console.log('line product', line)
          const product = await getProduct({
            token: token.data.access_token,
            host: host,
            id: line.productRef,
            refernece: line.productRef
            // customer_id: "1234",
          })

          if (!product.success) {
            line.product_id = supplier.supplier.user_character4
          } else {
            line.product_id = product.product_id
          }

          products.push(line)
        }

        objFlatten.invoice.lines = products
      }
      // console.log('objFlatten', objFlatten)
      // console.log('objFlatten invoice', objFlatten.invoice)
      console.log('objFlatten invoice', objFlatten.invoice)
      objFlatten.invoice.vat_number = 'A79057048'

      const api_factura = await axios.post(`http://${host}:8810/gomanage/web/data/apitmt-purchases-invoicenotifications/`, {
        ...objFlatten.invoice
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${token.data.access_token}`
        }
      })

      console.log('api_factura', api_factura)

    } else if (documentType === "albarán") {
      objFlatten.delivery.vendor_id = 516
  
      console.log('4444444', objFlatten)
      const products = []
      for (let line of objFlatten.delivery.lines) {
        console.log('line', line)
        const product = await getProduct({
          token: token.data.access_token,
          host: host,
          // id: line.product_reference,
          // customer_id: "1234",
          // product_reference: line.product_reference
          // id: processedData.clientCif,
          // id: supplier?.supplier?.code,
          id: objFlatten.delivery.vendor_id,
          reference: line.product_reference
        })

        console.log('444444444444444-----', product)

        if (!product.success) {
          line.product_id = supplier?.supplier?.user_character3 || '$9999'
        } else {
          line.product_id = product.product_id
        }

        products.push(line)
      }

      objFlatten.delivery.lines = products
      // objFlatten.delivery.lines = products

      console.log('objFlatten.delivery', objFlatten.delivery)

      // objFlatten.delivery.vendor_id = 516

      const api_albaran = await axios.post(`http://${host}:8810/gomanage/web/data/apitmt-purchases-deliverynotifications/`, {
        ...objFlatten.delivery
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${token.data.access_token}`
        }
      })

      console.log('api_albaran', api_albaran)
    }



    let text = convert.json2xml(JSON.stringify(obj), {
      compact: true,
      spaces: 4,
    });

    xmlFile = {
      buffer: text,
      originalname: attach.originalname,
    };

    const tempFilePath = path.join(__dirname, "../temp/" + file_xml);
    await fs.promises.writeFile(tempFilePath, xmlFile.buffer);
    const userPath = `${user._id}/`;
    const xmlPath = `${userPath}${uploadType}/`;
    const bucketName = "factura-gpt";

    const params = {
      Bucket: bucketName,
      Key: `${xmlPath}FILE-${uuidv4()}_${file_xml}`,
      Body: xmlFile.buffer,
      ContentType: 'application/xml',
    };

    await s3.upload(params).promise();

  } catch (error) {
    console.log("ERROR ON XML FILTER", error.response.data);
  }
}



module.exports = {
  telematelFilter: catchedAsync(telematelFilter),
};




const getSupplier = async ({
  token,
  host,
  id = "11111111h"
}) => {
  try {

    console.log('token', token)
    console.log('host', host)
    console.log('id', id)

    const query1 = `query GetSupplier {
        master_files {
          suppliers(first: 1) {
            totalCount
            nodes {
              tax_identification_number
              code
              supplier_type
              name
              user_character3
              user_character4
              user_character5
            }
          }
        }
      }`

    const query = `query GetTotalCustomers {
  master_files {
    customers(where: {key: {customer_ambit: {equals: 0}}}) {
      totalCount
    }
  }
}`
    const api_graphql = await axios.post(`http://${host}:8810/gomanage/web/data/graphql/`, {
      query
    //   query: `
    //   query GetSupplier {
    //     master_files {
    //       suppliers(first: 1, where: {tax_identification_number: { equals: "${id}" }}) {
    //         totalCount
    //         nodes {
    //           tax_identification_number
    //           code
    //           supplier_type
             
    //         }
    //       }
    //     }
    //   }
    // `
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `OECP ${token}`
      }
    })

    // name
    // user_character3
    // user_character4
    // user_character5

    console.log('api_graphql', api_graphql)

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
    console.log('ERROR ON GET SUPPLIER', error)
  }
}


const getProduct = async ({
  token,
  host,
  // id,
  // customer_id,
  // product_reference
  id,
  reference
}) => {
  console.log('id', id)
  console.log('reference', reference)
  try {
    const api_product = await axios.get(`http://${host}:8810/gomanage/web/data/apitmt-products/Get`, {
      params: {
        product_reference: reference,
        customer_id: parseInt(id)
      },
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `OECP ${token}`
      }
    })

    console.log('api product', api_product.data)
    const product = api_product.data

    if (!product?.id) {
      return {
        success: false,
      }
    }

    return {
      success: true,
      product: api_product.data.data.product
    }

  } catch (error) {
    console.log('ERROR ON GET PRODUCT', error)
  }

}





    /* */
    // const ref_customer_1 = '516'
    // const ref_product_1 = '9237CB' // 516
    // const ref_product_2 = 'HR2230'
    // const ref_product_3 = 'DLW140Z'

    // const test = await axios.get(`http://${host}:8810/gomanage/web/data/apitmt-products/Get`, {
    //   params: {
    //     product_reference: ref_product_1,
    //     customer_id: ref_customer_1
    //   },
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `OECP ${token.data.access_token}`
    //   }
    // })

    // console.log('12345 ref_product_1', test)

    // return false
    /* */
    const ref_customer_0 = '11111111h' // 
    const ref_customer_2 = 'A79057048' // Makita true
    const ref_customer_3 = 'A78923125' // Telefonica false



// const getProduct = async ({
//   token,
//   host,
//   id,
//   customer_id,
//   product_reference
// }) => {
//   try {


//     const api_graphql_product = await axios.post(`http://${host}:8810/gomanage/web/data/graphql/`, {
//       query: `
//     query GetProduct {
//       warehouse {
//         product(by: {
//           reference: {
//             product_ambit: 0, 
//             brand_name: "", 
//             reference: "${id}",
//             customer_id: "${customer_id}",
//             product_reference: "${product_reference}"
//           }
//         }) {
//           product_id
//           reference
//         }
//       }
//     }
//     `
//     }, {
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': `OECP ${token}`
//       }
//     })


//     const product = api_graphql_product.data.data.warehouse.product

//     if (!product) {
//       return {
//         success: false,
//       }
//     }

//     return {
//       success: true,
//       product: product
//     }
//   } catch (error) {
//     console.log('ERROR ON GET PRODUCT', error)
//   }

// }
