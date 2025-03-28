const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils");

const { v4: uuidv4 } = require("uuid");

const createContactController = async (req, res) => {
  try {

    const { user } = req

    const { data } = req.body;
    console.log('clientsData', data);
    console.log('user', user);
    // Si clientsData no es un array, lo convertimos en un array de un solo elemento
    const dataToProcess = Array.isArray(data)
      ? data
      : [data];

    console.log('dataToProcess', dataToProcess)

    // const resp = await createClient({ email, userId, clientData });
    // return res.status(200).send(resp);

    const extractedId = user._id.split("_").pop();
    const dbClients = await connectDB(`db_${extractedId}_clients`);

    try {
      const clientDocs = [];

      for (const clientDoc of dataToProcess) {
        // const { attachment, email, processedData, processedemails } =
        //   clientData;
        console.log(clientDoc);

        // const emailId = attachment?.attachment?.emailId || "";

        // if (!emailId) {
        //   console.log("Error: emailId no está presente en attachment");
        //   continue;
        // }

        // const sanitizedEmailId = emailId.replace(/[^a-zA-Z0-9-_@.]+/g, "_");
        // const clientId = `client_${sanitizedEmailId}`;

        const email = "info@aythen.com"
        const existingClient = await dbClients.find({
          selector: { email: email },
          limit: 1,
        });

        if (existingClient.docs.length > 0) {
          console.log("YA EXISTE UN DOC CON ESE emailId");
        } else {
          const clientId = uuidv4()
          console.log('save client')
          // return false
          // const clientDoc = {
          //   _id: clientId,
          //   id: clientId,
          //   userId,
          //   email: email,
          //   emailId: attachment?.attachment?.emailId,
          //   processedemails,
          //   // clientData: processedData,
          // };

          console.log("Cliente a insertar:", clientDoc);

          try {
            const result = await dbClients.insert(clientDoc);
          } catch (err) {
            console.error("Error inserting client document:", err);
          }
          // const dbAccounts = await connectDB("db_accounts");
          // const userDoc = await dbAccounts.get(userId);
          // if (!userDoc.clients) {
          //   userDoc.clients = [];
          // }
          // userDoc.clients.push(clientId);

          // await dbAccounts.insert(userDoc);

          clientDocs.push(clientDoc);
        }
      }

      // return clientDocs;
      return res.status(200).send(clientDocs);
    } catch (error) {
      console.error("Error creating clients:", error);
      throw new Error("Failed to create clients");
    }
  } catch (err) {
    console.log("err", err);
    return res.status(500).send("Error on createClientController");
  }
};


const getAllContactsController = async (req, res) => {
  try {
    const { user } = req
    // const { userId } = req.params;

    const {
      search = '',
      limit = 20,
      skip = 0,
    } = req.params

    console.log("Fetching clients for userId (CONTROLLER):", search);

    // const resp = await getAllUserClients({ userId });
    // return res.status(200).send(resp);

    const extractedId = user._id.split("_").pop();
    const dbClients = await connectDB(`db_${extractedId}_clients`);

    const selector = {
      // userId,
      $or: [
        { name: { $regex: `(?i)${search}` } },
        { phone: { $regex: `(?i)${search}` } },
        { cif: { $regex: `(?i)${search}` } }
      ]
    };

    // Si no hay término de búsqueda, eliminar el $or
    if (!search) {
      delete selector.$or;
    }


    const clients = await dbClients.find({
      // selector: { userId },
      // selector: {},
      selector,
      limit: parseInt(limit),
      skip: parseInt(skip)
    });

    // Obtener el total de registros para la paginación
    const total = await dbClients.find({
      selector,
      fields: ['_id']
    });

    // const data = clients.docs.length > 0 ? clients.docs : [];

    // return res.status(200).send(data);
    return res.status(200).send({
      clients: clients.docs,
      total: total.docs.length,
      limit: parseInt(limit),
      skip: parseInt(skip),
      pages: Math.ceil(total.docs.length / limit)
    });
  } catch (err) {
    console.log("err", err);
    return res.status(500).send("Error on getAllUserClientsController");
  }
};

const updateContactController = async (req, res) => {
  try {
    const { clientId } = req.params;
    const { userId, ...clientData } = req.body;

    const extractedId = userId.split("_").pop();
    const dbClients = await connectDB(`db_${extractedId}_clients`);

    const clientDoc = await dbClients.get(clientId);

    const updatedDoc = {
      ...clientDoc,
      clientData: {
        ...clientDoc.clientData,
        ...clientData,
      },
    };

    await dbClients.insert(updatedDoc);

    const clients = await dbClients.find({
      selector: { userId },
    });

    // return clients.docs;
    return res.status(200).send(clients.docs);
  } catch (err) {
    console.log("err", err);
    return res.status(500).send("Error on updateClientController");
  }
};

const getOneContactController = async (req, res) => {
  try {
    const { clientId, userId } = req.params;

    // const client = await getOneClient({ userId, clientId });
    // return res.status(200).send(client);
    const extractedId = userId.split("_").pop();
    const dbClients = await connectDB(`db_${extractedId}_clients`);

    // dbClients = nano.use(dbClientsName);

    const clientDoc = await dbClients.get(clientId);

    // return clientDoc;
    return res.status(200).send(clientDoc);
  } catch (err) {
    console.error("Error in getOneClientController:", err);
    return res.status(500).send("Error on getOneClientController");
  }
};

const deleteContactController = async (req, res) => {
  try {
    const { clientIds } = req.body;
    const { userId } = req.body;

    const extractedId = userId.split("_").pop();
    const dbClients = await connectDB(`db_${extractedId}_clients`);
    const dbAccounts = await connectDB("db_accounts");

    const userDoc = await dbAccounts.get(userId);

    for (const clientId of clientIds) {
      const clientDoc = await dbClients.get(clientId);

      await dbClients.destroy(clientDoc._id, clientDoc._rev);

      userDoc.clients = userDoc.clients.filter((id) => id !== clientId);
    }

    await dbAccounts.insert(userDoc);

    const clients = await dbClients.find({
      selector: { userId },
    });

    return res.status(200).send(clients.docs);
  } catch (err) {
    console.error("Error on deleteClientsController:", err);
    return res.status(500).send("Error on deleteClientsController");
  }
};

module.exports = {
  createContactController: catchedAsync(createContactController),
  getAllContactsController: catchedAsync(getAllContactsController),
  deleteContactController: catchedAsync(deleteContactController),
  updateContactController: catchedAsync(updateContactController),
  getOneContactController: catchedAsync(getOneContactController),
  // createClientsController: catchedAsync(createClientsController),
};
