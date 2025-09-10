import { useDispatch } from 'react-redux';
import { createTable, getTablesWithCounts } from '../../../../../../../actions/user';

/**
 * Hook especializado en la creación programática de tablas sin efectos secundarios de UI (modales o navegación).
 */
const useTableCreator = () => {
    const dispatch = useDispatch();

    /**
     * Crea una nueva tabla si no existe una con el mismo nombre.
     * @param {object} tableData - La configuración de la tabla (name, headers, type, etc.).
     * @returns La tabla creada o null si hubo un error.
     */
    const createTableProgrammatically = async (tableData) => {
        try {
            // Esta acción de Redux es la que realmente hace la llamada a la API para crear la tabla.
            const resultAction = await dispatch(createTable(tableData));
            
            if (createTable.fulfilled.match(resultAction)) {
                // Después de crear, es buena idea refrescar la lista de tablas en el estado de Redux.
                await dispatch(getTablesWithCounts());
                console.log(`Tabla "${tableData.name}" creada exitosamente.`);
                return resultAction.payload; // Devuelve la tabla recién creada
            }
            
            // Si la acción falla (por ejemplo, la tabla ya existe con ese nombre), Redux Toolkit lo manejará.
            if (createTable.rejected.match(resultAction)) {
                console.warn(`No se pudo crear la tabla "${tableData.name}". Puede que ya exista.`);
                return null;
            }

        } catch (error) {
            console.error("Error fatal al intentar crear la tabla:", error);
            return null;
        }
    };

    return { createTableProgrammatically };
};

export default useTableCreator;
