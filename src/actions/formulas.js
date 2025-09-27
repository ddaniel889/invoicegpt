import { createAsyncThunk } from "@reduxjs/toolkit";
import apiBackend from "@src/apiBackend.js";

// export const processFormula = async (formulaData) => {
//   try {
//     const response = await apiBackend.post('/formulas/process', formulaData);
    
//     // Console.log para mostrar los resultados de las fórmulas
//     console.log('=== RESULTADOS DE FÓRMULAS ===');
//     response.data.forEach((formula, index) => {
//       console.log(`\n--- Fórmula ${index + 1} ---`);
//       console.log(`Columna: ${formula.columnName}`);
//       console.log(`Fórmula: ${formula.formulaString}`);
      
//       if (formula.error) {
//         console.log(`❌ Error: ${formula.error}`);
//       } else {
//         console.log(`Tabla: ${formula.tableName}`);
//         console.log(`Constante: ${formula.constantName} = ${formula.constantValue}`);
//         console.log(`\n📊 Resumen:`);
//         console.log(`  Total registros: ${formula.summary.totalRecords}`);
//         console.log(`  Iguales: ${formula.summary.equalRecords}`);
//         console.log(`  Diferentes: ${formula.summary.differentRecords}`);
        
//         console.log(`\n🔍 Resultados por registro:`);
//         formula.results.forEach((result, idx) => {
//           const status = result.isEqual ? '✅' : '❌';
//           console.log(`  ${status} Registro ${idx + 1}: ${result.columnValue} ${result.isEqual ? '=' : '≠'} ${result.constantValue}`);
//         });
//       }
//     });
//     console.log('\n=== FIN RESULTADOS ===\n');
    
//     return response.data;
//   } catch (error) {
//     console.error('Error processing formula:', error);
//     throw error;
//   }
// };




export const processFormula = createAsyncThunk(
  "formulas/process",
  async ({ formulaData }) => {
    try {
      console.log('formulaData', formulaData)
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;
      const res = await apiBackend.post(
        `/formulas/process`,
        { formulaData },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

          // Console.log para mostrar los resultados de las fórmulas
    // console.log('=== RESULTADOS DE FÓRMULAS ===',res.data);
    // res.data.forEach((formula, index) => {
    //   console.log(`\n--- Fórmula ${index + 1} ---`);
    //   console.log(`Columna: ${formula.columnName}`);
    //   console.log(`Fórmula: ${formula.formulaString}`);
      
    //   if (formula.error) {
    //     console.log(`❌ Error: ${formula.error}`);
    //   } else {
    //     console.log(`Tabla: ${formula.tableName}`);
    //     console.log(`Constante: ${formula.constantName} = ${formula.constantValue}`);
    //     console.log(`\n📊 Resumen:`);
    //     console.log(`  Total registros: ${formula.summary.totalRecords}`);
    //     console.log(`  Iguales: ${formula.summary.equalRecords}`);
    //     console.log(`  Diferentes: ${formula.summary.differentRecords}`);
        
    //     console.log(`\n🔍 Resultados por registro:`);
    //     formula.results.forEach((result, idx) => {
    //       const status = result.isEqual ? '✅' : '❌';
    //       console.log(`  ${status} Registro ${idx + 1}: ${result.columnValue} ${result.isEqual ? '=' : '≠'} ${result.constantValue}`);
    //     });
    //   }
    // });
    // console.log('\n=== FIN RESULTADOS ===\n');
console.log('res.data', res.data.data)
      // Procesar y emparejar resultados con los datos originales
      const processedData = res.data.data.map(formula => {
        if (formula.error) {
          return formula;
        }

        // Crear un mapa de resultados por _id para facilitar el emparejamiento
        const resultsMap = {};
        formula.results.forEach(result => {
          resultsMap[result._id] = result.isEqual;
        });

        return {
          ...formula,
          resultsMap // Mapa de resultados para emparejamiento fácil
        };
      });

      return processedData;
    } catch (error) {
      console.error("Error creating client:", error);
      if (error.response.status === 501) logout();
    }
  }
);


export const getFormulaColumns = (columns) => {
  return columns.filter(column => column.type === 'formula');
};

export const extractFormulaData = (columns, data) => {
  const formulaColumns = getFormulaColumns(columns);
  
  return formulaColumns.map(column => ({
    columnId: column.id || column.key,
    columnName: column.name || column.title,
    formulaString: column.formulaData?.formulaString || '',
    tableData: data
  }));
};

// Función para emparejar resultados de fórmulas con datos originales
export const mergeFormulaResults = (originalData, formulaResults) => {
  if (!formulaResults || formulaResults.length === 0) {
    return originalData;
  }

  return originalData.map(record => {
    const updatedRecord = { ...record };
    
    formulaResults.forEach(formula => {
      if (formula.error || !formula.resultsMap) {
        return;
      }
      
      // Buscar el resultado para este registro usando el _id
      const result = formula.resultsMap[record._id || record.id];
      
      if (result !== undefined) {
        // Agregar el resultado de la fórmula al campo correspondiente
        updatedRecord[formula.columnId] = result;
      }
    });
    
    return updatedRecord;
  });
};

// Función de prueba para probar el sistema de fórmulas
export const testFormulaSystem = async () => {
  // Datos de ejemplo para probar
  const testData = [
    { id: 1, "valor pi de usuario": 3.141592653589793 },
    { id: 2, "valor pi de usuario": 3.14 },
    { id: 3, "valor pi de usuario": 3.141592653589793 },
    { id: 4, "valor pi de usuario": 2.718281828459045 },
    { id: 5, "valor pi de usuario": 3.141592653589793 }
  ];

  const testFormulaData = [{
    columnId: 'test-column-1',
    columnName: 'Comparación con Pi',
    formulaString: '(probar formulas:valor pi de usuario)equalTo((Pi - π))',
    tableData: testData
  }];

  console.log('🧪 Probando sistema de fórmulas...');
  console.log('Datos de prueba:', testData);
  console.log('Fórmula de prueba:', testFormulaData[0].formulaString);
  
  try {
    const result = await processFormula(testFormulaData);
    return result;
  } catch (error) {
    console.error('Error en prueba:', error);
    throw error;
  }
};



export const validateFormulaBasic = createAsyncThunk(
  "formulas/validateFormulaBasic",
  async ({ variableData }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/formulas/validate-formula-basic`,
        { variableData },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.error("Error validating formula:", error);
      if (error.response.status === 501) logout();
      throw error;
    }
  }
);
