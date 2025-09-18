import useTables from "../../../../../../../hooks/useTables";
import useTableCreator from './useTableCreator';




const useTableMedia = ({ id }) => {
  // Hook para interactuar con tablas y sus datos
  const { createData, tables, getAllTables } = useTables({ id });
  // Hook para creación programática de tablas
  const { createTableProgrammatically } = useTableCreator();

  const tableName = `media_${id}`;

  // Devuelve el objeto tabla existente por nombre
  const findMediaTable = () => tables?.find((t) => t.name === tableName);

  /**
   * Asegura que exista la tabla y devuelve su _id. Si no existe, la crea y refresca el listado.
   */
  const ensureMediaTable = async () => {
    // Asegurar que tenemos las tablas cargadas
    if (!Array.isArray(tables) || tables.length === 0) {
      await getAllTables();
    }

    let table = findMediaTable();
    if (!table) {
      await createTableProgrammatically({
        name: tableName,
        headers: [
          { key: "imageId", label: "Image ID" },
          { key: "prompt", label: "Prompt" },
          { key: "model", label: "Modelo" },
          { key: "fecha", label: "Fecha" },
          { key: "costo", label: "Costo" }
        ],
        type: "blank",
        color: "#160ea5"
      });
      // Volvemos a cargar tablas para obtener el _id
      await getAllTables();
      table = findMediaTable();
    }

    return table?._id || null;
  };

  /**
   * Inserta una nueva fila de datos en la tabla de media usando el _id real de la tabla.
   */
  const insertMediaRow = async ({ imageId, prompt, model, fecha, costo }) => {
    const tableId = await ensureMediaTable();
    if (!tableId) {
      console.warn(`No se pudo resolver el _id de la tabla "${tableName}"`);
      return;
    }

    const headers = [
      { key: "imageId", label: "Image ID" },
      { key: "prompt", label: "Prompt" },
      { key: "model", label: "Modelo" },
      { key: "fecha", label: "Fecha" },
      { key: "costo", label: "Costo" }
    ];

    const data = { imageId, prompt, model, fecha, costo };

    await createData(tableId, headers, data, "blank");
  };

  return {
    tableName,
    ensureMediaTable,
    insertMediaRow
  };
};

export default useTableMedia;
