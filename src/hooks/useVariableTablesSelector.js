import { useSelector } from 'react-redux';

export const useVariableTablesSelector = (selectedTableIds) => {
    const { tableDataMap } = useSelector((state) => state.user);

    // Obtener todas las tablas que tengan main: true
    const mainTables = Object.values(tableDataMap).flat().filter(tab => tab.main === true);

    // Obtener las tablas específicas del tableDataMap
    const allTables = tableDataMap[selectedTableIds];
    
    // Buscar el objeto que tenga main: true
    const mainTable = allTables?.find(table => table.main === true);
    
    // Obtener las variables de la tabla principal que no tengan valor en el campo code
    const currentVariables = mainTable?.variables?.filter(variable => !variable.code) || [];

    return {
        mainTables,
        currentVariables,
        mainTable,
        allTables
    };
};
