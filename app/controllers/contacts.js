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
    const dbClients = await connectDB(`db_${extractedId}_contacts`);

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
    const { user } = req;
    const { limit, skip, search } = req.query; // Usamos 'search' como en el primer ejemplo
    const { sortAlpha, statusFilter } = req.body; // Aquí también puedes agregar otros filtros si los necesitas

    console.log("Fetching all contacts", { limit, skip, search, sortAlpha, statusFilter });

    const extractedId = user._id.split("_").pop();
    console.log(`db_${extractedId}_contacts`);

    const dbClients = await connectDB(`db_${extractedId}_contacts`);

    // Construir el selector de búsqueda
    let selector = {};

    // Filtro de búsqueda por nombre (similar a la búsqueda de activos)
    // if (search && search.trim()) {
    //   const searchLower = search.toLowerCase();
    //   selector.$or = [
    //     { contactName: { $gte: searchLower, $lte: searchLower + "\ufff0" } },
    //     // { description: { $gte: searchLower, $lte: searchLower + "\ufff0" } }
    //   ];
    // }

    // Filtro de estado
    if (statusFilter && statusFilter !== "todos") {
      selector.status = statusFilter;
    }

    // Obtener los contactos con los filtros aplicados
    let clients = await dbClients.find({
      selector:{},
      limit: parseInt(limit),
      skip: parseInt(skip)
    });


    if (search && search.trim()) {
      const searchLower = search.toLowerCase();
      clients.docs = clients.docs.filter(client =>
        client.contactName?.toLowerCase().includes(searchLower) || 
        client.description?.toLowerCase().includes(searchLower)
      );
    }
    let filteredClients = clients.docs;
    console.log("clients from DB:", clients.docs); 
    // Ordenar alfabéticamente por nombre
    if (sortAlpha) {
      filteredClients.sort((a, b) => {
        const fieldA = a.contactName?.toLowerCase() || "";
        const fieldB = b.contactName?.toLowerCase() || "";

        if (sortAlpha === "A-Z") {
          return fieldA.localeCompare(fieldB); // Ascendente
        } else if (sortAlpha === "Z-A") {
          return fieldB.localeCompare(fieldA); // Descendente
        }
        return 0; // Sin orden si no coincide
      });
    }

    // Obtener el total de registros para la paginación
    const total = await dbClients.find({
      selector: {},
      fields: ['_id']  // Solo necesitamos los ids para contar el total
    });

    // Aplicar paginación manual después de ordenar
    const paginatedClients = filteredClients.slice(parseInt(skip), parseInt(skip) + parseInt(limit));

    return res.status(200).send({
      success: true,
      contacts: filteredClients,
      total: total.docs.length,
      limit: parseInt(limit),
      skip: parseInt(skip),
      pages: Math.ceil(total.docs.length / limit)
    });

  } catch (err) {
    console.log("err", err);
    return res.status(500).send("Error on getAllContactsController");
  }
};

const updateContactController = async (req, res) => {
  try {
    const { contactId } = req.params;
    const clientData = req.body; // Datos enviados en la petición
    const user = req.user;

    console.log('contactId:', contactId);
    console.log(clientData.contactData);

    const id = user._id.split("_").pop();
    console.log('id:', id);

    const dbClients = await connectDB(`db_${id}_contacts`);

    // Obtener el documento actual
    const clientDoc = await dbClients.get(contactId);
    console.log('Documento actual:', clientDoc);

    // Crear el documento actualizado
    const updatedDoc = {
      ...clientDoc, // Mantiene los datos actuales

      contactName: clientData.contactData.contactName,
      companyEmail: clientData.contactData.companyEmail, // ← Corregido
      type: clientData.contactData.type, // ← Corregido
      companyPhoneNumber: clientData.contactData.companyPhoneNumber,
      codeCountry: clientData.contactData.codeCountry,
      webSite: clientData.contactData.webSite,
      billingEmail: clientData.contactData.billingEmail,
      contactZip: clientData.contactData.contactZip,
      country: clientData.contactData.country,
      dni: clientData.contactData.dni,
      taxNumber: clientData.contactData.taxNumber,
      contactCif: clientData.contactData.contactCif,
      preferredCurrency: clientData.contactData.preferredCurrency,
      cardNumber: clientData.contactData.cardNumber,
      companyAddress: clientData.contactData.companyAddress,
      companyCity: clientData.contactData.companyCity,
      companyProvince: clientData.contactData.companyProvince,
      companyCountry: clientData.contactData.companyCountry,
      infoBill: clientData.contactData.infoBill,
      paymethod: clientData.contactData.paymethod,
    };

    // Guardar los cambios en la base de datos
    const response = await dbClients.insert(updatedDoc);
    console.log('Respuesta de CouchDB:', response);

    return res.status(200).json({ message: 'Contacto actualizado', data: response });
  } catch (err) {
    console.error("Error en updateContactController:", err);
    return res.status(500).send("Error on updateContactController");
  }
};



const getOneContactController = async (req, res) => {
  try {
    const { clientId, userId } = req.params;

    // const client = await getOneClient({ userId, clientId });
    // return res.status(200).send(client);
    const extractedId = userId.split("_").pop();
    const dbClients = await connectDB(`db_${extractedId}_contacts`);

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
    let { contactsSelected } = req.body;
    const user = req.user;
    const id = user._id.split("_").pop(); // Asegúrate de que este ID es válido

    // Si es un string, lo convertimos en un array
    if (typeof contactsSelected === "string") {
      contactsSelected = [contactsSelected];
    }


    const dbClients = await connectDB(`db_${id}_contacts`);

    try {
     
      const contactsToDelete = await Promise.all(
        contactsSelected.map(async (contactId) => {
          console.log('contactId',contactId)
          const contactDoc = await dbClients.get(contactId);
          return { _id: contactDoc._id, _rev: contactDoc._rev, _deleted: true };
        })
      );
      const response = await dbClients.bulk({ docs: contactsToDelete });
      return res.status(200).json({ message: "Contacto eliminados correctamente", data: response });
    } catch (err) {
      console.error("Error getting user document:", err);
      return res.status(404).send("User document not found");
    }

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
