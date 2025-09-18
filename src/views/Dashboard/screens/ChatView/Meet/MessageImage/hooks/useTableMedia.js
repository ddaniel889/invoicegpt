import useTables from "../../../../../../../hooks/useTables";
import useTableCreator from './useTableCreator';




const useTableMedia = ({ id }) => {
  // Hook original para interactuar con tablas existentes (leer, insertar datos)
  const { createData, tables } = useTables({ id });
  // Nuevo hook para la creación programática de tablas
  const { createTableProgrammatically } = useTableCreator();

  const tableName = `media_${id}`;

  /**
   * Se asegura de que la tabla para este chat exista. Si no, la crea en segundo plano.
   */
  const ensureMediaTable = async () => {
    const exists = tables?.some((t) => t.name === tableName);
    if (!exists) {
      console.log(`La tabla "${tableName}" no existe. Creándola...`);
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
    }
  };

  /**
   * Inserta una nueva fila de datos en la tabla de media.
   */
  const insertMediaRow = async ({ imageId, prompt, model, fecha, costo }) => {
    // Primero nos aseguramos de que la tabla esté lista
    await ensureMediaTable();

    const tableId = tableName;
    const headers = [
      { key: "imageId", label: "Image ID" },
      { key: "prompt", label: "Prompt" },
      { key: "model", label: "Modelo" },
      { key: "fecha", label: "Fecha" },
      { key: "costo", label: "Costo" }
    ];

    const data = { imageId, prompt, model, fecha, costo };

    const type = "blank";

    console.log("tableId", tableId);
    console.log("headers", headers);
    console.log("data", data);
    console.log("type", type);

    await createData(
      tableId,
      headers,
      data,
      type
    );


  //   const tableId = tableName;
  //   const headers = [
  //     { key: "imageId", label: "Image ID" },
  //     { key: "prompt", label: "Prompt" },
  //     { key: "model", label: "Modelo" },
  //     { key: "fecha", label: "Fecha" },
  //     { key: "costo", label: "Costo" }
  //   ];
  //   const data = [
  //     { imageId, prompt, model, fecha, costo }
  //   ];
    
  //   // Luego insertamos los datos
  //   createData(tableId, headers, data, "media");
  };


  return {
    tableName,
    ensureMediaTable,
    insertMediaRow
  };
};

export default useTableMedia;
