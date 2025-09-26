const { v4: uuidv4 } = require("uuid");
const { connectDB } = require("../controllers/utils");

const resolveVariablesDefaultsByType = async (selectedWorkspace, type) => {
  const dbVariables = await connectDB(`db_${selectedWorkspace}_variables`);
  const variables = await dbVariables.find({
    selector: {
      category: "tableView",
      title: "tableView",
    },
  });

  let variablesDefault = [];
  if (type === "assets") {
    variablesDefault = variables?.docs[0]?.assetVariablesDefault || [];
  } else if (type === "contacts") {
    variablesDefault = variables?.docs[0]?.contactVariablesDefault || [];
  } else {
    // Fallback: keep same default as assets if unknown type
    variablesDefault = variables?.docs[0]?.assetVariablesDefault || [];
  }

  return variablesDefault;
};

const buildHeadersFromVariables = (variablesDefault) => {
  return variablesDefault
    .filter((variable) => variable.hasOwnProperty("hidden") && variable.hidden === false)
    .map((variable) => ({
      key: variable.name,
      label: variable.name,
      type: variable.type,
      title: variable.name,
      selected: false,
    }));
};

// Ensure a table exists, resolving by tableId or tableName (when provided).
// Creates the base table record in db_{workspace}_table and the main doc in db_{workspace}_table_{tableId}
// Returns { tableId, dataDbName }
const ensureTable = async ({
  selectedWorkspace,
  tableId,
  tableName,
  type,
  headers,
  data,
}) => {
  const tableDbName = `db_${selectedWorkspace}_table`;
  const tableDb = await connectDB(tableDbName);

  console.log('!!tableDbName', tableDbName)

  // Resolve currentTableId by provided tableId or by tableName/type
  let currentTableId = tableId || null;

  if (!currentTableId) {
    console.log('!!currentTableId', currentTableId)
    let mainDocument = null;

    if (tableName) {
      const byName = await tableDb.find({ selector: { name: tableName } });
      mainDocument = byName.docs && byName.docs.length > 0 ? byName.docs[0] : null;
    }

    
    // if (!mainDocument && type) {
    //   const byType = await tableDb.find({ selector: { type } });
    //   mainDocument = byType.docs && byType.docs.length > 0 ? byType.docs[0] : null;
    // }
    
    console.log('!!mainDocument', mainDocument)
    if (!mainDocument) {
      // Create base table document
      const newTable = {
        _id: uuidv4(),
        createdAt: new Date().toISOString(),
        name: tableName,
        headers: Array.isArray(headers) ? headers : [],
        type: type || "contacts",
      };
      await tableDb.insert(newTable);
      currentTableId = newTable._id;

      // Create per-table main doc with variables and initial headers
      // const variablesDefault = await resolveVariablesDefaultsByType(selectedWorkspace, newTable.type);
      // const defaultHeaders = buildHeadersFromVariables(variablesDefault);
      const variablesDefault = [];
      // const defaultHeaders = buildHeadersFromVariables(Object.keys(data).map( (item) => ({
      //   type: 'text',
      //   title: item,
      // })))

      const defaultHeaders = Object.keys(data)
      .map((variable) => ({
        key: variable,
        label: variable,
        type: 'textBox',
        title: variable,
        selected: false,
      }));

      const dataDbName = `db_${selectedWorkspace}_table_${currentTableId}`;
      const dataDb = await connectDB(dataDbName);

      const uploadHeaders = [...defaultHeaders, ...newTable.headers]

      console.log('headers', uploadHeaders)

      await dataDb.insert({
        _id: uuidv4(),
        createdAt: new Date().toISOString(),
        name: newTable.name,
        headers: uploadHeaders,
        type: newTable.type,
        main: true,
        variables: variablesDefault || [],
        tableId: currentTableId,
      });

      return { tableId: currentTableId, dataDbName };
    }

    currentTableId = mainDocument._id;
  }

  return { tableId: currentTableId, dataDbName: `db_${selectedWorkspace}_table_${currentTableId}` };
};

const ensureTableAndInsert = async ({ selectedWorkspace, tableId, tableName, type, headers, data }) => {
  const { tableId: resolvedTableId, dataDbName } = await ensureTable({
    selectedWorkspace,
    tableId,
    tableName,
    type,
    headers,
    data,
  });

  console.log('!!dataDbName', dataDbName)

  const dataDb = await connectDB(dataDbName);


  // console.log('data', dataDb)
  if (Array.isArray(data) && data.length > 1) {
    await dataDb.bulk({ docs: data });
  } else if (Array.isArray(data) && data.length === 1) {
    await dataDb.insert(data[0]);
  } else if (data && !Array.isArray(data)) {
    console.log('inserttt, data')
    await dataDb.insert(data);
  }
  

  return { tableId: resolvedTableId, dataDbName };
};

module.exports = {
  ensureTable,
  ensureTableAndInsert,
};