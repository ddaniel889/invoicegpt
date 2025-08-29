
const { connectDB } = require("./utils");
const { catchedAsync } = require("../utils/err");
const { sendInvoiceEmail, sendBillEmail } = require("../services/email");
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
// const stripe = require("stripe")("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");
const stripe = require("stripe")("sk_test_51RN35zQ4aaP8AJy7lQ2w0c8ZGr4hsI1q7S8ERbq68OegYNLUxz9xH2izcT6X4xV3Nb1CChQj4lxXJ969QKY1FBnD00227UTR9F");

// Función de utilidad para buscar o crear clientes de Stripe de manera consistente
const findOrCreateStripeCustomer = async (email, metadata = {}) => {
  try {
    // Primero intentar buscar con stripe.customers.search (más preciso)
    const searchResult = await stripe.customers.search({
      query: `email:'${email}'`,
    });

    if (searchResult.data.length > 0) {
      console.log(`🔍 [STRIPE] Cliente encontrado con search: ${searchResult.data[0].id}`);
      return searchResult.data[0];
    }

    // Si no se encuentra con search, usar list como respaldo
    const listResult = await stripe.customers.list({
      email: email,
      limit: 1
    });

    if (listResult.data.length > 0) {
      console.log(`🔍 [STRIPE] Cliente encontrado con list: ${listResult.data[0].id}`);
      return listResult.data[0];
    }

    // Si no existe, crear uno nuevo
    console.log(`➕ [STRIPE] Cliente no encontrado, creando nuevo cliente para: ${email}`);
    const newCustomer = await stripe.customers.create({
      email: email,
      metadata: metadata,
      description: `Customer for ${email}`,
    });

    console.log(`✅ [STRIPE] Nuevo cliente creado: ${newCustomer.id}`);
    return newCustomer;

  } catch (error) {
    console.error(`❌ [STRIPE] Error en findOrCreateStripeCustomer: ${error.message}`);
    throw error;
  }
};


const createSetupIntentController = async (req, res) => {
  try {
    console.log('🚀 [STRIPE] Iniciando createSetupIntentController...');
    console.log('📊 [STRIPE] Conectando a la base de datos...');

    const dbAccounts = await connectDB('db_accounts')
    let allAccounts = [];
    let skip = 0;
    const batchSize = 100;
    let hasMore = true;

    console.log('🔍 [STRIPE] Buscando cuentas en la base de datos...');

    while (hasMore) {
      const batch = await dbAccounts.find({
        selector: {
          email: {
            $exists: true,
            $ne: null,
            $ne: ""
          }
        },
        limit: batchSize,
        skip: skip
      });

      if (batch.docs.length === 0) {
        hasMore = false;
      } else {
        allAccounts = [...allAccounts, ...batch.docs];
        skip += batchSize;
      }
    }

    const accounts = allAccounts;
    const totalAccounts = accounts.length;
    console.log(`📈 [STRIPE] Total de cuentas encontradas: ${totalAccounts}`);
    
    let processedCount = 0;
    let successfulPayments = 0;
    let totalAmount = 0;

    for (let account of accounts) {
      console.log(`\n🔄 [STRIPE] Procesando cuenta ${processedCount + 1}/${totalAccounts}`);
      console.log(`📧 [STRIPE] Email: ${account.email}`);
      console.log(`🆔 [STRIPE] Account ID: ${account._id}`);
      console.log(`💳 [STRIPE] Token Month: ${account.tokenMonth}`);
      
      if (!account.tokenMonth) {
        console.log(`⚠️  [STRIPE] Saltando cuenta - No tiene tokenMonth`);
        continue;
      }

      try {
        processedCount++;
        const progress = Math.round((processedCount / totalAccounts) * 100);
        const barLength = 30;
        const filledLength = Math.round((progress / 100) * barLength);
        const bar = '█'.repeat(filledLength) + '░'.repeat(barLength - filledLength);

        console.log(`📊 [STRIPE] Progreso: ${progress}% ${bar}`);

        let customer;
        try {
          console.log(`🔍 [STRIPE] Buscando cliente en Stripe para: ${account.email}`);
          customer = await findOrCreateStripeCustomer(account.email, { accountId: account._id.split('_').pop() });

          // Verificar metadatos del cliente para evitar cobros duplicados
          try {
            console.log(`🔍 [STRIPE] Obteniendo detalles del cliente...`);
            const customerDetails = await stripe.customers.retrieve(customer.id);

            const lastPaymentDate = customerDetails.metadata?.lastPaymentDate;
            console.log(`📅 [STRIPE] Última fecha de pago: ${lastPaymentDate || 'Nunca'}`);
            
            if (lastPaymentDate) {
              const [lastYear, lastMonth] = lastPaymentDate.split('-');
              const currentDate = new Date();
              const currentYear = currentDate.getFullYear();
              const currentMonth = (currentDate.getMonth() + 1).toString().padStart(2, '0');

              console.log(`📅 [STRIPE] Comparando fechas - Último: ${lastYear}-${lastMonth}, Actual: ${currentYear}-${currentMonth}`);

              if (lastYear === currentYear.toString() && lastMonth === currentMonth) {
                console.log(`⏭️  [STRIPE] Saltando - Ya se cobró este mes`);
                // continue;
              }
            }
          } catch (retrieveError) {
            console.log(`⚠️  [STRIPE] Error al obtener detalles del cliente: ${retrieveError.message}`);
            // Si hay error al obtener detalles, continuar con el proceso
          }

        } catch (err) {
          console.error(`❌ [STRIPE] Error con cliente ${account.email}: ${err.message}`);
          continue;
        }

        console.log(`💳 [STRIPE] Buscando métodos de pago para cliente: ${customer.id}`);
        const paymentMethods = await stripe.paymentMethods.list({
          customer: customer.id,
          type: 'card'
        });

        console.log(`💳 [STRIPE] Métodos de pago encontrados: ${paymentMethods.data.length}`);

        let defaultPaymentMethodId;

        if (paymentMethods.data.length > 0) {
          defaultPaymentMethodId = paymentMethods.data[0].id;
          console.log(`✅ [STRIPE] Método de pago por defecto: ${defaultPaymentMethodId}`);

          const customerDetails = await stripe.customers.retrieve(customer.id);
          if (customerDetails.invoice_settings?.default_payment_method !== defaultPaymentMethodId) {
            console.log(`🔄 [STRIPE] Actualizando método de pago por defecto...`);
            await stripe.customers.update(customer.id, {
              invoice_settings: {
                default_payment_method: defaultPaymentMethodId
              }
            });
            console.log(`✅ [STRIPE] Método de pago por defecto actualizado`);
          }
        } else {
          console.log(`⚠️  [STRIPE] No se encontraron métodos de pago`);
        }
        
        if (!defaultPaymentMethodId) {
          console.log(`❌ [STRIPE] No hay método de pago válido, creando factura fallida`);
          await createInvoice(account, "failed", null);

          account.statusLastInvoice = 'failed'; 
          await dbAccounts.insert(account);
          console.log(`📝 [STRIPE] Factura fallida creada y guardada en BD`);

          continue; 
        }
        
        try {
          console.log(`💳 [STRIPE] Creando Payment Intent...`);
          console.log(`💰 [STRIPE] Monto: ${account.tokenMonth}€ (${Math.round(account.tokenMonth * 100)} centavos)`);
          console.log(`👤 [STRIPE] Cliente: ${customer.id}`);
          console.log(`💳 [STRIPE] Método de pago: ${defaultPaymentMethodId}`);
          
          const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(account.tokenMonth * 100),
            currency: 'eur',
            customer: customer.id,
            payment_method: defaultPaymentMethodId,
            off_session: true,
            confirm: true
          });

          console.log(`✅ [STRIPE] Payment Intent creado exitosamente`);
          console.log(`🆔 [STRIPE] Payment Intent ID: ${paymentIntent.id}`);
          console.log(`📊 [STRIPE] Estado: ${paymentIntent.status}`);
          console.log(`💰 [STRIPE] Monto confirmado: ${paymentIntent.amount / 100}€`);

          const paymentMethod = paymentMethods.data[0]; 

          console.log(`📝 [STRIPE] Creando factura...`);
          const invoiceResult = await createInvoice(account, paymentIntent.status, paymentMethod);
          console.log(`✅ [STRIPE] Factura creada:`, invoiceResult);

          const today = new Date().toISOString().split('T')[0];
          const amount = account.tokenMonth.toFixed(2).replace('.', ',');
          const formattedAmount = amount.padStart(6, '0');

          console.log(`📅 [STRIPE] Actualizando metadatos del cliente...`);
          await stripe.customers.update(customer.id, {
            metadata: {
              ...customer.metadata,
              lastPaymentDate: today,
              totalCharged: `${formattedAmount}€`
            }
          });
          console.log(`✅ [STRIPE] Metadatos del cliente actualizados`);

          console.log(`💾 [STRIPE] Actualizando cuenta en la base de datos...`);
          account.lastPayment = new Date().toISOString();
          account.typePlan = "plus";
          // account.tokenMonth = 0;         

          if (paymentMethod) {
            account.statusLastInvoice = paymentIntent.status;
          }
          await dbAccounts.insert(account);
          console.log(`✅ [STRIPE] Cuenta actualizada en la base de datos`);

          successfulPayments++;
          totalAmount += account.tokenMonth;
          console.log(`🎉 [STRIPE] Pago exitoso para ${account.email}!`);

        } catch (err) {
          console.error(`❌ [STRIPE] Error en el pago para ${account.email}: ${err.message}`);
          console.error(`🔍 [STRIPE] Detalles del error:`, err);
          return res.status(500).json({ error: 'Error interno del servidor', details: err.message });
        }

      } catch (err) {
        console.error(`❌ [STRIPE] Error procesando cuenta ${account.email}: ${err.message}`);
        console.error(`🔍 [STRIPE] Stack trace:`, err.stack);
        return res.status(500).json({ error: 'Error interno del servidor', details: err.message });
      }
    }
    
    console.log(`\n🎯 [STRIPE] Proceso completado!`);
    console.log(`📊 [STRIPE] Resumen:`);
    console.log(`   - Total de cuentas: ${totalAccounts}`);
    console.log(`   - Procesadas: ${processedCount}`);
    console.log(`   - Pagos exitosos: ${successfulPayments}`);
    console.log(`   - Monto total: ${totalAmount.toFixed(2)}€`);
    
    return res.status(200).json({
      message: 'Proceso completado correctamente',
      totalAccounts,
      processedCount,
      successfulPayments,
      totalAmount: Number(totalAmount.toFixed(2))
    });

  } catch (err) {
    console.error(`❌ [STRIPE] Error crítico en createSetupIntentController: ${err.message}`);
    console.error(`🔍 [STRIPE] Stack trace completo:`, err.stack);
    return res.status(500).json({ error: 'Error interno del servidor', details: err.message });

  }
};


const createInvoice = async (account, status, paymentMethod) => {
  console.log('[FACTURA] account',account)
  console.log('[FACTURA] status',status)
  console.log('[FACTURA] paymentMethod',paymentMethod)
  try {
    if (!paymentMethod || !paymentMethod.card) {
      status = "failed";
      sendInvoiceEmail(account.nombre, account.email, account.language)
    } else {
      sendBillEmail(account.nombre, account.email, account.language)
    }
    const id = account._id.split('_').pop();
    const invoicesDB = await connectDB(`db_${id}_invoice`);
    console.log('[FACTURA]',`db_${id}_invoice`)


    const tokenMonth = Number(account.tokenMonth);
    const discountPercent = Number(account.discount) || 0;
    const discountAmount = tokenMonth * discountPercent / 100;

    const subtotal = tokenMonth - discountAmount;

    const vat = subtotal * 0.21;

    const total = subtotal + vat;

    const newInvoice = {
      contactId: account._id,
      date: new Date().toISOString(),
      tokenMonth: tokenMonth,
      discount: discountPercent,          
      discountAmount: parseFloat(discountAmount.toFixed(2)),
      subtotal: parseFloat(subtotal.toFixed(2)),
      vat: parseFloat(vat.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      createdAt: new Date().toISOString(),
      status,
      paymentMethod: {
        id: paymentMethod?.id,
        brand: paymentMethod?.card.brand,
        last4: paymentMethod?.card.last4,
        exp_month: paymentMethod?.card.exp_month,
        exp_year: paymentMethod?.card.exp_year
      }
    };
    const pdfBuffer = await generateInvoicePDF(newInvoice, account);
    const insertResult = await invoicesDB.insert(newInvoice);

    await invoicesDB.attachment.insert(
      insertResult.id,
      'invoice.pdf',
      pdfBuffer,
      'application/pdf',
      { rev: insertResult.rev }
    );



    return {
      success: true,
      message: 'Invoice creado correctamente',
      invoice: newInvoice
    };

  } catch (error) {
    console.error('Error al crear invoice:', error);
    return {
      success: false,
      message: 'Error al crear invoice',
      error: error.message || error
    };
  }
};


const generateInvoicePDF = async (invoice, account) => {
  const path = require('path');

  // Determinar qué plantilla usar según el status
  let templateName = 'bill.html'; // Plantilla por defecto
  if (invoice.status === 'failed') {
    templateName = 'impago.html';
  }

  const templatePath = path.join(
    __dirname,           // → ...\app\controllers
    '..',                // → sube a ...\app
    'services',          // → entra a ...\app\services
    'translations',
    account.language || 'Español',
    templateName
  );

  let html = fs.readFileSync(templatePath, 'utf8');

  html = html
    .replace(/{{nombre}}/g, account.nombre)
    .replace(/{{email}}/g, account.email)
    .replace(/{{fecha}}/g, new Date(invoice.date).toLocaleDateString())
    .replace(/{{subtotal}}/g, invoice.subtotal.toFixed(2))
    .replace(/{{descuento}}/g, invoice.discount.toFixed(2))
    .replace(/{{descuentoMonto}}/g, invoice.discountAmount.toFixed(2))
    .replace(/{{vat}}/g, invoice.vat.toFixed(2))
    .replace(/{{total}}/g, invoice.total.toFixed(2))
    .replace(/{{estado}}/g, invoice.status);

  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  const pdfBuffer = await page.pdf({
    format: 'A4',
    printBackground: true 
  });
  await browser.close();

  return pdfBuffer;
};


const attachCustomPaymentMethodController = async (req, res) => {
  try {
    const { payMethod } = req.body

    const user = req.user
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const dbAccounts = await connectDB("db_accounts");
    let account = await dbAccounts.get(user._id);

    if (!account) {
      return res
        .status(404)
        .send({ success: false, message: "User not found." });
    }

    // Buscar o crear cliente de Stripe de manera consistente
    let stripeCustomerId = account.stripeCustomerId;
    
    if (!stripeCustomerId) {
      const customer = await findOrCreateStripeCustomer(account.email, { userId: selectedWorkspace });
      stripeCustomerId = customer.id;
      
      // Actualizar la cuenta con el stripeCustomerId
      account.stripeCustomerId = stripeCustomerId;

      // Actualizar la base de datos con el stripeCustomerId
      let updateSuccessful = false;
      while (!updateSuccessful) {
        try {
          await dbAccounts.insert({ ...account, _rev: account._rev });
          updateSuccessful = true;
        } catch (conflictError) {
          if (conflictError.statusCode === 409) {
            account = await dbAccounts.get(user._id);
          } else {
            throw conflictError;
          }
        }
      }
    }

    // Verificar que el método de pago no esté ya adjunto a este cliente
    try {
      const existingPaymentMethods = await stripe.paymentMethods.list({
        customer: stripeCustomerId,
        type: 'card'
      });

      const isAlreadyAttached = existingPaymentMethods.data.some(
        pm => pm.id === payMethod.id
      );

      if (isAlreadyAttached) {
        console.log(`⚠️ [STRIPE] Método de pago ${payMethod.id} ya está adjunto al cliente ${stripeCustomerId}`);
        return res.status(200).send({
          success: true,
          message: "Payment method already attached.",
        });
      }
    } catch (error) {
      console.log(`⚠️ [STRIPE] Error verificando métodos de pago existentes:`, error.message);
    }

    // Adjuntar el método de pago al cliente
    const attachmentResponse = await stripe.paymentMethods.attach(
      payMethod.id,
      {
        customer: stripeCustomerId,
      }
    );

    console.log(`✅ [STRIPE] Método de pago ${payMethod.id} adjuntado al cliente ${stripeCustomerId}`);

    // Actualizar el método de pago por defecto
    const updatedCustomer = await stripe.customers.update(stripeCustomerId, {
      invoice_settings: {
        default_payment_method: payMethod.id,
      },
    });

    // Actualizar la base de datos con el nuevo método de pago
    await dbAccounts.insert({
      ...account,
      payMethod: [
        ...(account.payMethod || []),
        payMethod
      ],
    });

    return res.status(200).send({
      success: true,
      message: "Payment method attached successfully.",
    });
  } catch (err) {
    console.error("Error in attachCustomPaymentMethodController:", err);
    return res
      .status(500)
      .send({ success: false, message: "Internal server error." });
  }
};

const createCustomPaymentIntentController = async (req, res) => {
  try {
    const { amount, currency = "eur" } = req.body;

    const user = req.user
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    if (!user._id || !amount) {
      return res
        .status(400)
        .send({ success: false, message: "Missing userId or amount." });
    }

    const db = await connectDB("db_accounts");
    const dbUser = await db.get(user._id);

    if (!dbUser || !dbUser.stripeCustomerId || !dbUser.paymentMethodId) {
      return res.status(404).send({
        success: false,
        message: "User or payment details not found in the database.",
      });
    }


    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      customer: dbUser.stripeCustomerId,
      payment_method: dbUser.paymentMethodId,
      confirm: true,
      description: `Payment for client: ${dbUser.email}`,
      automatic_payment_methods: {
        enabled: true,
        allow_redirects: "never",
      },
    });

    if (paymentIntent.status !== "succeeded") {
      throw new Error(
        `Payment confirmation failed with status: ${paymentIntent.status}`
      );
    }

    return res.status(200).send({
      success: true,
      clientSecret: paymentIntent.client_secret,
    });
  } catch (err) {
    console.error("Error in createPaymentIntentController:", err.message);
    return res.status(500).send({
      success: false,
      message: "Error creating payment intent.",
    });
  }
};

const deletePaymentMethod = async (req, res) => {
  const { paymentMethodId } = req.body;
  const user = req.user;



  try {

    const detached = await stripe.paymentMethods.detach(paymentMethodId);

    res.status(200).json({ success: true, detached, });
  } catch (error) {
    console.error('Error al eliminar el método de pago:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};
const setDefaultPaymentMethod = async (req, res) => {
  const { paymentMethodId } = req.body;
  const user = req.user;

  try {
    const db = await connectDB("db_accounts");

    const dbUser = await db.get(user._id);



    const updatedCustomer = await stripe.customers.update(dbUser.stripeCustomerId, {
      invoice_settings: {
        default_payment_method: paymentMethodId,
      },
    });
    res.status(200).json({
      success: true,
      message: "Método de pago establecido como predeterminado.",
    });
  } catch (error) {
    console.error("Error al establecer método de pago por defecto:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Función para limpiar y consolidar clientes duplicados en Stripe
const cleanupDuplicateCustomersController = async (req, res) => {
  try {
    console.log('🧹 [STRIPE] Iniciando limpieza de clientes duplicados...');
    
    const dbAccounts = await connectDB("db_accounts");
    const allAccounts = await dbAccounts.list({ include_docs: true });
    
    const emailGroups = {};
    let totalCustomers = 0;
    let consolidatedCustomers = 0;
    
    // Agrupar cuentas por email
    for (const row of allAccounts.rows) {
      const account = row.doc;
      if (account.email && account.stripeCustomerId) {
        if (!emailGroups[account.email]) {
          emailGroups[account.email] = [];
        }
        emailGroups[account.email].push(account);
        totalCustomers++;
      }
    }
    
    console.log(`📊 [STRIPE] Total de cuentas con stripeCustomerId: ${totalCustomers}`);
    console.log(`📧 [STRIPE] Emails únicos encontrados: ${Object.keys(emailGroups).length}`);
    
    for (const [email, accounts] of Object.entries(emailGroups)) {
      if (accounts.length > 1) {
        console.log(`🔄 [STRIPE] Consolidando ${accounts.length} cuentas para: ${email}`);
        
        // Ordenar por fecha de creación (más antigua primero)
        accounts.sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));
        
        const primaryAccount = accounts[0];
        const primaryCustomerId = primaryAccount.stripeCustomerId;
        
        console.log(`✅ [STRIPE] Cuenta principal: ${primaryAccount._id} con cliente: ${primaryCustomerId}`);
        
        // Consolidar métodos de pago de todas las cuentas
        const allPaymentMethods = [];
        for (const account of accounts) {
          if (account.payMethod && Array.isArray(account.payMethod)) {
            allPaymentMethods.push(...account.payMethod);
          }
        }
        
        // Actualizar la cuenta principal con todos los métodos de pago
        if (allPaymentMethods.length > 0) {
          await dbAccounts.insert({
            ...primaryAccount,
            payMethod: allPaymentMethods
          });
          console.log(`💳 [STRIPE] ${allPaymentMethods.length} métodos de pago consolidados`);
        }
        
        // Actualizar las otras cuentas para que apunten al cliente principal
        for (let i = 1; i < accounts.length; i++) {
          const account = accounts[i];
          console.log(`🔄 [STRIPE] Actualizando cuenta ${account._id} para usar cliente principal`);
          
          await dbAccounts.insert({
            ...account,
            stripeCustomerId: primaryCustomerId
          });
        }
        
        consolidatedCustomers += accounts.length;
      }
    }
    
    console.log(`✅ [STRIPE] Limpieza completada. ${consolidatedCustomers} cuentas consolidadas.`);
    
    return res.status(200).send({
      success: true,
      message: `Cleanup completed. ${consolidatedCustomers} accounts consolidated.`,
      totalCustomers,
      consolidatedCustomers
    });
    
  } catch (error) {
    console.error('❌ [STRIPE] Error en cleanupDuplicateCustomersController:', error);
    return res.status(500).send({
      success: false,
      message: "Error during cleanup process."
    });
  }
};

module.exports = {

  createSetupIntentController: catchedAsync(createSetupIntentController),
  attachCustomPaymentMethodController: catchedAsync(attachCustomPaymentMethodController),
  createCustomPaymentIntentController: catchedAsync(createCustomPaymentIntentController),
  deletePaymentMethod: catchedAsync(deletePaymentMethod),
  setDefaultPaymentMethod: catchedAsync(setDefaultPaymentMethod),
  cleanupDuplicateCustomersController: catchedAsync(cleanupDuplicateCustomersController)
};
