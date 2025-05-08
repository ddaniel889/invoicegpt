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


    const supplier = await getSupplier({
      token: token.data.access_token,
      host: host,
      id: "11111111h"
    })  

    if(!supplier.success) {
      /* ¿Cómo se factura este caso? */
      return {
        success: true,
        message: 'Supplier not found',
        stopProcessing: true
      }
    }

  
    // supplier.supplier.user_character3 => anomalia
    // supplier.supplier.user_character4 => servicios

    objFlatten.supplierId = supplier.supplier.code
  
    if (processedData?.documentType === "factura") {
      if(supplier.supplier.supplier_type) {
        objFlatten.invoice.lines = [{
          productId: supplier.supplier.user_character4,
          productAlbaranRef: supplier.supplier.user_character4,
          productAlbaran: '1234',
          productDescription: "1234",
          invoiceDate: '1/1/2025',
          productQuantity: 1,
          productImport: 0,
          partialAmount: 0,
          productDiscountAmount: 0,
          productDiscountRate: 0,
        }]
      } else {
        const products = []
        for (let line of objFlatten.invoice.lines) {
          const product = await getProduct({
            token: token.data.access_token,
            host: '200.234.237.191',
            id: line.productRef
          })

          if(!product.success) {
            line.product_id = supplier.supplier.user_character4
          } else {
            line.product_id = product.product_id
          }
          
          products.push(line)
        }

        objFlatten.invoice.lines = products
      }

      
      const api_factura = await axios.post(`http://${host}:8810/gomanage/web/data/apitmt-purchases-invoicenotifications/`, {
        ...objFlatten
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${token.data.access_token}`
        }
      })

    } else if (processedData?.documentType === "albarán") {
      
      const products = []
      for (let line of objFlatten.delivery.lines) {
        const product = await getProduct({
          token: token.data.access_token,
          host: host,
          id: line.product_reference
        })


        if(!product.success) {
          line.product_id = supplier.supplier.user_character3
        } else {
          line.product_id = product.product_id
        }
        
        products.push(line)
      }

      objFlatten.delivery.lines = products

      const api_albaran = await axios.post(`http://${host}:8810/gomanage/web/data/apitmt-purchases-deliverynotifications/`, {
        ...objFlatten.delivery
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${token.data.access_token}`
        }
      })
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
  id = "11111111rh"
}) => {
try {
  const api_graphql = await axios.post(`http://${host}:8810/gomanage/web/data/graphql/`, {
    query: `
      query GetSupplier {
        master_files {
          suppliers(first: 1, where: {tax_identification_number: { equals: "${id}" }}) {
            totalCount
            nodes {
              tax_identification_number
              code
              supplier_type
              name
              user_character3
              user_character4
            }
          }
        }
      }
    `
  }, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `OECP ${token}`
    }
  })
  
  const supplier = api_graphql.data.data.master_files.suppliers

  if(supplier.nodes.length === 0) {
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
  id
}) => {
  try{

  
    const api_graphql_product = await axios.post(`http://${host}:8810/gomanage/web/data/graphql/`, {
      query: `
    query GetProduct {
      warehouse {
        product(by: {reference: {product_ambit: 0, brand_name: "", reference: "${id}"}}) {
          product_id
          reference
        }
      }
    }
    `
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `OECP ${token}`
      }
    })


    const product = api_graphql_product.data.data.warehouse.product
  
      if(!product) {
        return {
          success: false,
        }
      }

      return {
        success: true,
        product: product
      }
  }catch(error) {
    console.log('ERROR ON GET PRODUCT', error)
  }

}
