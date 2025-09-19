import { useSelector } from 'react-redux';

export const useVariableTablesSelector = (selectedTableIds) => {
    const { tableDataMap } = useSelector((state) => state.user);

    const mainTables = Object.values(tableDataMap).flat().filter(tab => tab.main === true);

    const allTables = tableDataMap[selectedTableIds];
    
    const mainTable = allTables?.find(table => table.main === true);
    
    const currentVariables = mainTable?.variables?.filter(variable => !variable.code) || [];

    return {
        mainTables,
        currentVariables,
        mainTable,
        allTables
    };
};
