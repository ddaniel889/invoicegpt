import useTables from "../../../../../../../hooks/useTables";
import useTableCreator from './useTableCreator';




const useTableMedia = ({ id }) => {
  const { createData, tables } = useTables({ id });
  const { createTableProgrammatically } = useTableCreator();

  const tableName = `media_${id}`;

  const ensureMediaTable = async () => {
    const exists = tables?.some((t) => t.name === tableName);
    if (!exists) {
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

  const insertMediaRow = async ({ imageId, prompt, model, fecha, costo }) => {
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


    await createData(
      tableId,
      headers,
      data,
      type
    );

  };


  return {
    tableName,
    ensureMediaTable,
    insertMediaRow
  };
};

export default useTableMedia;
