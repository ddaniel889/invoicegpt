// https://help.telematel.com/documentation/gomanage/v2025.1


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
const { PutObjectRequestFilterSensitiveLog } = require("@aws-sdk/client-s3");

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

    const host = '200.234.237.191'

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

    console.log('processedData', processedData)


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
      j_username: 'apirest',
      j_password: 'yKWNA1996$'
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
      // id: processedData.clientCif
    })  

    console.log('supplier', processedData.clientCif, supplier)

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
        // console.log('line pro delivery', line)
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


      console.log('objFlatten', objFlatten)
      console.log('objFlatten lines', objFlatten.delivery.lines)

      const api_albaran = await axios.post(`http://${host}:8810/gomanage/web/data/apitmt-purchases-deliverynotifications/`, {
        ...objFlatten.delivery
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${token.data.access_token}`
        }
      })
    }



    // subir archivo xml
    console.log('Subiendo archivo xml')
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
  // id = "11111111h"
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
  
  // const supplier = JSON.stringify(api_graphql.data, null, 2)
  // console.log('GraphQL response ssuspp:', api_graphql.data.data);
  const supplier = api_graphql.data.data.master_files.suppliers
  // console.log('GraphQL response ssuspp:', supplier);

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

    
  //   const api_graphql_company = await axios.post(`http://${host}:8810/gomanage/web/data/graphql/`, {
  //     query: `
  //     query GetProduct {
  //         general {
  //         company_branch(by: {key: {company_id: 1, branch_id: 0}}) {
  //             customer_ambit
  //             product_ambit
  //           }
  //         }
  //     }
  //   `
  //   }, {
  //     headers: {
  //       'Content-Type': 'application/json',
  //       'Authorization': `OECP ${token.data.access_token}`
  //     }
  //   })

  // // console.log('GraphQL artii:', JSON.stringify(api_graphql_product.data.data, null, 2));
  // console.log('GraphQL company:', JSON.stringify(api_graphql_company.data, null, 2));
  //   const company = api_graphql_company.data.data.general.company_branch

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
    //   query: `
    //   query GetProduct {
    //     warehouse {
    //       product(where: {reference: {equals: "1234"}}) {
    //         reference
    //         product_id
    //       }
    //     }
    //   }
    // `

    //   query: `
    //   query GetProduct {
    //     warehouse {
    //       product(by: {reference: "1234"}) {
    //         reference
    //         product_id
    //       }
    //     }
    //   }
    // `

    // query: `
    // query GetProductType {
    //   __type(name: "product") {
    //     name
    //     fields {
    //       name
    //       type {
    //         name
    //         kind
    //       }
    //     }
    //   }
    // }`
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `OECP ${token}`
      }
    })

  // console.log('GraphQL artii:', JSON.stringify(api_graphql_product.data.data, null, 2));
  // console.log('GraphQL artii:', JSON.stringify(api_graphql_product.data, null, 2));

    // console.log('eeee', )

    const product = api_graphql_product.data.data.warehouse.product
    
      // const api_graphql_product = await axios.post(`http://${host}:8810/gomanage/web/data/graphql/`, {
      //   query: `
      //   query GetProduct {
      //     warehouse {
      //       product(by: {reference: "${id}"}) {
      //         id_art
      //         product_id
      //       }
      //     }
      //   }
      // `
      // }, {
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `OECP ${token}`
      //   }
      // })

      // console.log('GraphQL response:', JSON.stringify(api_graphql_product.data, null, 2));

      // const product = api_graphql_product.data.data.warehouse.product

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

























  // // Detectar cambio de tipo de documento
  // if (processedData?.attemptResult) {
  //   const currentDocType = processedData.documentType;
  //   const previousDocType = processedData.attemptResult.documentType;

  //   // Si el tipo de documento cambió en este intento
  //   if (previousDocType && currentDocType && previousDocType !== currentDocType) {
  //     console.log(`Cambio de tipo de documento detectado en el mismo intento: de ${previousDocType} a ${currentDocType}`);
  //     return {
  //       success: true,
  //       message: `Cambio de tipo de documento detectado en el mismo intento: de ${previousDocType} a ${currentDocType}`,
  //       stopProcessing: true
  //     };
  //   }

  //   // Si hay un tipo de documento en el intento actual pero no en el anterior
  //   if (currentDocType && !previousDocType) {
  //     console.log(`Nuevo tipo de documento detectado: ${currentDocType}`);
  //     return {
  //       success: true,
  //       message: `Nuevo tipo de documento detectado: ${currentDocType}`,
  //       stopProcessing: true
  //     };
  //   }

  //   // Si el tipo de documento cambió entre intentos
  //   if (processedData.previousAttemptResult?.documentType && 
  //       currentDocType && 
  //       processedData.previousAttemptResult.documentType !== currentDocType) {
  //     console.log(`Cambio de tipo de documento entre intentos: de ${processedData.previousAttemptResult.documentType} a ${currentDocType}`);
  //     return {
  //       success: true,
  //       message: `Cambio de tipo de documento entre intentos: de ${processedData.previousAttemptResult.documentType} a ${currentDocType}`,
  //       stopProcessing: true
  //     };
  //   }
  // }












    // telematel token
    // const token = await axios.post('http://27.0.174.150:8810/gomanage', {
    // const token = await axios.post('http://27.0.174.150:8810/gomanage/static/auth/j_spring_security_check', {
    //   j_username: 'distri',
    //   j_password: 'GOtmt%'
    // }, {
    //   headers: {
    //     'Accept': 'application/json',
    //     'Content-Type': 'application/x-www-form-urlencoded'
    //   }
    // })




    // return false

    // galartic => productos
    // gmprove => proveedores

    // 

    // GraphQL endpoints
    // const graphqlEndpoints = {
    //   PASOE: '/gomanage/web/data/graphql/graphiql',
    //   IIS: '/ui/graphiql'
    // };

    // // Build full GraphQL URL based on host
    // const graphqlUrl = `http://27.0.174.150:8810${graphqlEndpoints.PASOE}`;

    // http://27.0.174.150:8810/gomanage/web/data/graphql/graphiql/


    // query: `
    //   query GetProduct {
    //     master_files {
    //       customers(first: 1, where: {}) {
    //         totalCount
    //         nodes {
    //           customer_id
    //           name
    //         }
    //       }
    //     }
    //   }
    // `


    // query: `
    //   query GetProduct {
    //     sales {
    //       delivery_notes(first: 1, where: {}) {
    //         totalCount
    //         nodes {
    //           sales_delivery_note_type
    //           sales_delivery_note_id
    //           date
    //           reference
    //           reference_2
    //           amount
    //           lines {
    //             product_id
    //             product_reference
    //             brand_name
    //             quantity
    //             price
    //             discount_1
    //             amount
    //           }
    //           taxes {
    //             tax_id
    //             tax_base
    //             tax_rate
    //             tax_amount
    //           }
    //         }
    //       }
    //     }
    //   }
    // `
    // query: `
    //    query {
    //     __type(name: "suppliers") {
    //       name
    //       fields {
    //         name
    //         type {
    //           name
    //           kind
    //         }
    //       }
    //     }
    //   }
    // `






    













//   const hard_obj = {
//     "vat_number": "aaa",
//     "date": "2025-01-01",
//     "reference": "aaa",
//     "lines": [
//         // {
//         //     "supplier_delivery_note_id": "aaa",
//         //     "quantity": 0,
//         //     "brand_id": 0,
//         //     "notification_id": 0,
//         //     "price_quantity": 0,
//         //     "description": "aaa",
//         //     "discount_1": 0,
//         //     "discount_2": 0,
//         //     "discount_3": 0,
//         //     "notification_line_number": 0,
//         //     "notes": "",
//         //     "line_order": 0,
//         //     "price": 0,
//         //     "product_reference": "",
//         //     "line_type": ""
//         // }
//     ],
//     "receipts": [
//         // {
//         //     "invoice_receipt_date": "1970-01-01",
//         //     "receipt_date": "1970-01-01",
//         //     "invoice_receipt_amount": 0,
//         //     "receipt_amount": 0,
//         //     "tax_line": 0
//         // }
//     ],
//     "taxes": [
//         // {
//         //     "invoice_tax_base": 0,
//         //     "tax_base": 0,
//         //     "tax_id": 0,
//         //     "tax_type": 0,
//         //     "description_type_tax": "",
//         //     "invoice_tax_amount": 0,
//         //     "tax_amount": 0,
//         //     "tax_line": 0,
//         //     "invoice_tax_rate": 0,
//         //     "tax_rate": 0,
//         //     "type_tax": ""
//         // }
//     ],
//     "gross_amount": 0,
//     "customer_vat_id": "",
//     "mean_payment": "",
//     "protocol": "",
//     "payment_description": "",
//     "invoice_type_description": "",
//     "supplier_invoice_id": "",
//     "user_fec1": "1970-01-01",
//     "user_fec2": "1970-01-01",
//     "user_fec3": "1970-01-01",
//     "notification_image": "",
//     "notes": "",
//     "sale_point": "",
//     "status": "",
//     "applicant": "",
//     "invoice_type": "",
//     "amount": 0
// }


// // telematel api
// const api_factura = await axios.post('http://27.0.174.150:8810/gomanage/web/data/apitmt-purchases-invoicenotifications/', {
//   ...hard_obj
// }, {
//   headers: {
//     'Content-Type': 'application/json',
//     'Authorization': `OECP ${token.data.access_token}`
//   }
// })

// console.log('api_factura', api_factura)


// galartic => productos
// gmprove => proveedores

//


/*

$9999

pararsi empieza con factura / albaran

$char3_al ficha del proveedor ** es 1 articulo

$char4_al facturas de servicio



*/

//


//   const hard_obj_alb = {
//     "vendor_id": 9999,
//     "vendor_delivery_note_id": "albaran-test-4", // **
//     "lines": [
//         {
//             "quantity": 0,
//             "received_quantity": 0,
//             // "product_id": "099854038181",
//             "product_id": "$9999",
//             "barcode": "",
//             "purchasing_group_id": "",
//             "packing_unit_id": "",
//             "sale_order_id": "",
//             "product_code_corporative": "",
//             "packing_unit_quantity": 0,
//             "description": "",
//             "discount_1": 0,
//             "discount_2": 0,
//             "discount_3": 0,
//             "purchase_order_unique_id": "",
//             "line_number": 0,
//             "purchase_order_line_number": 0,
//             "sale_order_line_number": "",
//             "purchase_order_id": "",
//             "notes": "",
//             "price": 0,
//             "product_reference": "",
//             "purchasing_group_serial_number": "",
//             "line_type": "",
//             "pending_data": ""
//         },
//         {
//             "quantity": 0,
//             "received_quantity": 0,
//             // "product_id": "099854038181",
//             "product_id": "$9999",
//             "barcode": "",
//             "purchasing_group_id": "",
//             "packing_unit_id": "",
//             "sale_order_id": "",
//             "product_code_corporative": "",
//             "packing_unit_quantity": 0,
//             "description": "",
//             "discount_1": 0,
//             "discount_2": 0,
//             "discount_3": 0,
//             "purchase_order_unique_id": "",
//             "line_number": 0,
//             "purchase_order_line_number": 0,
//             "sale_order_line_number": "",
//             "purchase_order_id": "",
//             "notes": "",
//             "price": 0,
//             "product_reference": "",
//             "purchasing_group_serial_number": "",
//             "line_type": "",
//             "pending_data": ""
//         }
//     ],
//     "parcels": 0,
//     "vat_number": "",
//     "delivery_terms": "",
//     "branch_id": 0,
//     "company_id": 0,
//     "customer_country_id": "",
//     "expedition_country_id": "",
//     "shipping_country_id": "",
//     "protocol": "",
//     "customer_province_id": 0,
//     "expedition_province_id": 0,
//     "shipping_province_id": 0,
//     "carrier_id": 0,
//     "measurement_unit_weight": "",
//     "measurement_unit_volume": "",
//     "customer_street_type": "",
//     "expedition_street_type": "",
//     "shipping_street_type": "",
//     "customer_postal_code": "",
//     "expedition_postal_code": "",
//     "customer_address": "",
//     "receiver": "",
//     "expedition_address": "",
//     "shipping_address": "",
//     "delivery_terms_description": "",
//     "shipping_postal_code": 0,
//     "customer_email": "",
//     "user_edi1": "",
//     "user_edi2": "",
//     "expedition_email": "",
//     "shipping_email": "",
//     "delivered_material": false,
//     "expedition_id": "",
//     "vendor_ptl_id": "",
//     "vendor_external_id": "",
//     "shipping_fax": "",
//     "customer_fax": "",
//     "delivery_date": "2025-01-01",
//     "expedition_fax": "",
//     "delivery_signed_by": "",
//     "delivery_place": "",
//     "customer_name": "",
//     "expedition_center_name": "",
//     "customer_vat_number": "",
//     "shipping_street_number": "",
//     "notes": "",
//     "customer_city": "",
//     "weight": 0,
//     "expedition_city": "",
//     "shipping_city": "",
//     "shipping_business_name": "",
//     "reference": "",
//     "customer_phone": "",
//     "shipping_phone": "",
//     "expedition_phone": "",
//     "carrier_name": "",
//     "customer_id": "",
//     "expedition_center_id": "",
//     "volume": 0
// }

// const api_albaran = await axios.post('http://27.0.174.150:8810/gomanage/web/data/apitmt-purchases-deliverynotifications/', {
//   ...hard_obj
// }, {
//   headers: {
//     'Content-Type': 'application/json',
//     'Authorization': `OECP ${token.data.access_token}`
//   }
// })

// console.log('api_albaran', api_albaran)
