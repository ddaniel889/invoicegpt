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

    // Document type routing - determines XML template and processing logic
    if (processedData?.documentType === "factura") {
      xmlFile = facturaXML;
    } else if (processedData?.documentType === "albarán") {
      xmlFile = albaranXML;
    }

    // Convert static XML template to JSON for dynamic data injection
    if (processedData?.documentType && xmlFile) {
      const json = convert.xml2json(xmlFile, {
        compact: true,
        spaces: 4,
      });

      xmlData = JSON.parse(json);
    }


    // Transform processed data into ERP-compatible structure
    const obj = processItems(xmlData, processedData);
    let objFlatten = flattenTextNodes(obj)

    // Authenticate with Telematel ERP using Spring Security endpoint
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

    // Primary supplier lookup by CIF (tax identification number)
    let supplier = await getSupplier({
      token: tokenResponse.data.access_token,
      host: host,
      port: port,
      id: processedData.clientCif
    }).catch(error => {
      throw new Error(`Error getting supplier: ${error.message}`);
    });

    const documentType = processedData?.documentType || false

    // Fallback supplier strategy: use default '12345678Z' if primary lookup fails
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

      // Set fallback vendor data for both document types
      if (documentType === "factura") {
        objFlatten.invoice.vendor_id = '9999'
        objFlatten.invoice.vat_number = '12345678Z'
      } else if (documentType === "albarán") {
        objFlatten.delivery.vendor_id = '9999'
        objFlatten.delivery.vat_number = '12345678Z'
      }
    } else {
      // Use actual supplier code from successful lookup
      if (documentType === "factura") {
        objFlatten.invoice.vendor_id = supplier?.supplier?.code
      } else if (documentType === "albarán") {
        objFlatten.delivery.vendor_id = supplier?.supplier?.code
      }
    }

    const supplierType = supplier?.supplier?.supplier_type || false

    if (documentType === "factura") {
      // Invoice processing: two distinct flows based on supplier type
      if (!supplierType) {
        // Simple invoice flow: single line item with supplier's default product
        const product = await getProduct({
          token: tokenResponse.data.access_token,
          host: host,
          port: port,
          reference: supplier?.supplier?.user_character5
        }).catch(error => {
          throw new Error(`Error getting product: ${error.message}`);
        });

        // Create single invoice line with supplier's product
        objFlatten.invoice.lines = [{
          product_id: supplier?.supplier?.user_character5,
          description: product?.product?.description_short,
          supplier_delivery_note_id: '',
          quantity: parseFloat(1.00),
          price_quantity: parseFloat(1.00),
          discount_1: parseFloat(0.00),
          notification_line_number: 1,
          line_order: 1,
          price: parseFloat(processedData.partialAmount),
          line_type: 'S' // Simple invoice type
        }]

        // Standard IVA tax calculation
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

        objFlatten.invoice.invoice_type = 'S'
      } else {
        // Complex invoice flow: aggregate multiple delivery notes by supplier_delivery_note_id
        const summedPrices = {};

        // Group lines by delivery note ID and sum prices
        for (let line of objFlatten.invoice.lines) {
          const noteId = line.supplier_delivery_note_id?.replace('R-', '') || '';
          if (!summedPrices[noteId]) {
            summedPrices[noteId] = 0;
          }
          summedPrices[noteId] += (line.price * line.price_quantity);
        }

        // Create consolidated lines from aggregated data
        const newLines = Object.entries(summedPrices).map(([noteId, totalPrice], index) => ({
          product_id: supplier.supplier.user_character5,
          supplier_delivery_note_id: noteId,
          quantity: 1.00,
          price_quantity: 1.00,
          discount_1: 0.00,
          notification_line_number: index + 1,
          line_order: index + 1,
          price: totalPrice,
          line_type: 'A' // Aggregated invoice type
        }));

        objFlatten.invoice.lines = newLines;
      }

      // Standard tax configuration for all invoice types
      objFlatten.invoice.taxes = [{
        tax_line: 1,
        tax_id: 1,
        tax_type: 1,
        tax_base: parseFloat(processedData.partialAmount),
        tax_amount: parseFloat(processedData.taxesAmount),
        invoice_tax_amount: parseFloat(processedData.totalAmount),
        tax_rate: parseFloat(processedData.taxesRate),
        description_type_tax: 'IVA',
        type_tax: 'IVA'
      }]

      // Optional IRPF tax addition (Spanish withholding tax)
      if (processedData.taxesAmountIRPF !== 'NOT FOUND') {
        objFlatten.invoice.taxes.push({
          tax_line: 2,
          tax_id: 1,
          tax_type: 1,
          tax_base: parseFloat(processedData.partialAmount),
          tax_amount: parseFloat(processedData.taxesAmountIRPF),
          invoice_tax_amount: parseFloat(processedData.totalAmount),
          tax_rate: parseFloat(processedData.taxesRateIRPF),
          description_type_tax: 'IRPF',
          type_tax: 'IRPF'
        })
      }

      // Clean up vendor_id before API submission (handled by supplier lookup)
      delete objFlatten.invoice.vendor_id
      objFlatten.invoice.invoice_type = 'A'

      // Submit invoice to Telematel ERP via REST API
      const api_factura = await axios.post(`http://${host}:${port}/gomanage/web/data/apitmt-purchases-invoicenotifications/`, {
        ...objFlatten.invoice
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${tokenResponse.data.access_token}`
        }
      }).catch(error => {
        throw new Error(`Error posting invoice: ${error.message}`);
      });

      return {
        success: true,
        data: api_factura.data
      }

    } else if (documentType === "albarán") {
      // Delivery note processing: resolve product references for each line
      const products = []

      for (let line of objFlatten.delivery.lines) {
        if (!line.product_reference) {
          // Use supplier's default product if no reference provided
          line.product_id = supplier?.supplier?.user_character5
        } else {
          // Lookup product by reference and vendor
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
            // Fallback to supplier's default product
            line.product_id = supplier?.supplier?.user_character5
          } else {
            line.product_id = product.product.product_id
            line.product_reference = product.product.product_reference
          }
        }

        products.push(line)
      }
      objFlatten.delivery.lines = products

      // Submit delivery note to Telematel ERP
      const api_albaran = await axios.post(`http://${host}:${port}/gomanage/web/data/apitmt-purchases-deliverynotifications/`, {
        ...objFlatten.delivery
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `OECP ${tokenResponse.data.access_token}`
        }
      }).catch(error => {
        throw new Error(`Error posting delivery: ${error.message}`);
      });

      return {
        success: true,
        data: api_albaran.data
      }
    }
  } catch (error) {
    console.error("\n\nERROR ON XML FILTER", error.message);
    return {
      success: false,
      error: error.message
    }
  }
}

module.exports = {
  telematelFilter: catchedAsync(telematelFilter),
};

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

  console.log('telematel GET controller', selectedWorkspace)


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

    console.log('connection successful', authDataTelametel)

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
}