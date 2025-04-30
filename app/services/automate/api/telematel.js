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



// http://[#host#]/gomanage/static/auth/j_spring_security_check
// http://27.0.174.150:8810/gomanage
// usr: distri
// pss: GOtmt%

// http://27.0.174.150:8810/gomanage/static/auth/j_spring_security_check

const telematelFilter = async ({
  user,
  attach,
  processedData
}) => {
  try {

    console.log('Filter Telematel')

    // XML FILEs
    let xmlFile;
    let xmlData;

    const file_xml = `${attach.originalname.split(".")[0]}.xml`;

    console.log('file_xml', file_xml)

    // console.log('processedData ALBARAN', processedData)
    if (processedData?.documentType === "factura") {
      xmlFile = facturaXML;
      uploadType = "notificacion_fraC";
    } else if (processedData?.documentType === "albarán") {
      xmlFile = albaranXML;
      uploadType = "notificacion_albC";
    }


    console.log('processedData', processedData)

    // console.log("xmlFile", typeof xmlFile);
    if (processedData?.documentType && xmlFile) {
      const json = convert.xml2json(xmlFile, {
        compact: true,
        spaces: 4,
      });

      xmlData = JSON.parse(json);
    }




    // Change variables
    const obj = processItems(xmlData, processedData);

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
    const xmlPath = `${userPath}xml/`;
    const bucketName = "factura-gpt";

    // try {
    //   await s3.putObject({
    //     Bucket: bucketName,
    //     Key: xmlPath,
    //     Body: ''
    //   }).promise();
    // } catch (error) {
    //   console.log('Error creating xml folder:', error);
    // }

    const params = {
      Bucket: bucketName,
      Key: `${xmlPath}FILE-${uuidv4()}_${file_xml}`,
      Body: xmlFile.buffer,
      ContentType: 'application/xml',
    };

    await s3.upload(params).promise();

    console.log("File uploaded successfully. ");

    /////
    //
    ////

    const objFlatten = flattenTextNodes(obj)
    console.log('objFlatten', objFlatten.delivery)
    // telematel token
    // const token = await axios.post('http://27.0.174.150:8810/gomanage', {
    const token = await axios.post('http://27.0.174.150:8810/gomanage/static/auth/j_spring_security_check', {
      j_username: 'distri',
      j_password: 'GOtmt%'
    }, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    })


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

    const api_graphql = await axios.post('http://27.0.174.150:8810/gomanage/web/data/graphql/', {
      query: `
        query GetSupplier {
          master_files {
            suppliers(first: 1, where: {}) {
              totalCount
              nodes {
                vat_id
                unique_id
                supplier_vat
                registration_date
                purchase_rate
                province
                postal_code
                name
                city
                business_name
                customer_reference
                edi_identifier
                invoice_series
                item_code
                number
                porsic
                porsil
                porsin
              }
            }
          }
        }
      `
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `OECP ${token.data.access_token}`
      }
    })
    // console.log('GraphQL response:', JSON.stringify(api_graphql.data, null, 2));

    // return false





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



    if (processedData?.documentType === "factura") {
      const api_factura = await axios.post('http://27.0.174.150:8810/gomanage/web/data/apitmt-purchases-invoicenotifications/', {
        ...objFlatten
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${token.data.access_token}`
        }
      })

    } else if (processedData?.documentType === "albarán") {




    const api_graphql_product = await axios.post('http://27.0.174.150:8810/gomanage/web/data/graphql/', {
      
      query: `
        query {
          __type(name: "product") {
            name
            fields {
              name
              type {
                name
                kind
              }
            }
          }
        }
      `

      // query: `
      //   query GetProduct {
      //     warehouse {
      //       products(first: 1, where: {}) {
      //         totalCount
      //         nodes {
        // unique_id
        // telematel_code
        // subgroup_id
        // reference
        // product_id
        // id_art
        // group_id
        // brand_name
        // brand_id
        // brand
      //         }
      //       }
      //     }
      //   }
      // `
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `OECP ${token.data.access_token}`
      }
    })



    console.log('GraphQL response:', JSON.stringify(api_graphql_product.data, null, 2));

    // console.log('api_graphql_product', api_graphql_product.data.data.fields)


      for (const line of objFlatten.delivery.lines) {
        console.log('line', line)
      }


      return false

      const api_albaran = await axios.post('http://27.0.174.150:8810/gomanage/web/data/apitmt-purchases-deliverynotifications/', {
        ...objFlatten
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${token.data.access_token}`
        }
      })
    }



  } catch (error) {
    console.log("ERROR ON XML FILTER", error);
  }
}


module.exports = {
  telematelFilter: catchedAsync(telematelFilter),
};
