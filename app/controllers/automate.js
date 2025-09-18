const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils");
const { v4: uuidv4 } = require("uuid");
const { checkUserPermissions, hasPermission, PERMISSIONS } = require("../utils/checkUserPermissions");
const Imap = require("imap");
// const { google } = require("googleapis");
const nodemailer = require("nodemailer");
const axios = require("axios");


const {
  filterGpt,
  filterImageGpt,
  automateGPT,
  imageToHtmlGPT
} = require("../services/automate/gpt");

const {
  sendEmailWithGmail,
} = require("../services/automate/api/gmail");

const getAttachmentFromtEmail = () => { }
const getOneDriveFileData = () => { }

const uploadToScalewayS3FromBuffer = require("../services/upFileToS3");

const {
  getEmailsFromOutlook,
  sendEmailWithOutlook,
} = require("../services/automate/api/outlook");

const {
  getOneDriveFiles,
} = require("../services/automate/api/onedrive");


const { saveNotificationData, saveAttachmentData } = require("../services/automate/utils");
const { searchGmail } = require("./gmail");
// const { updateDoc } = require("../../src/actions/docs");


const importDataController = async (req, res) => {
  try {
    const user = req.user;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'


    try {
      const userPermissions = await checkUserPermissions(user);


      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para importar datos",
          canImportData: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canImportData: false
      });
    }

    const { data } = req.body;

    const resp1 = await saveNotificationData({ selectedWorkspace: selectedWorkspace, data })
    const resp2 = await saveAttachmentData({ selectedWorkspace: selectedWorkspace, data })

    return res.status(200).send({
      success: true,
      message: "Data imported successfully",
      resp1,
      resp2,
    })

  } catch (error) {
    console.error("Error in importDataController:", error);
    return res.status(500).send({
      success: false,
      message: "Error importing data",
    })
  }
}

const addAuthController = async (req, res) => {
  try {
    const user = req.user;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'


    try {
      const userPermissions = await checkUserPermissions(user);


      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para crear conexiones de autenticación",
          canCreateAuth: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canCreateAuth: false
      });
    }

    const dbAuth = await connectDB(`db_${selectedWorkspace}_auth`);

    const auth = req.body;

    if (!auth?.type) {
      return res.status(400).send("Type is required");
    }

    if (auth?.type === "Telematel") {
      const existingAuth = await dbAuth.find({
        selector: {
          email: auth.email,
          type: auth.type,
        },
      });

      if (existingAuth.docs.length > 0) {
        return res.status(400).send("Auth with this email already exists");
      }

      await dbAuth.insert(auth);

      const automations = await dbAuth.find({
        selector: {
          type: auth.type,
        },
      });

      return res.status(200).send({
        data: automations.docs,
        success: true,
        message: "Connection successful",
        type: "Telematel",
      });
    }


    const imapConfig = {
      user: auth.email,
      password: auth.appPassword,
      host: "imap.gmail.com",
      port: 993,
      tls: true,
      tlsOptions: { rejectUnauthorized: false },
    };


    const imapConnectionPromise = new Promise((resolve, reject) => {
      const imap = new Imap(imapConfig);

      imap.once("ready", () => {
        imap.end();
        resolve(true);
      });

      imap.once("error", (err) => {
        console.error("Error en la conexión IMAP:", err);

        const customError = new Error(
          `Error de autenticación IMAP: ${err.message}`
        );
        customError.originalError = err;
        reject(customError);
      });

      imap.once("end", () => {
        console.warn("Conexión IMAP terminada");
      });

      imap.connect();
    });


    const nodemailerPromise = new Promise((resolve, reject) => {
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
          user: auth.email,
          pass: auth.appPassword,
        },
      });

      transporter.verify((error, success) => {
        if (error) {
          console.error("Error en la verificación de Nodemailer:", error);
          reject(error);
        } else {
          resolve(true);
        }
      });
    });

    await Promise.all([imapConnectionPromise, nodemailerPromise]);


    const existingAuth = await dbAuth.find({
      selector: {
        email: auth.email,
        type: auth.type,
      },
    });

    if (existingAuth.docs.length > 0) {
      return res.status(400).send("Auth with this email already exists");
    }

    await dbAuth.insert(auth);

    const auths = await dbAuth.find({
      selector: {
        type: auth.type,
      },
    });

    return res.status(200).send(auths.docs);
  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on addAuthController");
  }
};

const getAuthController = async (req, res) => {
  try {
    const user = req.user;
    const { type } = req.params;

    try {
      const userPermissions = await checkUserPermissions(user);


      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para ver conexiones de autenticación",
          canViewAuth: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewAuth: false
      });
    }

    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const dbAutomations = await connectDB(`db_${selectedWorkspace}_auth`);

    const automations = await dbAutomations.find({
      selector: {
        type: type,
      },
    });


    if (type === "Telematel") {
      return res.status(200).send({
        data: automations.docs,
        type: "Telematel",
        success: true,
        message: "Connection successful",
      });
    }

    return res.status(200).send(automations.docs);
  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on getAuthController");
  }
};

const deleteAuthController = async (req, res) => {
  try {
    const { authId } = req.params;

    const user = req.user;

    if (!user) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }


    try {
      const userPermissions = await checkUserPermissions(user);


      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.DELETE)) {
        return res.status(403).json({
          error: "No tienes permisos para eliminar conexiones de autenticación",
          canDeleteAuth: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canDeleteAuth: false
      });
    }

    
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'
    console.log('!!!!delete', selectedWorkspace)
    const dbAutomations = await connectDB(`db_${selectedWorkspace}_auth`);

    // const auth = await dbAutomations.get(authId).catch(() => null);

    console.log('!!!!authId', authId)

    let auth = await dbAutomations.find({
      selector: {
        _id: authId,
      },
    });
    // let auth = await dbAutomations.find({
    //   selector: {
    //     _id: authId,
    //   },
    // });

    console.log('!!!!auth', auth)

    if (auth.docs.length === 0) {
      return res.status(404).json({ error: "Auth no encontrado" });
    }

    auth = auth.docs[0];


    await dbAutomations.destroy(authId, auth._rev);

    return res.status(200).json({ message: "Auth eliminado exitosamente" });
  } catch (err) {
    console.error("Error en deleteAuthController:", err);
    return res.status(500).json({ error: "Error al eliminar el auth" });
  }
};

// Upload a file with auths and import them after validating structure
const uploadAuthsController = async (req, res) => {
  try {
    const user = req.user;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'


    try {
      const userPermissions = await checkUserPermissions(user);


      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para importar conexiones de autenticación",
          canImportAuths: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canImportAuths: false
      });
    }

    const file = req.file;
    if (!file) {
      return res.status(400).json({ success: false, message: 'Falta el archivo' });
    }

    const fileContent = file.buffer.toString('utf8');

    // Try to parse JSON first; if fails, try simple `module.exports = {...}` .js format
    let parsed;
    try {
      parsed = JSON.parse(fileContent);
    } catch (_) {
      try {
        const cleaned = fileContent
          .replace(/^\s*module\.exports\s*=\s*/m, '')
          .replace(/^\s*export\s+default\s+/m, '')
          .replace(/;\s*$/, '');
        parsed = JSON.parse(cleaned);
      } catch (parseError) {
        console.error('uploadAuthsController parse error', parseError);
        return res.status(400).json({ success: false, message: 'Archivo inválido. Se espera JSON o un .js con "module.exports = { ... }"' });
      }
    }

    const authsArray = Array.isArray(parsed) ? parsed : parsed.auths;
    if (!Array.isArray(authsArray)) {
      return res.status(400).json({ success: false, message: 'Estructura inválida: se esperaba un array o { auths: [] }' });
    }

    const dbAuth = await connectDB(`db_${selectedWorkspace}_auth`);

    // Validate structure versus existing docs per type (if any). Ignore PouchDB meta fields.
    const sanitizeKeys = (obj) => Object.keys(obj || {}).filter((k) => !['_id', '_rev', 'createdAt', 'updatedAt'].includes(k)).sort();

    const typesToExistingKeys = {};

    // Preload one example doc per type to compare structure
    const uniqueTypes = Array.from(new Set(authsArray.map((a) => a?.type).filter(Boolean)));
    for (const type of uniqueTypes) {
      const existing = await dbAuth.find({ selector: { type }, limit: 1 });
      if (existing?.docs?.length > 0) {
        typesToExistingKeys[type] = sanitizeKeys(existing.docs[0]);
      }
    }

    const results = [];
    for (const rawAuth of authsArray) {
      if (!rawAuth || typeof rawAuth !== 'object') {
        return res.status(400).json({ success: false, message: 'Cada elemento debe ser un objeto' });
      }
      if (!rawAuth.type || typeof rawAuth.type !== 'string') {
        return res.status(400).json({ success: false, message: 'Cada auth debe tener el campo "type"' });
      }

      const keys = sanitizeKeys(rawAuth);
      const expectedKeys = typesToExistingKeys[rawAuth.type];
      if (expectedKeys && expectedKeys.length > 0) {
        // Simple structure check: same set of keys
        if (JSON.stringify(keys) !== JSON.stringify(expectedKeys)) {
          return res.status(400).json({
            success: false,
            message: `La estructura del tipo ${rawAuth.type} no coincide con la existente`,
            expectedKeys,
            receivedKeys: keys,
          });
        }
      }

      // Upsert rule: prefer by _id, else by (email + type), else insert new
      let toInsert = { ...rawAuth };
      if (!toInsert.createdAt) toInsert.createdAt = new Date().toISOString();

      if (toInsert._id) {
        const existingById = await dbAuth.get(toInsert._id).catch(() => null);
        if (existingById) {
          await dbAuth.insert({ ...existingById, ...toInsert, updatedAt: new Date().toISOString() });
          results.push({ _id: toInsert._id, action: 'updated' });
          continue;
        }
      }

      if (toInsert.email) {
        const existingByEmail = await dbAuth.find({ selector: { email: toInsert.email, type: toInsert.type }, limit: 1 });
        if (existingByEmail?.docs?.length > 0) {
          const doc = existingByEmail.docs[0];
          await dbAuth.insert({ ...doc, ...toInsert, _id: doc._id, _rev: doc._rev, updatedAt: new Date().toISOString() });
          results.push({ _id: doc._id, action: 'updated' });
          continue;
        }
      }

      const inserted = await dbAuth.insert(toInsert);
      results.push({ _id: inserted.id, action: 'created' });
    }

    return res.status(200).json({ success: true, message: 'Auths importados correctamente', results });
  } catch (error) {
    console.error('Error en uploadAuthsController:', error);
    return res.status(500).json({ success: false, message: 'Error al importar auths' });
  }
};

// Download all auths as a JS file module.exports = { auths: [...] }
const downloadAuthsController = async (req, res) => {
  try {
    const user = req.user;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'


    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para exportar conexiones de autenticación",
          canExportAuths: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canExportAuths: false
      });
    }

    console.log('🎤 selectedWorkspace', selectedWorkspace)

    const dbAuth = await connectDB(`db_${selectedWorkspace}_auth`);
    const all = await dbAuth.find({ selector: {}, limit: 100000 });
    const docs = (all?.docs || []).map((d) => d);

    console.log('🎤 docs', docs)

    const payload = { version: '1.0', exportedAt: new Date().toISOString(), auths: docs };
    const fileBody = 'module.exports = ' + JSON.stringify(payload, null, 2) + ';;\n';

    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="auths.js"');
    return res.status(200).send(fileBody);
  } catch (error) {
    console.error('Error en downloadAuthsController:', error);
    return res.status(500).json({ success: false, message: 'Error al exportar auths' });
  }
};

const createAutomationController = async (req, res) => {
  try {
    const { email, automationData } = req.body;
    const user = req.user;
    const userId = user._id;

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para crear workflows",
          canCreateWorkflows: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canCreateWorkflows: false
      });
    }

    const dbAutomations = await connectDB("db_automations");
    const dbAccounts = await connectDB("db_accounts");

    const automationId = uuidv4();
    const automationDoc = {
      _id: automationId,
      id: automationId,
      userId,
      email,
      ...automationData,
      createdAt: new Date().toISOString(),
    };



    await dbAutomations.insert(automationDoc);

    const userDoc = await dbAccounts.get(userId);
    if (!userDoc.automations) {
      userDoc.automations = [];
    }
    userDoc.automations.push(automationId);

    await dbAccounts.insert(userDoc);

    const automations = await dbAutomations.find({
      selector: { userId },
    });


    return res.status(200).send(automations.docs);

  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on createAutomationController");
  }
};

const getAllUserAutomationsController = async (req, res) => {
  try {
    // const { userId } = req.params;
    const user = req.user;

    const userId = user._id;

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para ver workflows",
          canViewWorkflows: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewWorkflows: false
      });
    }

    try {
      const dbAutomations = await connectDB("db_automations");

      const automations = await dbAutomations.find({
        selector: { userId },
      });

      const data = automations.docs.length > 0 ? automations.docs : [];
      return res.status(200).send(data);
    } catch (error) {
      throw new Error("Failed to fetch automations");
    }
  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on getAllUserAutomationsController");
  }
};

const getAllUserAutomationsControllerWithFilter = async (req, res) => {
  try {
    const { user } = req;
    const { limit = 99999, skip, search } = req.query;
    const { sortAlpha, statusFilter } = req.body;

    const userId = user._id;

    try {
      const userPermissions = await checkUserPermissions(user);


      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para ver workflows",
          canViewWorkflows: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewWorkflows: false
      });
    }

    const dbAutomations = await connectDB("db_automations");


    let selector = { userId };


    if (search) {
      selector.type = {
        $regex: `(?i)${search}`,
      };
    }

    if (statusFilter && statusFilter !== "Todos") {
      selector.status = statusFilter;
    }
    const clients = await dbAutomations.find({
      selector,
      limit: parseInt(limit),
      skip: parseInt(skip),
    });

    const total = await dbAutomations.find({
      selector: { userId },
      fields: ["_id"],
      limit: 10000,
    });

    let automations = clients.docs;

    if (sortAlpha) {
      automations.sort((a, b) => {
        const aName = a.contactName?.toLowerCase() || "";
        const bName = b.contactName?.toLowerCase() || "";
        return sortAlpha === "A-Z"
          ? aName.localeCompare(bName)
          : bName.localeCompare(aName);
      });
    }

    const cleanedAutomations = automations.map(({ image, ...rest }) => rest);

    return res.status(200).send({
      success: true,
      automations: cleanedAutomations,
      total: total.docs.length,
      limit: parseInt(limit),
      skip: parseInt(skip),
      pages: Math.ceil(total.docs.length / limit),
    });
  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on getAllContactsController");
  }
};

const updateAutomationController = async (req, res) => {
  try {
    const { automationId } = req.params;
    const { ...toUpdate } = req.body;
    const user = req.user;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const userId = user._id;

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para editar workflows",
          canEditWorkflows: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canEditWorkflows: false
      });
    }


    try {
      const dbAutomations = await connectDB("db_automations");
      const dbAgents = await connectDB(`db_${selectedWorkspace}_agents`);

      const automationDoc = await dbAutomations.get(automationId);

      // console.log('🎤 automationDoc', toUpdate)
      const updatedDoc = {
        ...automationDoc,
        ...toUpdate,
        _id: automationDoc._id,
        _rev: automationDoc._rev,
        updatedAt: new Date().toISOString(),
      };

      await dbAutomations.insert(updatedDoc);

      const automations = await dbAutomations.find({
        selector: { userId },
      });


      if (automationDoc.agents) {
        const agents = await dbAgents.find({
          selector: { _id: { $in: automationDoc.agents } },
        });

        console.log('🎤 agents', agents)

        if (agents.docs.length > 0) {
          console.log('🎤 agents.docs[0]', agents.docs[0])
          const existWorkflow = agents.docs[0].workflows?.includes(automationId);

          if (!existWorkflow) {
            const updatedAgent = {
              ...agents.docs[0],
              workflows: [
                ...agents.docs[0].workflows || [],
                automationId
              ],
            };

            console.log('🎤 agentsWithAutomation', updatedAgent)
            await dbAgents.insert(updatedAgent);
          }
        }
      }


      return res.status(200).send(automations.docs);
    } catch (error) {
      console.error("Error updating automation:", error);
      throw new Error("Failed to update automation");
    }
  } catch (err) {
    console.error("err", err);
    return res.status(500).send("Error on updateAutomationController");
  }
};

const deleteAutomationController = async (req, res) => {
  try {
    const { automationId } = req.params;
    // const { userId } = req.body;
    const user = req.user;

    const userId = user._id;

    try {
      const userPermissions = await checkUserPermissions(user);


      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.DELETE)) {
        return res.status(403).json({
          error: "No tienes permisos para eliminar workflows",
          canDeleteWorkflows: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canDeleteWorkflows: false
      });
    }

    try {
      const dbAutomations = await connectDB("db_automations");
      const dbAccounts = await connectDB("db_accounts");

      const automationDoc = await dbAutomations.get(automationId);

      await dbAutomations.destroy(automationDoc._id, automationDoc._rev);

      let userDoc = await dbAccounts.get(automationDoc.userId);
      userDoc.automations = userDoc.automations.filter(
        (id) => id !== automationId
      );

      await dbAccounts.insert(userDoc);

      const automations = await dbAutomations.find({
        selector: { userId },
      });



      return res.status(200).send(automations.docs);
    } catch (error) {
      console.error("Error deleting automation:", error);
      throw new Error("Failed to delete automation");
    }
  } catch (err) {
    console.error("Error on deleteAutomationController:", err);
    return res.status(500).send("Error on deleteAutomationController");
  }
};

const getWorkflowsByIdsController = async (req, res) => {
  try {
    const user = req.user;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'
    const { ids } = req.body;

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para ver workflows",
          canViewWorkflows: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewWorkflows: false
      });
    }

    const dbAutomations = await connectDB(`db_automations`);

    const workflows = await dbAutomations.find({
      selector: {
        _id: { $in: ids }
      },
    });


    return res.status(200).send({
      success: true,
      workflows: workflows.docs,
    });
  } catch (err) {
    console.error("Error in getAllUserAutomationsController", err);
    return res.status(500).send("Error retrieving automations");
  }
};

const getAllUserAutomationsByInputSeachController = async (req, res) => {
  try {
    const { inputValue } = req.body;
    const user = req.user;

    const userId = user._id;


    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para ver workflows",
          canViewWorkflows: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewWorkflows: false
      });
    }

    const dbAutomations = await connectDB("db_automations");


    let query = {
      selector: { userId },
    };

    const automations = await dbAutomations.find(query);
    let data = automations.docs || [];


    if (inputValue) {
      const searchTerm = inputValue.toLowerCase();
      data = data.filter((doc) =>
        Object.values(doc).some(
          (value) =>
            typeof value === "string" &&
            value.toLowerCase().includes(searchTerm)
        )
      );
    }

    return res.status(200).send(data);
  } catch (err) {
    console.error("Error in getAllUserAutomationsController", err);
    return res.status(500).send("Error retrieving automations");
  }
};

const filterGptController = async (req, res) => {
  try {
    const { prompt, token } = req.body;
    const user = req.user;

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para usar filtros GPT",
          canUseGptFilters: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canUseGptFilters: false
      });
    }

    const reponseGPT = await filterGpt(prompt, token);

    return res.status(200).send(reponseGPT);
  } catch (error) {
    console.error("Error en filterGptController:", error);
    return res.status(500).send("Error interno del servidor");
  }
};


const filterImageGptController = async (req, res) => {
  try {

    const file = req.file;
    const user = req.user;

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para usar filtros de imagen GPT",
          canUseImageGptFilters: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canUseImageGptFilters: false
      });
    }

    const attachmentData = await filetImageGPT({
      attach: file,
      token: user.tokenGPT,
    });


    return res.status(200).send(attachmentData.data[0]);

  } catch (error) {
    console.error("error", error);
    return res.status(200).json({ message: "error uploading file" });
  }
}



const importConnectionAttachmentController = async (req, res) => {
  try {
    const { attachmentId, automationId, emailId, name } = req.body;
    const user = req.user;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.EDIT)) {
        return res.status(403).json({
          error: "No tienes permisos para importar archivos adjuntos",
          canImportAttachments: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canImportAttachments: false
      });
    }

    const dbDocs = await connectDB(`db_${selectedWorkspace}_docs`);
    const dbAutomations = await connectDB("db_automations");
    const dbAuth = await connectDB(`db_${selectedWorkspace}_auth`);

    const automation = await dbAutomations.find({
      selector: { id: automationId },
    });


    const automationBody = automation.docs[0];
    let dataFromAuth;
    let attachmentData;
    if (automationBody.type === "Outlook") {
      dataFromAuth = await dbAuth.find({
        selector: {
          userId: automationBody.selectedEmailConnection.userId,
          type: "Outlook",
          _id: automationBody.selectedEmailConnection.id,
        },
      });
      attachmentData = await getAttachmentFromEmail(
        emailId,
        attachmentId,
        dataFromAuth.docs[0].accessToken
      );
    } else if (automationBody.type === "One Drive") {
      dataFromAuth = await dbAuth.find({
        selector: {
          userId: automationBody.selectedEmailConnection.userId,
          type: "OneDrive",
          _id: automationBody.selectedEmailConnection.id,
        },
      });
      attachmentData = await getOneDriveFileData(
        attachmentId,
        dataFromAuth.docs[0].accessToken
      );
    }

    const buffer = attachmentData.buffer;
    const originalName = attachmentData.originalName;
    const mimeType = attachmentData.mimeType;

    const uploadToS3 = await uploadToScalewayS3FromBuffer(
      buffer,
      originalName,
      mimeType,
      selectedWorkspace,
      automationBody.folderLocation
    );

    const importedAttachment = {
      attachmentId,
      emailId,
      selectedWorkspace,
      renameFile: automationBody.renameFile + "." + name.split(".")[1],
      folderLocation: uploadToS3.Key,
      dataFromS3: uploadToS3,
      automationId,
      date: new Date(),
      nameFile: name,
    };

    const data = await dbDocs.insert(importedAttachment);

    return res.status(200).send({
      success: true,
      message: "Attachment imported successfully",
      data,
      uploadToS3,
    });
  } catch (err) {
    console.error("err", err);
    return res.status(500).send({
      success: false,
      message: "Error on importConnectionAttachmentController",
    });
  }
};



const promptAutomateController = async (req, res) => {
  try {
    const { prompt } = req.body;
    const user = req.user;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    try {
      const userPermissions = await checkUserPermissions(user);

      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para usar prompts de automatización",
          canUsePrompts: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canUsePrompts: false
      });
    }

    const response = await automateGPT({
      prompt,
      token: user.tokenGPT,
    })


    return res.status(200).send({
      success: true,
      data: response
    });
  } catch (error) {
    console.error("error", error);
    return res
      .status(500)
      .send({ message: "Error al obtener el token", success: false });
  }
}


const imageToHtmlController = async (req, res) => {
  try {
    const { base64 } = req.body;
    const user = req.user;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'


    try {
      const userPermissions = await checkUserPermissions(user);


      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para convertir imágenes a HTML",
          canConvertImages: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canConvertImages: false
      });
    }

    const response = await imageToHtmlGPT({
      base64,
      token: user.tokenGPT,
    })

    return res.status(200).send({
      success: true,
      data: response
    });
  } catch (error) {
    console.error("error", error);
    return res
      .status(500)
      .send({ message: "Error al obtener el token", success: false });
  }
}




const getSelectedAutomationsController = async (req, res) => {
  try {
    const { ids } = req.body;
    const user = req.user;


    try {
      const userPermissions = await checkUserPermissions(user);


      if (!hasPermission(userPermissions, 'manageAutomation', PERMISSIONS.VIEW)) {
        return res.status(403).json({
          error: "No tienes permisos para ver workflows",
          canViewWorkflows: false
        });
      }
    } catch (permissionError) {
      console.error("Error verificando permisos:", permissionError);
      return res.status(403).json({
        error: "Error verificando permisos del usuario",
        canViewWorkflows: false
      });
    }

    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(200).json({
        success: false,
        error: 'Se requiere un arreglo no vacío de IDs',
        isAuthenticated: false,
        data: []
      });
    }

    const dbAutomations = await connectDB(`db_automations`);

    const result = await dbAutomations.find({
      selector: { _id: { $in: ids } }
    });

    if (!result.docs || result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No se encontraron automatizaciones con los IDs proporcionados',
        isAuthenticated: true
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Automatizaciones obtenidas exitosamente',
      data: result.docs,
      isAuthenticated: true
    });

  } catch (error) {
    console.error('Error al obtener automatizaciones:', error);
    return res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message,
      isAuthenticated: false
    });
  }
};





const getAuthsController = async (req, res) => {
  try {
    const { id } = req.body;
    const user = req.user;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'
    // const tokenData = await getTokensById(id);
    const dbAuth = await connectDB(`db_${selectedWorkspace}_auth`);
    const tokenData = await dbAuth.find({ selector: { userId: id } });

    return res.status(200).send(tokenData);
  } catch (error) {
    console.error("Error getToken/getToken:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to getToken" });
  }
};


const updateAuthController = async (req, res) => {
  try {
    const { data, id } = req.body;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace'

    const db = await connectDB(`db_${selectedWorkspace}_auth`);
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
      const accountId = uuidv4();

      updatedDoc = {
        ...data,
        _id: accountId,
        id: accountId,
        bucketCreated: false,

      }
    }

    const resp = await db.insert(updatedDoc);

    const { _id, _rev, ...sanitizedDoc } = updatedDoc;
    return res.status(200).send(sanitizedDoc);
  } catch (error) {
    console.error("Error updating/creating token:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to update/create token" });
  }
};






module.exports = {
  importDataController: catchedAsync(importDataController),

  addAuthController: catchedAsync(addAuthController),
  getAuthController: catchedAsync(getAuthController),
  getAuthsController: catchedAsync(getAuthsController),
  deleteAuthController: catchedAsync(deleteAuthController),
  updateAuthController: catchedAsync(updateAuthController),
  uploadAuthsController: catchedAsync(uploadAuthsController),
  downloadAuthsController: catchedAsync(downloadAuthsController),

  importConnectionAttachmentController: catchedAsync(importConnectionAttachmentController),
  // deleteAutomationController: catchedAsync(deleteAutomationController),
  createAutomationController: catchedAsync(createAutomationController),
  getAllUserAutomationsController: catchedAsync(getAllUserAutomationsController),
  getAllUserAutomationsControllerWithFilter: catchedAsync(getAllUserAutomationsControllerWithFilter),
  updateAutomationController: catchedAsync(updateAutomationController),
  deleteAutomationController: catchedAsync(deleteAutomationController),
  getWorkflowsByIdsController: catchedAsync(getWorkflowsByIdsController),


  getAllUserAutomationsByInputSeachController: catchedAsync(getAllUserAutomationsByInputSeachController),
  filterGptController: catchedAsync(filterGptController),
  filterImageGptController: catchedAsync(filterImageGptController),

  getSelectedAutomationsController: catchedAsync(getSelectedAutomationsController),

  promptAutomateController: catchedAsync(promptAutomateController),
  imageToHtmlController: catchedAsync(imageToHtmlController),
};
