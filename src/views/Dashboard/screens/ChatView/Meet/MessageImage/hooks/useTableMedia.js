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
        type: "media"
      });
    }
  };

  /**
   * Inserta una nueva fila de datos en la tabla de media.
   */
  const insertMediaRow = async ({ imageId, prompt, model, fecha, costo }) => {
    // Primero nos aseguramos de que la tabla esté lista
    await ensureMediaTable();
    
    // Luego insertamos los datos
    createData({
      tableId: tableName, // El back-end puede buscar la tabla por nombre
      tableType: "media",
      data: { imageId, prompt, model, fecha, costo }
    });
  };

  return {
    tableName,
    ensureMediaTable,
    insertMediaRow
  };
};

export default useTableMedia;
