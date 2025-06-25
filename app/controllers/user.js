const path = require("path");
// const fs = require("fs").promises;
const fs = require("fs");
// const nano = require('nano')('http://localhost:5984')
// DELETE


const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  accessKeyId: "SCW8EPCVF1YTQXK0AC7P",
  secretAccessKey: "cd4ea464-15e8-4baf-848d-8db28cd880cf",
  endpoint: "https://s3.fr-par.scw.cloud",
  s3ForcePathStyle: true,
});


const nodemailer = require("nodemailer");
const nano = require("nano")("http://admin:1234@127.0.0.1:5984");

const { sendOtpEmail } = require("../services/email");
const { v4: uuidv4 } = require("uuid");
// const multer = require("multer");

const { connectDB } = require("./utils");
const jwt = require("jsonwebtoken");


const { sendRecoveryCode } = require("../services/email");
// Configuración de multer para guardar los archivos en "public/pdfs"
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     const pdfPath = path.join(
//       __dirname,
//       "../../src/views/Dashboard/assets/pdfs"
//     );
//     // Crear la carpeta "pdfs" si no existe
//     if (!fs.existsSync(pdfPath)) {
//       fs.mkdirSync(pdfPath, { recursive: true });
//     }
//     cb(null, pdfPath); // Asegúrate de que esta carpeta exista
//   },
//   filename: (req, file, cb) => {
//     const filePath = path.join(__dirname, "../../public", file.originalname);
//     // Verificar si el archivo existe y eliminarlo
//     if (fs.existsSync(filePath)) {
//       fs.unlinkSync(filePath);
//     }
//     cb(null, file.originalname);
//   },
// });

// const upload = multer({ storage });

// const {
//   newsletter,
// } = require("../services/user");


const { catchedAsync } = require("../utils/err");
const { sendEmail, getTemplate } = require("../services/email");
const { log } = require("console");



const newsletter = async ({
  name,
  email,
  message,
  work,
  phone,
  keepInformed,
  language = "es",
}) => {
  let mailToAythenContent, mailFromAythenContent;

  mailToAythenContent = `
  <div style="font-family: Arial, sans-serif; color: #1F184B; background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-radius: 8px; max-width: 600px; margin: 0 auto;">
    <h1 style="text-align: center; font-size: 24px;">
      <img src="cid:logo" style="max-width: 65%; height: auto;" />
    </h1>
    <p style="font-size: 16px; line-height: 1.5; color:#1F184B;">Hola, ${name}</p>
    <p style="font-size: 16px; line-height: 1.5; color:#1F184B;">Has recibido un nuevo mensaje de contacto.\n\nNombre: ${name}\nCorreo: ${email}\n\nMensaje:${message}\n\nTrabaja en:${work}\n\nTelefono:${phone}\n\nMantener Informando:${keepInformed}</p>
  </div>`;
  if (language === "es") {
    mailFromAythenContent = `
    <div style="font-family: Arial, sans-serif; color: #1F184B; background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-radius: 8px; max-width: 600px; margin: 0 auto;">
      <h1 style="text-align: center; font-size: 24px;">
        <img src="cid:logo" style="max-width: 65%; height: auto;" />
      </h1>
      <p style="font-size: 16px; line-height: 1.5; color:#1F184B;">Hola, ${name}</p>
      <p style="font-size: 16px; line-height: 1.5; color:#1F184B;">Gracias por querer estar en contacto con el equipo de FacturaGPT!</p>
    </div>`;
  } else {
    mailFromAythenContent = `
    <div style="font-family: Arial, sans-serif; color: #1F184B; background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-radius: 8px; max-width: 600px; margin: 0 auto;">
      <h1 style="text-align: center; font-size: 24px;">
        <img src="cid:logo" style="max-width: 65%; height: auto;" />
      </h1>
      <p style="font-size: 16px; line-height: 1.5; color:#1F184B;">Hello, ${name}</p>
      <p style="font-size: 16px; line-height: 1.5; color:#1F184B;">Thank you for wanting to be in contact with the FacturaGPT team!</p>
    </div>`;
  }

  const mailToAythen = {
    from: email,
    to: "info@facturagpt.com",
    subject: `Nuevo Mensaje de ${name}`,
    html: mailToAythenContent,
    attachments: [
      {
        filename: "GreenLogo.png",
        path: path.join(__dirname, "assets/GreenLogo.png"),
        cid: "logo",
      },
    ],
  };

  const mailFromAythen = {
    from: "info@facturagpt.com",
    to: email,
    subject:
      language === "es"
        ? `Confirmación de recepción de mensaje de ${name}`
        : `Message receipt confirmation from ${name}`,
    html: mailFromAythenContent,
    attachments: [
      {
        filename: "GreenLogo.png",
        path: path.join(__dirname, "assets/GreenLogo.png"),
        cid: "logo",
      },
    ],
  };
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "info@facturagpt.com",
      pass: "hosn ljvo ekvh qfdc",
    },
  });
  try {
    const infoToAythen = await transporter.sendMail(mailToAythen);

    const infoFromAythen = await transporter.sendMail(mailFromAythen);

    return {
      success: true,
      message:
        language === "es"
          ? "Correos enviados correctamente"
          : "Emails sent correctly",
    };
  } catch (error) {
    console.error("Error sending mail:", error);
    throw new Error(
      language === "es" ? "Error al enviar el correo" : "Error sending mail"
    );
  }
};




const getDB = async (req, res) => {
  try {
    const { type } = req.params;

    if (type == "delete-all") {
      // const dbs = await nano.db.list();
      // const dbsToDelete = dbs.filter((db) => db !== "db_accounts");
      // for (const db of dbsToDelete) {
      //   await nano.db.destroy(db);
      // }
      // for (const db of dbs) {
      //   await nano.db.destroy(db);
      // }
      return res.status(200).send("All databases deleted");
    } else if (type == "resume") {
      const dbs = await nano.db.list();
      return res.status(200).send({
        total: dbs.length,
        message: `Total databases: ${dbs.length}`,
      });
    } else if (type) {
      const dbs = await nano.db.list();
      const filteredDbs = dbs.filter((db) => db.startsWith(`db_${type}`));

      const dbsWithLinks = filteredDbs.map((db) => ({
        name: db,
        link: `http://127.0.0.1:5984/_utils/#database/${db}/_all_docs`,
        // También podrías usar una variable de entorno para la URL base
        // link: `${process.env.COUCHDB_URL}/_utils/#database/${db}/_all_docs`,
      }));

      return res.status(200).send({
        databases: dbsWithLinks,
        total: filteredDbs.length,
        message: `Found ${filteredDbs.length} databases with prefix db_${type}`,
      });
    } else {
      return res.status(200).send({
        status: 200,
        message: "¿Necesitas ayuda? Aquí tienes una guía de uso:",
        endpoints: {
          "/": "Muestra esta guía de ayuda",
          "/resume": "Muestra el número total de bases de datos",
          "/delete-all": "⚠️ CUIDADO: Elimina todas las bases de datos",
          "/{tipo}":
            "Muestra todas las bases de datos que empiezan con db_{tipo}",
        },
        ejemplos: {
          "GET /resume": "Ver total de bases de datos",
          "GET /accounts":
            "Ver todas las bases de datos que empiezan con db_accounts",
          "GET /notifications":
            "Ver todas las bases de datos que empiezan con db_notifications",
        },
        nota: "⚠️ Ten mucho cuidado con delete-all, esta acción no se puede deshacer",
      });
    }
  } catch (err) {
    return res.status(400).send("Not found");
  }
};


// const downloadDB = async (req, res) => {
//   try {
//     const dbAccounts = await connectDB("db_accounts");
//     const dbAutomations = await connectDB("db_automations");

//     let processedData = {};

//     const accounts = await dbAccounts.find({
//       selector: {},
//       fields: ['_id', 'plan', 'automations', 'tokenGPT', 'email'],
//       limit: 10000
//     });

//     // Process each database
//     for (const dbAccount of accounts.docs) {
//       if (!dbAccount.automations) continue;

//       const userId = dbAccount._id.split('_').pop();
//       const dbAuth = await connectDB(`db_${userId}_auth`);

//       // Initialize user data if not exists
//       if (!processedData[userId]) {
//         processedData[userId] = {
//           automates: [],
//           auths: []
//         };
//       }

//       for (let automation of dbAccount.automations) {
//         automation = await dbAutomations.find({
//           selector: {
//             _id: automation
//           }
//         });


//         if (!automation.docs.length) continue;
//         automation = automation.docs[0];


//         if (automation.type === 'Telematel' && automation.selectedEmailConnection) {

//           let auth = await dbAuth.find({
//             selector: {
//               // type: 'Telematel',
//               // host: automation.selectedEmailConnection
//             }
//           });

//           if (!auth.docs.length) continue

//           auth = auth.docs[0];

//           // Add automation to automates array
//           processedData[userId].automates.push(automation);

//           // Add auth if not already exists
//           const authExists = processedData[userId].auths.some(existingAuth =>
//             existingAuth._id === auth._id
//           );

//           if (!authExists) {
//             processedData[userId].auths.push(auth);
//           }
//         } else if (automation.type === 'Outlook' && automation.selectedEmailConnection) {

//           let auth = await dbAuth.find({
//             selector: {
//               type: 'Outlook',
//               _id: automation.selectedEmailConnection.id
//             }
//           });

//           if (!auth.docs.length) continue

//           auth = auth.docs[0];

//           // Add automation to automates array
//           processedData[userId].automates.push(automation);

//           // Add auth if not already exists
//           const authExists = processedData[userId].auths.some(existingAuth =>
//             existingAuth._id === auth._id
//           );

//           if (!authExists) {
//             processedData[userId].auths.push(auth);
//           }
//         }
//       }
//     }

//     // Filter users that have both Telematel and Outlook in both automates and auths
//     const filteredData = Object.entries(processedData).reduce((acc, [userId, data]) => {
//       // Check if user has both Telematel and Outlook automates
//       const hasTelematelAutomate = data.automates.some(auto => auto.type === 'Telematel');
//       const hasOutlookAutomate = data.automates.some(auto => auto.type === 'Outlook');

//       // Check if user has both Telematel and Outlook auths
//       const hasTelematelAuth = data.auths.some(auth => auth.type === 'Telematel');
//       const hasOutlookAuth = data.auths.some(auth => auth.type === 'Outlook');

//       // Only include user if they have all four required elements
//       if (hasTelematelAutomate && hasOutlookAutomate && hasTelematelAuth && hasOutlookAuth) {
//         acc[userId] = data;
//       }
//       return acc;
//     }, {});

//     // Create backup directory if it doesn't exist
//     const backupDir = path.join(__dirname, '../../backup');
//     if (!fs.existsSync(backupDir)) {
//       fs.mkdirSync(backupDir, { recursive: true });
//     }

//     // Format date as DDMMYYYY
//     const now = new Date();
//     const dateStr = now.toLocaleDateString('en-GB', {
//       day: '2-digit',
//       month: '2-digit',
//       year: 'numeric'
//     }).replace(/\//g, '');

//     // Store processed data in JSON format
//     const jsonData = JSON.stringify(filteredData, null, 2);
//     // Write to file with date in filename
//     const filePath = path.join(backupDir, `backup-${dateStr}.json`);
//     fs.writeFileSync(filePath, jsonData);

//     return res.status(200).json({
//       success: true,
//       message: 'Data processed and stored successfully',
//       data: filteredData,
//       backupPath: filePath,
//       stats: {
//         totalUsers: Object.keys(processedData).length,
//         filteredUsers: Object.keys(filteredData).length,
//         removedUsers: Object.keys(processedData).length - Object.keys(filteredData).length
//       }
//     });

//   } catch (err) {
//     console.error('Error processing databases:', err);
//     return res.status(400).json({
//       success: false,
//       message: 'Error processing databases',
//       error: err.message
//     });
//   }
// };




// const checkWorkBackend = async (req, res) => {
//   try {
//     const response = await axios.get('https://facturagpt.com/api/user/db');

//   } catch (err) {
//     console.error("Error checking work backend:", err);
//     return res.status(500).send({
//       success: false,
//       message: "Error checking work backend.",
//     });
//   }
// };



const downloadBackup = async (req, res) => {
  try {
    // const response = await axios.get('https://facturagpt.com/api/user/db/backup');
    const dbAccounts = await connectDB("db_accounts");

    const acc = {}

    const accounts = await dbAccounts.find({
      selector: {},
      // fields: ['_id', 'plan', 'automations', 'tokenGPT', 'email'],
      limit: 999999
    });

    for (const account of accounts.docs) {
      const id = account._id.split('_').pop();
      acc[id] = account


      // const dbAutomations = await connectDB(`db_${id}_automations`);
      const dbAutomations = await connectDB(`db_automations`);
      const dbAuths = await connectDB(`db_${id}_auth`);


      const automations = await dbAutomations.find({
        selector: {
          userId: account._id
        },
        // fields: ['_id', 'type', 'selectedEmailConnection'],
        limit: 999999
      });

      const auths = await dbAuths.find({
        selector: {},
        limit: 999999
      });

      acc[id].automations = automations.docs;
      acc[id].auths = auths.docs;
      delete acc[id].profileImage;
    }

    const dateStr = new Date().toISOString().slice(0, 19).replace(/[T:]/g, '-');

    const jsonData = JSON.stringify(acc, null, 2);
    const filePath = path.join(__dirname, `../../backup/${dateStr}.json`);
    const fileUrl = `http://localhost:${process.env.PORT || 3000}/backups/backup-${dateStr}.json`;

    fs.writeFileSync(filePath, jsonData);

    return res.status(200).send({
      success: true,
      message: 'Backup created successfully',
      fileUrl,
    })



  } catch (err) {
    console.error("Error downloading DB:", err);
    return res.status(500).send("Error downloading DB");
  }
}



const uploadBackup = async (req, res) => {
  try {
    const { file } = req.body;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "No se ha proporcionado ningún archivo"
      });
    }

    let backupData;
    try {
      backupData = JSON.parse(file);
    } catch (parseError) {
      return res.status(400).json({
        success: false,
        message: "El archivo no es un JSON válido"
      });
    }

    // Calcular estadísticas del backup
    const stats = {
      totalUsers: Object.keys(backupData).length,
      totalAutomations: 0,
      totalAuths: 0,
      usersWithAutomations: 0,
      usersWithAuths: 0
    };

    for (const userId in backupData) {
      const userData = backupData[userId];

      if (userData.automations && Array.isArray(userData.automations)) {
        stats.totalAutomations += userData.automations.length;
        if (userData.automations.length > 0) {
          stats.usersWithAutomations++;
        }
      }

      if (userData.auths && Array.isArray(userData.auths)) {
        stats.totalAuths += userData.auths.length;
        if (userData.auths.length > 0) {
          stats.usersWithAuths++;
        }
      }
    }

    // Devolver estadísticas para confirmación
    return res.status(200).json({
      success: true,
      message: "Archivo procesado correctamente",
      stats,
      backupData
    });

  } catch (err) {
    console.error("Error uploading backup:", err);
    return res.status(500).json({
      success: false,
      message: "Error procesando el archivo de backup"
    });
  }
};


const processBackupImport = async (req, res) => {
  try {
    const { backupData } = req.body;

    if (!backupData) {
      return res.status(400).json({
        success: false,
        message: "No se han proporcionado datos para importar"
      });
    }

    const results = {
      usersProcessed: 0,
      usersCreated: 0,
      usersSkipped: 0,
      automationsProcessed: 0,
      automationsCreated: 0,
      automationsSkipped: 0,
      authsProcessed: 0,
      authsCreated: 0,
      authsSkipped: 0,
      errors: []
    };

    const dbAccounts = await connectDB("db_accounts");

    for (const userId in backupData) {
      const userData = backupData[userId];

      try {
        // Procesar cuenta de usuario
        const existingAccount = await dbAccounts.find({
          selector: { email: userData.email },
          limit: 1
        });

        // let accountId;
        if (existingAccount.docs.length === 0) {

          const newAccount = {
            ...userData,
            bucketCreated: false,
            secondFactorAuth: false
          };

          delete newAccount._rev;

          const resp = await dbAccounts.insert(newAccount);
          results.usersCreated++;
          // accountId = docId;
        } else {
          // Usuario ya existe, usar su ID
          // accountId = existingAccount.docs[0]._id;
          results.usersSkipped++;
        }

        results.usersProcessed++;

        // Procesar automatizaciones
        if (userData.automations && Array.isArray(userData.automations)) {
          const dbAutomations = await connectDB(`db_automations`);

          for (const automation of userData.automations) {
            try {
              const existingAutomation = await dbAutomations.find({
                selector: { _id: automation._id },
                limit: 1
              });

              if (existingAutomation.docs.length === 0) {

                // Crear nueva automatización
                await dbAutomations.insert(automation);
                results.automationsCreated++;
              } else {
                results.automationsSkipped++;
              }
              results.automationsProcessed++;
            } catch (error) {
              results.errors.push(`Error procesando automatización ${automation._id}: ${error.message}`);
            }
          }
        }

        // Procesar autenticaciones
        if (userData.auths && Array.isArray(userData.auths)) {
          const dbAuths = await connectDB(`db_${userId}_auth`);

          for (const auth of userData.auths) {
            try {
              const existingAuth = await dbAuths.find({
                selector: { _id: auth._id },
                limit: 1
              });

              if (existingAuth.docs.length === 0) {
                await dbAuths.insert(auth);
                results.authsCreated++;
              } else {
                results.authsSkipped++;
              }
              results.authsProcessed++;
            } catch (error) {
              results.errors.push(`Error procesando autenticación ${auth._id}: ${error.message}`);
            }
          }
        }

      } catch (error) {
        results.errors.push(`Error procesando usuario ${userId}: ${error.message}`);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Importación completada",
      results
    });

  } catch (err) {
    console.error("Error processing backup import:", err);
    return res.status(500).json({
      success: false,
      message: "Error durante la importación"
    });
  }
};



const createAccountController = async (req, res) => {
  try {
    const clientData = req.body;


    // const { nombre, email, password } = req.body;

    // const resp = await createAccount(clientData);

    try {
      const dbAccounts = await connectDB("db_accounts");
      // const existingDocs = await db.list({ include_docs: true });
      // const accountExists = existingDocs.rows.some(
      //   (doc) => doc.doc.email === account.email
      // );

      const account = await dbAccounts.find({
        selector: {
          email: clientData.email,
        },
      });

      if (account.docs.length > 0) {
        return { success: false, message: "Account already exists." };
      }

      const accountId = uuidv4();

      const docId = `account_${clientData.email}_${accountId}`;

      let role = clientData.role || "user";

      if (clientData.email === "info@aythen.com") {
        role = "superadmin";
      }

      const hashedPassword = Buffer.from(
        clientData?.password || "123456"
      ).toString("base64");

      const newAccount = {
        // _id: docId,
        // nombre,
        // email,
        // password: hashedPassword,
        // id: docId,
        // role,
        // companyName: "",
        // contactNumber: "",
        // companyName: 'fvecrdf',
        // email: '',
        // phoneNumber: '',
        // VatId: '',
        // address: '',
        // emergencyContact: '',
        // tokenGPT: '',
        // tokenEmail: '',
        // tokenPassword: '',
        // host: '',
        // port: '',
        // tokenUser: '',
        // tokenUserPassword: '',
        // firstTag: '',
        // selectedOption: '0,20€ / 20.000',
        // accountId: '4a74194a-9227-4bfd-afe5-896798a6dd36',
        // isPaymentConfigured: false,
        // emailQueries: [],
        // nextPaymentDate: '2025-01-31T23:00:00.000Z'

        ...account,
        _id: docId,
        id: docId,
        nombre: clientData.nombre,
        email: clientData.email,
        password: hashedPassword,
        PIN: clientData.PIN,
        referralCode: clientData.referralCode,
        role,
        bucketCreated: false,
        secondFactorAuth: false,
      };

      const response = await dbAccounts.insert(newAccount);

      return res.status(200).send({
        success: true,
        message: "Account created successfully.",
        account: { ...account },
      });
    } catch (error) {
      console.error("Error creating account:", error);
      throw new Error("Failed to create account");
    }

    // return res.status(200).send(resp);
  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on createAccountController");
  }
};



const updateAccountController = async (req, res) => {
  try {
    const { data } = req.body;
    const db = await connectDB("db_accounts");

    let updatedDoc;

    if (data?.id) {
      // Intentamos obtener el documento por su ID para actualizarlo
      try {
        const existingDoc = await db.get(data.id);
        updatedDoc = {
          ...existingDoc,
          ...data,
          _rev: existingDoc._rev, // Necesario para actualizar en CouchDB
        };
      } catch (error) {
        console.error(`No user found with ID: ${data.id}`);
        return res
          .status(404)
          .json({ success: false, message: "User not found." });
      }
    } else {
      // Buscar si ya existe una cuenta con el mismo email
      const existingDocByEmail = await db.find({
        selector: { email: data?.email },
        limit: 1,
      });

      if (existingDocByEmail.docs.length > 0) {
        // Si ya existe, actualizamos ese documento en lugar de crear uno nuevo
        const existingDoc = existingDocByEmail.docs[0];

        updatedDoc = {
          ...existingDoc,
          ...data,
          _rev: existingDoc._rev, // Necesario para actualizar en CouchDB
        };
      } else {
        // Si NO existe, creamos un nuevo documento
        const accountId = uuidv4();
        const docId = `account_${data.email}_${accountId}`;

        updatedDoc = {
          ...data,
          _id: docId,
          id: docId,
          role: data.email === "info@aythen.com" ? "superadmin" : "user",
          bucketCreated: false,
        };
      }
    }

    // Insertar o actualizar el documento en CouchDB
    const resp = await db.insert(updatedDoc);

    const { _id, _rev, ...sanitizedDoc } = updatedDoc;
    return res.status(200).send(sanitizedDoc);
  } catch (error) {
    console.error("Error updating/creating account:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to update/create account" });
  }
};

const setFinishTutorialTrueController = async (req, res) => {
  try {
    const { data } = req.body;
    // const user = req.user;
    // const id = user._id.split("_").pop();
    const id = data.id

    if (!id) {
      return res.status(400).json({ success: false, message: "User ID is required." });
    }

    const db = await connectDB("db_accounts");

    // Obtener el documento existente
    const existingDoc = await db.get(id);

    // Actualizar solo el campo finishTutorial
    const updatedDoc = {
      ...existingDoc,
      finishTutorial: true,
      _rev: existingDoc._rev,
    };

    // Guardar en la base de datos
    await db.insert(updatedDoc);

    // Excluir campos técnicos de la respuesta
    const { _id, _rev, ...sanitizedDoc } = updatedDoc;
    return res.status(200).send(sanitizedDoc);

  } catch (error) {
    console.error("Error updating finishTutorial:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update finishTutorial field.",
    });
  }
};
const setSecondFactorAuthController = async (req, res) => {
  try {
    const { id, secondFactorAuth } = req.body;
    if (!id) {
      return res.status(400).json({ success: false, message: "User ID is required." });
    }

    const db = await connectDB("db_accounts");

    // Obtener el documento existente
    const existingDoc = await db.get(id);

    // Actualizar solo el campo finishTutorial
    const updatedDoc = {
      ...existingDoc,
      secondFactorAuth,
      _rev: existingDoc._rev,
    };

    // Guardar en la base de datos
    await db.insert(updatedDoc);

    // Excluir campos técnicos de la respuesta
    const { _id, _rev, ...sanitizedDoc } = updatedDoc;
    return res.status(200).send(sanitizedDoc);

  } catch (error) {
    console.error("Error updating second factor auth:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update second factor auth field.",
    });
  }
};
const logicalDeletedAccount = async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({ success: false, message: "User ID is required." });
    }

    const db = await connectDB("db_accounts");

    // Obtener el documento existente
    const existingDoc = await db.get(id);
    // Alternar el valor del campo logicalDeletedAccount
    const updatedDoc = {
      ...existingDoc,
      logicalDeletedAccount: !existingDoc?.logicalDeletedAccount,
      _rev: existingDoc._rev,
    };

    // Guardar en la base de datos
    await db.insert(updatedDoc);

    // Excluir campos técnicos de la respuesta
    const { _id, _rev, ...sanitizedDoc } = updatedDoc;
    return res.status(200).json(sanitizedDoc);

  } catch (error) {
    console.error("Error updating logicalDeletedAccount field:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update logicalDeletedAccount field.",
    });
  }
};

// const getTotalContactsAssetsDocuments=async (req,res) => {
//   try {
//     // const { user } = req;
//     const { type } = req.body;
//     const user = req.user;

//     const extractedId = user._id.split("_").pop();
//     // const extractedId = user._id.split("_").pop();

//     const dbNames = {
//       contacts: `db_${extractedId}_contacts`,
//       assets: `db_${extractedId}_assets`,
//       docs: `db_${extractedId}_docs`,
//     };

//     const countDocsInDB = async (dbName) => {
//       const db = await connectDB(dbName);
//       const result = await db.find({ selector: {}, fields: ["_id"], limit: 999999 });
//       return result.docs.length;
//     };

//     let response = {};

//     if (type === "all") {
//       for (const [key, dbName] of Object.entries(dbNames)) {
//         response[key] = await countDocsInDB(dbName);
//       }
//     } else if (dbNames[type]) {
//       const count = await countDocsInDB(dbNames[type]);
//       response[type] = count;
//     } else {
//       return res.status(400).send({ success: false, message: "Invalid type provided" });
//     }

//     return res.status(200).send({
//       success: true,
//       counts: response,
//     });
//   } catch (error) {
//     console.error("Error in getCountsController:", error);
//     return res.status(500).send("Internal Server Error");
//   }
// };

const deleteAccountController = async (req, res) => {
  try {
    const { id } = req.body;
    // const response = await deleteAccount(id);
    // return res.status(200).send(response);

    try {



      // 1. Limpiar el ID
      const parts = id.split("_");
      const idLimpio = parts[parts.length - 1]; // Extrae el UUID


      const db = await connectDB("db_accounts");
      const doc = await db.find({ selector: { id: id } });


      await db.destroy(doc.docs[0]._id, doc.docs[0]._rev);

      // 3. Buscar bases de datos relacionadas al usuario
      const dbs = await nano.db.list();
      const filteredDbs = dbs.filter((dbName) => dbName.startsWith(`db_${idLimpio}`));

      // 4. (Opcional) Eliminar las bases de datos del usuario
      for (const dbName of filteredDbs) {
        try {
          await nano.db.destroy(dbName);
        } catch (err) {
          console.error(`Error al eliminar la base de datos ${dbName}:`, err);
        }
      }

      return res.status(200).send({
        id,
        success: true,
        message: "Account deleted successfully",
      });
    } catch (error) {
      if (error.statusCode === 404) {
        console.error(`Account with ID ${account.id} not found.`);
        return { success: false, message: "Account not found." };
      }
      console.error("Error deleting account:", error);
      throw new Error("Failed to delete account");
    }
  } catch (err) {
    console.error("Error in deleteAccountController:", err);
    return res.status(500).send("Error deleting user");
  }
};

const updateAccountPasswordController = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    // const response = await updateUserPassword({ email, newPassword });
    // return res.status(200).send(response);

    try {
      const db = await connectDB("db_accounts");
      // Fetch the user document by email
      const queryResponse = await db.find({
        selector: { email },
      });

      if (queryResponse.docs.length === 0) {
        return { success: false, message: "User not found." };
      }

      const userDoc = queryResponse.docs[0];
      const hashedPassword = Buffer.from(newPassword).toString("base64");

      const updatedDoc = {
        ...userDoc,
        password: hashedPassword,
        _rev: userDoc._rev,
      };

      await db.insert(updatedDoc);

      return res.status(200).send({
        success: true,
        message: "Password updated successfully.",
      });
    } catch (error) {
      if (error.statusCode === 404) {
        console.error(`User with email ${email} not found.`);
        return { success: false, message: "User not found." };
      }
      console.error("Error updating password:", error);
      throw new Error("Failed to update password");
    }
  } catch (err) {
    console.error("Error in updateAccountPasswordController:", err);
    return res.status(500).send("Error updating user password");
  }
};

const loginToManagerController = async (req, res) => {
  try {
    const { email, password, accessToken } = req.body;
    let db = await connectDB("db_accounts");
    try {
      let account;

      if (accessToken) {
        const tokenQuery = await db.find({
          selector: { token: accessToken },
        });

        if (tokenQuery.docs.length === 0) {
          return res.status(401).send("Invalid access token.");
          // return { success: false, message: "Invalid access token." };
        }
        account = tokenQuery.docs[0];
      } else {

        // Read valid emails from file
        const validEmailsPath = path.join(__dirname, '../config/valid_emails.txt');
        const validEmails = fs.readFileSync(validEmailsPath, 'utf-8')
          .split('\n')
          .map(email => email.trim())
          .filter(email => email); // Remove empty lines

        // Check if user's email is in the list
        if (!validEmails.includes(email)) {
          return res.status(403).json({
            success: false,
            message: "Email no autorizado. Por favor, contacte al administrador para obtener acceso."
          });
        }

        const queryResponse = await db.find({
          selector: { email },
        });

        if (queryResponse.docs.length === 0) {
          return res.status(402).send("Invalid email or password.");
        }

        account = queryResponse.docs[0];
        const hashedPassword = Buffer.from(password).toString("base64");

        if (
          account.password !== hashedPassword
          // && account.password !== password
        ) {
          return res.status(402).send("Invalid email or password.");
        }

        const token = jwt.sign(
          {
            userId: account._id,
            email: account.email,
            role: account.role,
          },
          "your-secret-key",
          { expiresIn: "24h" }
        );

        const updatedDoc = {
          ...account,
          token: token,
          _rev: account._rev,
        };

        await db.insert(updatedDoc);

        account = updatedDoc;
      }

      const { _id, _rev, ...rest } = account;
      if (!account.bucketCreated) {
        try {
          // await checkOrCreateUserBucket(rest.id);

          // const updatedDoc = {
          //   _rev,
          //   ...account,
          //   bucketCreated: true,
          //   _rev: account._rev,
          // };
          // const updateResponse = await db.insert(updatedDoc);

          const currentDoc = await db.get(account._id);
          const updateResponse = await db.insert({
            _id: account._id,
            _rev: currentDoc._rev,
            // ...account,
            ...currentDoc,
            bucketCreated: true,
          });
        } catch (error) {
          console.error("Error creating bucket:", error);
        }
      }

      // return return;
      return res.status(200).send(rest);
    } catch (error) {
      console.error("Error during login:", error);
      return res.status(500).send("Error during login process");
    }
  } catch (err) {
    console.error("Error in loginToManagerController:", err);
    return res.status(500).send("Error during login process");
  }
};
const validateSecondFactorAuthController = async (req, res) => {
  try {
    const { email, password, accessToken } = req.body;
    const db = await connectDB("db_accounts");

    let account;

    if (accessToken) {
      const tokenQuery = await db.find({
        selector: { token: accessToken },
      });

      if (tokenQuery.docs.length === 0) {
        return res.status(401).json({ success: false, message: "Invalid access token." });
      }

      account = tokenQuery.docs[0];

    } else {
      // Leer emails autorizados
      const validEmailsPath = path.join(__dirname, '../config/valid_emails.txt');
      const validEmails = fs.readFileSync(validEmailsPath, 'utf-8')
        .split('\n')
        .map(email => email.trim())
        .filter(email => email);

      if (!validEmails.includes(email)) {
        return res.status(403).json({
          success: false,
          message: "Email no autorizado. Por favor, contacte al administrador.",
        });
      }

      const queryResponse = await db.find({ selector: { email } });

      if (queryResponse.docs.length === 0) {
        return res.status(402).json({ success: false, message: "Invalid email or password." });
      }

      account = queryResponse.docs[0];

      const hashedPassword = Buffer.from(password).toString("base64");

      if (account.password !== hashedPassword) {
        return res.status(402).json({ success: false, message: "Invalid email or password." });
      }
    }

    // ✅ Devolver el valor de secondFactorAuth
    return res.status(200).json({
      success: true,
      secondFactorAuth: account?.secondFactorAuth ?? false,
      logicalDeletedAccount: account?.logicalDeletedAccount ?? false,
      id: account?.id ?? false,
    });

  } catch (err) {
    console.error("Error in validateSecondFactorAuthController:", err);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};




const getAllAccountsController = async (req, res) => {
  try {
    const { user } = req;
    const id = user._id.split("_").pop();

    const { limit, skip, search } = req.query;
    const {
      sortAlpha,
      sortDocuments,
      sortContacts,
      sortAssets,
      sortMontly,
      sortTotal,
    } = req.body;

    try {
      const dbAccounts = await connectDB("db_accounts");

      let selector = {};

      if (search) {
        selector = {
          email: {
            $regex: `(?i)${search}`, // case-insensitive regex
          },
        };
      }

      const [accountsResponse, totalResponse] = await Promise.all([
        dbAccounts.find({
          selector,
          limit: parseInt(limit),
          skip: parseInt(skip),
        }),
        dbAccounts.find({
          selector: {},
          fields: ["_id", "tokenMonth"],
          limit: 10000,
        }),
      ]);

      const allAccounts = accountsResponse.docs;
      const totalDocs = totalResponse.docs;

      const filteredAccounts = [];

      for (const account of allAccounts) {
        try {
          const id = account._id.split("_").pop();
          const dbContacts = await connectDB(`db_${id}_contacts`);
          const dbAssets = await connectDB(`db_${id}_assets`);
          const dbDocs = await connectDB(`db_${id}_docs`);

          const [contactsResponse, assetsResponse, docsResponse] =
            await Promise.all([
              dbContacts.find({ selector: {} }),
              dbAssets.find({ selector: {} }),
              dbDocs.find({ selector: {} }),
            ]);

          const { profileImage, ...restAccount } = account;

          filteredAccounts.push({
            ...restAccount,
            contacts: contactsResponse.docs,
            assets: assetsResponse.docs,
            docs: docsResponse.docs,
          });

        } catch (innerError) {
          console.error(`Error loading data for account ${id}:`, innerError);
          filteredAccounts.push({
            ...account,
            contacts: [],
            assets: [],
            docs: [],
          });
        }
      }

      // Sorting
      // Sorting
      if (sortAlpha) {
        filteredAccounts.sort((a, b) => {
          const fieldA = a.email?.toLowerCase() || "";
          const fieldB = b.email?.toLowerCase() || "";
          return sortAlpha === "A-Z"
            ? fieldA.localeCompare(fieldB)
            : fieldB.localeCompare(fieldA);
        });
      }
      if (sortContacts) {
        filteredAccounts.sort((a, b) => {
          const valA = a.contacts.length;
          const valB = b.contacts.length;
          return sortContacts === "Menor a mayor" ? valA - valB : valB - valA;
        });
      }
      if (sortAssets) {
        filteredAccounts.sort((a, b) => {
          const valA = a.assets.length;
          const valB = b.assets.length;
          return sortAssets === "Menor a mayor" ? valA - valB : valB - valA;
        });
      }
      if (sortDocuments) {
        filteredAccounts.sort((a, b) => {
          const valA = a.docs.length;
          const valB = b.docs.length;
          return sortDocuments === "Menor a mayor" ? valA - valB : valB - valA;
        });
      }

      const totalTokenValue = totalDocs.reduce(
        (acc, doc) => acc + (doc.tokenMonth || 0),
        0
      );
      return res.status(200).send({
        success: true,
        accounts: filteredAccounts,
        total: totalDocs.length,
        value: totalTokenValue,
        // totalContacts: filteredAccounts.reduce(
        //   (sum, acc) => sum + acc.contacts.length,
        //   0
        // ),
        // totalAssets: filteredAccounts.reduce(
        //   (sum, acc) => sum + acc.assets.length,
        //   0
        // ),
        // totalDocs: filteredAccounts.reduce(
        //   (sum, acc) => sum + acc.docs.length,
        //   0
        // ),
        limit: parseInt(limit),
        skip: parseInt(skip),
        pages: Math.ceil(totalDocs.length / limit),
      });
    } catch (error) {
      console.error("Error fetching users:", error);
      return res.status(500).send("Failed to fetch users");
    }
  } catch (err) {
    console.error("Error in getAllAccountsController:", err);
    return res.status(500).send("Error fetching accounts");
  }
};


const getProfileImageById = async (req, res) => {
  try {
    const { id } = req.params; // o req.query.id si lo prefieres por query

    if (!id) {
      return res.status(400).json({ success: false, message: "Falta el parámetro 'id'" });
    }

    const dbAccounts = await connectDB("db_accounts");

    const response = await dbAccounts.find({
      selector: { _id: id },
      limit: 1,
      fields: ["_id", "profileImage"],
    });

    const account = response.docs[0];

    if (!account) {
      return res.status(404).json({ success: false, message: "Cuenta no encontrada" });
    }

    return res.status(200).json({
      success: true,
      profileImage: account.profileImage || null,
    });

  } catch (error) {
    console.error("Error al obtener el profileImage:", error);
    return res.status(500).json({ success: false, message: "Error del servidor" });
  }
};


const generateAndSendOtpController = async (req, res) => {
  try {
    const { nombre, email, language } = req.body;

    try {
      const existingDb = await connectDB("db_otp");
      const existingOtpResponse = await existingDb.find({
        selector: {
          email: email,
          expirationTime: { $gt: Date.now() } // Only check non-expired OTPs
        },
        limit: 1
      });

      if (existingOtpResponse.docs.length > 0) {
        return res.status(500).send({
          success: false,
          message: "An active OTP already exists for this email. Please wait before requesting a new one."
        });
      }



      const db = await connectDB("db_otp");
      const otp = String(Math.floor(100000 + Math.random() * 900000));

      const expirationTime = Date.now() + 5 * 60 * 1000;
      const otpId = uuidv4();
      const docId = `otp_${email}_${otpId}`;

      const otpDocument = {
        _id: docId,
        email,
        otp,
        expirationTime,
        createdAt: new Date().toISOString(),
      };

      await db.insert(otpDocument);
      await sendOtpEmail(nombre, email, otp, language);
      return res.status(200).send({
        success: true,
        message: "OTP generado y enviado exitosamente.",
        otp,
      });
    } catch (error) {
      console.error("Error generando o enviando OTP:", error);
      throw new Error("No se pudo generar o enviar el OTP.");
    }
  } catch (err) {
    console.error("Error in generateAndSendOtpController:", err);
    return res.status(500).send("Error generating OTP");
  }
};

const generateAndSend2FaController = async (req, res) => {
  try {
    const { nombre, email, language, code } = req.body;


    try {
      await sendOtpEmail(nombre, email, code, language, type = "send2FA");
      return res.status(200).send({
        success: true,
        message: "Codigo generado y enviado exitosamente.",
        code,
      });
    } catch (error) {
      console.error("Error generando o enviando 2Fa codigo:", error);
      throw new Error("No se pudo generar o enviar el 2fa.");
    }
  } catch (err) {
    console.error("Error in generateAndSend2FaController:", err);
    return res.status(500).send("Error generating 2Fa");
  }
};
const testEmails = async (req, res) => {
  try {
    const { nombre, email, language, type } = req.body;


    try {
      await sendOtpEmail(nombre, email, null, "Español", type);

      return res.status(200).send({
        success: true,
        message: "prueba exitosa",

      });
    } catch (error) {
      console.error("error probando correo", error);
      throw new Error("No se pudo generar o enviar el 2fa.");
    }
  } catch (err) {
    console.error("Error in generateAndSend2FaController:", err);
    return res.status(500).send("Error generating 2Fa");
  }
}
const verifyOTPController = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // const response = await verifyOTP({ email, otp });
    try {
      const db = await connectDB("db_otp");
      const queryResponse = await db.find({
        selector: {
          // email,
          // otp
        },
      });

      if (queryResponse.docs.length === 0) {
        return res
          .status(200)
          .send({ success: false, message: "Invalid or expired OTP." });
      }

      const otpDoc = queryResponse.docs[0];
      const now = new Date();
      const expiresAt = new Date(otpDoc.expirationTime);

      if (now > expiresAt) {
        return res
          .status(200)
          .send({ success: false, message: "OTP has expired." });
      }

      await db.destroy(otpDoc._id, otpDoc._rev);

      // return { success: true, message: "OTP verified successfully." };

      return res
        .status(200)
        .send({ success: true, message: "OTP verified successfully." });
    } catch (error) {
      console.error("Error verifying OTP:", error);
      // throw new Error("Failed to verify OTP");
      return res.status(401).send(response);
    }

    // if (response.success) {
    //   return res.status(200).send(response);
    // }
    // return res.status(401).send(response);
  } catch (err) {
    console.error("Error in verifyOTPController:", err);
    return res.status(500).send("Error verifying OTP");
  }
};

const sendNewsletter = async (req, res) => {
  try {
    const { name, email, message, work, phone, keepInformed, language } =
      req.body;
    const response = await newsletter({
      name,
      email,
      message,
      work,
      phone,
      keepInformed,
      language,
    });

    if (response.success) {
      return res.status(200).send(response);
    }
    return res.status(401).send(response);
  } catch (err) {
    console.error("Error in verifyOTPController:", err);
    return res.status(500).send("Error verifying OTP");
  }
};

const getFile = async (req, res) => {
  try {
    const { name } = req.params;

    const filePath = path.join(__dirname, "../../src/assets/email", name);

    // Determinar el Content-Type basado en la extensión del archivo
    const contentType = name.toLowerCase().endsWith(".svg")
      ? "image/svg+xml"
      : name.toLowerCase().endsWith(".png")
        ? "image/png"
        : "application/octet-stream";

    // Leer el archivo correctamente según el tipo de contenido
    let fileContent;
    if (contentType === "image/svg+xml") {
      fileContent = await fs.promises.readFile(filePath, "utf8"); // Leer como texto (UTF-8) para SVG
    } else {
      fileContent = await fs.promises.readFile(filePath); // Leer como binario para imágenes u otros archivos
    }

    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", "public, max-age=86400"); // Cache para 24 horas

    return res.status(200).send(fileContent);
  } catch (err) {
    console.error("Error in sendFile:", err);
    return res.status(500).send("Error in sendFile");
  }
};
const getEmail = async (req, res) => {
  try {
    const { html } = await getTemplate("promo-email");

    return res.status(200).send(html);
  } catch (err) {
    console.error("Error in getEmail:", err);
    return res.status(500).send("Error in getEmail");
  }
};

const senderEmail = async (req, res) => {
  try {
    const { user } = req;
    // const { id } = req.params;
    const { email, template = "form-action", data = {} } = req.body;

    // const resp = await sendEmail(email, "form-action", {});
    const resp = await sendEmail(email, template, data);

    return res.status(200).send("200");
  } catch (error) {
    console.error("Error:", error);
  }
};

// Controlador para subir el archivo PDF

const addNotificationController = async (req, res) => {
  try {
    const { user } = req;
    const id = user._id.split("_").pop();

    const notification = req.body;

    const dbNotifications = await connectDB(`db_${id}_notifications`);

    await dbNotifications.createIndex({
      index: {
        fields: ["createdAt"],
      },
    });

    const notificationId = uuidv4();

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const currentDate = new Date();
    const day = currentDate.getDate().toString().padStart(2, "0");
    const month = currentDate.toLocaleString("en-US", { month: "short" });
    const year = currentDate.getFullYear();
    const hours = currentDate.getHours();
    const minutes = currentDate.getMinutes();
    const period = hours >= 12 ? "PM" : "AM";

    const dataNotification = notification.data || [];

    // {
    //   title: "Titulo de la factura",
    //   email: "johndoe@email.com",
    //   icon: "https://aythen.com/logo.png",
    //   location: "Q1>Facturas",
    // };

    const category = notification.category || [];

    // [
    //   "excepcional",
    //   "current_lost",
    //   "social_security",
    //   "compensations",
    //   "salary",
    //   "services",
    //   "supplies",
    //   "publicity",
    //   "banking",
    // ]

    const type = notification.type || "other";

    const options = notification.options || [];
    // ["Compartir"]

    const title = notification.title || "Document Title";

    const icon = notification.icon || "https://aythen.com/logo.png";

    const value = notification.value || 0;

    const data = {
      // id: 1,
      id: notificationId,
      title: title,
      date: `${day} ${month} ${year}`,
      time: `${hours}:${minutes} ${period}`,
      month: `${currentMonth}-${currentYear}`,
      icon: icon,
      notifications: dataNotification,
      options: options, // Solo 2 opciones
      category: category,
      type: type,
      value: value,
      currency: "EUR",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    dbNotifications.insert(data);

    return res.status(200).send({
      success: true,
      message: "Notification added successfully",
      notification: notification,
    });
  } catch (err) {
    console.error("Error in addNotificationController:", err);
    return res.status(500).send("Error adding notification");
  }
};
const getAllNotificationsController = async (req, res) => {
  try {
    const { user } = req;
    const { limit = 99999, skip = 0, search } = req.query;
    const { sortDate, sortAlpha, statusFilter, sortType } = req.body;

    let notificationResult;
    let totalNotificationsFiltered;
    let filtered;

    const mergeArraysById = (arr1, arr2) => {
      const map = new Map();
      for (const item of arr1) map.set(item._id, item);
      for (const item of arr2) map.set(item._id, item);
      return Array.from(map.values());
    };

    const extractedId = user._id.split("_").pop();
    const dbNotifications = await connectDB(`db_${extractedId}_notifications`);

    let selector = {};

    // 🗓️ Filtro por fecha
    if (sortDate) {
      const now = new Date();
      let limitDate = new Date();
      switch (sortDate) {
        case "1month": limitDate.setMonth(now.getMonth() - 1); break;
        case "3month": limitDate.setMonth(now.getMonth() - 3); break;
        case "6month": limitDate.setMonth(now.getMonth() - 6); break;
        case "1year": limitDate.setFullYear(now.getFullYear() - 1); break;
        default: limitDate = null;
      }

      if (limitDate) {
        selector.$or = [
          { createdAt: { $gt: limitDate.toISOString() } },
          { updatedAt: { $gt: limitDate.toISOString() } },
        ];
      }
    }

    // 🔍 Filtro por búsqueda (search en `title`)
    if (search) {
      selector.title = { $regex: `(?i)${search}` };
    }

    // 📌 Filtro por estado
    if (statusFilter && statusFilter !== "Todos") {
      selector.status = statusFilter;
    }

    // 🏷️ Filtro por tipo (sortType)
    if (sortType && sortType !== "Todos") {
      selector.type = sortType;
    }

    // 🔍 Si hay búsqueda en texto interno de notificaciones
    if (search) {
      const allNotifications = await dbNotifications.find({ selector: {} });
      filtered = allNotifications.docs.filter(doc =>
        doc.notifications?.some(n =>
          n.text.toLowerCase().includes(search.toLowerCase())
        )
      );
    }

    if (search || sortDate || sortType) {
      const total = await dbNotifications.find({ selector });
      const notificationfiltered = await dbNotifications.find({
        selector,
        limit: parseInt(limit),
        skip: parseInt(skip),
      });

      if (search) {
        totalNotificationsFiltered = mergeArraysById(total.docs, filtered);
        notificationResult = mergeArraysById(notificationfiltered.docs, filtered);
      } else {
        totalNotificationsFiltered = total.docs;
        notificationResult = notificationfiltered.docs;
      }
    } else {
      const response = await dbNotifications.find({
        selector,
        limit: parseInt(limit),
        skip: parseInt(skip),
      });

      notificationResult = response.docs;
    }

    let notifications = notificationResult;

    // 🔤 Orden alfabético
    if (sortAlpha) {
      notifications.sort((a, b) => {
        const aTitle = a.title?.toLowerCase() || "";
        const bTitle = b.title?.toLowerCase() || "";
        return sortAlpha === "A-Z"
          ? aTitle.localeCompare(bTitle)
          : bTitle.localeCompare(aTitle);
      });
    }

    // 📊 Total sin filtros (solo para paginación)
    const total = await dbNotifications.find({
      selector: {},
      fields: ["_id"],
      limit: 9999999,
    });

    let localSkip = parseInt(skip); // Asegura que sea número
    let localTotal;
    let totalForPagination;

    if (!search && !sortDate && !sortType) {
      // Total sin filtros
      const total = await dbNotifications.find({
        selector: {},
        fields: ["_id"],
        limit: 9999999,
      });
      localTotal = total?.docs?.length || 0;
      totalForPagination = total?.docs?.length || 0;
    } else {
      // Total con filtros
      const totalFiltered = await dbNotifications.find({
        selector,
        fields: ["_id"],
        limit: 9999999,
      });

      if (search) {
        // Combina con el filtrado por texto dentro de notifications
        const mergedFiltered = mergeArraysById(totalFiltered.docs, filtered);
        localTotal = mergedFiltered.length;
        totalForPagination = mergedFiltered.length;
      } else {
        localTotal = totalFiltered?.docs?.length || 0;
        totalForPagination = totalFiltered?.docs?.length || 0;
      }

      localSkip = 1; // Resetear skip si hay filtros
    }

    const unseenQuery = await dbNotifications.find({
      selector: {},
      limit: 999999, // o el máximo absoluto que CouchDB permita
    });

    const unseenCount = unseenQuery.docs.reduce((acc, doc) => {
      return !doc.seen ? acc + 1 : acc;
    }, 0);

    return res.status(200).send({
      success: true,
      notification: notifications,
      total: localTotal,
      limit: parseInt(limit),
      skip: parseInt(skip),
      pages: Math.ceil(total.docs.length / limit),
      unseenCount
    });
  } catch (err) {
    console.error("Error in getAllNotificationsController:", err);
    return res.status(500).send("Error getting notifications");
  }
};


const deleteNotificationController = async (req, res) => {
  try {
    const { type } = req.body;
    const user = req.user;
    const id = user._id.split("_").pop();

    const dbNotifications = await connectDB(`db_${id}_notifications`);

    // Crear el selector dinámico
    const selector = type === "all"
      ? {} // sin filtro, selecciona todo
      : { type: type }; // filtra por el tipo recibido

    // Obtener notificaciones a eliminar
    const result = await dbNotifications.find({ selector, limit: 9999999, });

    if (!result.docs.length) {
      return res.status(200).send({
        success: true,
        message: "No hay notificaciones para eliminar",
        deleted: [],
      });
    }

    // Preparar para eliminación
    const notificationsToDelete = result.docs.map((doc) => ({
      _id: doc._id,
      _rev: doc._rev,
      _deleted: true,
    }));
    // Eliminar notificaciones
    const response = await dbNotifications.bulk({ docs: notificationsToDelete });

    return res.status(200).send({
      success: true,
      message:
        type === "all"
          ? "Todas las notificaciones han sido eliminadas"
          : `Notificaciones de tipo '${type}' eliminadas`,
      deleted: response,
    });
  } catch (err) {
    console.error("Error in deleteNotificationController:", err);
    return res.status(500).send("Error eliminando notificaciones");
  }
};

const getTruncatedTime = () => {
  const now = new Date();
  // Sumamos una hora
  now.setHours(now.getHours() + 1);

  const minutes = now.getMinutes();

  // Truncar a intervalos de 15 minutos
  const truncatedMinutes = Math.floor(minutes / 15) * 15;
  now.setMinutes(truncatedMinutes);
  now.setSeconds(0);
  now.setMilliseconds(0);

  // Formatear la hora en HH:MM
  const hours = now.getHours().toString().padStart(2, "0");
  const mins = truncatedMinutes.toString().padStart(2, "0");

  return `${hours}:${mins}`;
};

const getPreviousMonths = (currentMonth) => {
  const [month, year] = currentMonth.split("-").map(Number);
  const months = [];

  // Solo iteramos hasta el mes actual o hasta llegar a 1
  for (let i = 1; i <= month - 1; i++) {
    let prevMonth = month - i;
    // Solo añadimos si el mes es mayor que 0 (del mismo año)
    if (prevMonth > 0) {
      months.push(`${prevMonth}-${year}`);
    }
  }

  return months;
};




async function getTotalS3Usage(bucket, prefix) {
  let totalSize = 0;
  let continuationToken = null;

  do {
    const params = {
      Bucket: bucket,
      Prefix: prefix, // Por ejemplo: `${userId}/`
      ContinuationToken: continuationToken,
    };

    const response = await s3.listObjectsV2(params).promise();

    if (response.Contents) {
      totalSize += response.Contents.reduce((sum, obj) => sum + obj.Size, 0);
    }

    continuationToken = response.IsTruncated ? response.NextContinuationToken : null;
  } while (continuationToken);

  return totalSize;
}

const getResumeAccount = async (req, res) => {
  try {
    const user = req.user;
    const id = user._id.split("_").pop();
    const { userId } = req.params
    const dbNotifications = await connectDB(`db_${id}_notifications`);
    const operationDate = getTruncatedTime();

    const notificationResume = await dbNotifications.find({
      selector: {
        type: "resume",
        date: operationDate,
      },
    });

    let resume = {};
    let s3_usage_gb
    if (true) {

      const bucket = "factura-gpt";
      const prefix = `${userId}/`; // Esto depende de cómo estés guardando archivos
      const totalBytes = await getTotalS3Usage(bucket, prefix);
      const totalGigabytes = totalBytes / (1024 ** 3);
      s3_usage_gb = parseFloat(totalGigabytes.toFixed(2));
      // s3_usage_gb = totalBytes;
      // s3_usage_gb = 18;



      // if (notificationResume.docs && notificationResume.docs.length == 0) {
      const currentDate = new Date();
      const currentMonth = `${currentDate.getMonth() + 1}-${currentDate.getFullYear()}`;

      let previousMonths = getPreviousMonths(currentMonth);

      const dbMonth = await dbNotifications.find({
        selector: {
          type: "resume",
          month: currentMonth,
        },
        limit: 1,
      });

      if (dbMonth.docs && dbMonth.docs.length > 0) {
        previousMonths = dbMonth.docs[0].previous_month;
        // if (dbMonth.docs[0].previous_month) {
        //   previousMonths = dbMonth.docs[0].previous_month
        // }
      } else {
        previousMonths = Object.fromEntries(
          previousMonths.map((key) => [
            key,
            {
              // text: 'hello world',
              value: 200,
            },
          ])
        );
      }

      // scaleway /INICO gb


      resume = {
        type: "resume",
        date: operationDate,
        month: currentMonth,
        income: 0,
        expense: 0,
        other_management_losses: 0,
        company_social_security: 0,
        compensations: 0,
        wages_and_salaries: 0,
        other_services: 0,
        utilities: 0,
        advertising_and_pr: 0,
        banking_services: 0,
        product_sales: 0,
        service_income: 0,
        bank_interest: 0,
        s3_usage_gb: s3_usage_gb,
        previous_month: previousMonths,
      };

      const notifications = await dbNotifications.find({
        selector: {
          type: {
            $nin: ["resume", "pay", "other"],
          },
          createdAt: { $exists: true },
          value: { $exists: true },
        },
        sort: [{ createdAt: "desc" }],
        limit: 1000,
        use_index: "date-index",
      });

      // Sumar todos los valores
      // const totalIncome = notifications.docs.reduce((sum, notification) => {
      //   // Si el tipo es 'income' sumamos, si es 'expense' restamos
      //   if (notification.type === "income") {
      //     return sum + (notification.value || 0);
      //   } else if (notification.type === "expense") {
      //     return sum - (notification.value || 0);
      //   } else if (notification.type === "pay") {
      //     return sum - (notification.value || 0);
      //   }
      //   return sum;
      // }, 0);

      notifications.docs.map((doc, index) => {
        if (doc.type && typeof resume[doc.type]) {
          resume[doc.type] += doc.value;
        }
      });

      // Actualizar el resumen
      // resume.income += totalIncome;
      // resume.expenses = Math.abs(
      //   notifications.docs
      //     .filter((doc) => doc.type === "expense")
      //     .reduce((sum, doc) => sum + (doc.value || 0), 0)
      // );
      // resume.benefits = resume.income - resume.expenses;

      // Actualizar el documento resumen en la base de datos
      await dbNotifications.insert(resume);
    } else {
      resume = notificationResume.docs[0];
    }

    return res.status(200).send({
      success: true,
      message: "Resume account fetched successfully",
      resume: resume,
    });
  } catch (err) {
    console.error("Error in getResumeAccount:", err);
    return res.status(500).send("Error getting resume account");
  }
};

const deleteResumeAccount = async (req, res) => {
  try {
    const user = req.user;
    const id = user._id.split("_").pop();

    const dbNotifications = await connectDB(`db_${id}_notifications`);

    const result = await dbNotifications.find({
      selector: {
        // type: 'resume'
      },
    });

    let deletedCount = 0;
    if (result.docs.length > 0) {
      for (const doc of result.docs) {
        try {
          await dbNotifications.destroy(doc._id, doc._rev);
        } catch (error) {
          console.error(`Error eliminando documento ${doc._id}:`, error);
        }
      }
    }
  } catch (err) {
    console.error("Error in deleteResumeAccount:", err);
  }
};

const uploadFileController = async (req, res) => {
  try {
    const { user } = req;
    const id = user._id.split("_").pop();

    const { location,nameDoc,contactId } = req.body;



    // Verificar si no se ha subido un archivo
    // if (!req.file) {
    //   return res
    //     .status(400)
    //     .json({ message: "No se ha subido ningún archivo" });
    // }


    const docId = uuidv4();

    const file = req.file;
    const path = `${user._id}/`;
    const bucketName = "factura-gpt";
    const newPath = location == '/Inicio/' ? path : location
    const params = {
      Bucket: bucketName,

      Key: `${newPath}FILE-${docId}_${nameDoc && nameDoc !== 'undefined'? nameDoc : file?.originalname }`,
      Body: file?.buffer ? file?.buffer : 'temporalBody',
      ContentType: file?.mimetype ? file?.mimetype : 'temporalContenType',

    };

    const response = await s3.upload(params).promise();

    const ETag = response.ETag;
    if (!ETag) {
      return res
        .status(400)
        .json({ message: "ETag es requerido en la cabecera" });
    }

    const cleanETag = ETag.replace(/^"|"$/g, "");
    const modifiedFilename = `${cleanETag}-${req?.file?.originalname}`;

    const db = await connectDB(`db_${id}_docs`);
    const doc = {
      _id: docId,
      type: "pdf",
      filename: nameDoc && nameDoc !== 'undefined' ? nameDoc : modifiedFilename,
      content_type: req?.file?.mimetype,
      ETag: cleanETag,
      ...(contactId && { contactId }) 
    };

    const docResponse = await db.insert(doc);
    const revision = docResponse.rev;

    // Subir el archivo como adjunto
    const attachmentName = modifiedFilename;
    const attachmentBuffer = req?.file?.buffer;
    const attachmentType = req?.file?.mimetype;

    // Verificar si los parámetros de adjunto son válidos
    // if (!attachmentBuffer || !attachmentName || !attachmentType) {
    //   return res
    //     .status(400)
    //     .json({ message: "Error: Datos del adjunto inválidos" });
    // }

    if(req?.file){
      await db.attachment.insert(
        docResponse.id,
        modifiedFilename,
        req?.file?.buffer,
        req?.file?.mimetype,
        { rev: revision }
      );
    }

    res.status(200).json({
      message: "Archivo subido con éxito",
      filename: modifiedFilename,
      response: docResponse,
    });
  } catch (err) {
    console.error("Error al subir el archivo:", err);
    res
      .status(500)
      .json({ message: "Error al subir el archivo", error: err.message });
  }
};

const getPdfAsBase64Controller = async (req, res) => {
  try {
    const { user } = req;
    const id = user._id.split("_").pop();
    const { pdfId } = req.params;

    const db = await connectDB(`db_${id}_docs`);

    let doc;
    try {
      doc = await db.get(pdfId, { attachments: true });
    } catch (err) {
      if (err.statusCode === 404) {
        return res.status(404).json({
          message: "El documento no existe en la base de datos",
          error: err.reason || "Documento no encontrado"
        });
      }
      // Otros errores inesperados
      throw err;
    }

    if (!doc._attachments || Object.keys(doc._attachments).length === 0) {
      return res.status(404).json({ message: "El documento no tiene adjuntos" });
    }

    const attachmentName = Object.keys(doc._attachments)[0];
    const attachment = doc._attachments[attachmentName];

    if (!attachment || !attachment.data) {
      return res.status(404).json({ message: "Adjunto no encontrado" });
    }

    const base64 = `data:${attachment.content_type};base64,${attachment.data}`;

    return res.status(200).json({
      filename: attachmentName,
      pdfBase64: base64,
    });

  } catch (err) {
    console.error("Error inesperado al obtener el PDF:", err);
    return res.status(500).json({
      message: "Error interno al obtener el archivo",
      error: err.message || "Error desconocido"
    });
  }
};



const getUniqueFileController = async (req, res) => {
  try {
    const { etag } = req.params;
    const { user } = req;
    const id = user._id.split("_").pop();
    const db = await connectDB(`db_${id}_docs`);

    const doc = await db.find({
      selector: {
        ETag: etag,
        type: "pdf",
      },
    });

    if (doc.docs.length === 0) {
      return res.status(404).json({ message: "Archivo no encontrado" });
    }

    const fileDoc = doc.docs[0];

    // // Obtener el archivo adjunto desde CouchDB
    const attachment = await db.attachment.get(fileDoc._id, fileDoc.filename);

    if (!attachment) {
      return res.status(404).json({ message: "Adjunto no encontrado" });
    }

    // // Enviar el archivo PDF como respuesta
    res.setHeader("Content-Type", fileDoc.content_type);
    res.send(attachment);
  } catch (err) {
    console.error("Error al obtener archivo:", err);
    res.status(500).json({ message: "Error al obtener el archivo" });
  }
};

// Backend:
const getFileMetadataController = async (req, res) => {
  try {
    const { etag } = req.params;
    const { user } = req;
    const id = user._id.split("_").pop();
    const db = await connectDB(`db_${id}_docs`);

    const doc = await db.find({
      selector: {
        ETag: etag,
        type: "pdf",
      },
    });

    if (doc.docs.length === 0) {
      return res.status(404).json({ message: "Archivo no encontrado" });
    }

    const fileDoc = doc.docs[0];
    res.json(fileDoc);
  } catch (err) {
    console.error("Error al obtener metadatos:", err);
    res.status(500).json({ message: "Error al obtener metadatos" });
  }
};

const deleteFileController = async (req, res) => {
  try {
    const { etag } = req.params;
    const { user } = req;
    const id = user._id.split("_").pop();
    const db = await connectDB(`db_${id}_docs`);
    const cleanETag = etag.replace(/^"|"$/g, "");

    // Buscar el documento con el ETag
    const doc = await db.find({
      selector: {
        ETag: cleanETag,
        type: "pdf",
      },
    });

    if (doc.docs.length === 0) {
      return res.status(404).json({ message: "Archivo no encontrado" });
    }

    const fileDoc = doc.docs[0];

    // Obtener la última versión del documento antes de eliminar
    const latestDoc = await db.get(fileDoc._id);

    // Verificar si el documento tiene adjuntos y eliminarlos
    if (latestDoc._attachments && latestDoc._attachments[fileDoc.filename]) {
      await db.attachment.destroy(fileDoc._id, fileDoc.filename, {
        rev: latestDoc._rev, // Usamos la última revisión
      });

      // Ahora que hemos eliminado el adjunto, recargamos el documento para obtener el nuevo _rev
      const updatedDoc = await db.get(fileDoc._id);

      // Eliminar el documento usando el nuevo _rev
      const deleteResponse = await db.destroy(fileDoc._id, updatedDoc._rev);
      if (!deleteResponse.ok) {
        return res
          .status(500)
          .json({ message: "Error al eliminar el archivo" });
      }
    } else {
      // Si no hay adjuntos, eliminamos el documento directamente
      const deleteResponse = await db.destroy(fileDoc._id, latestDoc._rev);
      if (!deleteResponse.ok) {
        return res
          .status(500)
          .json({ message: "Error al eliminar el archivo" });
      }
    }

    res.status(200).json({ message: "Archivo eliminado correctamente" });
  } catch (err) {
    console.error("Error al eliminar archivo:", err);
    res.status(500).json({ message: "Error al eliminar el archivo" });
  }
};

const sendEmailUser = async (req, res) => {
  try {
    const { senderEmail, appPassword, recipientEmail, subject, htmlContent } =
      req.body;
    const file = req.file; // Archivo adjunto
    if (
      !senderEmail ||
      !appPassword ||
      !recipientEmail ||
      !subject ||
      !htmlContent
    ) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: senderEmail,
        pass: appPassword,
      },
    });

    let attachments = [];

    if (file) {
      attachments.push({
        filename: file.originalname || "adjunto.pdf",
        content: file.buffer,
        contentType: file.mimetype,
      });
    }

    const mailOptions = {
      from: senderEmail,
      to: recipientEmail,
      subject,
      html: htmlContent,
      attachments,
    };

    const info = await transporter.sendMail(mailOptions);

    return res.status(200).json({
      message: "Correo enviado con éxito",
      messageId: info.messageId,
    });
  } catch (error) {
    console.error("Error enviando correo:", error);
    return res.status(500).json({ error: "Error al enviar el correo" });
  }
};

const createVariable = async (req, res) => {
  try {
    const { variableData } = req.body;
    const {
      title,
      type,
      description,
      quantity,
      compound,
      selected,
      population,
      zipCode,
      dni,
      email,
      province,
      country,
      taxNumber,
      contacts,
      assets,
      docs,
      contactsWidth,
      assetsWidth,
      docsWidth,
      panelWidth
    } = variableData;

    const user = req.user;

    if (!title || !type) {
      return res.status(400).json({ error: "El título y el tipo son obligatorios." });
    }

    const id = user._id.split("_").pop();
    const dbVariables = await connectDB(`db_${id}_variables`);

    // Buscar si ya existe una variable para este usuario con mismos campos clave
    const existing = await dbVariables.find({
      selector: {
        title,
        type,
        ...(email && { email }),
        userId: user._id,
      },
      limit: 1,
    });

    let result;

    if (existing.docs.length > 0) {
      // Si ya existe, actualizamos el documento existente
      const existingDoc = existing.docs[0];

      const updatedVariable = {
        ...existingDoc,
        ...(description && { description }),
        ...(quantity !== undefined && { quantity }),
        ...(selected !== undefined && { selected }),
        ...(compound !== undefined && { compound }),
        ...(population !== undefined && { population }),
        ...(zipCode !== undefined && { zipCode }),
        ...(dni !== undefined && { dni }),
        ...(province !== undefined && { province }),
        ...(taxNumber !== undefined && { taxNumber }),
        ...(country !== undefined && { country }),
        ...(contacts !== undefined && { contacts }),
        ...(contactsWidth !== undefined && { contactsWidth }),
        ...(assets !== undefined && { assets }),
        ...(assetsWidth !== undefined && { assetsWidth }),
        ...(docs !== undefined && { docs }),
        ...(docsWidth !== undefined && { docsWidth }),
        ...(panelWidth !== undefined && { panelWidth }),
      };

      result = await dbVariables.insert(updatedVariable);

      return res.status(200).json({ message: "Variable actualizada exitosamente", data: result });
    } else {
      // Si no existe, creamos una nueva
      const newVariable = {
        _id: uuidv4(),
        title,
        type,
        ...(description && { description }),
        ...(quantity !== undefined && { quantity }),
        ...(selected !== undefined && { selected }),
        ...(compound !== undefined && { compound }),
        ...(population !== undefined && { population }),
        ...(zipCode !== undefined && { zipCode }),
        ...(dni !== undefined && { dni }),
        ...(email !== undefined && { email }),
        ...(province !== undefined && { province }),
        ...(taxNumber !== undefined && { taxNumber }),
        ...(country !== undefined && { country }),
        ...(contacts !== undefined && { contacts }),
        ...(contactsWidth !== undefined && { contactsWidth }),
        ...(assets !== undefined && { assets }),
        ...(assetsWidth !== undefined && { assetsWidth }),
        ...(docs !== undefined && { docs }),
        ...(docsWidth !== undefined && { docsWidth }),
        ...(panelWidth !== undefined && { panelWidth }),
        userId: user._id,
      };

      result = await dbVariables.insert(newVariable);

      return res.status(201).json({ message: "Variable creada exitosamente", data: result });
    }

  } catch (error) {
    console.error("Error en createVariable:", error);
    return res.status(500).json({ error: "Error al crear o actualizar la variable" });
  }
};


const getVariablesByType = async (req, res) => {
  try {
    const { type } = req.params; // Se obtiene el tipo desde la URL
    const user = req.user;

    if (!type) {
      return res.status(400).json({ error: "El tipo es obligatorio." });
    }

    const id = user._id.split("_").pop();
    const dbVariables = await connectDB(`db_${id}_variables`);

    // Consulta a CouchDB para obtener las variables con el type especificado
    const response = await dbVariables.find({
      selector: { type },
    });

    return res.status(200).json({
      message: "Variables obtenidas exitosamente",
      data: response.docs,
    });
  } catch (error) {
    console.error("Error en getVariablesByType:", error);
    return res.status(500).json({ error: "Error al obtener variables" });
  }
};

const updateVariableSelected = async (req, res) => {
  try {
    const { variableId } = req.params;
    const { selected } = req.body;
    const user = req.user;

    if (typeof selected !== "boolean") {
      return res
        .status(400)
        .json({ error: "El campo 'selected' debe ser un booleano." });
    }

    const id = user._id.split("_").pop();
    const dbVariables = await connectDB(`db_${id}_variables`);

    // Obtener la variable existente
    const existingVariable = await dbVariables.get(variableId);
    if (!existingVariable) {
      return res.status(404).json({ error: "Variable no encontrada." });
    }

    // Actualizar el campo `selected`
    existingVariable.selected = selected;

    // Guardar los cambios en la base de datos
    const response = await dbVariables.insert(existingVariable);

    return res
      .status(200)
      .json({ message: "Variable actualizada exitosamente", data: response });
  } catch (error) {
    console.error("Error en updateVariableSelected:", error);
    return res.status(500).json({ error: "Error al actualizar la variable" });
  }
};

const deleteVariable = async (req, res) => {
  try {
    const { variableId } = req.params;
    const user = req.user;

    const id = user._id.split("_").pop();
    const dbVariables = await connectDB(`db_${id}_variables`);

    // Obtener la variable existente para obtener su `_rev`
    const existingVariable = await dbVariables.get(variableId);
    if (!existingVariable) {
      return res.status(404).json({ error: "Variable no encontrada." });
    }

    // Eliminar la variable con `destroy`
    await dbVariables.destroy(variableId, existingVariable._rev);

    return res
      .status(200)
      .json({ message: "Variable eliminada exitosamente." });
  } catch (error) {
    console.error("Error en deleteVariable:", error);
    return res.status(500).json({ error: "Error al eliminar la variable." });
  }
};

const createRandomUser = async (req, res) => {
  try {
    const dbAccounts = await connectDB("db_accounts");

    const { count: _count } = req.body;

    const TOTAL_USERS = 10; // Número de usuarios a crear
    const count = _count * 10;
    // Definir franjas de distribución
    const distributions = {
      high: { percentage: 0.2, multiplier: 1.5 }, // 20% usuarios con valores altos
      medium: { percentage: 0.5, multiplier: 1.0 }, // 50% usuarios con valores medios
      low: { percentage: 0.3, multiplier: 0.5 }, // 30% usuarios con valores bajos
    };

    // Calcular media base por usuario
    const baseAverage = count / TOTAL_USERS;

    // Crear array de usuarios con sus monedas
    let users = Array.from({ length: TOTAL_USERS }, (_, index) => {
      // Determinar franja basada en el índice
      let franja;
      if (index < TOTAL_USERS * distributions.high.percentage) franja = "high";
      else if (
        index <
        TOTAL_USERS *
        (distributions.high.percentage + distributions.medium.percentage)
      )
        franja = "medium";
      else franja = "low";

      // Calcular valor base con variación aleatoria (±20%)
      const variation = 0.8 + Math.random() * 0.4; // Entre 0.8 y 1.2
      const value = Math.round(
        baseAverage * distributions[franja].multiplier * variation
      );

      const id = uuidv4();
      const email = `user${index + 1}@example.com`;
      const docId = `account_${email}_${id}`;

      const hashedPassword = Buffer.from("1234").toString("base64");

      return {
        _id: docId,
        email: email,
        nombre: `User ${index + 1}`,
        password: hashedPassword,
        role: "random",
        tokenTotal: value,
        tokenMonth: value, // 10% del total como ejemplo
        // createdAt: new Date(),
        // type: ['basic', 'premium', 'enterprise'][Math.floor(Math.random() * 3)]
      };
    });

    // Ajustar para que la suma sea exactamente count
    const currentSum = users.reduce((sum, user) => sum + user.tokenTotal, 0);
    const adjustment = count - currentSum;
    const adjustmentPerUser = Math.round(adjustment / users.length);
    users = users.map((user) => ({
      ...user,
      tokenTotal: user.tokenTotal + adjustmentPerUser,
      tokenMonth: Math.round((user.tokenTotal + adjustmentPerUser) * 0.1),
    }));

    const results = await Promise.all(
      users.map((user) => dbAccounts.insert(user))
    );

    res.json({
      success: true,
      message: `Created ${TOTAL_USERS} users with total tokens: ${count}`,
      distribution: users.map((u) => ({ id: u._id, tokens: u.tokenTotal })),
      totalSum: users.reduce((sum, user) => sum + user.tokenTotal, 0),
    });
  } catch (err) {
    console.error("Error creating random users:", err);
    res.status(500).json({
      success: false,
      message: "Error creating random users",
      error: err.message,
    });
  }
};

const deleteRandomUser = async (req, res) => {
  try {
    const dbAccounts = await connectDB("db_accounts");

    const accounts = await dbAccounts.find({
      selector: {
        role: "random",
      },
      limit: 100000,
    });

    const contactsToDelete = accounts.docs.map((acc) => {
      return { _id: acc._id, _rev: acc._rev, _deleted: true };
    });

    const response = await dbAccounts.bulk({ docs: contactsToDelete });
    return res
      .status(200)
      .json({ message: "Cuentas eliminadass correctamente", data: response });
  } catch (err) {
    console.error("Error getting user document:", err);
    return res.status(404).send("User document not found");
  }
};

const deleteBillingDetailController = async (req, res) => {
  try {
    const { email, billingDetailId } = req.params;
    const db = await connectDB("db_accounts");

    // Buscar la cuenta por email
    const accountResult = await db.find({
      selector: {
        email: email,
      },
    });

    if (accountResult.docs.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Cuenta no encontrada",
      });
    }

    const account = accountResult.docs[0];

    // Verificar si existe el campo billingDetails
    if (!account.billingDetails || !Array.isArray(account.billingDetails)) {
      return res.status(404).json({
        success: false,
        message: "No se encontraron detalles de facturación",
      });
    }

    // Filtrar el detalle de facturación que se quiere eliminar
    const updatedBillingDetails = account.billingDetails.filter(
      (detail) => detail._id !== billingDetailId
    );

    // Si no se encontró el detalle a eliminar
    if (updatedBillingDetails.length === account.billingDetails.length) {
      return res.status(404).json({
        success: false,
        message: "Detalle de facturación no encontrado",
      });
    }

    // Actualizar el documento con los nuevos detalles de facturación
    const updatedAccount = {
      ...account,
      billingDetails: updatedBillingDetails,
      _rev: account._rev,
    };

    await db.insert(updatedAccount);

    return res.status(200).json({
      success: true,
      message: "Detalle de facturación eliminado correctamente",
      billingDetails: updatedBillingDetails,
    });
  } catch (error) {
    console.error("Error en deleteBillingDetailController:", error);
    return res.status(500).json({
      success: false,
      message: "Error al eliminar el detalle de facturación",
    });
  }
};



const generateAndSendRecoveryCodeController = async (req, res) => {
  const user = req.user;
  const { email = "info@aythen.com1", language = "es", name = "FacturaGPT user" } = req.body;

  const id = user._id.split("_").pop();

  const db = await connectDB(`db_${id}_emailmanager_recovery_codes`);

  try {
    const recoveryCode = String(Math.floor(100000 + Math.random() * 900000));

    const expirationTime = Date.now() + 5 * 60 * 1000;
    const recoveryCodeId = uuidv4();
    const docId = `recovery_${email}_${recoveryCodeId}`;

    const recoveryCodeDocument = {
      _id: docId,
      email,
      recoveryCode,
      expirationTime,
      createdAt: new Date().toISOString(),
    };

    await db.insert(recoveryCodeDocument);

    await sendRecoveryCode(email, recoveryCode, language, name);

    return {
      success: true,
      message: "Recovery code generated and sent successfully.",
    };
  } catch (error) {
    console.error("Error generating or sending recovery code:", error);
    throw new Error("Could not generate or send the recovery code.");
  }
};




const seenNotification = async (req, res) => {
  try {
    const { user } = req;
    const { idNotification } = req.body;

    if (!idNotification) {
      return res.status(400).json({ success: false, message: "ID requerido" });
    }

    const id = user._id.split("_").pop();
    const dbNotifications = await connectDB(`db_${id}_notifications`);

    const notification = await dbNotifications.get(idNotification);
    if (!notification || !notification._id) {
      return res.status(404).json({ success: false, message: "No encontrada" });
    }

    notification.seen = true;

    const result = await dbNotifications.insert(notification); // insert, no put, con nano

    res.status(200).json({
      success: true,
      notification: {
        ...notification,
        _rev: result.rev,
      },
    });

  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ success: false, error: error.message, code: "256" });
  }
};



module.exports = {
  // getDB: catchedAsync(getDB),

  getDB: catchedAsync(getDB),
  downloadBackup: catchedAsync(downloadBackup),
  uploadBackup: catchedAsync(uploadBackup),
  processBackupImport: catchedAsync(processBackupImport),
  // checkWorkBackend: catchedAsync(checkWorkBackend),

  getFile: catchedAsync(getFile),
  getEmail: catchedAsync(getEmail),
  sendEmail: catchedAsync(senderEmail),
  sendEmailUser: catchedAsync(sendEmailUser),
  sendNewsletter: catchedAsync(sendNewsletter),

  createRandomUser: catchedAsync(createRandomUser),
  deleteRandomUser: catchedAsync(deleteRandomUser),

  generateAndSendOtpController: catchedAsync(generateAndSendOtpController),
  generateAndSend2FaController: catchedAsync(generateAndSend2FaController),
  testEmails: catchedAsync(testEmails),
  verifyOTPController: catchedAsync(verifyOTPController),

  createAccountController: catchedAsync(createAccountController),
  updateAccountController: catchedAsync(updateAccountController),
  setFinishTutorialTrueController: catchedAsync(setFinishTutorialTrueController),
  getAllAccountsController: catchedAsync(getAllAccountsController),
  getProfileImageById: catchedAsync(getProfileImageById),
  deleteAccountController: catchedAsync(deleteAccountController),
  updateAccountPasswordController: catchedAsync(
    updateAccountPasswordController
  ),
  updateSecondFactorAuth: catchedAsync(setSecondFactorAuthController),
  logicalDeletedAccount: catchedAsync(logicalDeletedAccount),
  // getTotalContactsAssetsDocuments: catchedAsync(getTotalContactsAssetsDocuments),
  addNotificationController: catchedAsync(addNotificationController),
  getAllNotificationsController: catchedAsync(getAllNotificationsController),
  deleteNotificationController: catchedAsync(deleteNotificationController),

  getResumeAccount: catchedAsync(getResumeAccount),
  deleteResumeAccount: catchedAsync(deleteResumeAccount),

  loginToManagerController: catchedAsync(loginToManagerController),
  validateSecondFactorAuthController: catchedAsync(validateSecondFactorAuthController),

  // Controladores para manejo de archivos PDF
  uploadFileController: catchedAsync(uploadFileController),
  getPdfAsBase64Controller: catchedAsync(getPdfAsBase64Controller),
  getUniqueFileController: catchedAsync(getUniqueFileController),
  getFileMetadataController: catchedAsync(getFileMetadataController),
  deleteFileController: catchedAsync(deleteFileController),

  createVariable: catchedAsync(createVariable),
  getVariablesByType: catchedAsync(getVariablesByType),
  updateVariableSelected: catchedAsync(updateVariableSelected),
  deleteVariable: catchedAsync(deleteVariable),

  deleteBillingDetailController: catchedAsync(deleteBillingDetailController),

  generateAndSendRecoveryCodeController: catchedAsync(generateAndSendRecoveryCodeController),
  seenNotification: catchedAsync(seenNotification),
};
