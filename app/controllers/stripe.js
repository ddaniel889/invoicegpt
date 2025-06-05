// https://dashboard.stripe.com/test/customers


// const {
//   updateClientService,
//   getPaymentMethodService,
// } = require("../services/stripe");
const { connectDB } = require("./utils");
const { catchedAsync } = require("../utils/err");
// const { updateAccount } = require("../services/emailManager");
const stripe = require("stripe")(
  // "sk_test_51RN35zQ4aaP8AJy7lQ2w0c8ZGr4hsI1q7S8ERbq68OegYNLUxz9xH2izcT6X4xV3Nb1CChQj4lxXJ969QKY1FBnD00227UTR9F"
  // "sk_test_51NusVhJxrGNMjw0dD0NzjtN4hQu6wC0lo638j8r5DzJo4MwYoMHZEHiJWksyCT5dPLaFFgd76v9sL774LZ3PrBWu00s0FdwRSw"
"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"
);
// info@aythen.com
// "sk_test_51NusVhJxrGNMjw0dD0NzjtN4hQu6wC0lo638j8r5DzJo4MwYoMHZEHiJWksyCT5dPLaFFgd76v9sL774LZ3PrBWu00s0FdwRSw"
// ================================ STRIPE ======================================

// const createPaymentRecurrentController = async (req, res) => {
//   try {
//     const user = req.user
//     const id = user._id.split('_').pop()

//     const dbAccounts = await connectDB(`db_accounts`)
//     const dbNotifications = await connectDB(`db_${id}_notifications`)

//     const currentDate = new Date();
//     const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
//     const currentMonth = `${month}-${currentDate.getFullYear()}`

//     const notifications = dbNotifications.find({
//       selector: {
//         month: currentMonth
//       }
//     })


//     const {} = req.body;


//     const account = await dbAccounts.get(id)

//     if(!account.clientIdStripe) {
//       return res.status(301).send({
//         success: false,
//         message: "ClientId not create yet"
//       })
//     }

//     // Get the payment method ID and customer ID for the client
//     const paymentMethodResponse = await getPaymentMethodService({ clientId });

//     if (!paymentMethodResponse.success) {
//       return res.status(404).send({
//         error:
//           paymentMethodResponse.message ||
//           "Payment method not found for client",
//       });
//     }

//     const { paymentMethodId, stripeCustomerId } = paymentMethodResponse;

//     // If there's no customer ID, create a customer and attach the payment method
//     let currentStripeCustomerId = stripeCustomerId;
//     let clientEmail = clientId.split("_")[1];
//     if (!currentStripeCustomerId) {
//       const customer = await stripe.customers.create({
//         email: clientEmail, // Use client email as identifier
//         description: `Customer for ${clientEmail}`,
//       });

//       // Save the new customer ID to the database
//       currentStripeCustomerId = customer.id;

//       // await updateClientService({
//       //   clientId,
//       //   toUpdate: { stripeCustomerId: currentStripeCustomerId },
//       // });

//       // Attach the payment method to the new customer
//       await stripe.paymentMethods.attach(paymentMethodId, {
//         customer: currentStripeCustomerId,
//       });
//     }

//     // Create the payment intent with the saved customer and payment method
//     const paymentIntent = await stripe.paymentIntents.create({
//       amount, // Amount in cents
//       currency, // Currency code (e.g., "usd", "eur")
//       customer: currentStripeCustomerId, // Associate with the Stripe customer
//       payment_method: paymentMethodId, // Use the client's saved payment method
//       confirm: true, // Automatically confirm the payment
//       description: `Payment for client ID: ${clientId}`,
//       automatic_payment_methods: {
//         enabled: true,
//         allow_redirects: "never",
//       },
//     });


//     return res.status(200).send({
//       clientSecret: paymentIntent.client_secret,
//       paymentIntentId: paymentIntent.id,
//     });
//   } catch (err) {
//     console.error("Error in createPaymentIntentController:", err.message);
//     return res.status(500).send({ error: "Error creating payment intent" });
//   }
// };


// const createPaymentIntentController = async (req, res) => {
//   try {
//     const { amount, currency } = req.body;


//     // Get the payment method ID and customer ID for the client
//     const paymentMethodResponse = await getPaymentMethodService({
//       clientId: null
//     });

//     if (!paymentMethodResponse.success) {
//       return res.status(404).send({
//         error:
//           paymentMethodResponse.message ||
//           "Payment method not found for client",
//       });
//     }
//     const { paymentMethodId, stripeCustomerId } = paymentMethodResponse;

//     // If there's no customer ID, create a customer and attach the payment method
//     let currentStripeCustomerId = stripeCustomerId;
//     let clientEmail = clientId.split("_")[1];
//     if (!currentStripeCustomerId) {
//       const customer = await stripe.customers.create({
//         email: clientEmail, // Use client email as identifier
//         description: `Customer for ${clientEmail}`,
//       });

//       // Save the new customer ID to the database
//       currentStripeCustomerId = customer.id;

//       await updateClientService({
//         clientId,
//         toUpdate: { stripeCustomerId: currentStripeCustomerId },
//       });

//       // Attach the payment method to the new customer
//       await stripe.paymentMethods.attach(paymentMethodId, {
//         customer: currentStripeCustomerId,
//       });
//     }

//     // Create the payment intent with the saved customer and payment method
//     const paymentIntent = await stripe.paymentIntents.create({
//       amount, // Amount in cents
//       currency, // Currency code (e.g., "usd", "eur")
//       customer: currentStripeCustomerId, // Associate with the Stripe customer
//       payment_method: paymentMethodId, // Use the client's saved payment method
//       confirm: true, // Automatically confirm the payment
//       description: `Payment for client ID: ${clientId}`,
//       automatic_payment_methods: {
//         enabled: true,
//         allow_redirects: "never",
//       },
//     });



//     return res.status(200).send({
//       clientSecret: paymentIntent.client_secret,
//       paymentIntentId: paymentIntent.id,
//     });
//   } catch (err) {
//     console.error("Error in createPaymentIntentController:", err.message);
//     return res.status(500).send({ error: "Error creating payment intent" });
//   }
// };

const createSetupIntentController = async (req, res) => {
  try {

    if (false) {
      // Delete all customers from Stripe
      const customers = await stripe.customers.list({ limit: 100 });
      const totalCustomers = customers.data.length;
      let deletedCount = 0;


      for (const customer of customers.data) {
        try {
          await stripe.customers.del(customer.id);
          deletedCount++;
          
          // Calcular el progreso
          const progress = Math.round((deletedCount / totalCustomers) * 100);
          const barLength = 30;
          const filledLength = Math.round((progress / 100) * barLength);
          const bar = '█'.repeat(filledLength) + '░'.repeat(barLength - filledLength);
          
          // Limpiar la línea anterior y mostrar el progreso
          process.stdout.write('\r');
          process.stdout.write(`Progreso: [${bar}] ${progress}% (${deletedCount}/${totalCustomers})`);
          
        } catch (err) {
        }
      }

      return;
    }

    const dbAccounts = await connectDB('db_accounts')
    let allAccounts = [];
    let skip = 0;
    const batchSize = 100;
    let hasMore = true;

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
    let processedCount = 0;
    let successfulPayments = 0;
    let totalAmount = 0;

    for (let account of accounts) {
      if (!account.tokenMonth) account.tokenMonth = 1000
      if (!account.tokenUse) account.tokenUse = 1000

      try {
        // Calcular el progreso
        processedCount++;
        const progress = Math.round((processedCount / totalAccounts) * 100);
        const barLength = 30;
        const filledLength = Math.round((progress / 100) * barLength);
        const bar = '█'.repeat(filledLength) + '░'.repeat(barLength - filledLength);
        
        // Limpiar la línea anterior y mostrar el progreso
        process.stdout.write('\r');
        process.stdout.write(`Progreso: [${bar}] ${progress}% (${processedCount}/${totalAccounts})`);
        process.stdout.write(` | Pagos exitosos: ${successfulPayments} | Total: ${totalAmount.toFixed(2)}€`);


        // Create or retrieve Stripe customer
        let customer;
        try {
          customer = await stripe.customers.search({
            query: `email:'${account.email}'`,
          });

          if (customer.data.length === 0) {
            const id = account._id.split('_').pop()
            customer = await stripe.customers.create({
              email: account.email,
              metadata: { accountId: id }
            });
          } else {
            customer = customer.data[0];
            // Verificar si el customer sigue existiendo en Stripe
            try {
              const customerDetails = await stripe.customers.retrieve(customer.id);

              // Verificar si ya se cobró este mes
              const lastPaymentDate = customerDetails.metadata?.lastPaymentDate;
              if (lastPaymentDate) {
                const [lastYear, lastMonth] = lastPaymentDate.split('-');
                const currentDate = new Date();
                const currentYear = currentDate.getFullYear();
                const currentMonth = (currentDate.getMonth() + 1).toString().padStart(2, '0');

                if (lastYear === currentYear.toString() && lastMonth === currentMonth) {
                  continue;
                }
              }
            } catch (retrieveError) {
              if (retrieveError.code === 'resource_missing') {
                const id = account._id.split('_').pop()
                customer = await stripe.customers.create({
                  email: account.email,
                  metadata: { accountId: id }
                });
              } else {
                throw retrieveError;
              }
            }
          }
        } catch (err) {
          console.error(`\x1b[31mError with customer: ${err.message}\x1b[0m`);
          continue;
        }

        // Get payment methods
        const paymentMethods = await stripe.paymentMethods.list({
          customer: customer.id,
          type: 'card'
        });

        let defaultPaymentMethodId;

        if (paymentMethods.data.length > 0) {
          defaultPaymentMethodId = paymentMethods.data[0].id;

          // Verificar si el método de pago está establecido como predeterminado
          const customerDetails = await stripe.customers.retrieve(customer.id);
          if (customerDetails.invoice_settings?.default_payment_method !== defaultPaymentMethodId) {
            await stripe.customers.update(customer.id, {
              invoice_settings: {
                default_payment_method: defaultPaymentMethodId
              }
            });
          }
        } else {
          const paymentMethod = await stripe.paymentMethods.create({
            type: 'card',
            card: {
              token: 'tok_visa'
            },
          });

          await stripe.paymentMethods.attach(paymentMethod.id, {
            customer: customer.id,
          });

          // Establecer el nuevo método de pago como predeterminado
          await stripe.customers.update(customer.id, {
            invoice_settings: {
              default_payment_method: paymentMethod.id
            }
          });

          // Get updated payment methods after potential creation
          const updatedPaymentMethods = await stripe.paymentMethods.list({
            customer: customer.id,
            type: 'card'
          });

          defaultPaymentMethodId = updatedPaymentMethods.data[0].id;
        }

        // Attempt payment
        try {
          const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(account.tokenMonth * 100), // Convert to cents
            currency: 'eur',
            customer: customer.id,
            payment_method: defaultPaymentMethodId,
            off_session: true,
            confirm: true
          });

          // Update customer metadata with payment date and total amount
          const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
          const amount = account.tokenMonth.toFixed(2).replace('.', ',');
          const formattedAmount = amount.padStart(6, '0'); // Asegura formato 000,00

          await stripe.customers.update(customer.id, {
            metadata: {
              ...customer.metadata,
              lastPaymentDate: today,
              totalCharged: `${formattedAmount}€`
            }
          });

          // Update account payment status
          account.lastPayment = new Date().toISOString();
          await dbAccounts.insert(account);

          // Después de un pago exitoso
          successfulPayments++;
          totalAmount += account.tokenMonth;

          // Actualizar la barra de progreso con los nuevos totales
          process.stdout.write('\r');
          process.stdout.write(`Progreso: [${bar}] ${progress}% (${processedCount}/${totalAccounts})`);
          process.stdout.write(` | Pagos exitosos: ${successfulPayments} | Total: ${totalAmount.toFixed(2)}€`);

        } catch (err) {
          console.error(`\n\x1b[31mPayment failed for ${account.email}: ${err.message}\x1b[0m`);
        }

      } catch (err) {
        console.error(`\n\x1b[31mError processing account ${account.email}: ${err.message}\x1b[0m`);
      }
    }

  } catch (err) {
    console.error(`\x1b[31mError in createSetupIntentController: ${err.message}\x1b[0m`);
    // return res.status(500).send({ error: "Error creating setup intent" });
  }
};

const attachCustomPaymentMethodController = async (req, res) => {
  try {


    const { paymentMethodId } = req.body

    const user = req.user
    const id = user._id.split('_').pop()

    const dbAccounts = await connectDB("db_accounts");
    let account = await dbAccounts.get(user._id);

    if (!account) {
      return res
        .status(404)
        .send({ success: false, message: "User not found." });
    }

    // Step 2: Create a Stripe customer if none exists
    let stripeCustomerId = account.stripeCustomerId;
    if (!stripeCustomerId) {
      const customer = await stripe.customers.create({
        email: account.email,
        metadata: { userId: id }, // Add unique metadata
        description: `Customer for ${account.email}`,
      });

      stripeCustomerId = customer.id;

      // Save the new customer ID to the database
      account.stripeCustomerId = stripeCustomerId;

      // Retry updating until the conflict is resolved
      let updateSuccessful = false;
      while (!updateSuccessful) {
        try {
          const response = await dbAccounts.insert({ ...account, _rev: account._rev });

          updateSuccessful = true;
        } catch (conflictError) {
          if (conflictError.statusCode === 409) {
            account = await dbAccounts.get(user._id); // Fetch the latest version
          } else {
            throw conflictError;
          }
        }
      }
    }

 

    // Step 4: Attach the payment method to the customer
    const attachmentResponse = await stripe.paymentMethods.attach(
      paymentMethodId,
      {
        customer: stripeCustomerId,
      }
    );

    // Step 5: Update Stripe customer to set the default payment method
    const updatedCustomer = await stripe.customers.update(stripeCustomerId, {
      invoice_settings: {
        default_payment_method: paymentMethodId,
      },
    });

    // Step 6: Save payment method ID to the database
    // account.paymentMethodId = createdPaymentMethod.id;

    // let updateSuccessful = false;
    // while (!updateSuccessful) {
    //   try {
    //     const response = await dbAccounts.insert({
    //       ...account,  // Incluye _id y _rev automáticamente
    //       paymentMethodId: createdPaymentMethod.id,
    //     });

    //     updateSuccessful = true;
    //   } catch (conflictError) {
    //     if (conflictError.statusCode === 409) {
    //       // dbUser = await dbAccounts.get(user._id); // Fetch the latest version
    //     } else {
    //       throw conflictError;
    //     }
    //   }
    // }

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
    const id = user._id.split('_').pop()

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

    // Create a payment intent with restricted automatic payment methods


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
  const user = req.user; // Asegurate de tener `user` disponible, por ejemplo desde un middleware auth



  try {
    
    // // 2. Conectarse a la base de datos
    // const db = await connectDB("db_accounts");
    
    // // 3. Obtener el usuario desde la base de datos
    // const dbUser = await db.get(user._id);
    
    // // 4. Verificar si existe el arreglo `payMethod`
    // const updatedPayMethods = (dbUser.payMethod || []).filter(
    //   (method) => method.id !== paymentMethodId
    // );
    
    // // 5. Actualizar el usuario
    // const updatedUser = {
    //   ...dbUser,
    //   payMethod: updatedPayMethods
    // };
    
    // await db.insert(updatedUser);
    // 1. Desvincular el método de pago de Stripe
    const detached = await stripe.paymentMethods.detach(paymentMethodId);

    // 6. Enviar respuesta
    res.status(200).json({ success: true, detached,});
    // res.status(200).json({ success: true, user: updatedUser});
  } catch (error) {
    console.error('Error al eliminar el método de pago:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};
const setDefaultPaymentMethod = async (req, res) => {
  const { paymentMethodId } = req.body;
  const user = req.user;

  try {
    // // 1. Conectarse a la base de datos
    const db = await connectDB("db_accounts");

    // // 2. Obtener el usuario desde la base de datos
    const dbUser = await db.get(user._id);

    // // Validación básica
    // if (!dbUser.stripeCustomerId) {
    //   return res.status(400).json({ success: false, error: "Usuario no tiene cliente de Stripe asociado" });
    // }



    // // 4. Actualizar en la base de datos: solo uno con default:true
    // const updatedPayMethods = (dbUser.payMethod || []).map((method) => ({
    //   ...method,
    //   default: method.id === paymentMethodId,
    // }));

    // const updatedUser = {
    //   ...dbUser,
    //   payMethod: updatedPayMethods,
    // };

    // await db.insert(updatedUser);

        // 3. Actualizar en Stripe el método predeterminado
        const updatedCustomer = await stripe.customers.update(dbUser.stripeCustomerId, {
          invoice_settings: {
            default_payment_method: paymentMethodId,
          },
        });
    // 5. Enviar respuesta
    res.status(200).json({
      success: true,
      message: "Método de pago establecido como predeterminado.",
      // user: updatedUser,
    });
  } catch (error) {
    console.error("Error al establecer método de pago por defecto:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};



module.exports = {
  // createPaymentRecurrentController: catchedAsync(createPaymentRecurrentController),

  // createPaymentIntentController: catchedAsync(createPaymentIntentController),
  createSetupIntentController: catchedAsync(createSetupIntentController),
  attachCustomPaymentMethodController: catchedAsync(attachCustomPaymentMethodController),
  createCustomPaymentIntentController: catchedAsync(createCustomPaymentIntentController),
  deletePaymentMethod: catchedAsync(deletePaymentMethod),
  setDefaultPaymentMethod: catchedAsync(setDefaultPaymentMethod),
};
