const { processItems } = require('../pdf')
const { flattenTextNodes } = require('../../../controllers/utils')

const axios = require('axios');
const fs = require("fs");
const path = require("path");

// Static XML templates loaded at module initialization for performance
const facturaXMLPath = path.join(__dirname, "../../telematel/fac_data.txt");
const albaranXMLPath = path.join(__dirname, "../../telematel/alb_data.txt");

const facturaXML = fs.readFileSync(facturaXMLPath, "utf-8");
const albaranXML = fs.readFileSync(albaranXMLPath, "utf-8");

const convert = require("xml-js");
const { catchedAsync } = require('../../../utils/err');
const { connectDB } = require('../utils');




// Main orchestrator: processes invoices/deliveries through Telematel ERP integration
const telematelFilter = async ({
  processedData,
  config
}) => {
  try {
    const { host, port, username, password } = config

    let xmlFile;
    let xmlData;

    console.log(`\n processedData ${JSON.stringify(processedData)}`);
    console.log(`\n config ${JSON.stringify(config)}`);
    

    if (processedData?.documentType === "factura") {
      xmlFile = facturaXML;
    } else if (processedData?.documentType === "albarán") {
      xmlFile = albaranXML;
    } else {
      return {
        success: false,
        error: 'Document type not found'
      }
    }

    if (processedData?.documentType && xmlFile) {
      const json = convert.xml2json(xmlFile, {
        compact: true,
        spaces: 4,
      });

      xmlData = JSON.parse(json);
    }

    const obj = processItems(xmlData, processedData);
    console.log(`\n obj ${JSON.stringify(obj)}`);
    let objFlatten = flattenTextNodes(obj)


    console.log(`\n objFlatten ${JSON.stringify(objFlatten)}`);
    
    const tokenResponse = await axios.post(`http://${host}:${port}/gomanage/static/auth/j_spring_security_check`, {
      j_username: username,
      j_password: password
    }, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    }).catch(error => {
      console.error(`\n Error getting token: ${error.message}`);
      throw new Error(`Error getting token: ${error.message}`);
    });

    if (!tokenResponse?.data?.access_token) {
      console.error(`\n No access token received`);
      throw new Error('No access token received');
    }

    

    let supplier = await getSupplier({
      token: tokenResponse.data.access_token,
      host: host,
      port: port,
      id: processedData?.clientCif?.replace(/[\s-]/g,'')
    }).catch(error => {
      console.error(`\n Error getting supplier: ${error.message}`);
      throw new Error(`Error getting supplier: ${error.message}`);
    });

    console.log(`\n supplier ${JSON.stringify(supplier)}`);


    let documentType = processedData?.documentType || false
  
    const productListRef = processedData?.productList?.filter(line => (line.productRef !== "" && line.productDescription !== "" && line.productAlbaran !== ""))
    if (productListRef.length == 0 && objFlatten.invoice) {
      documentType = "factura-servicios"
    }



    if (!supplier.success) {
      supplier = await getSupplier({
        token: tokenResponse.data.access_token,
        host: host,
        port: port,
        id: '12345678Z'
      }).catch(error => {
        console.error(`\n Error getting fallback supplier: ${error.message}`);
        throw new Error(`Error getting fallback supplier: ${error.message}`);
      });

      

      if (!supplier.success) {
        console.error(`\n Fallback supplier not found`);
        return {
          success: false,
          message: 'Supplier not found and create 9999'
        }
      }


      console.log('\n objFlatten', JSON.stringify(objFlatten))
      console.log('\n documentType', documentType)
      if (documentType === "factura") {
        objFlatten.invoice.vendor_id = '9999'
        objFlatten.invoice.vat_number = '12345678Z'
      } else if (documentType === "factura-servicios") {
        objFlatten.invoice.vendor_id = '9999'
        objFlatten.invoice.vat_number = '12345678Z'
      } else if (documentType === "albarán") {
        objFlatten.delivery.vendor_id = '9999'
        objFlatten.delivery.vat_number = '12345678Z'
      }
    } else {
      if (documentType === "factura" || documentType === "factura-servicios") {
        objFlatten.invoice.vendor_id = supplier?.supplier?.code
      } else if (documentType === "albarán") {
        objFlatten.delivery.vendor_id = supplier?.supplier?.code
      }
    }

    const supplierType = supplier?.supplier?.supplier_type || false

    console.log(`\n documentType ${documentType}`);
    console.log(`\n supplierType ${supplierType}`);
    if (documentType === "factura" || documentType === "factura-servicios") {
      if (!supplierType || documentType === "factura-servicios") {
        let product = await getProduct({
          token: tokenResponse.data.access_token,
          host: host,
          port: port,
          reference: supplier?.supplier?.user_character5
        }).catch(error => {
          console.error(`\n Error getting product: ${error.message}`);
          throw new Error(`Error getting product: ${error.message}`);
        });

        if(!product.success) {
          product = await getProduct({
            token: tokenResponse.data.access_token,
            host: host,
            port: port,
            // reference: 'REVISION'
            reference: 'SERVICIOS'
          }).catch(error => {
            console.error(`\n Error getting product: ${error.message}`);
            throw new Error(`Error getting product: ${error.message}`);
          });
        }


        objFlatten.invoice.lines = [{
          // product_id: supplier?.supplier?.user_character5,
          product_id: product?.product?.product_id,
          description: product?.product?.description_short || 'NOT FOUND',
          supplier_delivery_note_id: '',
          quantity: parseFloat(1.00),
          price_quantity: parseFloat(1.00),
          discount_1: parseFloat(0.00),
          notification_line_number: 1,
          line_order: 1,
          price: parseFloat(processedData?.partialAmount?.toString().replace(',', '.')),
          line_type: 'S'
        }]

        objFlatten.invoice.taxes = [{
          tax_id: 1,
          tax_type: 1,
          tax_base: parseFloat(processedData?.partialAmount?.toString().replace(',', '.')),
          tax_amount: parseFloat(processedData?.taxesAmount?.toString().replace(',', '.')),
          invoice_tax_amount: parseFloat(processedData?.totalAmount?.toString().replace(',', '.')),
          tax_rate: parseFloat(processedData?.taxesRate?.toString().replace(',', '.')),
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
          product_id: supplier.supplier.user_character5,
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
        objFlatten.invoice.invoice_type = 'A'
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
      

      const api_factura = await axios.post(`http://${host}:${port}/gomanage/web/data/apitmt-purchases-invoicenotifications/`, {
        ...objFlatten?.invoice
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${tokenResponse.data.access_token}`
        }
      }).catch(error => {

        // console.error("\n\nERROR INVOICE", error);
        console.error("\n\nERROR INVOICE", error.response.data);
        return {
          success: false,
          error: error.response.data
        }
      });


      return {
        success: true,
        data: objFlatten?.invoice
      }
      
    } else if (documentType === "albarán") {
      const products = []

      for (let line of objFlatten.delivery.lines) {
        if (!line.product_reference) {
          line.product_id = supplier?.supplier?.user_character5
        } else {
          const product = await getProduct({
            token: tokenResponse.data.access_token,
            host: host,
            port: port,
            id: objFlatten.delivery.vendor_id,
            reference: line.product_reference
          }).catch(error => {
            console.error(`\n Error getting product for delivery: ${error.message}`);
            throw new Error(`Error getting product for delivery: ${error.message}`);
          });

          if (!product.success) {
            line.product_id = supplier?.supplier?.user_character5
          } else {
            line.product_id = product.product.product_id
            line.product_reference = product.product.product_reference
          }
        }

        products.push(line)
      }
      objFlatten.delivery.lines = products

      const api_albaran = await axios.post(`http://${host}:${port}/gomanage/web/data/apitmt-purchases-deliverynotifications/`, {
        ...objFlatten.delivery
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${tokenResponse.data.access_token}`
        }
      }).catch(error => {
        console.error(`\n Error getting albaran: ${error.message}`);
        // console.error("\n\nERROR ALBARAN", error);
        console.error("\n\nERROR ALBARAN", error.response.data);
      });


      return {
        success: true,
        data: objFlatten.delivery
      }
    }
  } catch (error) {
    console.error("\n\nERROR ON XML FILTER", error);
    return {
      success: false,
      error: error.message
    }
  }
}




// Note: Do not export here to avoid overwriting later exports. Export together at the end.

// GraphQL supplier lookup by tax identification number (CIF)
const getSupplier = async ({
  token,
  host,
  port,
  id,
}) => {
  try {
    // GraphQL query to find supplier by tax ID - optimized for single result
    const query = `query GetSupplier {
        master_files {
          suppliers(first: 1, where: {tax_identification_number: { equals: "${id}" }}) {
            totalCount
            nodes {
              tax_identification_number
              code
              supplier_type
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
    console.error('\nERROR ON GET SUPPLIER', error)
  }
}

// REST API product lookup with dual parameter strategy
const getProduct = async ({
  token,
  host,
  port,
  id,
  reference
}) => {
  try {
    let params = {}

    // Conditional parameter building: direct product_id vs product_reference + customer_id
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
    console.error('\nERROR ON GET PRODUCT', error)
  }
}




// Controller: validates and stores Telematel authentication credentials
const getTelematelTokenController = async (req, res) => {
  const { host, port, j_username, j_password } = req.body;
  const user = req.user;
  const id = user._id.split("_").pop();

  const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

  try {
    const dbAuth = await connectDB(`db_${selectedWorkspace}_auth`);

    // Check for existing authentication to prevent duplicates
    const existingAuth = await dbAuth.find({
      selector: {
        j_username,
        j_password,
        host,
        port,
        type: "Telematel",
      },
    });

    if (existingAuth.docs.length > 0) {
      return res.status(400).send({
        success: false,
        message: "Auth with this email already exists",
      });
    }

    // Validate credentials against Telematel ERP
    const response = await axios.post(
      `http://${host}:${port}/gomanage/static/auth/j_spring_security_check`,
      {
        j_username: j_username,
        j_password: j_password,
      },
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
        timeout: 3000,
      }
    );

    // Store validated credentials in user-specific database
    const authData = {
      j_username,
      j_password,
      host,
      port,
      telematelData: response.data,
      type: "Telematel",
      selectedWorkspace: selectedWorkspace,
      userId: id,
    };

    await dbAuth.insert(authData);

    // Return stored authentication data
    const authDataTelametel = await dbAuth.find({
      selector: {
        j_username,
        j_password,
        host,
        port,
        type: "Telematel",
        userId: id,
      },
    });

    return res.status(200).send({
      data: authDataTelametel.docs,
      success: true,
      message: "Connection successful",
      type: "Telematel",
    });
  } catch (error) {
    return res
      .status(500)
      .send({ message: "Error al obtener el token", success: false });
  }
};

// Controller: checks if user has valid Telematel authentication
const telematelIsAuthenticatedController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();

  const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

  try {
    const dbAuth = await connectDB(`db_${selectedWorkspace}_auth`);
    const result = await dbAuth.find({
      selector: { userId: id, type: "Telematel" },
    });

    if (result.docs.length > 0) {
      res.status(200).send({
        success: true,
        data: result.docs,
        isAuthenticated: true,
      });
    } else {
      res.json({ success: false, isAuthenticated: false });
    }
  } catch (error) {
    console.error("error", error);
    return res
      .status(500)
      .send({ message: "Error al obtener el token", success: false });
  }
};

// Controller: retrieves documents grouped by automation type for Telematel processing
const telematelFilesController = async (req, res) => {
  const { automationIds } = req.body;
  const id = req.user._id.split("_").pop();

  const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

  try {
    const dbDocs = await connectDB(`db_${selectedWorkspace}_docs`);
    const dbAutomations = await connectDB(`db_automations`);

    // Fetch automation metadata for type classification
    const automations = await dbAutomations.find({
      selector: { _id: { $in: automationIds } },
    });

    // Parallel document retrieval with type mapping
    const allDocsFromId = await automationIds.map(async (automationId) => {
      const findAutomation = automations.docs.find(
        (automation) => automation._id === automationId
      );
      const result = await dbDocs.find({
        selector: { automationId },
      });
      return { data: result.docs, type: findAutomation.type };
    });
    const result = await Promise.all(allDocsFromId);

    if (result.length > 0) {
      res.status(200).send({
        success: true,
        data: result,
        isAuthenticated: true,
      });
    } else {
      res.json({ success: false, isAuthenticated: false });
    }
  } catch (error) {
    console.error("error", error);
    return res
      .status(500)
      .send({ message: "Error al obtener el token", success: false });
  }
};

module.exports = {

  getTelematelTokenController: catchedAsync(getTelematelTokenController),
  telematelIsAuthenticatedController: catchedAsync(telematelIsAuthenticatedController),
  telematelFilesController: catchedAsync(telematelFilesController),
  // Export middleware version for telematelFilter if needed in routes
  telematelFilterMiddleware: catchedAsync(async (req, res) => {
    const { processedData, config } = req.body || {}
    const result = await telematelFilter({ processedData, config })
    return res.status(200).send(result)
  }),
  // Export raw function for programmatic usage (e.g., in worker threads)
  telematelFilter,
}