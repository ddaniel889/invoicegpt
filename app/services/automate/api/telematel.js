const { catchedAsync, response } = require("../../../utils/err");
const { processItems } = require('../gpt')
const { flattenTextNodes } = require('../../../controllers/utils')

const { v4: uuidv4 } = require('uuid');

const axios = require('axios');
const fs = require("fs");
const path = require("path");

const facturaXMLPath = path.join(__dirname, "../../telematel/fac_data.txt");
const albaranXMLPath = path.join(__dirname, "../../telematel/alb_data.txt");

const facturaXML = fs.readFileSync(facturaXMLPath, "utf-8"); // Leer como texto
const albaranXML = fs.readFileSync(albaranXMLPath, "utf-8"); // Leer como texto


const convert = require("xml-js");
const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  accessKeyId: "SCW8EPCVF1YTQXK0AC7P",
  secretAccessKey: "cd4ea464-15e8-4baf-848d-8db28cd880cf",
  endpoint: "https://s3.fr-par.scw.cloud",
  s3ForcePathStyle: true,
});

const telematelFilter = async ({
  user,
  attach,
  processedData
}) => {
  try {

    // PALAU
    // const host = '200.234.237.191'
    // const port = '8810'
    // const username = 'apirest'
    // const password = 'yKWNA1996$'

    // OTRO
    const host = '27.0.174.150'
    const port = '8810'
    const username = 'distri'
    const password = 'GOtmt%'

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

    const obj = processItems(xmlData, processedData);
    let objFlatten = flattenTextNodes(obj)

    const token = await axios.post(`http://${host}:${port}/gomanage/static/auth/j_spring_security_check`, {
      j_username: username,
      j_password: password
    }, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    })

    let nif_movistar = 'A78923125'
    // supplier.supplier.user_character4 => anomalia
    // supplier.supplier.user_character5 => servicios

    let supplier = await getSupplier({
      token: token.data.access_token,
      host: host,
      port: port,
      // id: nif_movistar
      id: processedData.clientCif
    })

    const documentType = processedData?.documentType || false
    const supplierType = supplier?.supplier?.supplier_type || false

    if (!supplier.success) {
      objFlatten.delivery.vendor_id = '9999'

      supplier = await getSupplier({
        token: token.data.access_token,
        host: host,
        port: port,
        id: '9999'
      })
    } else {
      if (documentType === "factura") {
        objFlatten.invoice.vendor_id = supplier?.supplier?.code
      } else if (documentType === "albarán") {
        objFlatten.delivery.vendor_id = supplier?.supplier?.code
      }
    }


    if (documentType === "factura") {
      if (!supplierType) {
        objFlatten.invoice.lines = [{
          product_id: supplier?.supplier?.user_character4,
          supplier_delivery_note_id: '',
          quantity: parseFloat(1.00),
          price_quantity: parseFloat(1.00),
          discount_1: parseFloat(0.00),
          notification_line_number: 1,
          line_order: 1,
          price: parseFloat(processedData.partialAmount),
          line_type: 'S'
        }]

        objFlatten.invoice.taxes = [{
          tax_id: 1,
          tax_type: 1,
          tax_base: parseFloat(processedData.partialAmount),
          tax_amount: parseFloat(processedData.taxesAmount),
          invoice_tax_amount: parseFloat(processedData.totalAmount),
          tax_rate: parseFloat(processedData.taxesRate),
          description_type_tax: 'IVA',
          type_tax: 'IVA'
        }]


        objFlatten.invoice.receipts = []
        objFlatten.invoice.vat_number = processedData.clientCif || ''
        // objFlatten.invoice.vat_number = nif_movistar
        objFlatten.invoice.gross_amount = `${processedData.partialAmount}`
        objFlatten.invoice.amount = `${processedData.totalAmount}`
        objFlatten.invoice.invoice_type = 'S'
      } else {
        const products = []

        console.log('13454564345654345s')
        for (let line of objFlatten.invoice.lines) {
          console.log('line nueva', line)
          if (!line.product_reference || line.product_reference === '') {
            line.product_id = supplier.supplier.user_character5
          } else {
            const product = await getProduct({
              token: token.data.access_token,
              host: host,
              port: port,

              id: objFlatten.invoice.vendor_id,
              reference: line.product_reference
            })

            if (!product.success) {
              line.product_id = supplier.supplier.user_character5
            } else {
              line.product_id = product.product_id
              line.product_reference = product.product.product_reference
              line.product_description = product.product.code_reference
            }

          }
          
          console.log(` line.productAlbaran?.replace('R-', '')`,  line.supplier_delivery_note_id?.replace('R-', ''))
          line.supplier_delivery_note_id = line.supplier_delivery_note_id?.replace('R-', '')
          products.push(line)
        }

        objFlatten.invoice.lines = products
      }


      delete objFlatten.invoice.vendor_id

      objFlatten.invoice.receipts = []

      objFlatten.invoice.taxes = [{
        tax_id: 1,
        tax_type: 1,
        tax_base: parseFloat(processedData.partialAmount),
        tax_amount: parseFloat(processedData.taxesAmount),

        invoice_tax_amount: parseFloat(processedData.totalAmount),
        tax_rate: parseFloat(processedData.taxesRate),
        description_type_tax: 'IVA',
        type_tax: 'IVA'
      }]
      
      objFlatten.invoice.gross_amount = `${processedData.partialAmount}`
      objFlatten.invoice.amount = `${processedData.totalAmount}`
      objFlatten.invoice.invoice_type = 'A'

      console.log('objFlatten invoice', objFlatten.invoice)
      const api_factura = await axios.post(`http://${host}:${port}/gomanage/web/data/apitmt-purchases-invoicenotifications/`, {
        ...objFlatten.invoice
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${token.data.access_token}`
        }
      })

      console.log('api_factura', api_factura)

    } else if (documentType === "albarán") {
      const products = []

      for (let line of objFlatten.delivery.lines) {

        if (!line.product_reference) {
          line.product_id = supplier?.supplier?.user_character5
        } else {
          const product = await getProduct({
            token: token.data.access_token,
            host: host,
            port: port,

            id: objFlatten.delivery.vendor_id,
            // reference: (n === 0) ? '062002' : line.product_reference
            reference: line.product_reference
          })
          

          // n++
          if (!product.success) {
            line.product_id = supplier?.supplier?.user_character5
            // line.description = line.product_description
            // line.description = line.product_description
          } else {
            // console.log('product', product, line.product_reference)
            line.product_id = product.product.product_id
            line.product_reference = product.product.product_reference
            // line.description = product.product.description
            // line.description = line.product_description
          }

        }

        products.push(line)
      }

      objFlatten.delivery.lines = products

      console.log('objFlatten delivery', objFlatten.delivery)

      const api_albaran = await axios.post(`http://${host}:${port}/gomanage/web/data/apitmt-purchases-deliverynotifications/`, {
        ...objFlatten.delivery
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${token.data.access_token}`
        }
      })

      console.log('api_albaran', api_albaran.status)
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
    console.log("ERROR ON XML FILTER", error);
  }
}



module.exports = {
  telematelFilter: catchedAsync(telematelFilter),
};


const getSupplier = async ({
  token,
  host,
  port,

  // id = "11111111h"
  id
}) => {
  try {
    console.log('token', token)
    const query = `query GetSupplier {
        master_files {
          suppliers(first: 1, where: {tax_identification_number: { equals: "${id}" }}) {
            totalCount
            nodes {
              tax_identification_number
              code
              supplier_type
              user_character4
              user_character5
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
    // console.log('api_graphql', supplier)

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
  port,

  id,
  reference
}) => {
  try {
    const api_product = await axios.get(`http://${host}:${port}/gomanage/web/data/apitmt-products/Get`, {
      params: {
        product_reference: reference,
        customer_id: parseInt(id)
      },
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `OECP ${token}`
      }
    })

    const product = api_product.data
    // console.log('!!!!!!!product', product)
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
    console.log('ERROR ON GET PRODUCT', error)
  }

}