const path = require("path");
const fs = require("fs");

const webpush = require("web-push");

const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  accessKeyId: "SCW8EPCVF1YTQXK0AC7P",
  secretAccessKey: "cd4ea464-15e8-4baf-848d-8db28cd880cf",
  endpoint: "https://s3.fr-par.scw.cloud",
  s3ForcePathStyle: true,
});


const nodemailer = require("nodemailer");
const nano = require("nano")("http://admin:1234@127.0.0.1:5984");

const { sendOtpEmail, sendWelcomeEmail, sendBillingFailedEmail } = require("../services/email");
const { ensureTableAndInsert } = require("../services/table");
const { v4: uuidv4 } = require("uuid");

const { connectDB } = require("./utils");
const jwt = require("jsonwebtoken");


const { sendRecoveryCode } = require("../services/email");


const { catchedAsync } = require("../utils/err");
const { sendEmail, getTemplate, SendEmailInvitationEmail } = require("../services/email");
const { log } = require("console");
const { checkUserPermissions, hasPermission, PERMISSIONS, hasTablePermission } = require("../utils/checkUserPermissions");


const { languageToLan } = require("../services/gpt-meet");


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
      // return false
      const _dbs = ['db_accounts', 'db_automations', 'db_auths', 'db_workspaces', 'db_agents', 'db_otp']
      const _dbs_finished = ['_auth']
      const _dbs_included = ['_automations', '_auths', '_workspaces', '_notices']
      const dbs = await nano.db.list();

      const filteredDbs = dbs.filter((db) => {
        const startsWithMatch = _dbs.some((prefix) => db.startsWith(prefix));
        const endsWithMatch = _dbs_finished.some((suffix) => db.endsWith(suffix));
        const includesMatch = _dbs_included.some((fragment) => db.includes(fragment));
        const hasAnyMatch = startsWithMatch || endsWithMatch || includesMatch;
        return !hasAnyMatch;
      });

      // return res.status(200).send({
      //   filteredDbs,
      //   message: `Found ${filteredDbs.length} databases with prefix db_${type}`,
      // });
      for (const db of filteredDbs) {
        try {
          await nano.db.destroy(db);
        } catch (error) {
          console.error(`Error deleting database ${db}:`, error);
        }
      }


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



const downloadBackup = async (req, res) => {
  try {
    const dbAccounts = await connectDB("db_accounts");

    const acc = {}

    const accounts = await dbAccounts.find({
      selector: {},
      limit: 999999
    });

    for (const account of accounts.docs) {
      const id = account._id.split('_').pop();
      const selectedWorkspace = account?.selectedWorkspace || 'defaultworkspace'

      acc[id] = account


      const dbAutomations = await connectDB(`db_automations`);
      const dbAuths = await connectDB(`db_${selectedWorkspace}_auth`);


      const automations = await dbAutomations.find({
        selector: {
          userId: account._id
        },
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
        const existingAccount = await dbAccounts.find({
          selector: { email: userData.email },
          limit: 1
        });

        if (existingAccount.docs.length === 0) {

          const newAccount = {
            ...userData,
            bucketCreated: false,
            secondFactorAuth: false
          };

          delete newAccount._rev;

          const resp = await dbAccounts.insert(newAccount);
          results.usersCreated++;
        } else {
          results.usersSkipped++;
        }

        results.usersProcessed++;

        if (userData.automations && Array.isArray(userData.automations)) {
          const dbAutomations = await connectDB(`db_automations`);

          for (const automation of userData.automations) {
            try {
              const existingAutomation = await dbAutomations.find({
                selector: { _id: automation._id },
                limit: 1
              });

              if (existingAutomation.docs.length === 0) {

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
    try {
      const dbAccounts = await connectDB("db_accounts");
      const dbWorkspaces = await connectDB("db_workspaces");

      const account = await dbAccounts.find({
        selector: {
          email: clientData.email,
        },
      });

      if (account.docs.length > 0) {
        return { success: false, message: "Account already exists." };
      }
      sendWelcomeEmail(clientData.nombre, clientData.email, clientData.language)

      const accountId = uuidv4();

      const docId = `account_${clientData.email}_${accountId}`;

      let role = clientData.role || "user";

      if (clientData.email === "info@aythen.com") {
        role = "superadmin";
      }

      const hashedPassword = Buffer.from(
        clientData?.password || "123456"
      ).toString("base64");

      const workspaceId = uuidv4();
      const workspaceDoc = {
        _id: workspaceId,
        createdBy: docId,
        title: `workspace de ${clientData.nombre}`,
        type: 'default',
        members: [
          {
            _id: docId,
            role: { type: "owner" },
            email: clientData.email,
            name: clientData.nombre,
            profileImage: clientData.profileImage || null,
            memberSince: new Date().toISOString(),
          },
        ],
        createdAt: new Date().toISOString(),
      };

      await dbWorkspaces.insert(workspaceDoc);

      const newAccount = {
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
        selectedWorkspace: workspaceId,
        workspacesMember: [workspaceId],
        workspacesOwner: [workspaceId],
      };

      await dbAccounts.insert(newAccount);

      return res.status(200).send({
        success: true,
        message: "Cuenta creada exitosamente.",
        account: { ...newAccount },
      });
    } catch (error) {
      console.error("Error al crear la cuenta:", error);
      return res.status(500).send({
        success: false,
        message: "Error al crear la cuenta.",
      });
    }
  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error en createAccountController");
  }
};



const updateAccountController = async (req, res) => {
  try {
    const { data } = req.body;
    const db = await connectDB("db_accounts");
    let updatedDoc;
    if (data?.id) {
      try {
        const existingDoc = await db.get(data.id);
        updatedDoc = {
          ...existingDoc,
          ...data,
          _rev: existingDoc._rev,
        };
      } catch (error) {
        console.error(`No user found with ID: ${data.id}`);
        return res
          .status(404)
          .json({ success: false, message: "User not found." });
      }
    } else {
      const existingDocByEmail = await db.find({
        selector: { email: data?.email },
        limit: 1,
      });

      if (existingDocByEmail.docs.length > 0) {
        const existingDoc = existingDocByEmail.docs[0];

        updatedDoc = {
          ...existingDoc,
          ...data,
          _rev: existingDoc._rev,
        };
      } else {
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
const uploadHistorySearchNews = async (req, res) => {
  try {
    const { message } = req.body;
  const user = req.user
    
    const idHistory = uuidv4()
    const id = user.id.split("_").pop();
    const dbName = `db_${id}_history_search_news`;
    const db = await connectDB(dbName);

    let updatedDoc;
    try {
      
      const existingDoc = await db.get(message.id);

      updatedDoc = {
        ...existingDoc,
        message,
        _id: idHistory,
        _rev: existingDoc._rev, 
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      updatedDoc = {
        message,
        _id: idHistory,
        timestamp: new Date().toISOString()
      };
    }
    const resp = await db.insert(updatedDoc);

    const { _id, _rev, ...sanitizedResponse } = updatedDoc;

    return res.status(200).json({
      success: true,
      data: sanitizedResponse,
      _id: resp.id,
      _rev: resp.rev,
    });

  } catch (error) {
    console.error("Error updating/creating account:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update/create account",
    });
  }
};

// Función para crear el índice (ejecútala una vez)
const createTimestampIndex = async (db) => {
  try {
    const indexResponse = await db.createIndex({
      index: {
        fields: ['timestamp']
      },
      name: 'timestamp-index',
      ddoc: 'timestamp-index-design-doc',
      type: 'json'
    });
  } catch (error) {
    if (error.status === 409) {
      console.log('ℹ️ El índice para "timestamp" ya existe.');
    } else {
      console.error('❌ Error al crear el índice:', error);
    }
  }
};

const getHistorySearchNews = async (req, res) => {
  try {
    const user = req.user;
    const id = user._id.split("_").pop();
    const dbName = `db_${id}_history_search_news`;
    const db = await connectDB(dbName);

    await createTimestampIndex(db);

    try {
      const doc = await db.find({
        selector: {},
        sort: [{ "timestamp": "desc" }],
        limit: 5,
      });

      return res.status(200).json({
        success: true,
        doc: doc.docs,
      });
    } catch (error) {
      console.error("❌ Error en db.find:", error);
      if (error.status === 404) {
        return res.status(200).json({
          success: true,
          doc: [],
          message: "No search history found for this user.",
        });
      }
      throw error; // Re-lanzamos para que lo maneje el catch global
    }
  } catch (error) {
    console.error("❌ Error general en getHistorySearchNews:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch search history",
    });
  }
};

const selectedWorkspace = async (req, res) => {
  try {
    const { workspaceId } = req.body;

    const user = req.user;
    if (!user || !user._id) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const db = await connectDB("db_accounts");

    const userId = user._id;
    let existingDoc;

    try {
      existingDoc = await db.get(userId);
    } catch (error) {
      console.error(`No user found with ID: ${userId}`);
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    const updatedDoc = {
      ...existingDoc,
      selectedWorkspace: workspaceId,
      _rev: existingDoc._rev,
    };

    await db.insert(updatedDoc);

    const { _id, _rev, ...sanitizedDoc } = updatedDoc;

    return res.status(200).send(sanitizedDoc);
  } catch (error) {
    console.error("Error updating selected workspace:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to update selected workspace" });
  }
};


const setFinishTutorialTrueController = async (req, res) => {
  try {
    const user = req.user

    const id = user?.id

    if (!id) {
      return res.status(400).json({ success: false, message: "User ID is required." });
    }

    const db = await connectDB("db_accounts");

    const existingDoc = await db.get(id);

    let updatedDoc

    if (existingDoc.finishTutorial === true) {
      updatedDoc = {
        ...existingDoc,
        finishTutorial: false,
        _rev: existingDoc._rev,
      };

    } else {

      updatedDoc = {
        ...existingDoc,
        finishTutorial: true,
        _rev: existingDoc._rev,
      };
    }


    await db.insert(updatedDoc);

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

    const existingDoc = await db.get(id);

    const updatedDoc = {
      ...existingDoc,
      secondFactorAuth,
      _rev: existingDoc._rev,
    };

    await db.insert(updatedDoc);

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

    const existingDoc = await db.get(id);

    const updatedDoc = {
      ...existingDoc,
      logicalDeletedAccount: !existingDoc?.logicalDeletedAccount,
      _rev: existingDoc._rev,
    };

    await db.insert(updatedDoc);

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


const deleteAccountController = async (req, res) => {
  try {
    const { id } = req.body;

    try {

      const parts = id.split("_");
      const idLimpio = parts[parts.length - 1];


      const db = await connectDB("db_accounts");
      const doc = await db.find({ selector: { id: id } });


      await db.destroy(doc.docs[0]._id, doc.docs[0]._rev);


      const dbs = await nano.db.list();
      const filteredDbs = dbs.filter((dbName) => dbName.startsWith(`db_${idLimpio}`));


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

    try {
      const db = await connectDB("db_accounts");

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
            selector: {
              sessions: {
                $elemMatch: { token: accessToken }
              }
            }
        });

        if (tokenQuery.docs.length === 0) {
          return res.status(401).send("Invalid access token.");
        }
        account = tokenQuery.docs[0];
      } else {

        const validEmailsPath = path.join(__dirname, '../config/valid_emails.txt');
        const validEmails = fs.readFileSync(validEmailsPath, 'utf-8')
          .split('\n')
          .map(email => email.trim())
          .filter(email => email); // Remove empty lines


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
        ) {
          return res.status(402).send("Invalid email or password.");
        }

        const newToken = jwt.sign(
          {
            userId: account._id,
            email: account.email,
            role: account.role,
          },
          "your-secret-key",
          { expiresIn: "24h" }
        );

        const userAgent = req.headers["user-agent"] || "Unknown";

        const getBrowser = (userAgent) => {
          if (/Firefox/i.test(userAgent)) return "Firefox";
          if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent)) return "Safari";
          if (/Edge/i.test(userAgent)) return "Edge";
          if (/Opera|OPR/i.test(userAgent)) return "Opera";
          if (/Chrome/i.test(userAgent)) return "Chrome";
          if (/Brave/i.test(userAgent)) return "Brave";
          return "Unknown";
        };

        const browserName = getBrowser(userAgent);
        const deviceType = /Mobi|Android|iPhone|iPad/i.test(userAgent) ? "Mobile" : "Desktop";
        
        const currentTime = new Date().toISOString();

        const newSession = {
          id: uuidv4(),
          token: newToken,
          ip: req.ip || "Unknown",
          country: "Unknown",
          region: "Unknown",
          city: "Unknown",
          userAgent: userAgent,
          deviceInformation: {
            type: deviceType,
            browser: browserName
          },
          lastSession: currentTime,
          activeSession: true,
          createdAt: currentTime
        };

        const updatedDoc = {
          ...account,
          sessions: account?.sessions ? [...account.sessions, newSession] : [newSession],
          _rev: account._rev,
        };

        await db.insert(updatedDoc);

        account = updatedDoc;
        account.token = newToken;
      }

      const { _id, _rev, ...rest } = account;
      if (!account.bucketCreated) {
        try {

          const currentDoc = await db.get(account._id);
          const updateResponse = await db.insert({
            _id: account._id,
            _rev: currentDoc._rev,
            ...currentDoc,
            bucketCreated: true,
          });
        } catch (error) {
          console.error("Error creating bucket:", error);
        }
      }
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

const checkBillingStatusController = async (req, res) => {
  try {
    const { email, sendEmail = true } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email es requerido"
      });
    }

    const db = await connectDB("db_accounts");

    const queryResponse = await db.find({
      selector: { email }
    });

    if (queryResponse.docs.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Cuenta no encontrada"
      });
    }

    const account = queryResponse.docs[0];
    const billingStatus = account.statusLastInvoice || 'unknown';

    if (billingStatus === 'failed') {
      try {
        const language = account.language || "Español";
        const nombre = account.nombre || account.name || "Usuario";

        if (sendEmail) {
          await sendBillingFailedEmail(nombre, email, language);
        }
      } catch (emailError) {
        console.error(`❌ Error al enviar correo de facturación fallida a ${email}:`, emailError);
      }
    }

    return res.status(200).json({
      success: true,
      billingStatus,
      canLogin: billingStatus !== 'failed',
      message: billingStatus === 'failed'
        ? 'yorAccountHasUnpaidInvoices'
        : 'Estado de facturación válido'
    });

  } catch (err) {
    console.error("Error in checkBillingStatusController:", err);
    return res.status(500).json({
      success: false,
      message: "Error interno del servidor"
    });
  }
};

const getAllAccountsController = async (req, res) => {
  try {
    const { user } = req;
    const id = user._id.split("_").pop();

    const { limit, skip, search } = req.query;
    const {
      sortAlpha,
      sortStatusLastInvoice,
      sortTokenPaid,
      lastSelectedOption
    } = req.body;


    try {
      const dbAccounts = await connectDB("db_accounts");

      let selector = {};

      if (search) {
        selector = {
          $or: [
            {
              email: {
                $regex: `(?i)${search}`,
              },
            },
            {
              PIN: {
                $regex: `(?i)${search}`,
              },
            },
            {
              referralCode: {
                $regex: `(?i)${search}`,
              },
            },
          ],
        };
      }
      if (
        sortStatusLastInvoice !== undefined &&
        sortStatusLastInvoice !== null &&
        sortStatusLastInvoice !== "all"
      ) {
        selector.statusLastInvoice = sortStatusLastInvoice;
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
      const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

      for (const account of allAccounts) {
        try {
          const id = account._id.split("_").pop();
          const dbContacts = await connectDB(`db_${selectedWorkspace}_contacts`);
          const dbAssets = await connectDB(`db_${selectedWorkspace}_assets`);
          const dbDocs = await connectDB(`db_${selectedWorkspace}_docs`);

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


      if (lastSelectedOption === "Orden Alfabético" && sortAlpha) {
        filteredAccounts.sort((a, b) => {
          const fieldA = a.email?.toLowerCase() || "";
          const fieldB = b.email?.toLowerCase() || "";
          return sortAlpha === "A-Z"
            ? fieldA.localeCompare(fieldB)
            : fieldB.localeCompare(fieldA);
        });
      }

      if (lastSelectedOption === "tokenPaid" && sortTokenPaid) {
        filteredAccounts.sort((a, b) => {
          const tokenA = a.tokenTotal || 0;
          const tokenB = b.tokenTotal || 0;

          if (sortTokenPaid === "Mayor a menor") {
            return tokenB - tokenA;
          } else {
            return tokenA - tokenB;
          }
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
    const { id } = req.params;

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
          expirationTime: { $gt: Date.now() }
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

    try {
      const db = await connectDB("db_otp");
      const queryResponse = await db.find({
        selector: {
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


      return res
        .status(200)
        .send({ success: true, message: "OTP verified successfully." });
    } catch (error) {
      console.error("Error verifying OTP:", error);
      return res.status(401).send(response);
    }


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

    const contentType = name.toLowerCase().endsWith(".svg")
      ? "image/svg+xml"
      : name.toLowerCase().endsWith(".png")
        ? "image/png"
        : "application/octet-stream";

    let fileContent;
    if (contentType === "image/svg+xml") {
      fileContent = await fs.promises.readFile(filePath, "utf8");
    } else {
      fileContent = await fs.promises.readFile(filePath);
    }

    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", "public, max-age=86400");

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
    const { email, template = "form-action", data = {} } = req.body;

    const resp = await sendEmail(email, template, data);

    return res.status(200).send("200");
  } catch (error) {
    console.error("Error:", error);
  }
};


const addNotificationController = async (req, res) => {
  try {
    const { user } = req;
    const id = user._id.split("_").pop();

    const notification = req.body;

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'
    const dbNotifications = await connectDB(`db_${selectedWorkspace}_notifications`);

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


    const category = notification.category || [];



    const type = notification.type || "other";

    const options = notification.options || [];

    const title = notification.title || "Document Title";

    const icon = notification.icon || "https://aythen.com/logo.png";

    const value = notification.value || 0;

    const data = {
      id: notificationId,
      title: title,
      date: `${day} ${month} ${year}`,
      time: `${hours}:${minutes} ${period}`,
      month: `${currentMonth}-${currentYear}`,
      icon: icon,
      notifications: dataNotification,
      options: options,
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
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'
    const dbNotifications = await connectDB(`db_${selectedWorkspace}_notifications`);

    let selector = {};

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

    if (search) {
      selector.title = { $regex: `(?i)${search}` };
    }

    if (statusFilter && statusFilter !== "Todos") {
      selector.status = statusFilter;
    }

    if (sortType && sortType !== "Todos") {
      selector.type = sortType;
    }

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

    if (sortAlpha) {
      notifications.sort((a, b) => {
        const aTitle = a.title?.toLowerCase() || "";
        const bTitle = b.title?.toLowerCase() || "";
        return sortAlpha === "A-Z"
          ? aTitle.localeCompare(bTitle)
          : bTitle.localeCompare(aTitle);
      });
    }

    const total = await dbNotifications.find({
      selector: {},
      fields: ["_id"],
      limit: 9999999,
    });

    let localSkip = parseInt(skip);
    let localTotal;
    let totalForPagination;

    if (!search && !sortDate && !sortType) {
      const total = await dbNotifications.find({
        selector: {},
        fields: ["_id"],
        limit: 9999999,
      });
      localTotal = total?.docs?.length || 0;
      totalForPagination = total?.docs?.length || 0;
    } else {
      const totalFiltered = await dbNotifications.find({
        selector,
        fields: ["_id"],
        limit: 9999999,
      });

      if (search) {
        const mergedFiltered = mergeArraysById(totalFiltered.docs, filtered);
        localTotal = mergedFiltered.length;
        totalForPagination = mergedFiltered.length;
      } else {
        localTotal = totalFiltered?.docs?.length || 0;
        totalForPagination = totalFiltered?.docs?.length || 0;
      }

      localSkip = 1;
    }

    const unseenQuery = await dbNotifications.find({
      selector: {},
      limit: 999999,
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
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'
    const dbNotifications = await connectDB(`db_${selectedWorkspace}_notifications`);

    if (type === 'pay') {
      return res.status(200).send({
        success: true,
        message: "No hay notificaciones para eliminar",
        deleted: [],
      });
    }

    const selector = type === "all"
      ? { type: { $ne: "pay" } }
      : { type: type };

    const result = await dbNotifications.find({ selector, limit: 9999999, });

    if (!result.docs.length) {
      return res.status(200).send({
        success: true,
        message: "No hay notificaciones para eliminar",
        deleted: [],
      });
    }

    const notificationsToDelete = result.docs.map((doc) => ({
      _id: doc._id,
      _rev: doc._rev,
      _deleted: true,
    }));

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
  now.setHours(now.getHours() + 1);

  const minutes = now.getMinutes();

  const truncatedMinutes = Math.floor(minutes / 15) * 15;
  now.setMinutes(truncatedMinutes);
  now.setSeconds(0);
  now.setMilliseconds(0);

  const hours = now.getHours().toString().padStart(2, "0");
  const mins = truncatedMinutes.toString().padStart(2, "0");

  return `${hours}:${mins}`;
};

const getPreviousMonths = (currentMonth) => {
  const [month, year] = currentMonth.split("-").map(Number);
  const months = [];

  for (let i = 1; i <= month - 1; i++) {
    let prevMonth = month - i;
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
      Prefix: prefix,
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
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const dbNotifications = await connectDB(`db_${selectedWorkspace}_notifications`);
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
      const prefix = `${userId}/`;
      const totalBytes = await getTotalS3Usage(bucket, prefix);


      const totalGigabytes = totalBytes / (1024 ** 3);
      s3_usage_gb = parseFloat(totalGigabytes.toFixed(2));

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

      } else {
        previousMonths = Object.fromEntries(
          previousMonths.map((key) => [
            key,
            {
              value: 200,
            },
          ])
        );
      }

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


      notifications.docs.map((doc, index) => {
        if (doc.type && typeof resume[doc.type]) {
          resume[doc.type] += doc.value;
        }
      });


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
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const dbNotifications = await connectDB(`db_${selectedWorkspace}_notifications`);

    const result = await dbNotifications.find({
      selector: {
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

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'
    const { location, nameDoc, contactId, type, infoBill, currentPath, selectedCategoryItem = {} } = req.body;

    // Parsear selectedCategoryItem si viene como string JSON
    const parsedSelectedCategoryItem = typeof selectedCategoryItem === 'string' 
      ? JSON.parse(selectedCategoryItem || '{}') 
      : selectedCategoryItem || {};

    const docId = uuidv4();

    const file = req.file;
    const path = `${selectedWorkspace}/`;
    const bucketName = "factura-gpt";
    const newPath = location == '/Inicio/' ? path : location
    const params = {
      Bucket: bucketName,

      Key: `${newPath}FILE-${docId}_${nameDoc && nameDoc !== 'undefined' ? nameDoc : file?.originalname}`,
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

    const modifiedFilename = `${cleanETag}-${req.file?.originalname || ''}`;

    const db = await connectDB(`db_${selectedWorkspace}_docs`);
    let parsedInfoBill = {};
    if (infoBill && infoBill !== "undefined") {
      try {
        parsedInfoBill = (infoBill && typeof infoBill === "string")
          ? JSON.parse(infoBill)
          : infoBill;
      } catch (error) {
        console.error("Error al parsear infoBill:", error);
      }
    }

    const createdAt = new Date();

    const doc = {
      _id: docId,
      type: "pdf",
      stateStripe: type,
      documentTitle: nameDoc && nameDoc !== 'undefined' ? nameDoc : modifiedFilename,
      content_type: req?.file?.mimetype,
      ETag: cleanETag,
      bgColor: "#FFB6C1",
      createdAt,
      path: currentPath,
      selectedCategoryItem: parsedSelectedCategoryItem,
      ...(contactId && { contactId })
    };

    Object.entries(parsedInfoBill || {}).forEach(([key, value]) => {
      if (!(key in doc)) {
        doc[key] = value;
      }
    });

    const docResponse = await db.insert(doc);
    const revision = docResponse.rev;

    const attachmentName = modifiedFilename;
    const attachmentBuffer = req?.file?.buffer;
    const attachmentType = req?.file?.mimetype;




    if (req?.file) {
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

const updateFileController = async (req, res) => {
  try {
    const { user } = req;
    const id = user._id.split("_").pop();

    const { stateStripe, eTag, destinationKey } = req.body;

    const decodedDestinationKey = destinationKey ? decodeURIComponent(destinationKey) : destinationKey;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const db = await connectDB(`db_${selectedWorkspace}_docs`);

    const doc = await db.find({
      selector: {
        ETag: eTag,
        type: "pdf",
      },
    });

    const fileDoc = doc.docs[0];


    if (!fileDoc) {
      return res.status(404).json({ error: "Documento no encontrado" });
    }

    if (stateStripe) fileDoc.stateStripe = stateStripe;
    if (decodedDestinationKey) fileDoc.path = decodedDestinationKey;

    const result = await db.insert(fileDoc);

    res.status(200).json({ success: true, result });
  } catch (err) {
    console.error("Error al subir el archivo:", err);
    res
      .status(500)
      .json({ message: "Error al subir el archivo", error: err.message });
  }
};

const updateAttachmentController = async (req, res) => {
  try {
    const { user } = req;
    const { documentId } = req.body;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace';

    if (!req.file) {
      return res.status(400).json({ message: "No se proporcionó archivo PDF" });
    }

    if (!documentId) {
      return res.status(400).json({ message: "ID del documento requerido" });
    }

    const db = await connectDB(`db_${selectedWorkspace}_docs`);

    // Obtener el documento existente
    let doc;
    try {
      doc = await db.get(documentId);
    } catch (err) {
      if (err.statusCode === 404) {
        return res.status(404).json({ message: "Documento no encontrado" });
      }
      throw err;
    }

    // Generar nuevo ETag para el archivo actualizado
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 15);
    const cleanETag = `"${timestamp}-${randomString}"`;

    // Actualizar el ETag del documento
    doc.ETag = cleanETag;
    doc.content_type = req.file.mimetype;

    // Insertar el documento actualizado
    const updatedDoc = await db.insert(doc);

    // Eliminar el attachment anterior si existe
    if (doc._attachments && Object.keys(doc._attachments).length > 0) {
      const attachmentName = Object.keys(doc._attachments)[0];
      try {
        await db.attachment.destroy(doc._id, attachmentName, { rev: doc._rev });
      } catch (err) {
        console.warn("No se pudo eliminar el attachment anterior:", err.message);
      }
    }

    // Agregar el nuevo attachment
    const modifiedFilename = `${timestamp}-${req.file.originalname}`;
    await db.attachment.insert(
      updatedDoc.id,
      modifiedFilename,
      req.file.buffer,
      req.file.mimetype,
      { rev: updatedDoc.rev }
    );

    res.status(200).json({
      message: "Attachment actualizado con éxito",
      filename: modifiedFilename,
      etag: cleanETag,
      documentId: updatedDoc.id
    });
  } catch (err) {
    console.error("Error al actualizar attachment:", err);
    res.status(500).json({ 
      message: "Error al actualizar el attachment", 
      error: err.message 
    });
  }
};


const getPdfAsBase64Controller = async (req, res) => {
  try {
    const { user } = req;
    const id = user._id.split("_").pop();
    const { pdfId } = req.params;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const db = await connectDB(`db_${selectedWorkspace}_docs`);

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

const getUniqueFileWithPDFBase64Controller = async (req, res) => {
  try {
    const { etag } = req.params;
    const { user } = req;

    const id = user._id.split("_").pop();
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const db = await connectDB(`db_${selectedWorkspace}_docs`);


    const doc = await db.find({
      selector: {
        ETag: etag,
        type: "pdf",
      },
    });

    if (doc.docs.length === 0) {
      return res.status(404).json({ message: "Archivo no encontrado" });
    }
    const docId = doc.docs[0]._id;

    const fullDoc = await db.get(docId, { attachments: true });


    const fileDoc = doc.docs[0];


    if (!fullDoc._attachments || Object.keys(fullDoc._attachments).length === 0) {
      return res.status(404).json({ message: "El documento no tiene adjuntos" });
    }

    const attachmentName = Object.keys(fullDoc._attachments)[0];
    const attachment = fullDoc._attachments[attachmentName];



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
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const db = await connectDB(`db_${selectedWorkspace}_docs`);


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


    const attachment = await db.attachment.get(fileDoc._id, fileDoc.filename || fileDoc.documentTitle);

    if (!attachment) {
      return res.status(404).json({ message: "Adjunto no encontrado" });
    }

    if(true) {
      console.log('es un automate y necesita hacer algo especial')
    }


    res.setHeader("Content-Type", fileDoc.content_type);
    res.send(attachment);
  } catch (err) {
    console.error("Error al obtener archivo:", err);
    res.status(500).json({ message: "Error al obtener el archivo" });
  }
};

const getFileMetadataController = async (req, res) => {
  try {
    const { etag } = req.params;
    const { user } = req;
    const id = user._id.split("_").pop();
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const db = await connectDB(`db_${selectedWorkspace}_docs`);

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
    const { key } = req.params;
    const { user } = req;
    const id = user._id.split("_").pop();

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const db = await connectDB(`db_${selectedWorkspace}_docs`);


    const doc = await db.find({
      selector: {
        _id: key,
        type: "pdf",
      },
    });

    if (doc.docs.length === 0) {
      return res.status(404).json({ message: "Archivo no encontrado" });
    }

    const fileDoc = doc.docs[0];



    const latestDoc = await db.get(fileDoc._id);


    if (latestDoc._attachments && latestDoc._attachments[fileDoc.filename]) {
      await db.attachment.destroy(fileDoc._id, fileDoc.filename, {
        rev: latestDoc._rev,
      });


      const updatedDoc = await db.get(fileDoc._id);


      const deleteResponse = await db.destroy(fileDoc._id, updatedDoc._rev);
      if (!deleteResponse.ok) {
        return res
          .status(500)
          .json({ message: "Error al eliminar el archivo" });
      }
    } else {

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

const weighFolderController = async (req, res) => {
  try {
    const { currentPath } = req.params;
    const { user } = req;
    const id = user._id.split("_").pop();
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const db = await connectDB(`db_${selectedWorkspace}_docs`);


    const docsToDelete = await db.find({
      selector: {
        path: {
          $regex: `^${currentPath}.*`
        },
        type: "pdf",
      },
    });


    if (docsToDelete.docs.length === 0) {
      return res.status(404).json({ message: "No se encontraron archivos para eliminar en esta ruta." });
    }

    let totalSize = 0;

    for (const fileDoc of docsToDelete.docs) {
      if (fileDoc._attachments && fileDoc.documentTitle && fileDoc._attachments[fileDoc.documentTitle]) {
        totalSize += fileDoc._attachments[fileDoc.documentTitle].length;
      }
    }
    res.status(200).json({ message: "Peso de la carpeta calculado correctamente", totalSize: totalSize });
  } catch (err) {
    console.error("Error al calcular el peso de la carpeta:", err);
    res.status(500).json({ message: "Error al calcular el peso de la carpeta" });
  }
};

const moveManyFileLocallyController = async (req, res) => {
  try {
    const { initialPath, destinationPath } = req.body;
    const { user } = req;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'
    const db = await connectDB(`db_${selectedWorkspace}_docs`);

    const docsToMove = await db.find({
      selector: {
        path: {
          $regex: `^${initialPath}.*`
        },
        type: "pdf",
      },
    });


    if (docsToMove.docs.length === 0) {
      return res.status(404).json({ message: "No se encontraron archivos para mover en esta ruta." });
    }

    const bulkUpdateDocs = [];

    for (const fileDoc of docsToMove.docs) {
      const originalPath = fileDoc.path;

      const folderName = initialPath.split('/').filter(Boolean).pop();
      let newPath;
      if (originalPath.startsWith(initialPath)) {

        const remainingPath = originalPath.substring(initialPath.length);
        newPath = destinationPath + folderName + '/' + remainingPath;
      } else {
        console.warn(`Original path does not start with initialPath: ${originalPath} vs ${initialPath}`);
        newPath = originalPath;
      }

      bulkUpdateDocs.push({
        ...fileDoc,
        _id: fileDoc._id,
        _rev: fileDoc._rev,
        path: newPath,
      });
    }

    await db.bulk({ docs: bulkUpdateDocs });

    res.status(200).json({ message: "Archivos movidos correctamente" });
  } catch (err) {
    console.error("Error al mover archivos:", err);
    res.status(500).json({ message: "Error al mover los archivos", error: err.message });
  }
};

const deleteManyFilePDFController = async (req, res) => {
  try {
    const { currentPath } = req.params;
    const { user } = req;
    const id = user._id.split("_").pop();
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const db = await connectDB(`db_${selectedWorkspace}_docs`);


    const deleteFileDocument = async (db, fileDoc) => {
      const latestDoc = await db.get(fileDoc._id);

      if (latestDoc._attachments && latestDoc._attachments[fileDoc.filename]) {
        await db.attachment.destroy(fileDoc._id, fileDoc.filename, {
          rev: latestDoc._rev,
        });
        const updatedDoc = await db.get(fileDoc._id);
        const deleteResponse = await db.destroy(fileDoc._id, updatedDoc._rev);
        if (!deleteResponse.ok) {
          throw new Error("Error al eliminar el archivo adjunto y el documento.");
        }
      } else {
        const deleteResponse = await db.destroy(fileDoc._id, latestDoc._rev);
        if (!deleteResponse.ok) {
          throw new Error("Error al eliminar el documento.");
        }
      }
    };

    const docsToDelete = await db.find({
      selector: {
        path: {
          $regex: `^${currentPath}.*`
        },
        type: "pdf",
      },
    });

    if (docsToDelete.docs.length === 0) {
      return res.status(404).json({ message: "No se encontraron archivos para eliminar en esta ruta." });
    }

    for (const fileDoc of docsToDelete.docs) {
      await deleteFileDocument(db, fileDoc);
    }

    res.status(200).json({ message: "Archivos eliminados correctamente" });
  } catch (err) {
    console.error("Error al eliminar archivos:", err);
    res.status(500).json({ message: "Error al eliminar los archivos" });
  }
};

const sendEmailUser = async (req, res) => {
  try {
    const { senderEmail, appPassword, recipientEmail, subject, htmlContent } =
      req.body;
    const file = req.file;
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
    const user = req.user;
    
    if (!variableData?.title || !variableData?.category) {
      return res.status(400).json({ error: "El título y el tipo son obligatorios." });
    }
    const id = user._id.split("_").pop();
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace';

    const dbVariables = await connectDB(`db_${selectedWorkspace}_variables`);

    const existing = await dbVariables.find({
      selector: {
        title: variableData.title,
        category: variableData.category,
        ...(variableData.email && { email: variableData.email }),
        userId: user._id,
      },
      limit: 1,
    });

    let result;

    if (existing.docs.length > 0) {
      const existingDoc = existing.docs[0];
      const updatedVariable = {
        ...existingDoc,
        ...variableData,
      };

      result = await dbVariables.insert(updatedVariable);
      return res.status(200).json({ message: "Variable actualizada exitosamente", data: result });
    } else {
      const newVariable = {
        _id: uuidv4(),
        ...variableData,
        userId: user._id,
      };
      result = await dbVariables.insert(newVariable);
      return res.status(201).json({ message: "Variable creada exitosamente", data: result });
    }

  } catch (error) {
    // console.error("Error en createVariable:");
    return res.status(500).json({ error: "Error al crear o actualizar la variable" });
  }
};

const getVariablesByType = async (req, res) => {
  try {
    const { type } = req.params;
    const { search = '' } = req.body;
    const user = req.user;

    const id = user._id.split("_").pop();
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const dbVariables = await connectDB(`db_${selectedWorkspace}_variables`);

    const selector = {};

    if (type && type !== 'undefined') {
      selector.category = type;
    } else {
      selector.category = { $ne: 'themeSettings' };
    }

    if (search && typeof search === 'string' && search.trim() !== "" && search !== 'undefined') {
      const searchTerm = search.trim().toLowerCase();

      selector["$or"] = [
        { title: { $regex: searchTerm } },
        { description: { $regex: searchTerm } },
        { type: { $regex: searchTerm } }
      ];
    }

    const response = await dbVariables.find({
      selector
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
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const dbVariables = await connectDB(`db_${selectedWorkspace}_variables`);


    const existingVariable = await dbVariables.get(variableId);
    if (!existingVariable) {
      return res.status(404).json({ error: "Variable no encontrada." });
    }


    existingVariable.selected = selected;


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
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const dbVariables = await connectDB(`db_${selectedWorkspace}_variables`);


    const existingVariable = await dbVariables.get(variableId);
    if (!existingVariable) {
      return res.status(404).json({ error: "Variable no encontrada." });
    }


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

    const TOTAL_USERS = 10;
    const count = _count * 10;

    const distributions = {
      high: { percentage: 0.2, multiplier: 1.5 },
      medium: { percentage: 0.5, multiplier: 1.0 },
      low: { percentage: 0.3, multiplier: 0.5 },
    };


    const baseAverage = count / TOTAL_USERS;


    let users = Array.from({ length: TOTAL_USERS }, (_, index) => {

      let franja;
      if (index < TOTAL_USERS * distributions.high.percentage) franja = "high";
      else if (
        index <
        TOTAL_USERS *
        (distributions.high.percentage + distributions.medium.percentage)
      )
        franja = "medium";
      else franja = "low";


      const variation = 0.8 + Math.random() * 0.4;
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
        tokenMonth: value,

      };
    });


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


    if (!account.billingDetails || !Array.isArray(account.billingDetails)) {
      return res.status(404).json({
        success: false,
        message: "No se encontraron detalles de facturación",
      });
    }


    const updatedBillingDetails = account.billingDetails.filter(
      (detail) => detail._id !== billingDetailId
    );


    if (updatedBillingDetails.length === account.billingDetails.length) {
      return res.status(404).json({
        success: false,
        message: "Detalle de facturación no encontrado",
      });
    }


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

  const { email, language = "Español", name } = req.body;


  const db = await connectDB(`db_emailmanager_recovery_codes`);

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

    res.json({
      success: true,
      message: "Recovery code generated and sent successfully.",
    });

  } catch (error) {
    console.error("Error generating or sending recovery code:", error);
    res.status(500).json({
      success: false,
      message: "Could not generate or send the recovery code.",
    });
  }

};


const verifyRecoveryCodeController = async (req, res) => {
  const { email, recoveryCode } = req.body;



  const db = await connectDB(`db_emailmanager_recovery_codes`);

  try {
    const selector = {
      selector: {
        email,
        recoveryCode
      },
    };

    const result = await db.find(selector);
    if (!result.docs.length) {
      return res.status(404).json({
        success: false,
        message: "Código de recuperación no encontrado.",
      });
    }

    const codeDoc = result.docs[0];

    if (Date.now() > codeDoc.expirationTime) {

      return res.status(410).json({
        success: false,
        message: "El código de recuperación ha expirado.",
      });
    }

    return res.json({
      success: true,
      message: "Código de recuperación válido.",
    });

  } catch (error) {
    console.error("Error verificando el código de recuperación:", error);
    return res.status(500).json({
      success: false,
      message: "Error al verificar el código de recuperación.",
    });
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
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const dbNotifications = await connectDB(`db_${selectedWorkspace}_notifications`);

    const notification = await dbNotifications.get(idNotification);
    if (!notification || !notification._id) {
      return res.status(404).json({ success: false, message: "No encontrada" });
    }

    notification.seen = true;

    const result = await dbNotifications.insert(notification);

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







const getAllInvoices = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ error: "Usuario no autenticado correctamente" });
    }

    const id = req.user._id.split("_").pop();

    const db = await connectDB(`db_${id}_invoice`);

    const response = await db.find({
      selector: {},
    });

    const invoices = response.docs.filter(doc => !doc._deleted);

    return res.status(200).json({ invoices });

  } catch (error) {
    console.error('Error al obtener invoices:', error.message, error.stack);
    return res.status(500).json({
      error: 'Error al obtener invoices',
      details: error.message || error
    });
  }
};

const getAllInvoicesById = async (req, res) => {
  try {
    const idFormated = req.user._id.split("_").pop();
    if (!idFormated) {
      return res.status(400).json({ error: "ID de usuario no proporcionado en los parámetros" });
    }

    const selectedWorkspace = req.user?.selectedWorkspace || 'defaultworkspace'
    const id = req.user._id.split("_").pop();

    const db = await connectDB(`db_${id}_invoice`);

      try {
      await db.createIndex({
        index: { fields: ['createdAt'] },
        name: 'createdAt-index',
        type: 'json'
      });
    } catch (indexError) {
      console.error('Índice createdAt ya existe o error al crearlo:', indexError.message);
    }

    let response;
    try {
      response = await db.find({
        selector: {
          createdAt: { $exists: true }
        },
        sort: [{ createdAt: 'desc' }],
        limit: 10,
        use_index: 'createdAt-index'
      });
    } catch (sortError) {

      const allInvoices = await db.find({
        selector: {},
        limit: 5
      });

      const validInvoices = allInvoices.docs
        .filter(doc => !doc._deleted && doc.createdAt)
        .sort((a, b) => {
          const dateA = new Date(a.createdAt);
          const dateB = new Date(b.createdAt);
          return dateB - dateA;
        })
        .slice(0, 10);

      return res.status(200).json({ invoices: validInvoices });
    }

    const invoices = response.docs.filter(doc => !doc._deleted);

    return res.status(200).json({ invoices });

  } catch (error) {
    console.error('Error al obtener invoices por ID:', error.message, error.stack);
    return res.status(500).json({
      error: 'Error al obtener invoices',
      details: error.message || error
    });
  }
};


const getInvoicePdf = async (req, res) => {
  try {
    const { invoiceId } = req.params;
    const idFormated = req.user._id.split("_").pop();
    const selectedWorkspace = req.user?.selectedWorkspace || 'defaultworkspace'

    const dbName = `db_${idFormated}_invoice`;
    const db = await connectDB(dbName);

    let invoice;
    try {
      invoice = await db.get(invoiceId, { attachments: true });
    } catch (err) {
      if (err.statusCode === 404) {
        return res.status(404).json({
          message: "La factura no existe en la base de datos",
          error: err.reason || "Factura no encontrada"
        });
      }

      throw err;
    }

    if (!invoice._attachments || !invoice._attachments["invoice.pdf"]) {
      return res.status(404).json({ message: "El PDF no está adjunto a esta factura." });
    }

    const attachment = invoice._attachments["invoice.pdf"];

    if (!attachment.data) {
      return res.status(404).json({ message: "Adjunto no encontrado o sin datos." });
    }

    const base64 = `data:${attachment.content_type};base64,${attachment.data}`;

    return res.status(200).json({
      filename: "invoice.pdf",
      pdfBase64: base64,
    });

  } catch (err) {
    console.error("Error al obtener la factura:", err);
    return res.status(500).json({
      message: "Error interno al obtener el archivo",
      error: err.message || "Error desconocido"
    });
  }
};


const createTableController = async (req, res) => {
  try {
    const { id, headers, name, type, color, selectedTags, userEmail, activateAlerts, accessPermitType, selectedColumnOption, tags, workspacestotable
    } = req.body;
    const user = req.user;
    const idFormated = user._id.split("_").pop();

    try {
      const userPermissions = await checkUserPermissions(user);
      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para crear tablas",
          canCreateTables: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canCreateTables: false
      });
    }

    const selectedWorkspace = req.user?.selectedWorkspace || 'defaultworkspace';
    const db = await connectDB(`db_${selectedWorkspace}_table`);

    let tableIdToUse = id;

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (id && uuidRegex.test(id)) {
      tableIdToUse = id;
    } else {
      tableIdToUse = uuidv4();
    }

    const newTable = {
      _id: tableIdToUse,
      createdAt: new Date().toISOString(),
      name,
      headers: headers || [],
      type: type || 'contacts',
      color,
      selectedTags,
      userEmail,
      activateAlerts,
      accessPermitType,
      selectedColumnOption,
      tags
    };

    await db.insert(newTable);

    const dbVariables = await connectDB(`db_${selectedWorkspace}_variables`);
    const variables = await dbVariables.find({
      selector: {
        category: "tableView",
        title: "tableView",
      },
    });

    let variablesDefault = [];
    if (type == "assets") {
      variablesDefault = variables?.docs[0]?.assetVariablesDefault || [];
    } else if (type == "contacts") { 
      variablesDefault = variables?.docs[0]?.contactVariablesDefault || [];
    } else {
      variablesDefault = variables?.docs[0]?.docVariablesDefault || [];
    }

    const newHeaders = variablesDefault
      .filter(variable => variable.hasOwnProperty("hidden") && variable.hidden == false)
      .map(variable => ({
        key: variable.name,
        label: variable.name,
        type: variable.type,
        title: variable.name,
        selected: false,
        id: variable.id,
        }))

    const dbTables = `db_${selectedWorkspace}_table_${tableIdToUse}`;
    const dbTable = await connectDB(dbTables);
    const detailedTableDoc = 
    {
      _id: uuidv4(),
      createdAt: new Date().toISOString(),
      name: newTable.name,
      headers: [...newHeaders, ...newTable.headers],
      type: newTable.type,
      color: newTable.color,
      selectedTags: newTable.selectedTags,
      userEmail: newTable.userEmail,
      activateAlerts: newTable.activateAlerts,
      accessPermitType: newTable.accessPermitType,
      selectedColumnOption: newTable.selectedColumnOption,
      tags: newTable.tags,
      main: true,
      variables: variablesDefault || [],
      tableId: tableIdToUse
    }

    await dbTable.insert(detailedTableDoc);

    if (Array.isArray(workspacestotable) && workspacestotable.length > 0) {
      for (const workspaceRef of workspacestotable) {
        const targetWorkspaceId = workspaceRef._id;
        if (!targetWorkspaceId) continue;

        try {
          const dbTargetMainList = await connectDB(`db_${targetWorkspaceId}_table`);
          await dbTargetMainList.insert({ ...newTable });

          const dbTargetSpecific = await connectDB(`db_${targetWorkspaceId}_table_${tableIdToUse}`);
          const replicatedDetailedDoc = { ...detailedTableDoc, _id: tableIdToUse, main: true, tableShared: true };
          await dbTargetSpecific.insert(replicatedDetailedDoc);
        } catch (replicateError) {
          console.warn(
            `Error replicando tabla ${tableIdToUse} en workspace ${targetWorkspaceId}:`,
            replicateError.message
          );
        }
      }
    }
    return res.status(201).json({ 
      message: 'Tabla creada con éxito', 
      tableId: tableIdToUse
    });

  } catch (error) {
    console.error('Error creando tabla:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const reorderedTableController = async (req, res) => {
  try {
    const { table } = req.body;
    const user = req.user;
    const idFormated = user._id.split("_").pop();

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para editar tablas",
          canEditTables: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canEditTables: false
      });
    }

    if (!Array.isArray(table) || table.length === 0) {
      return res.status(400).json({ error: 'El cuerpo debe ser un arreglo de objetos' });
    }
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const db = await connectDB(`db_${selectedWorkspace}_table`);

    const ids = table.map(item => item._id);
    const existingDocsResponse = await db.fetch({ keys: ids });

    const reorderedDocs = ids.map((id, index) => {
      const doc = existingDocsResponse.rows.find(row => row.id === id)?.doc;
      if (!doc) return null;
      return {
        ...doc,
        order: index
      };
    }).filter(Boolean);

    await db.bulk({ docs: reorderedDocs });


    await Promise.all(ids.map(async (tableId, index) => {
      try {
        const dbTableData = await connectDB(`db_${selectedWorkspace}_table_${tableId}`);
        const mainDocQuery = await dbTableData.find({
          selector: { main: true },
          limit: 1,
        });
        const mainDoc = mainDocQuery.docs && mainDocQuery.docs[0];
        if (mainDoc) {
          await dbTableData.insert({ ...mainDoc, order: index });
        }
      } catch (innerErr) {
        console.error(`Error actualizando order en main de tabla ${tableId}:`, innerErr?.message || innerErr);
      }
    }));

    return res.status(201).json({ message: 'Tabla reordenada con exito' });

  } catch (error) {
    console.error('Error creando tabla:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const updateTableNameController = async (req, res) => {
  try {
    const { user } = req
    const { tableId, newName } = req.body;
    const idFormated = user._id.split("_").pop();

     
    try {
      const userPermissions = await checkUserPermissions(user);

     
      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para editar tablas",
          canEditTables: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canEditTables: false
      });
    }

    if (!tableId || typeof newName !== 'string' || newName.trim() === "") {
      return res.status(400).json({ error: 'Se requiere un tableId y un nuevo nombre válido' });
    }
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'


    const db = await connectDB(`db_${selectedWorkspace}_table`);

    const existingDoc = await db.get(tableId);

    if (!existingDoc) {
      return res.status(404).json({ error: 'Tabla no encontrada' });
    }

    existingDoc.name = newName.trim();

    await db.insert(existingDoc);

    return res.status(200).json({ message: 'Nombre de la tabla actualizado con éxito' });
  } catch (error) {
    console.error('Error actualizando nombre de tabla:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const deleteRowTableController = async (req, res) => {
  try {
    const { tableId, rowId } = req.body;
    const user = req.user;
    const idFormated = user._id.split("_").pop();


    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.DELETE)) {
        return res.status(403).json({
          error: "No tienes permisos para eliminar datos de tablas",
          canDeleteTableData: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canDeleteTableData: false
      });
    }

    if (!tableId || !rowId) {
      return res.status(400).json({ error: 'Se requiere un tableId y un rowId válido' });
    }

    const selectedWorkspace = req.user?.selectedWorkspace || 'defaultworkspace'


    const db = await connectDB(`db_${selectedWorkspace}_table_${tableId}`);


    const doc = await db.get(rowId);

    // console.log('doc', doc)
    if(doc?.tablesSelected?.length > 1){
      console.log('entra en if para eliminar de asset con varias tablas seleccionadas')
      for (const table of doc.tablesSelected) {
        if(table.id === doc.tableId) continue;
        const dbTableX = await connectDB(`db_${selectedWorkspace}_table_${table.id}`);
        let attempt = 0;
        while (attempt < 3) {
          try {
            const currentDoc = await dbTableX.get(rowId);
            console.log('doc table', currentDoc.tableId)
            currentDoc.tablesSelected = doc.tablesSelected.filter(tab => tab.id !== doc.tableId);
            const { parameters, ...dataWithoutRev } = currentDoc;
            console.log('currentDoc', dataWithoutRev)
            await dbTableX.insert(currentDoc);
            break; // éxito
          } catch (e) {
            if ((e.status === 409 || e.statusCode === 409) && attempt < 2) {
              await new Promise(r => setTimeout(r, 50 * (attempt + 1)));
              attempt++;
              continue;
            }
            throw e;
          }
        }
      }
    }


    if (!doc) {
      return res.status(404).json({ error: 'Tabla no encontrada' });
    }

    // console.log('doc._id', doc._id)
    // const { parameters, ...dataWithoutRev } = doc;
    // console.log('dataWithoutRev', dataWithoutRev)
    console.log('esto es lo que se eliminaria')
    console.log('doc._id', doc._id)
    console.log('doc._rev', doc._rev)
    await db.destroy(doc._id, doc._rev);

    return res.status(200).json({ message: 'Nombre de la tabla actualizado con éxito' });
  } catch (error) {
    console.error('Error actualizando nombre de tabla:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};


const getTablesController = async (req, res) => {
  try {
    const { search } = req.query || {};
    const user = req.user;

    let userPermissions;
    try {
      userPermissions = await checkUserPermissions(user);
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewTables: false
      });
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace';

    const hasGeneralViewPermission = hasPermission(userPermissions, 'manageTables', PERMISSIONS.VIEW);
    const tableAccess = Array.isArray(userPermissions.tableAccess) ? userPermissions.tableAccess : [];
    const hasTableAccessDefined = tableAccess.length > 0;

    if (!hasGeneralViewPermission && !hasTableAccessDefined) {
      return res.status(403).json({
        error: "No tienes permisos para ver tablas",
        canViewTables: false
      });
    }

    const db = await connectDB(`db_${selectedWorkspace}_table`);

    let selector = {};

    if (search) {
      selector.name = { $regex: `(?i)${search}` };
    }

    if (hasTableAccessDefined) {
      const allowedTableIds = tableAccess.map(access => access.tableId);    
      selector._id = { $in: allowedTableIds };
    }

    const result = await db.find({ selector });

    return res.status(200).json({
      tables: result.docs,
      search: search || null
    });

  } catch (error) {
    console.error('Error obteniendo tablas:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const getTableByIdController = async (req, res) => {
  try {
    const { tableId } = req.params;
    const user = req.user;
    const idFormated = user._id.split("_").pop();

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para ver tablas",
          canViewTables: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewTables: false
      });
    }

    if (!tableId) {
      return res.status(400).json({ error: "Se requiere el ID de la tabla" });
    }
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const db = await connectDB(`db_${selectedWorkspace}_table`);

    let table;
    try {
      table = await db.get(tableId);
    } catch (err) {
      if (err.statusCode === 404) {
        return res.status(404).json({ error: "Tabla no encontrada" });
      }
      throw err;
    }

    return res.status(200).json({ table });
  } catch (error) {
    console.error("Error obteniendo tabla:", error.message);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};



const createTableDataController = async (req, res) => {
  try {
    const { tableId, tableName, headers, data, type, changeHeaders } = req.body;
    const user = req.user;
    const idFormated = user._id.split('_').pop();

    try {
      const userPermissions = await checkUserPermissions(user);

      const hasGeneralEdit = hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT);
      const hasSpecificEdit = hasTablePermission(userPermissions, tableId, PERMISSIONS.EDIT);

      if (!hasGeneralEdit && !hasSpecificEdit) {
        return res.status(403).json({
          error: "No tienes permisos para editar datos de esta tabla",
          canEditTableData: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canCreateTableData: false
      });
    }
   

    let newData

    if (Array.isArray(headers) && headers.length > 0) {

      const emptyData = headers.reduce((acc, header) => {
        if (header.key) {
          acc[header.key] = '';
        }
        return acc;
      }, {});

      newData = {
        _id: uuidv4(),
        tableId,
        createdAt: new Date().toISOString(),
        ...emptyData,
        ...data,
        type: type || 'blank'
      };
    } else {
      newData = {
        _id: uuidv4(),
        tableId,
        createdAt: new Date().toISOString(),
        ...data,
        type: type || 'blank'
      };
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    // Use service to resolve or create the table by id or name
    const docsToInsert = Array.isArray(data)
      ? data.map((row) => ({ ...newData, _id: uuidv4(), ...row }))
      : { ...newData };

      // let resolvedTableId;
      // let dataDbName;
      let dbName
      if(docsToInsert?.tablesSelected?.length > 1){
        docsToInsert.tablesSelected.forEach(async (table , index) => {
          const { tableId: resolvedTableId, dataDbName } = await ensureTableAndInsert({
            selectedWorkspace,
            tableId: table?.id,
            tableName,
            type,
            headers,
            data: {...docsToInsert, tableId: table.id},
          });
          newData.tableId =  resolvedTableId;
          dbName = dataDbName;
          
        })
      }else{
        const { tableId: resolvedTableId, dataDbName } = await ensureTableAndInsert({
          selectedWorkspace,
          tableId,
          tableName,
          type,
          headers,
          data: docsToInsert,
        });
        newData.tableId =  resolvedTableId;
        dbName = dataDbName;
      }

    // const { tableId: resolvedTableId, dataDbName } = await ensureTableAndInsert({
    //   selectedWorkspace,
    //   tableId,
    //   tableName,
    //   type,
    //   headers,
    //   data: docsToInsert,
    // });

    // newData.tableId = resolvedTableId;

    // let dbName = dataDbName;
      if(docsToInsert?.tablesSelected?.length < 2){
    const db = await connectDB(dbName);
    if (changeHeaders === "create") {
      const result = await db.find({ selector: { main: true } });
      const mainDocument = result.docs && result.docs.length > 0 ? result.docs[0] : null;

      if (mainDocument) {
        const existingHeaders = mainDocument.headers || [];
        const newHeaders = headers || [];
        const existingKeys = existingHeaders.map(header => header.key);
        const headersToAdd = newHeaders.filter(header => !existingKeys.includes(header.key));
        const updatedHeaders = newHeaders;

        const existingVariables = mainDocument.variables || [];
        const headerKeys = newHeaders.map(header => header.key);
        const updatedVariables = [...existingVariables];

        const firstPositionCode = existingVariables.length > 0 ? existingVariables[0].code : 'default';

        existingVariables.forEach((variable, index) => {
          if (headerKeys.includes(variable.name)) {
            updatedVariables[index] = {
              ...variable,
              hidden: false
            };
          } else if (variable.hidden === false) {
            updatedVariables[index] = {
              ...variable,
              hidden: true
            };
          }

        }) 
      } else if(changeHeaders === "update"){
        const result = await db.find({ selector: { main: true } });
        const mainDocument = result.docs && result.docs.length > 0 ? result.docs[0] : null;
        if (mainDocument) {
          const existingHeaders = Array.isArray(mainDocument.headers) ? mainDocument.headers : [];
          const newHeaders = Array.isArray(headers) ? headers : [];

          const existingKeys = existingHeaders.map(h => h && h.key).filter(Boolean);
          const headersToAdd = newHeaders.filter(h => h && h.key && !existingKeys.includes(h.key));

          if (headersToAdd.length > 0) {
            mainDocument.headers = [...existingHeaders, ...headersToAdd];

            const existingVariables = Array.isArray(mainDocument.variables) ? mainDocument.variables : [];
            const firstPositionCode = existingVariables.length > 0 ? existingVariables[0].code : 'default';
            const existingVariableNames = existingVariables
              .filter(v => v && v.hasOwnProperty("category"))
              .map(v => v.name);

            const newVariables = headersToAdd
              .filter(header => header && header.key && !existingVariableNames.includes(header.key))
              .map((header) => ({
                name: header.key,
                subName: header.key,
                category: firstPositionCode,
                hidden: false,
                delete: false,
                noDelete: false,
                value: "",
                title: "",
                type: "textBox",
                id: Date.now().toString(36) + Math.random().toString(36).substr(2)
              }));

            if (newVariables.length > 0) {
              const variablesCopy = [...existingVariables];
              variablesCopy.splice(1, 0, ...newVariables);
              mainDocument.variables = variablesCopy;
            }

            await db.insert(mainDocument);
          }

          await db.insert(newData);
        } else {
          await db.insert(newData);
        }
      }
    }
    }
    
    return res.status(201).json({ message: 'Fila creada exitosamente', data: newData });

  } catch (error) {
    console.error('Error al crear fila vacía de tabla:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// const createTableDataController = async (req, res) => {
//   try {
//     const { tableId, tableName, headers, data, type, changeHeaders } = req.body;
//     const user = req.user;
//     const idFormated = user._id.split('_').pop();
//     try {
//       const userPermissions = await checkUserPermissions(user);

//       if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT)) {
//         return res.status(403).json({
//           error: "No tienes permisos para crear datos de tablas",
//           canCreateTableData: false
//         });
//       }
//     } catch (permissionError) {
//       console.error("Error verificando permisos:", permissionError);
//       return res.status(403).json({
//         error: "Error verificando permisos del usuario",
//         canCreateTableData: false
//       });
//     }
   

//     let newData

//     if (Array.isArray(headers) && headers.length > 0) {

//       const emptyData = headers.reduce((acc, header) => {
//         if (header.key) {
//           ac

// c[header.key] = '';
//         }
//         return acc;
//       }, {});

//       newData = {
//         _id: uuidv4(),
//         tableId,
//         createdAt: new Date().toISOString(),
//         ...emptyData,
//         ...data,
//         type: type || 'blank'
//       };
//     } else {
//       newData = {
//         _id: uuidv4(),
//         tableId,
//         createdAt: new Date().toISOString(),
//         ...data,
//         type: type || 'blank'
//       };
//     }

//     const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

//     // Use service to resolve or create the table by id or name
//     const { tableId: resolvedTableId, dataDbName } = await ensureTable({
//       selectedWorkspace,
//       tableId,
//       tableName,
//       type,
//       headers,
//     });

//     newData.tableId = resolvedTableId;

//     const dbName = dataDbName;
//     const db = await connectDB(dbName);
//     if (changeHeaders === "create") {
//       const result = await db.find({ selector: { main: true } });
//       const mainDocument = result.docs && result.docs.length > 0 ? result.docs[0] : null;

//       if (mainDocument) {
//         const existingHeaders = mainDocument.headers || [];
//         const newHeaders = headers || [];
//         const existingKeys = existingHeaders.map(header => header.key);
//         const headersToAdd = newHeaders.filter(header => !existingKeys.includes(header.key));
//         const updatedHeaders = newHeaders;

//         const existingVariables = mainDocument.variables || [];
//         const headerKeys = newHeaders.map(header => header.key);
//         const updatedVariables = [...existingVariables];

//         const firstPositionCode = existingVariables.length > 0 ? existingVariables[0].code : 'default';

//         existingVariables.forEach((variable, index) => {
//           if (headerKeys.includes(variable.name)) {
//             updatedVariables[index] = {
//               ...variable,
//               hidden: false
//             };
//           } else if (variable.hidden === false) {
//             updatedVariables[index] = {
//               ...variable,
//               hidden: true
//             };
//           }

//         }) 
//       } else if(changeHeaders === "update"){
//         const result = await db.find({ selector: { main: true } });
//         const mainDocument = result.docs && result.docs.length > 0 ? result.docs[0] : null;
//         if (mainDocument) {
//           const existingHeaders = Array.isArray(mainDocument.headers) ? mainDocument.headers : [];
//           const newHeaders = Array.isArray(headers) ? headers : [];

//           const existingKeys = existingHeaders.map(h => h && h.key).filter(Boolean);
//           const headersToAdd = newHeaders.filter(h => h && h.key && !existingKeys.includes(h.key));

//           if (headersToAdd.length > 0) {
//             mainDocument.headers = [...existingHeaders, ...headersToAdd];

//             const existingVariables = Array.isArray(mainDocument.variables) ? mainDocument.variables : [];
//             const firstPositionCode = existingVariables.length > 0 ? existingVariables[0].code : 'default';
//             const existingVariableNames = existingVariables
//               .filter(v => v && v.hasOwnProperty("category"))
//               .map(v => v.name);

//             const newVariables = headersToAdd
//               .filter(header => header && header.key && !existingVariableNames.includes(header.key))
//               .map((header) => ({
//                 name: header.key,
//                 subName: header.key,
//                 category: firstPositionCode,
//                 hidden: false,
//                 delete: false,
//                 noDelete: false,
//                 value: "",
//                 title: "",
//                 type: "textBox",
//                 id: Date.now().toString(36) + Math.random().toString(36).substr(2)
//               }));

//             if (newVariables.length > 0) {
//               const variablesCopy = [...existingVariables];
//               variablesCopy.splice(1, 0, ...newVariables);
//               mainDocument.variables = variablesCopy;
//             }

//             await db.insert(mainDocument);
//           }

//           await db.insert(newData);
//         } else {
//           await db.insert(newData);

//         }
//       }
//     }

//     await db.insert(newData);

//     return res.status(201).json({ message: 'Fila creada exitosamente', data: newData });

//   } catch (error) {
//     console.error('Error al crear fila vacía de tabla:', error);
//     return res.status(500).json({ error: 'Error interno del servidor' });
//   }
// };

const updateTableDataController = async (req, res) => {
  try {
    const { tableId, data } = req.body;
    const user = req.user;
    const idFormated = user._id.split('_').pop();

    console.log('tableId', tableId)
    const {parameters, ...rest} = data
    console.log('data', rest)


    try {
      const userPermissions = await checkUserPermissions(user);
      const hasGeneralEdit = hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT);

      const hasSpecificEdit = hasTablePermission(userPermissions, tableId, PERMISSIONS.EDIT);

      if (!hasGeneralEdit && !hasSpecificEdit) {
        return res.status(403).json({
          error: "No tienes permisos para editar datos de esta tabla",
          canEditTableData: false
        });
      }

    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canEditTableData: false
      });
    }

    if (!tableId) {
      return res.status(400).json({ error: 'Faltan datos requeridos: tableId' });
    }

    if (!data || !data._id) {
      return res.status(400).json({ error: 'Faltan datos requeridos: data o data._id' });
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    if(data?.tablesSelected?.length === 1){
      console.log('entra en if para actualizar de asset con una tabla seleccionada')

    const dbName = `db_${selectedWorkspace}_table_${tableId}`;

    const db = await connectDB(dbName);
    // Verificar que el documento existe antes de intentar obtenerlo
    let doc;
    try {
      doc = await db.get(data._id);
      const { parameters, ...dataWithoutRev } = doc;
    } catch (getError) {
      console.error('Error obteniendo documento:', getError);
      return res.status(404).json({ error: 'Documento no encontrado' });
    }

    const { _rev, ...dataWithoutRev } = data;
    const updatedDoc = { ...doc, ...dataWithoutRev };

    await db.insert(updatedDoc);


    return res.status(201).json({ message: 'Fila actualizada exitosamente', data: updatedDoc });
    }
    else if(data?.tablesSelected?.length > 1){
      console.log('entra en else para actualizar de asset con varias tablas seleccionadas')
      const results = [];
      for (const table of data.tablesSelected) {
        const dbName = `db_${selectedWorkspace}_table_${table.id}`;
        const db = await connectDB(dbName);
        try {
          console.log('entra en try para actualizar de asset con una tabla seleccionada')
          const doc = await db.get(data._id);
          const { _rev, tableId, ...dataWithoutRev } = data;
          const updatedDoc = { ...doc, ...dataWithoutRev, tableId: table.id };
          await db.insert(updatedDoc);
          results.push({ tableId: table.id, status: 'updated', _id: updatedDoc._id });
        } catch (getError) {
          console.log('entra en catch para actualizar de asset con una tabla seleccionada')
          if (getError?.status === 404 || getError?.statusCode === 404) {
            const { _rev, ...dataWithoutRev } = data;
            const newDoc = {

              ...(dataWithoutRev || {}),
              _id: data?._id || uuidv4(),
              tableId: table.id,
              createdAt: data?.createdAt || new Date().toISOString(),
            };

            console.log('entra en if para actualizar de asset con una tabla seleccionada')
            console.log('newDoc', newDoc)
            await db.insert(newDoc);
            results.push({ tableId: table.id, status: 'created', _id: newDoc._id });
          } else {
            console.error('Error obteniendo documento (multi):', getError);
            results.push({ tableId: table.id, status: 'error', error: getError?.message || 'unknown' });
          }
        }
      }
      return res.status(201).json({ message: 'Operación completada', results });
    }

  } catch (error) {
    console.error('Error al actualizar fila de tabla:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const updateWidthColumnController = async (req, res) => {
  try {
    const { tableId, data } = req.body;
    const user = req.user;
    const idFormated = user._id.split('_').pop();

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para editar datos de tablas",
          canEditTableData: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canEditTableData: false
      });
    }

    if (!tableId) {
      return res.status(400).json({ error: 'Faltan datos requeridos: tableId' });
    }

    if (!data || !data.id) {
      console.log('entra en el if de data o data._id')
      console.log('data._id', data.id)
      return res.status(400).json({ error: 'Faltan datos requeridos: data o data.id' });
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const dbName = `db_${selectedWorkspace}_table_${tableId}`;

    const db = await connectDB(dbName);

    // Verificar que el documento existe antes de intentar obtenerlo
    let doc;
    try {
      doc = await db.find({selector: {main: true}});
    } catch (getError) {
      console.error('Error obteniendo documento:', getError);
      return res.status(404).json({ error: 'Documento no encontrado' });
    }
    doc = doc.docs[0]
    const newHeader = doc.headers.map(header => header.id === data.id ? {...header, width: data.width} : header)
    doc.headers = newHeader
    const updatedDoc = { ...doc };

    await db.insert(updatedDoc);

    return res.status(201).json({ message: 'Fila actualizada exitosamente', data: updatedDoc });

  } catch (error) {
    console.error('Error al actualizar fila de tabla:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const updateOrderColumnController = async (req, res) => {
  try {
    const { tableId, activeIndex, overIndex, type } = req.body;
    const user = req.user;
    const idFormated = user._id.split('_').pop();

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para editar datos de tablas",
          canEditTableData: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canEditTableData: false
      });
    }

    if (!tableId) {
      return res.status(400).json({ error: 'Faltan datos requeridos: tableId' });
    }

    if ( !type) {
      return res.status(400).json({ error: 'Faltan datos requeridos: activeIndex o overIndex o type' });
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const dbName = `db_${selectedWorkspace}_table_${tableId}`;

    const db = await connectDB(dbName);

    // Verificar que el documento existe antes de intentar obtenerlo
    let doc;
    try {
      doc = await db.find({selector: {main: true}});
    } catch (getError) {
      console.error('Error obteniendo documento:', getError);
      return res.status(404).json({ error: 'Documento no encontrado' });
    }
    doc = doc.docs[0]
   
    if (type === "reordered") {
      // Obtener los objetos de headers en las posiciones activeIndex y overIndex
      const activeHeader = doc.headers[activeIndex];
      const overHeader = doc.headers[overIndex];
      
      if (!activeHeader || !overHeader) {
        return res.status(400).json({ error: 'Índices de headers no válidos' });
      }

      // Crear una copia de headers para reordenar
      const newHeaders = [...doc.headers];
      
      // Remover el elemento active de su posición original
      const [movedHeader] = newHeaders.splice(activeIndex, 1);
      
      const insertIndex = activeIndex < overIndex ? overIndex : overIndex;
      newHeaders.splice(insertIndex, 0, movedHeader);
        
        // Actualizar headers en el documento
      doc.headers = newHeaders;
    
      // Actualizar variables: reordenar posiciones
      if (doc.variables && doc.variables.length > 0) {
        const newVariables = [...doc.variables];
        
        // Actualizar las posiciones de todas las variables según el nuevo orden de headers
        const variableActiveIndex = newVariables.findIndex(v => v.id === activeHeader.id);
        const variableOverIndex = newVariables.findIndex(v => v.id === overHeader.id);
        const variableOverCategory = newVariables.find(v => v.id === overHeader.id).category;
        const [movedVariable] = newVariables.splice(variableActiveIndex, 1);
        movedVariable.category = variableOverCategory;

        const insertIndex = variableActiveIndex < variableOverIndex ? variableOverIndex : variableOverIndex;
        newVariables.splice(insertIndex, 0, movedVariable);

        
        doc.variables = newVariables;
      }
    } else if (type === "deleted") {
      const activeHeader = doc.headers[activeIndex];

      if (!activeHeader ) {
        return res.status(400).json({ error: 'Índices de headers no válidos' });
      }

      const newHeaders = [...doc.headers];


      newHeaders.splice(activeIndex, 1);
      doc.headers = newHeaders;

      if (doc.variables && doc.variables.length > 0) {
        const newVariables = [...doc.variables];
        const variableActiveIndex = newVariables.findIndex(v => v.id === activeHeader.id);
        newVariables.splice(variableActiveIndex, 1);
        doc.variables = newVariables;
      }

    }

    await db.insert(doc);

    return res.status(201).json({ message: 'Columna reordenada exitosamente', data: doc });

  } catch (error) {
    console.error('Error al actualizar fila de tabla:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};




const getTableData = async (req, res) => {
  try {
    const { tableId } = req.params;
    const user = req.user;

    if (!tableId) {
      return res.status(400).json({ error: "Se requiere el ID de la tabla" });
    }

    let userPermissions;
    try {
      userPermissions = await checkUserPermissions(user);
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewTableData: false
      });
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace';


    const hasGeneralViewPermission = hasPermission(userPermissions, 'manageTables', PERMISSIONS.VIEW);
    const tableAccess = Array.isArray(userPermissions.tableAccess) ? userPermissions.tableAccess : [];
    const hasTableAccessDefined = tableAccess.length > 0;

    let hasAccess = false;

    if (hasGeneralViewPermission && !hasTableAccessDefined) {
      hasAccess = true;
    } else {
      hasAccess = tableAccess.some(access => access.tableId === tableId);
      // hasAccess = tableAccess.includes(tableId);
    }

    if (!hasAccess) {
      return res.status(403).json({
        error: "No tienes permisos para acceder a los datos de esta tabla",
        canViewTableData: false
      });
    }

    const db = await connectDB(`db_${selectedWorkspace}_table_${tableId}`);

    const [result, resultWithoutMain] = await Promise.all([
      db.find({ selector: {} }),
      db.find({
        selector: {
          $or: [
            { main: { $exists: false } },
            { main: { $ne: true } }
          ]
        }
      })
    ]);

    return res.status(200).json({
      rows: result.docs,
      rowsWithoutMain: resultWithoutMain.docs
    });

  } catch (err) {
    console.error("Error al obtener datos de la tabla:", err);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};

const getTableDataMain = async (req, res) => {
  try {
    const user = req.user;
    const { search } = req.params;
    
    console.log('search', search);

    let userPermissions;
    try {
      userPermissions = await checkUserPermissions(user);
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewTableData: false
      });
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace';

    const hasGeneralViewPermission = hasPermission(userPermissions, 'manageTables', PERMISSIONS.VIEW);
    const tableAccess = Array.isArray(userPermissions.tableAccess) ? userPermissions.tableAccess : [];
    const hasTableAccessDefined = tableAccess.length > 0;

    let hasAccessToAnyTable = false;
    let allowedTableIds = [];

    if (hasGeneralViewPermission && !hasTableAccessDefined) {
      hasAccessToAnyTable = true;
      allowedTableIds = null;
    } else {
      allowedTableIds = tableAccess.map(access => access.tableId);
      hasAccessToAnyTable = allowedTableIds.length > 0;
    }

    if (!hasAccessToAnyTable) {
      return res.status(403).json({
        error: "No tienes permisos para ver datos de tablas",
        canViewTableData: false
      });
    }

    const dbTables = await connectDB(`db_${selectedWorkspace}_table`);

    // Obtener todos los _id de las tablas
    const tablesResult = await dbTables.find({ selector: {}, fields: ['_id'] });
    let tableIds = (tablesResult?.docs || []).map(doc => doc._id).filter(Boolean);

    // 🔒 Aplicar filtro de tableAccess SI está definido
    if (allowedTableIds !== null) {
      tableIds = tableIds.filter(id => allowedTableIds.includes(id));
    }

    const rows = await Promise.all(tableIds.map(async (tableId) => {
      try {
        const dbTableData = await connectDB(`db_${selectedWorkspace}_table_${tableId}`);
        const dataSelector = search !== "undefined" && search.length > 0
          ? { main: true, name: { $regex: `(?i)${search}` } }
          : { main: true };

        console.log('dataSelector', dataSelector);
        const mainDocQuery = await dbTableData.find({ selector: dataSelector, limit: 1 });
        const mainDoc = mainDocQuery.docs && mainDocQuery.docs[0];
        if (!mainDoc) return null;
        
        const totalRecordsQuery = await dbTableData.find({ selector: {} });
        const totalRecords = (totalRecordsQuery.docs?.length || 0) - 1;
        
        const columns = mainDoc.headers?.length || 0;
        const bytes = columns * totalRecords * 8;

        const formatBytes = (bytes) => {
          if (bytes === 0) return '0 B';
          const k = 1024;
          const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
          const i = Math.floor(Math.log(bytes) / Math.log(k));
          return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        };
        
        const { variables, ...rest } = mainDoc;
        return {
          ...rest,
          tableWeight: formatBytes(bytes)
        };
      } catch (e) {
        console.warn(`No se pudo obtener main para tabla ${tableId}:`, e?.message || e);
        return null;
      }
    }));

    const filteredRows = rows.filter(Boolean);
    return res.status(200).json(filteredRows);
  } catch (err) {
    console.error("Error al obtener datos de la tabla:", err);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};

const getTableDataById = async (req, res) => {
  try {
    const { tableId, rowId } = req.params;
    const user = req.user;
    const idFormated = user._id.split("_").pop();

    
    try {
      const userPermissions = await checkUserPermissions(user);


      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para ver datos de tablas",
          canViewTableData: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewTableData: false
      });
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const db = await connectDB(`db_${selectedWorkspace}_table_${tableId}`);
    const result = await db.find({
      selector: { _id: rowId },
    });

    return res.status(200).json({ rows: result.docs });
  } catch (err) {
    console.error("Error al obtener datos de la tabla:", err);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};



const getTableDataFiltered = async (req, res) => {
  try {
    const { limit = 10, skip = 0, search } = req.query;
    const { sortAlpha, statusFilter, sortDate, dateOrder, tableId, sortQuantity, currentColumn } = req.body;
    const user = req.user;

    if (!tableId) {
      return res.status(400).json({ error: "Se requiere el ID de la tabla" });
    }

    let userPermissions;
    try {
      userPermissions = await checkUserPermissions(user);
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewTableData: false
      });
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace';

    const hasGeneralViewPermission = hasPermission(userPermissions, 'manageTables', PERMISSIONS.VIEW);
    const tableAccess = Array.isArray(userPermissions.tableAccess) ? userPermissions.tableAccess : [];
    const hasTableAccessDefined = tableAccess.length > 0;

    let hasAccess = false;

    if (hasGeneralViewPermission && !hasTableAccessDefined) {
      hasAccess = true;
    } else {
      hasAccess = tableAccess.some(access => access.tableId === tableId);
    }

    if (!hasAccess) {
      return res.status(403).json({
        error: "No tienes permisos para acceder a los datos de esta tabla",
        canViewTableData: false
      });
    }

    const db = await connectDB(`db_${selectedWorkspace}_table_${tableId}`);

    let selector = {};

    let limitDate = null;
    if (sortDate) {
      limitDate = new Date();
      const now = new Date();
      switch (sortDate) {
        case "1month": limitDate.setMonth(now.getMonth() - 1); break;
        case "3month": limitDate.setMonth(now.getMonth() - 3); break;
        case "6month": limitDate.setMonth(now.getMonth() - 6); break;
        case "1year": limitDate.setFullYear(now.getFullYear() - 1); break;
        default: limitDate = null;
      }
    }

    const orConditions = [];

    if (limitDate) {   
      orConditions.push(
        { createdAt: { "$gt": limitDate.toISOString() } },
        { updatedAt: { "$gt": limitDate.toISOString() } }
      );
    }


   let headersKeys = [];
   let orConditionsSearch = [];
    if (search) {
      let docMain = await db.find({
        selector: { main: true },
      });
       docMain = docMain.docs[0];
      const headers = docMain.headers;
      
      headers.forEach(header => {
        const headerKey = header.key;
        const headerType = header.type;
        
        if (headerType === 'textBox') {
          // Para textBox: búsqueda normal con regex
          orConditionsSearch.push({ [headerKey]: { $regex: `(?i)${search}` } });
        } else if (headerType === 'url') {
          // Para url: buscar dentro del array usando $elemMatch
          orConditionsSearch.push({ 
            [headerKey]: { 
              $elemMatch: { 
                $regex: `(?i)${search}` 
              } 
            } 
          });
        } else if (headerType === 'location') {
          orConditionsSearch.push({
            [headerKey]: {
              $elemMatch: {
                $or: [
                  { province: { $regex: `(?i)${search}` } },
                  { zipCode: { $regex: `(?i)${search}` } },
                  { population: { $regex: `(?i)${search}` } },
                  { country: { $regex: `(?i)${search}` } },
                  { address: { $regex: `(?i)${search}` } },
                  { adress: { $regex: `(?i)${search}` } },
                ]
              }
            }
          });
        } else if (headerType === 'phone') {
          orConditionsSearch.push({
            [headerKey]: {
              $elemMatch: {
                $or: [
                  { code: { $regex: `(?i)${search}` } },
                  { number: { $regex: `(?i)${search}` } },
                  { country: { $regex: `(?i)${search}` } },
                ]

              }
            }
          });

        } else if (headerType === 'email') {
          orConditionsSearch.push({
            [headerKey]: {
              $elemMatch: {
                email: { $regex: `(?i)${search}` } 
              }
            }
          });
      }else {
          // Para otros tipos: búsqueda normal por defecto
          orConditionsSearch.push({ [headerKey]: { $regex: `(?i)${search}` } });
        }
      });


      orConditions.push({ $or: orConditionsSearch });
    }

    if (orConditions.length > 0) {
      const dateConditions = orConditions.filter(cond => 
        cond.createdAt || cond.updatedAt
      );
      const textConditions = orConditions.filter(cond => 
        cond.name || cond.description || cond.contactName || cond.documentTitle
      );

      selector["$and"] = [];
      if (dateConditions.length > 0) {
        selector["$and"].push({ "$or": dateConditions });
      }
      if (textConditions.length > 0) {
        selector["$and"].push({ "$or": textConditions });
      }
    }

    if (statusFilter && statusFilter !== "Todos") {
      selector.status = statusFilter;
    }

    let assets
    let totalAssets
    if (search || sortDate) {
      totalAssets = await db.find({
        selector,
        limit: 999999,
      });
      assets = await db.find({
        selector,
        limit: parseInt(limit),
        skip: parseInt(skip),
      });

    }
    else if (selector.status) {
      totalAssets = await db.find({
        selector,
        limit: 999999,
      });

      assets = await db.find({
        selector,
        limit: parseInt(limit),
        skip: parseInt(skip),
      });
    }
    else {
      assets = await db.find({
        selector,
        limit: parseInt(limit),
        skip: parseInt(skip),
      });
    }

    let filteredAssets = assets?.docs || [];

    try {
      const now = Date.now();
      const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
      const expiredCancelled = [];
      const kept = [];

      for (const doc of filteredAssets) {
        const isCancelled = doc?.finalState === "cancelDocument";
        const createdAtMs = doc?.createdAt ? new Date(doc.createdAt).getTime() : NaN;
        const isOldEnough = !Number.isNaN(createdAtMs) && (now - createdAtMs) >= THIRTY_DAYS_MS;

        if (isCancelled && isOldEnough && doc?._id && doc?._rev) {
          expiredCancelled.push({ _id: doc._id, _rev: doc._rev, _deleted: true });
        } else {
          kept.push(doc);
        }
      }

      if (expiredCancelled.length > 0) {
        const concurrency = 10;
        for (let i = 0; i < expiredCancelled.length; i += concurrency) {
          const batch = expiredCancelled.slice(i, i + concurrency);
          await Promise.all(batch.map(async (d) => {
            try {
              if (!d._rev) {
                const full = await db.get(d._id);
                d._rev = full._rev;
              }
              await db.destroy(d._id, d._rev);
            } catch (e) {
              console.error('Error deleting expired doc', d._id, e?.reason || e?.message || e);
            }
          }));
        }
      }

      filteredAssets = kept;
    } catch (autoCleanErr) {
      console.error("Auto-clean cancelled >30d failed:", autoCleanErr);
    }


    if (sortAlpha) {

      filteredAssets.sort((a, b) => {
        const fieldA = a.name?.toLowerCase() || "";
        const fieldB = b.name?.toLowerCase() || "";

        if (sortAlpha === "A-Z") {
          return fieldA.localeCompare(fieldB);
        } else if (sortAlpha === "Z-A") {
          return fieldB.localeCompare(fieldA);
        }
        return 0;
      });

      filteredAssets.sort((a, b) => {
        const fieldA = a.contactName?.toLowerCase() || "";
        const fieldB = b.contactName?.toLowerCase() || "";

        if (sortAlpha === "A-Z") {
          return fieldA.localeCompare(fieldB);
        } else if (sortAlpha === "Z-A") {
          return fieldB.localeCompare(fieldA);
        }
        return 0;
      });

      filteredAssets.sort((a, b) => {
        const fieldA = a.documentTitle?.toLowerCase() || "";
        const fieldB = b.documentTitle?.toLowerCase() || "";

        if (sortAlpha === "A-Z") {
          return fieldA.localeCompare(fieldB);
        } else if (sortAlpha === "Z-A") {
          return fieldB.localeCompare(fieldA);
        }
        return 0;
      });
    }

    if (dateOrder) {
      filteredAssets.sort((a, b) => {
        const dateA = a.createdAt || '';
        const dateB = b.createdAt || '';
        if (dateOrder === "falling") {
          return dateA.localeCompare(dateB);
        } else if (dateOrder === "ascendant") {
          return dateB.localeCompare(dateA);
        }
        return 0;
      });
    }

    if (sortQuantity) {
      filteredAssets.sort((a, b) => {
        const valueA = a.quantity || 0;
        const valueB = b.quantity || 0;
        if (sortQuantity === "Menor a Mayor") {
          return valueA - valueB;
        } else if (sortQuantity === "Mayor a Menos") {
          return valueB - valueA;
        }
        return 0;
      });
    }

    const total = await db.find({
      selector: {},
      fields: ['_id'],
      limit: 999999
    });


    let localSkip = parseInt(skip)
    let localTotal = total.docs.length

    const hasSearchFilter = Boolean(search)
    const hasDateFilter = Boolean(sortDate)
    const hasStatusFilter = typeof statusFilter !== 'undefined' && statusFilter !== null && statusFilter !== 'Todos'

    if (hasSearchFilter || hasDateFilter) {
      localSkip = 1
      localTotal = totalAssets?.docs?.length || 0
    } else if (hasStatusFilter) {
      localSkip = 1
      localTotal = totalAssets?.docs?.length || 0
    }

    const excludeMainSelector = {
      $or: [
        { main: { $exists: false } },
        { main: { $ne: true } }
      ]
    };
    if (selector && Object.keys(selector).length > 0) {

    selectorWithoutMain = { $and: [ selector, excludeMainSelector ] };

    } else {
      selectorWithoutMain = excludeMainSelector;
    }

    let assetsWithoutMain;
    try {

      assetsWithoutMain = await db.find({
        selector: selectorWithoutMain,
        limit: parseInt(limit),
        // skip: parseInt(localSkip),
      });

     assetsWithoutMain = assetsWithoutMain.docs;

     if (sortAlpha) {
      assetsWithoutMain.sort((a, b) => {
        const fieldA = a[currentColumn]?.toLowerCase() || "";
        const fieldB = b[currentColumn]?.toLowerCase() || "";

        if (sortAlpha === "A-Z") {
          return fieldA.localeCompare(fieldB);
        } else if (sortAlpha === "Z-A") {
          return fieldB.localeCompare(fieldA);
        }
        return 0;
      });
    }

    if (dateOrder) {
      assetsWithoutMain.sort((a, b) => {
        const fieldA = a.createdAt?.toLowerCase() || "";
        const fieldB = b.createdAt?.toLowerCase() || "";

        if (dateOrder === "falling") {
          return fieldA.localeCompare(fieldB);
        } else if (dateOrder === "ascendant") {
          return fieldB.localeCompare(fieldA);
        }
        return 0;
      });
    }
      
    } catch (e) {
      console.error('Error fetching rowWithoutMain:', e?.message || e);
    }


    return res.status(200).json({
      success: true,
      row: filteredAssets,
      rowWithoutMain: assetsWithoutMain,
      total: localTotal,
      limit: parseInt(limit),
      skip: localSkip,
      pages: Math.ceil(localTotal / (parseInt(limit) || 1)),
    });

  } catch (err) {
    console.error("Error en getTableDataFiltered:", err);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};

const getTableAndDataByTypeController = async (req, res) => {
  try {
    const { type, search } = req.body;
    const user = req.user;

    // Validación básica
    if (!type) {
      return res.status(400).json({ error: "El campo 'type' es requerido" });
    }

    const userPermissions = await checkUserPermissions(user);
    if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.VIEW)) {
      return res.status(403).json({
        error: "No tienes permisos para ver tablas",
        canViewTables: false
      });
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace';
    const dbTables = await connectDB(`db_${selectedWorkspace}_table`);

    // Obtener todos los _id de las tablas
    const allTablesResponse = await dbTables.find({ selector: {} });
    const tableIds = allTablesResponse.docs.map(table => table._id).filter(id => typeof id === 'string');

    if (tableIds.length === 0) {
      return res.status(200).json({ success: true, data: [] });
    }

    // Función para consultar una tabla específica
    const queryTable = async (tableId) => {
      try {
        const dbName = `db_${selectedWorkspace}_table_${tableId}`;
        const dbTableData = await connectDB(dbName);

        const selector = {
          main: true,
          type: type
        };

        if (search?.trim()) {
          selector.name = { $regex: `(?i)${search.trim()}` };
        }

        const response = await dbTableData.find({ selector });
        return response.docs.length > 0 ? { tableId, records: response.docs } : null;
      } catch (err) {
        console.warn(`⚠️ Error accediendo a la base de datos ${dbName}:`, err.message);
        return null; // Silently skip invalid tables
      }
    };

    // Ejecutar todas las consultas en paralelo
    const promises = tableIds.map(queryTable);
    const results = (await Promise.all(promises)).filter(Boolean); // Elimina nulls

    return res.status(200).json({
      success: true,
      data: results
    });

  } catch (err) {
    console.error("Error en getTableAndDataByTypeController:", err);
    return res.status(500).json({
      error: "Error interno del servidor",
      message: err.message
    });
  }
};


const getTableVariablesByTypeController = async (req, res) => {
  try {
    const { type, selectedTableIds, search } = req.body;
    const user = req.user;
    const userPermissions = await checkUserPermissions(user);
    if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.VIEW)) {
      return res.status(403).json({
        error: "No tienes permisos para ver tablas",
        canViewTables: false
      });
    }

    if (!Array.isArray(selectedTableIds) || selectedTableIds.length === 0) {
      return res.status(400).json({
        error: "Se requieren IDs de tablas seleccionadas",
        success: false
      });
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace';

    const queryTable = async (tableId) => {
      try {
        const db = await connectDB(`db_${selectedWorkspace}_table_${tableId}`);
        
        // Obtener el nombre de la tabla desde el registro con main: true
        let tableName = null;
        try {
          const mainRecord = await db.find({ selector: { main: true } });
          if (mainRecord.docs && mainRecord.docs.length > 0) {
            tableName = mainRecord.docs[0].name || null;
          }
        } catch (nameErr) {
          console.warn(`⚠️ Error obteniendo nombre de tabla ${tableId}:`, nameErr.message);
        }
        const selector = { 
          $or: [
            { main: { $exists: false } },
            { main: { $ne: true } }
          ]
        };

        if (search?.trim()) {
          selector.name = { $regex: `(?i)${search.trim()}` };
        }

        const response = await db.find({ selector });
        
        // Agregar tableName a cada registro individual
        const recordsWithTableName = response.docs.map(record => ({
          ...record,
          tableName: tableName
        }));
        
        return { tableId, tableName, records: recordsWithTableName };
      } catch (err) {
        console.warn(`⚠️ Error en tabla ${tableId}:`, err.message);
        return { tableId, tableName: null, records: [] };
      }
    };

    const results = await Promise.all(selectedTableIds.map(queryTable));
    return res.status(200).json({
      success: true,
      data: results
    });

  } catch (err) {
    console.error("Error en getTableVariablesByTypeController:", err);
    return res.status(500).json({
      error: "Error interno del servidor",
      message: err.message
    });
  }
};

const createTableWithInitialDataController = async (req, res) => {
  try {
    const { headers, name, type, initialData } = req.body;
    const user = req.user;
    const idFormated = user._id.split("_").pop();

    
    try {
      const userPermissions = await checkUserPermissions(user);

      
      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para crear tablas",
          canCreateTables: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canCreateTables: false
      });
    }

    if (!Array.isArray(headers) || headers.length === 0) {
      return res.status(400).json({ error: 'El cuerpo debe ser un arreglo de objetos con label y key' });
    }

    const isValidHeader = headers.every(
      (item) =>
        typeof item === 'object' &&
        typeof item.label === 'string' &&
        typeof item.key === 'string'
    );

    if (!isValidHeader) {
      return res.status(400).json({ error: 'Cada elemento debe tener un label y un key como strings' });
    }

    if (initialData && !Array.isArray(initialData)) {
      return res.status(400).json({ error: 'initialData debe ser un arreglo de objetos' });
    }


    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const tableDbName = `db_${selectedWorkspace}_table`;
    const tableDb = await connectDB(tableDbName);

    const newTable = {
      _id: uuidv4(),
      createdAt: new Date().toISOString(),
      name,
      headers,
      type: type || 'contacts',
    };

    await tableDb.insert(newTable);


    const dataDbName = `db_${selectedWorkspace}_table_${newTable._id}`;

    const dataDb = await connectDB(dataDbName);

    if (!initialData || initialData.length === 0) {
      return res.status(201).json({
        message: 'Tabla creada exitosamente, sin datos iniciales',
        tableId: newTable._id,
      });
    }

    const inserts = initialData.map(async (dataItem) => {
      const emptyData = headers.reduce((acc, header) => {
        if (header.key) {
          acc[header.key] = '';
        }
        return acc;
      }, {});

      const rowData = {
        _id: uuidv4(),
        tableId: newTable._id,
        createdAt: new Date().toISOString(),
        ...emptyData,
        ...dataItem,
        type: dataItem.type || 'blank',
      };

      await dataDb.insert(rowData);
      return rowData;
    });

    const insertedRows = await Promise.all(inserts);

    return res.status(201).json({
      message: 'Tabla y datos iniciales creados exitosamente',
      tableId: newTable._id,
      insertedRows,
    });

  } catch (error) {
    console.error('Error creando tabla con datos iniciales:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};
const updateTableTypeController = async (req, res) => {
  try {
    const { user } = req
    const { tableId, type, newHeaders, color, accessPermitType, tags, selectedTags, name, category } = req.body;
    const idFormated = user._id.split("_").pop();
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para editar tablas",
          canEditTables: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canEditTables: false
      });
    }

    const db = await connectDB(`db_${selectedWorkspace}_table`);

    const table = await db.get(tableId);
    if (type) table.type = type;

    if (Array.isArray(newHeaders)) {
      if (newHeaders.length > 0) table.headers = newHeaders;
    }

    if (color) table.color = color;

    if (accessPermitType) table.accessPermitType = accessPermitType

    if (tags) table.tags = tags;
    if (selectedTags) table.selectedTags = selectedTags;

    if (name) table.name = name;
    if (category) table.category = category;

    const result = await db.insert(table);
    return res.status(200).json({ success: true, result });
  } catch (error) {
    console.error("Error updating table type:", error);
    return res.status(500).json({ success: false, message: "Error actualizando tipo de tabla." });
  }
};

const getTablesWithCountsController = async (req, res) => {
  try {
    const user = req.user;

    let userPermissions;
    try {
      userPermissions = await checkUserPermissions(user);
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        success: false
      });
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace';

    const dbTables = await connectDB(`db_${selectedWorkspace}_table`);
    const allTables = await dbTables.list({ include_docs: true });
    const allTableDocs = allTables.rows.map(row => row.doc);

    let tablesToShow = [];
    const hasGeneralViewPermission = hasPermission(userPermissions, 'manageTables', PERMISSIONS.VIEW);
    
    const tableAccess = Array.isArray(userPermissions.tableAccess) ? userPermissions.tableAccess : [];
    const hasTableAccessDefined = tableAccess.length > 0;

    if (hasGeneralViewPermission && !hasTableAccessDefined) {
      tablesToShow = allTableDocs;
    } else {
      const allowedTableIds = new Set(tableAccess.map(access => access.tableId));
      tablesToShow = allTableDocs.filter(table => allowedTableIds.has(table._id));
    }

    const results = await Promise.all(
      tablesToShow.map(async (table) => {
        let rowCount = 0;
        try {
          const dbTableData = await connectDB(`db_${selectedWorkspace}_table_${table._id}`);
          const info = await dbTableData.info();
          rowCount = info.doc_count;
        } catch (err) {
          console.warn(`No se pudo acceder a la base de datos de la tabla ${table._id}:`, err.message);
        }

        return {
          _id: table._id,
          name: table.name,
          type: table.type,
          color: table.color,
          rowCount: rowCount,
          order: table.order,
        };
      })
    );

    return res.status(200).json({ success: true, tables: results });

  } catch (error) {
    console.error("Error al obtener las tablas con cantidad de filas:", error);
    return res.status(500).json({ success: false, error: "Error interno del servidor" });
  }
};


const refreshTableInfoController = async (req, res) => {
  try {
    const { tableId } = req.body;
    const user = req.user;
    const idFormated = user._id.split("_").pop();

    try {
      const userPermissions = await checkUserPermissions(user);

      const hasGeneralEdit = hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT);
      const hasSpecificEdit = hasTablePermission(userPermissions, tableId, PERMISSIONS.EDIT);

      if (!hasGeneralEdit && !hasSpecificEdit) {
        return res.status(403).json({
          error: "No tienes permisos para editar datos de esta tabla",
          canEditTableData: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewTables: false
      });
    }

    if (!tableId) {
      return res.status(400).json({ error: "Se requiere el ID de la tabla" });
    }
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const dbTables = await connectDB(`db_${selectedWorkspace}_table`);

    const tableDoc = await dbTables.get(tableId);


    const dbTableData = await connectDB(`db_${selectedWorkspace}_table_${tableId}`);

    const info = await dbTableData.info();

    return res.status(200).json({
      success: true,
      table: {
        _id: tableDoc._id,
        name: tableDoc.name,
        type: tableDoc.type,
        rowCount: info.doc_count,
      },
    });
  } catch (error) {
    console.error("Error actualizando la tabla:", error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};


const deleteTableController = async (req, res) => {
  try {
    const { tableId } = req.body;
    const user = req.user;
    const idFormated = user._id.split("_").pop();

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.DELETE)) {
        return res.status(403).json({
          error: "No tienes permisos para eliminar tablas",
          canDeleteTables: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canDeleteTables: false
      });
    }

    if (!tableId) {
      return res.status(400).json({ error: "Se requiere el ID de la tabla" });
    }


    const selectedWorkspace = req.user?.selectedWorkspace || 'defaultworkspace'
    const db = await connectDB(`db_${selectedWorkspace}_table`);


    const tableDoc = await db.get(tableId);



    if (!tableDoc) {
      return res.status(404).json({ error: "Tabla no encontrada" });
    }

    await db.destroy(tableDoc._id, tableDoc._rev);

    const dbNameToDelete = `db_${selectedWorkspace}_table_${tableId}`;



    try {
      await nano.db.destroy(dbNameToDelete);
    } catch (err) {
      console.warn(`⚠️ No se pudo eliminar la base '${dbNameToDelete}':`, err.message);
      const tableDataDb = await connectDB(dbNameToDelete);
      const docs = await tableDataDb.list({ include_docs: true });
      const bulkDelete = docs.rows.map(row => ({
        _id: row.doc._id,
        _rev: row.doc._rev,
        _deleted: true
      }));

      if (bulkDelete.length > 0) {
        await tableDataDb.bulk({ docs: bulkDelete });
      }
    }

    return res.status(200).json({
      success: true,
      tableId: tableId,
      message: "Tabla eliminada correctamente"
    });
  } catch (error) {
    console.error("❌ Error al eliminar la tabla:", error.message);
    return res.status(500).json({ success: false, error: "Error al eliminar la tabla" });
  }
};

const deleteAllTablesAndTableDataController = async (req, res) => {
  const user = req.user;

  try {
    const id = user._id.split("_").pop();

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.DELETE)) {
        return res.status(403).json({
          error: "No tienes permisos para eliminar tablas",
          canDeleteTables: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canDeleteTables: false
      });
    }

    const deleteAllDocs = async (db) => {
      const { rows } = await db.list({ include_docs: true });
      if (!rows.length) return;

      await Promise.all(
        rows.map(({ doc }) => db.destroy(doc._id, doc._rev))
      );
    };

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'
    const dbTable = await connectDB(`db_${selectedWorkspace}_table`);

    const { rows: tableRows } = await dbTable.list({ include_docs: true });

    if (tableRows.length > 0) {
      for (const { doc } of tableRows) {
        const tableId = doc._id;
        const dbTableData = await connectDB(`db_${selectedWorkspace}_table_${tableId}`);
        await deleteAllDocs(dbTableData);

      }
    }

    await deleteAllDocs(dbTable);

    res.status(200).json({
      success: true,
      message: "Todas las tablas y sus datos fueron eliminados correctamente.",
    });
  } catch (error) {
    console.error("Error en deleteAllTablesAndTableDataController:", error);
    res.status(500).json({
      success: false,
      message: "Error eliminando las tablas y sus datos.",
    });
  }
};

const exportTableController = async (req, res) => {
  const user = req.user;
  const { id } = req.body;

  try {
    try {
      const userPermissions = await checkUserPermissions(user);
      const hasGeneralEdit = hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT);
      const hasSpecificEdit = hasTablePermission(userPermissions, id, PERMISSIONS.EDIT);

      if (!hasGeneralEdit && !hasSpecificEdit) {
        return res.status(403).json({
          error: "No tienes permisos para exportar tablas",
          canExportTables: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canExportTables: false
      });
    }

    if (!id) {
      return res.status(400).json({ success: false, message: "Se requiere el ID de la tabla" });
    }

    const selectedWorkspace = req?.user?.selectedWorkspace || 'defaultworkspace';

    const userId = user._id.split("_").pop();

    const dbTables = await connectDB(`db_${selectedWorkspace}_table`);
    let tableMeta = null;
    try {
      tableMeta = await dbTables.get(id);
    } catch (e) {
    }

    const dbTableData = await connectDB(`db_${selectedWorkspace}_table_${id}`);

    const info = await dbTableData.info();
    const totalCount = info.doc_count || 0;

    const LIMIT = 10000;
    const result = await dbTableData.find({ selector: {}, limit: LIMIT });
    const docs = Array.isArray(result?.docs) ? result.docs : [];

    const headerKeys = Array.isArray(tableMeta?.headers)
      ? tableMeta.headers.map(h => h?.key).filter(Boolean)
      : [];

    const rowsForSheet = docs.map((doc) => {
      const row = {};
      if (headerKeys.length > 0) {
        headerKeys.forEach((key) => {
          row[key] = doc[key] ?? '';
        });
      } else {
        Object.entries(doc).forEach(([k, v]) => {
          if (!k.startsWith('_') && !['headers', 'type', 'selectedTags', 'accessPermitType', 'selectedColumnOption', 'tags', 'main', 'variables', 'tableId', 'createdAt', 'name'].includes(k)) {
            row[k] = v;
          }
        });
      }
      return row;
    });

    const XLSX = require('xlsx');
    const worksheet = XLSX.utils.json_to_sheet(rowsForSheet, { header: headerKeys.length > 0 ? headerKeys : undefined });
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Datos');
    const base64 = XLSX.write(workbook, { type: 'base64', bookType: 'xlsx' });

    const exportedCount = rowsForSheet.length;
    const hasAll = exportedCount >= totalCount;

    const safeName = (tableMeta?.name || `tabla_${id}`)
      .toString()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9-_ ]/g, '')
      .replace(/\s+/g, '_');
    const fileName = `${safeName}.xlsx`;

    return res.status(200).json({
      success: true,
      format: 'xlsx-base64',
      mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      fileName,
      base64,
      exportedCount,
      totalCount,
      hasAll,
      limit: LIMIT,
    });
  } catch (error) {
    console.error("Error en exportTableController:", error);
    return res.status(500).json({
      success: false,
      message: "Error exportando la tabla.",
    });
  }
};

const getAccountLastPaymentController = async (req, res) => {
  try {
    const id = req.user._id.split("_").pop();
    if (!id) {
      return res.status(400).send({
        success: false,
        message: "Falta el ID de la cuenta",
      });
    }

    const dbAccounts = await connectDB("db_accounts");

    const account = await dbAccounts.get(req.user._id);

    if (!account) {
      return res.status(404).send({
        success: false,
        message: "Cuenta no encontrada",
      });
    }

    return res.status(200).send({
      success: true,
      lastPayment: account.lastPayment || null,
    });

  } catch (error) {
    console.error("Error al obtener lastPayment:", error);
    return res.status(500).send({
      success: false,
      message: "Error al obtener el último pago",
    });
  }
};

const reorderParametersTable = (table, parametersTable) => {
  if (!table || !parametersTable) {
    return [];
  }

  const parametersMap = new Map();
  parametersTable.forEach(param => {
    parametersMap.set(param.name, param);
  });

  const reorderedTable = [];
  table.forEach(item => {
    if (parametersMap.has(item.label)) {
      reorderedTable.push(parametersMap.get(item.label));
    }
  });

  return reorderedTable;
};


const updateVariableTableDataController = async (req, res) => {
  try {
    const { tableId, mainId, data } = req.body;
    const user = req.user;
    const idFormated = user._id.split('_').pop();

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para editar datos de tablas",
          canEditTableData: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canEditTableData: false
      });
    }


    if (!tableId) {
      return res.status(400).json({ error: 'Faltan datos requeridos: tableId' });
    }

    const selectedWorkspace = req?.user?.selectedWorkspace || 'defaultworkspace'

    const dbName = `db_${selectedWorkspace}_table_${tableId}`;

    const db = await connectDB(dbName);
    const doc = await db.get(mainId);


    if (data.hasOwnProperty("addParameter")) {

      doc.variables.forEach(variable => {
        if (variable.id === data.addParameter.id) {
          variable.hidden = false
        }
      })

      let newHeaders = doc.variables.filter(variable => (variable.hasOwnProperty("hidden") && variable.hidden === false) || variable.id === data.addParameter.id)
      newHeaders = newHeaders.map(variable => ({
        key: variable.name,
        label: variable.name,
        selected: false,
        title: variable.name,
        type: variable.type,
        id: variable.id,
      }))
      doc.headers = newHeaders


      try {
        const targetVar = doc.variables.find(v => v && v.id === data.addParameter.id);
        const categoryCode = targetVar && targetVar.category;
        if (categoryCode) {
          let startIndex = doc.variables.findIndex(v => v && v.category === categoryCode);
          if (startIndex !== -1) {
            let endIndex = startIndex;
            while (
              endIndex + 1 < doc.variables.length &&
              doc.variables[endIndex + 1] &&
              doc.variables[endIndex + 1].category === categoryCode
            ) {
              endIndex++;
            }

            const group = doc.variables.slice(startIndex, endIndex + 1);
            const rankHidden = (v) => {
              if (Object.prototype.hasOwnProperty.call(v, 'hidden')) {
                return v.hidden === false ? 0 : 1;
              }
              return 2;
            };
            group.sort((a, b) => rankHidden(a) - rankHidden(b));

            doc.variables = [
              ...doc.variables.slice(0, startIndex),
              ...group,
              ...doc.variables.slice(endIndex + 1)
            ];
          }
        }
      } catch (err) {
        console.error('Error reordenando grupo por categoría (addParameter):', err);
      }

    }
    else if (data.hasOwnProperty("editParameter")) {
      let newHeaders = [...doc.headers]
      const variableToEdit = doc.variables.find(variable => variable.id === data.editParameter.id)

      if (variableToEdit?.hasOwnProperty("category") && variableToEdit?.hidden === false) {

        newHeaders = doc.headers.map(header => {

          if (header.id == variableToEdit.id) {
            return {
              ...header,
              label: data.editParameter.name,
              key: data.editParameter.name,
              title: data.editParameter.name,
              type: data.editParameter?.parameter?.type,
            }
          }
          return header
        })
      }

      const newVariables = doc.variables.map(variable => {
        if (variable.id === data.editParameter.id) {
          if (data.editParameter.hasOwnProperty("parameter")) {
            return { ...variable, ...data.editParameter.parameter }
          } else {
            return { ...variable, name: data.editParameter.name }
          }
        }
        return variable
      })

      doc.variables = newVariables




      if(data.editParameter.hasOwnProperty("parameter") && data.editParameter.parameter.hasOwnProperty("rowId") && data.editParameter.parameter.rowId !== "newRow"){
        const doc = await db.get(data.editParameter.parameter.rowId);
        if (data.editParameter.parameter.type === "dateAndHour") {
          if (data.editParameter.parameter.dateAndHourRange) {
            doc[data.editParameter.parameter.name] = data.editParameter.parameter.typeTo + " " + data.editParameter.parameter.to + " " + data.editParameter.parameter.typeFrom + " " + data.editParameter.parameter.from
          } else {
            doc[data.editParameter.parameter.name] = data.editParameter.parameter.hour + " " + data.editParameter.parameter.date
          }
        }
        else if (data.editParameter.parameter.type === "hour" && data.editParameter.parameter.hourRange) {
          doc[data.editParameter.parameter.name] = data.editParameter.parameter.fromHour + " " + data.editParameter.parameter.toHour
        }

        else if(data.editParameter.parameter.type === "location" && data.editParameter.parameter.name === "infoBill"){
          doc[data.editParameter.parameter.name] = data.editParameter.parameter.infoBill
        }
        else{
          doc[data.editParameter.parameter.name] = data.editParameter.parameter[data.editParameter.parameter.type] || ""
        }
        await db.insert(doc);
      } else if(data.editParameter.hasOwnProperty("parameter") && data.editParameter.parameter.hasOwnProperty("rowId") && data.editParameter.parameter.rowId === "newRow"){

        newData = {
          _id: uuidv4(),
          tableId: doc.tableId,
          createdAt: new Date().toISOString(),
          type: doc.type,
        };

        newData[data.editParameter.parameter.name] = data.editParameter.parameter[data.editParameter.parameter.type] || ""
        await db.insert(newData);
      }

      doc.headers = newHeaders
    }
    else if (data.hasOwnProperty("reorderParameters")) {
      const proposed = Array.isArray(data.reorderParameters.newParameters) ? data.reorderParameters.newParameters : [];


      const codeToChildren = new Map();
      for (const item of proposed) {
        if (item && item.category) {
          const arr = codeToChildren.get(item.category) || [];
          arr.push(item);
          codeToChildren.set(item.category, arr);
        }
      }

      const rankHidden = (v) => {
        if (Object.prototype.hasOwnProperty.call(v, 'hidden')) {
          return v.hidden === false ? 0 : 1;
        }
        return 2;
      };


      const recomposed = [];
      const visitedCodes = new Set();
      const visitedIds = new Set();

      const idToItem = new Map();
      for (const item of proposed) if (item && item.id) idToItem.set(item.id, item);

      for (const item of proposed) {
        if (!item) continue;
        if (Object.prototype.hasOwnProperty.call(item, 'code')) {
          const code = item.code;
          if (!visitedCodes.has(code)) {
            recomposed.push(item);
            visitedIds.add(item.id);
            visitedCodes.add(code);

            const children = (codeToChildren.get(code) || []).slice().sort((a, b) => rankHidden(a) - rankHidden(b));
            for (const child of children) {
              if (child && !visitedIds.has(child.id)) {
                recomposed.push(child);
                visitedIds.add(child.id);
              }
            }
          }
        } else if (!Object.prototype.hasOwnProperty.call(item, 'category')) {

          if (!visitedIds.has(item.id)) {
            recomposed.push(item);
            visitedIds.add(item.id);
          }
        } else {
        }
      }

      for (const [code, children] of codeToChildren.entries()) {
        const anyChildNotVisited = children.some(ch => ch && !visitedIds.has(ch.id));
        if (anyChildNotVisited) {
          const sorted = children.slice().sort((a, b) => rankHidden(a) - rankHidden(b));
          for (const ch of sorted) {
            if (ch && !visitedIds.has(ch.id)) {
              recomposed.push(ch);
              visitedIds.add(ch.id);
            }
          }
        }
      }

      doc.variables = recomposed;

      const headerByKey = new Map(doc.headers.map(h => [h.key, h]));
      const newHeaders = [];
      for (const variable of doc.variables) {
        const h = headerByKey.get(variable.name);
        if (h) newHeaders.push(h);
      }
      doc.headers = newHeaders;
    }

    else if (data.hasOwnProperty("hidden")) {
      doc.variables.forEach(variable => {
        if (variable.id === data.parameter.id) {
          variable.hidden = data.hidden
        }
      })
      if (data.hidden) {
        const newHeaders = doc.headers.filter(header => header.key !== data.parameter.name)
        doc.headers = newHeaders
      } else {
        let newHeaders = doc.variables.filter(variable => (variable.hasOwnProperty("hidden") && variable.hidden === false) || variable.id === data.parameter.id)
        newHeaders = newHeaders.map(variable => {
          return {
            key: variable.name,
            label: variable.name,
            selected: false,
            title: variable.name,
            type: "",
            id: variable.id,
          }

        })

        doc.headers = newHeaders
      }

      try {
        const targetVar = doc.variables.find(v => v && v.id === data.parameter.id);
        const categoryCode = targetVar && targetVar.category;
        if (categoryCode) {
          let startIndex = doc.variables.findIndex(v => v && v.category === categoryCode);
          if (startIndex !== -1) {
            let endIndex = startIndex;
            while (
              endIndex + 1 < doc.variables.length &&
              doc.variables[endIndex + 1] &&
              doc.variables[endIndex + 1].category === categoryCode
            ) {
              endIndex++;
            }

            const group = doc.variables.slice(startIndex, endIndex + 1);
            const rankHidden = (v) => {
              if (Object.prototype.hasOwnProperty.call(v, 'hidden')) {
                return v.hidden === false ? 0 : 1;
              }
              return 2;
            };
            group.sort((a, b) => rankHidden(a) - rankHidden(b));

            doc.variables = [
              ...doc.variables.slice(0, startIndex),
              ...group,
              ...doc.variables.slice(endIndex + 1)
            ];
          }
        }
      } catch (err) {
        console.error('Error reordenando grupo por categoría (hidden):', err);
      }
    }

    await db.insert(doc);

    return res.status(201).json({ message: 'Fila actualizada exitosamente', data: doc });

  } catch (error) {
    console.error('Error al actualizar fila de tabla:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const createVariableTableDataController = async (req, res) => {
  try {

    const { tableId, mainId, parameter, code } = req.body;
    const user = req.user;
    const idFormated = user._id.split('_').pop();

    try {
      const userPermissions = await checkUserPermissions(user);

      const hasGeneralEdit = hasPermission(userPermissions, 'manageTables', PERMISSIONS.EDIT);
      const hasSpecificEdit = hasTablePermission(userPermissions, tableId, PERMISSIONS.EDIT);

      if (!hasGeneralEdit && !hasSpecificEdit) {
        return res.status(403).json({
          error: "No tienes permisos para crear datos de tablas",
          canCreateTableData: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canCreateTableData: false
      });
    }

    if (!tableId) {
      return res.status(400).json({ error: 'Faltan datos requeridos: tableId' });
    }

    const selectedWorkspace = req?.user?.selectedWorkspace || 'defaultworkspace'

    const dbName = `db_${selectedWorkspace}_table_${tableId}`;

    const db = await connectDB(dbName);
    const doc = await db.get(mainId);

    if (parameter.type === 'formula') {

      // Crear objeto con formulaString e id para guardar en headers
      // Determinar el formulaString principal basado en el tipo de relación
      let mainFormulaString = parameter.formulaString || "";
      
      // Si no hay formulaString principal, usar el correspondiente al tipo de relación
      if (!mainFormulaString) {
        const relationshipType = parameter.databaseRelationship;
        if (relationshipType === "oneToOne" || relationshipType === "One to One" || relationshipType?.includes("oneToOne")) {
          mainFormulaString = parameter.oneToOneFormulaString || "";
        } else if (relationshipType === "oneToMany" || relationshipType === "One to Many" || relationshipType?.includes("oneToMany")) {
          mainFormulaString = parameter.oneToManyFormulaString || "";
        } else if (relationshipType === "manyToMany" || relationshipType === "Many to Many" || relationshipType?.includes("manyToMany")) {
          mainFormulaString = parameter.manyToManyFormulaString || "";
        }
      }


      const formulaData = {
        formulaString: mainFormulaString,
        id: parameter.id,
        // ...(parameter.oneToOneFormulaString && { "oneToOneFormulaString": parameter.oneToOneFormulaString }),
        // ...(parameter.oneToManyFormulaString && { "oneToManyFormulaString": parameter.oneToManyFormulaString }),
        // ...(parameter.manyToManyFormulaString && { "manyToManyFormulaString": parameter.manyToManyFormulaString }),
      };

      const formulaFields = {
        "key": parameter.name,
        "label": parameter.name, 
        "selected": false,
        "title": parameter.name,
        "type": "formula",
        "formulaData": formulaData,
        // "formulaData": formulaData,
        ...(parameter.databaseRelationship && { "databaseRelationship": parameter.databaseRelationship })
      };
      if (!doc.headers) {
        doc.headers = [];
      }

      doc.headers.splice(1, 0, formulaFields);

      if (!doc.variables) {
        doc.variables = [];
      }

      const formulaVariable = {
        name: parameter.name,
        subName: parameter.name,
        category: doc?.variables[0]?.code || 'default',
        hidden: false,
        delete: false,
        noDelete: false,
        value: "",
        title: parameter.name,
        type: "formula",
        id: parameter.id,
        formulaString: parameter.formulaString,
        relationships: parameter.relationships,
        ...(parameter.FormulaType && { "FormulaType": parameter.FormulaType })
      };

      if (parameter.hasOwnProperty("code")) {
        doc.variables.unshift(formulaVariable);
      } else {
        const newVariables = [doc?.variables[0], formulaVariable, ...doc?.variables.slice(1)];
        doc.variables = newVariables;
      }
    } else if (parameter.hasOwnProperty("code")) {
      doc.variables.unshift(parameter);
    } else if (doc?.variables?.length > 0) {
      const newParameter = {
        ...parameter,
        category: code || doc?.variables[0]?.code
      }
      if (newParameter.hasOwnProperty("hidden")) {
        delete newParameter.hidden
      }
      let newVariables = []
      if(code){
        // Find the last index in doc.variables with category equal to code
        const lastIndexWithCode = Array.isArray(doc?.variables)
       ? doc.variables.reduce((lastIndex, item, idx) => {
              if (item && item.category === code) return idx;
              return lastIndex;
            }, -1)
          : -1;

        if (lastIndexWithCode >= 0) {
          newVariables = [
            ...doc.variables.slice(0, lastIndexWithCode + 1),
            newParameter,
            ...doc.variables.slice(lastIndexWithCode + 1)
          ]
        } else {
          // If no items with that category exist, insert after the first element
          newVariables = [doc?.variables[0], newParameter, ...doc?.variables.slice(1)]
        }
      }
      else{

          newVariables = [doc?.variables[0], newParameter, ...doc?.variables.slice(1)]
       }
      






      doc.variables = newVariables

      try {
        const categoryCode = newParameter.category;
        if (categoryCode) {
          let startIndex = doc.variables.findIndex(v => v && v.category === categoryCode);
          if (startIndex !== -1) {
            let endIndex = startIndex;
            while (
              endIndex + 1 < doc.variables.length &&
              doc.variables[endIndex + 1] &&
              doc.variables[endIndex + 1].category === categoryCode
            ) {
              endIndex++;
            }

            const group = doc.variables.slice(startIndex, endIndex + 1);
            const rankHidden = (v) => {
              if (Object.prototype.hasOwnProperty.call(v, 'hidden')) {
                return v.hidden === false ? 0 : 1;
              }
              return 2;
            };
            group.sort((a, b) => rankHidden(a) - rankHidden(b));

            doc.variables = [
              ...doc.variables.slice(0, startIndex),
              ...group,
              ...doc.variables.slice(endIndex + 1)
            ];
          }
        }
      } catch (err) {
        console.error('Error reordenando grupo por categoría:', err);
      }
    }


    await db.insert(doc);

    return res.status(201).json({ message: 'Fila actualizada exitosamente', data: doc });

  } catch (error) {
    console.error('Error al actualizar fila de tabla:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};
const saveSearchHistory = async (req, res) => {
  try {
    const { tableId, mainId, data } = req.body;

    const userId = req.user._id.split('_').pop();
    const selectedWorkspace = req.user.selectedWorkspace || 'defaultworkspace';

    const dbName = `db_${selectedWorkspace}_search_history`;
    const db = await connectDB(dbName);

    const historyDoc = {
      userId,
      tableId,
      mainId,
      searchData: data,
      timestamp: new Date().toISOString(),
      type: 'search_history',
    };

    const response = await db.insert(historyDoc);

    return res.status(201).json({
      message: 'Búsqueda guardada en historial exitosamente',
      data: { ...historyDoc, _id: response.id, _rev: response.rev },
    });

  } catch (error) {
    console.error('Error al guardar historial de búsqueda:', error);

    if (error.name === 'not_found') {
      return res.status(404).json({ error: 'Base de datos de historial no encontrada' });
    }

    if (error.name === 'unauthorized' || error.name === 'forbidden') {
      return res.status(403).json({ error: 'No tienes permiso para guardar historial' });
    }

    return res.status(500).json({
      error: 'Error interno del servidor',
      details: error.message,
    });
  }
};
const SearchHistoryInput = async (req, res) => {
  try {
    const userId = req.user._id.split('_').pop();
    const selectedWorkspace = req.user.selectedWorkspace || 'defaultworkspace';

    const dbName = `db_${selectedWorkspace}_search_history`;
    const db = await connectDB(dbName);
    await db.createIndex({
      index: { fields: ['userId', 'type', 'timestamp'] },
      name: 'search-history-timestamp-index',
      type: 'json'
    });
    const query = {
      selector: {
        userId,
        type: 'search_history'
      },
      sort: [{ timestamp: 'desc' }],
      limit: 5
    };


    const result = await db.find(query);


    return res.status(200).json(
      result.docs.map(doc => ({
        id: doc._id,
        data: doc.searchData,
        timestamp: doc.timestamp
      }))
    );
  } catch (error) {
    console.error('Error al obtener historial:', error);
    return res.status(500).json({
      error: 'Error al cargar el historial de búsquedas',
      details: error.message
    });
  }
};
const deleteVariableTableDataController = async (req, res) => {
  try {
    const { tableId, mainId, data } = req.body;
    const user = req.user;
    const idFormated = user._id.split('_').pop();

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageTables', PERMISSIONS.DELETE)) {
        return res.status(403).json({
          error: "No tienes permisos para eliminar datos de tablas",
          canDeleteTableData: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canDeleteTableData: false
      });
    }

    if (!tableId) {
      return res.status(400).json({ error: 'Faltan datos requeridos: tableId' });
    }

    const selectedWorkspace = req?.user?.selectedWorkspace || 'defaultworkspace'

    const dbName = `db_${selectedWorkspace}_table_${tableId}`;

    const db = await connectDB(dbName);
    const doc = await db.get(mainId);

    const deletedVariable = doc.variables.find(variable => variable.id === data.id)

    if (deletedVariable.hasOwnProperty("code")) {
      const variablesToDelete = doc.variables.filter(variable => variable.category === deletedVariable.code)
      doc.variables = doc.variables.filter(variable => variable.id !== data.id && variable.category !== deletedVariable.code)

      doc.headers = doc.headers.filter(header => !variablesToDelete.some(variable => variable.name === header.key))
    } else {
      doc.variables = doc.variables.filter(variable => variable.id !== data.id)
      doc.headers = doc.headers.filter(header => header.key !== deletedVariable.name)
    }
    await db.insert(doc);


    return res.status(201).json({ message: 'Fila actualizada exitosamente', });

  } catch (error) {
    console.error('Error al actualizar fila de tabla:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const checkPinExists = async (req, res) => {
  try {
    const { pin, excludeAccountId } = req.body;

    if (!pin) {
      return res.status(400).json({
        success: false,
        message: "PIN es requerido"
      });
    }

    const db = await connectDB("db_accounts");

    const accountsWithSamePin = await db.find({
      selector: {
        PIN: pin
      }
    });

    let exists = false;

    if (excludeAccountId) {
      exists = accountsWithSamePin.docs.some(account => account._id !== excludeAccountId);
    } else {
      exists = accountsWithSamePin.docs.length > 0;
    }

    return res.status(200).json({
      success: true,
      exists,
      message: exists ? "PIN ya existe en otra cuenta" : "PIN disponible"
    });

  } catch (error) {
    console.error("Error checking PIN existence:", error);
    return res.status(500).json({
      success: false,
      message: "Error al verificar el PIN"
    });
  }
};

const SendEmailInvitation = async (req, res) => {
  const { link, email, workspaceId, tableId, permissionValue } = req.body;

  if (!email || !link || !workspaceId) {
    return res.status(400).json({ message: "Faltan datos requeridos: email, link o workspaceId" });
  }

  // Validar permissionValue si se proporciona tableId
  if (tableId && (permissionValue === undefined || permissionValue === null)) {
    return res.status(400).json({ message: "Se requiere 'permissionValue' cuando se especifica 'tableId'" });
  }

  try {
    const workspacesDb = await connectDB("db_workspaces");
    const accountsDb = await connectDB("db_accounts");

    const workspaceDoc = await workspacesDb.get(workspaceId).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!workspaceDoc) {
      return res.status(404).json({ message: "Workspace no encontrado." });
    }

    let account = null;
    try {
      const accountsRes = await accountsDb.find({
        selector: { email: email },
        fields: ["_id", "email", "nombre", "profileImage", "language"],
      });
      account = accountsRes.docs?.[0] || null;
    } catch (err) {
      console.warn("No se encontró cuenta para el email:", email);
    }

    const existingMembers = Array.isArray(workspaceDoc.members) ? workspaceDoc.members : [];
    const alreadyInvited = existingMembers.some(m => m.email === email);

    if (!alreadyInvited) {
      const tableAccess = tableId
        ? [{ tableId, permissions: Number(permissionValue) }]
        : [];

      const newMember = {
        _id: account?._id || null,
        email: email,
        name: account?.nombre || email.split("@")[0],
        profileImage: account?.profileImage || null,
        language: account?.language || "Español",
        role: { type: "member", permissions: '0000' },
        status: "pending",
        invitedAt: new Date().toISOString(),
        tableAccess,
      };

      const updatedWorkspace = {
        ...workspaceDoc,
        members: [...existingMembers, newMember],
      };

      await workspacesDb.insert(updatedWorkspace);

      if (account) {
        let accountToUpdate = account;
        if (!account._rev) {
          accountToUpdate = await accountsDb.get(account._id);
        }

        const currentWorkspaces = Array.isArray(accountToUpdate.workspacesMember)
          ? accountToUpdate.workspacesMember
          : [];

        if (!currentWorkspaces.includes(workspaceId)) {
          await accountsDb.insert({
            ...accountToUpdate,
            workspacesMember: [...currentWorkspaces, workspaceId],
          });
        }
      }
    }

    await SendEmailInvitationEmail(email, link, workspaceId);

    return res.status(200).json({
      success: true,
      message: "Invitación procesada y correo enviado",
    });
  } catch (error) {
    console.error("Error al procesar invitación:", error);
    return res.status(500).json({
      success: false,
      message: "Error al procesar la invitación",
    });
  }
};
const addMemberInvitationUrl = async (req, res) => {
  const {email = "", workspaceId, tableId } = req.body; 

  console.log("backend2", email, workspaceId, tableId);
  try {
    const workspacesDb = await connectDB("db_workspaces");
    const accountsDb = await connectDB("db_accounts");

    const workspaceDoc = await workspacesDb.get(workspaceId).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!workspaceDoc) {
      return res.status(404).json({ message: "Workspace no encontrado." });
    }

    let account = null;
    try {
      const accountsRes = await accountsDb.find({
        selector: { email: email },
        fields: ["_id", "email", "nombre", "profileImage", "language"],
      });
      account = accountsRes.docs?.[0] || null;
    } catch (err) {
      console.warn("No se encontró cuenta para el email:", email);
    }

    const existingMembers = Array.isArray(workspaceDoc.members) ? workspaceDoc.members : [];
    const alreadyInvited = existingMembers.some(m => m.email === email);

    if (!alreadyInvited) {

      const newMember = {
        _id: account?._id || null,
        email: email,
        name: account?.nombre || email.split("@")[0],
        profileImage: account?.profileImage || null,
        language: account?.language || "Español",
        role: { type: "member", permissions: '0000' },
        status: "pending",
        invitedAt: new Date().toISOString(),
        tableAccess: tableId ? [tableId] : [],
        // invitedToTableId: tableId || null,
      };

      const updatedWorkspace = {
        ...workspaceDoc,
        members: [...existingMembers, newMember],
      };

      await workspacesDb.insert(updatedWorkspace);

      if (account) {
        let accountToUpdate = account;
        if (!account._rev) {
          accountToUpdate = await accountsDb.get(account._id);
        }

        const currentWorkspaces = Array.isArray(accountToUpdate.workspacesMember)
          ? accountToUpdate.workspacesMember
          : [];

        if (!currentWorkspaces.includes(workspaceId)) {
          await accountsDb.insert({
            ...accountToUpdate,
            workspacesMember: [...currentWorkspaces, workspaceId],
          });
        }
      }
    }


    return res.status(200).json({
      success: true,
      message: "Invitación procesada y correo enviado",
    });
  } catch (error) {
    console.error("Error al procesar invitación 2:", error);
    return res.status(500).json({
      success: false,
      message: "Error al procesar la invitación",
    });
  }
};

const getDeviceInformationController = async (req, res) => {
  try {
    const userId = req.user?._id;
    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'Usuario no autenticado.'
      });
    }

    const db = await connectDB("db_accounts");

    let userDoc;
    try {
      userDoc = await db.get(userId);
    } catch (err) {
      return res.status(404).json({
        success: false,
        error: 'Usuario no encontrado.'
      });
    }

    const deviceConnections = Array.isArray(userDoc.sessions)
      ? userDoc.sessions
      : [];

    const now = new Date();
    const MINUTES_THRESHOLD = 5; 

    const enrichedConnections = deviceConnections.map(conn => {
      const sessionTime = new Date(conn.lastSession);
      const diffInMinutes = (now - sessionTime) / (1000 * 60);

      return {
        ...conn,
        activeSession: diffInMinutes <= MINUTES_THRESHOLD
      };
    });

    const sanitizedConnections = enrichedConnections.map(conn => ({
      ip: conn.ip || 'Unknown',
      country: conn.country || 'Unknown',
      region: conn.region || 'Unknown',
      city: conn.city || 'Unknown',
      deviceInformation: {
        type: conn.deviceInformation?.type || 'Unknown',
        browser: conn.deviceInformation?.browser || 'Unknown'
      },
      lastSession: conn.lastSession || null,
      activeSession: conn.activeSession
    }));

    res.status(200).json({
      success: true,
      deviceConnections: sanitizedConnections,
      total: sanitizedConnections.length
    });

  } catch (error) {
    console.error("Error al obtener conexiones del dispositivo:", error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener el historial de conexiones.'
    });
  }
};

const logoutController = async (req, res) => {
  try {
    const {deviceId} = req.params;
    const userId = req.user._id;
    
    const dbAccounts = await connectDB("db_accounts");
    const userAccount = await dbAccounts.get(userId);

    async function logoutById(id){
      const sessionExists = userAccount.sessions.some(s => s.id === id);
      if (!sessionExists) 
        return false;

      userAccount.sessions = userAccount.sessions.filter(s => s.id !== id);
      await dbAccounts.insert(userAccount);
      
      return true;
    }

    if(deviceId === "current"){
      const currentToken = req.headers.authorization .replace("Bearer ", "").trim();

      userAccount.sessions = userAccount.sessions.filter(s => s.token !== currentToken);
      await dbAccounts.insert(userAccount);

      return res.status(200).send("session actual cerrada");
    }

    if(deviceId === "all"){
      userAccount.sessions = [];
      await dbAccounts.insert(userAccount);

      return res.status(200).send("se han cerrado todas las sesiones");
    }

    const success = await logoutById(deviceId);
    if(!success)
      return res.status(500).send(`no se pudo borrar las sesion: ${deviceId}`);

    return res.status(200).send(`sesion ${deviceId} borrada`);

  } catch (error) {
    console.error("Error en el controlador logoutController(): ", error);
    res.status(500).json({error: "Error al cerrar la sesión"})
  }
}

module.exports = {


  getDB: catchedAsync(getDB),
  downloadBackup: catchedAsync(downloadBackup),
  uploadBackup: catchedAsync(uploadBackup),
  processBackupImport: catchedAsync(processBackupImport),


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
  uploadHistorySearchNews: catchedAsync(uploadHistorySearchNews),
  getHistorySearchNews: catchedAsync(getHistorySearchNews),
  checkPinExists: catchedAsync(checkPinExists),

  setFinishTutorialTrueController: catchedAsync(setFinishTutorialTrueController),
  getAllAccountsController: catchedAsync(getAllAccountsController),
  getProfileImageById: catchedAsync(getProfileImageById),
  deleteAccountController: catchedAsync(deleteAccountController),
  updateAccountPasswordController: catchedAsync(updateAccountPasswordController),
  updateSecondFactorAuth: catchedAsync(setSecondFactorAuthController),
  logicalDeletedAccount: catchedAsync(logicalDeletedAccount),

  addNotificationController: catchedAsync(addNotificationController),
  getAllNotificationsController: catchedAsync(getAllNotificationsController),
  deleteNotificationController: catchedAsync(deleteNotificationController),

  getResumeAccount: catchedAsync(getResumeAccount),
  deleteResumeAccount: catchedAsync(deleteResumeAccount),

  loginToManagerController: catchedAsync(loginToManagerController),
  validateSecondFactorAuthController: catchedAsync(validateSecondFactorAuthController),
  checkBillingStatusController: catchedAsync(checkBillingStatusController),

  logoutController: catchedAsync(logoutController),

  uploadFileController: catchedAsync(uploadFileController),
  updateFileController: catchedAsync(updateFileController),
  updateAttachmentController: catchedAsync(updateAttachmentController),
  getPdfAsBase64Controller: catchedAsync(getPdfAsBase64Controller),
  getUniqueFileWithPDFBase64Controller: catchedAsync(getUniqueFileWithPDFBase64Controller),
  getUniqueFileController: catchedAsync(getUniqueFileController),
  getFileMetadataController: catchedAsync(getFileMetadataController),
  deleteFileController: catchedAsync(deleteFileController),
  weighFolderController: catchedAsync(weighFolderController),
  deleteManyFilePDFController: catchedAsync(deleteManyFilePDFController),
  moveManyFileLocallyController: catchedAsync(moveManyFileLocallyController),
  createVariable: catchedAsync(createVariable),
  // validateFormulaBasic: catchedAsync(validateFormulaBasic),
  getVariablesByType: catchedAsync(getVariablesByType),
  updateVariableSelected: catchedAsync(updateVariableSelected),
  deleteVariable: catchedAsync(deleteVariable),

  deleteBillingDetailController: catchedAsync(deleteBillingDetailController),

  generateAndSendRecoveryCodeController: catchedAsync(generateAndSendRecoveryCodeController),
  verifyRecoveryCodeController: catchedAsync(verifyRecoveryCodeController),
  seenNotification: catchedAsync(seenNotification),

  getAllInvoices: catchedAsync(getAllInvoices),
  getAllInvoicesById: catchedAsync(getAllInvoicesById),
  getInvoicePdf: catchedAsync(getInvoicePdf),
  createTableController: catchedAsync(createTableController),
  reorderedTableController: catchedAsync(reorderedTableController),
  updateTableNameController: catchedAsync(updateTableNameController),
  deleteRowTableController: catchedAsync(deleteRowTableController),
  getTablesController: catchedAsync(getTablesController),
  createTableDataController: catchedAsync(createTableDataController),
  updateTableDataController: catchedAsync(updateTableDataController),
  updateWidthColumnController: catchedAsync(updateWidthColumnController),
  updateOrderColumnController: catchedAsync(updateOrderColumnController),
  getTableData: catchedAsync(getTableData),
  getTableDataMain: catchedAsync(getTableDataMain),
  getTableDataById: catchedAsync(getTableDataById),
  getTableDataFiltered: catchedAsync(getTableDataFiltered),
  updateTableTypeController: catchedAsync(updateTableTypeController),
  getTablesWithCountsController: catchedAsync(getTablesWithCountsController),
  refreshTableInfoController: catchedAsync(refreshTableInfoController),
  deleteTableController: catchedAsync(deleteTableController),
  deleteAllTablesAndTableDataController: catchedAsync(deleteAllTablesAndTableDataController),
  exportTableController: catchedAsync(exportTableController),
  getTableByIdController: catchedAsync(getTableByIdController),
  getAccountLastPaymentController: catchedAsync(getAccountLastPaymentController),
  createTableWithInitialDataController: catchedAsync(createTableWithInitialDataController),

  selectedWorkspace: catchedAsync(selectedWorkspace),
  reorderParametersTable,
  updateVariableTableDataController: catchedAsync(updateVariableTableDataController),
  createVariableTableDataController: catchedAsync(createVariableTableDataController),
  deleteVariableTableDataController: catchedAsync(deleteVariableTableDataController),
  saveSearchHistory: catchedAsync(saveSearchHistory),
  SearchHistoryInput: catchedAsync(SearchHistoryInput),
  SendEmailInvitation: catchedAsync(SendEmailInvitation),
  addMemberInvitationUrl: catchedAsync(addMemberInvitationUrl),
  getTableAndDataByTypeController: catchedAsync(getTableAndDataByTypeController),
  getTableVariablesByTypeController: catchedAsync(getTableVariablesByTypeController),

  getDeviceInformationController: getDeviceInformationController,
};
