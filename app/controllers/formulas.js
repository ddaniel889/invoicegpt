const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils");

const constants = [
  {
    title: "Pi - π",
    value: "3.141592653589793",
  },
  {
    title: " Tau (2π) - τ ",
    value: "6.283185307179586",
  },
  {
    title: "Número de Euler - e",
    value: "2.718281828459045",
  },
  {
    title: "Proporción áurea - φ",
    value: "1.618033988749895",
  },
  {
    title: "Raíz de 2 - φ",
    value: "1.4142135623730951",
  },
  {
    title: "Número de Neper - ln 2",
    value: "0.6931471805599453",
  },
  {
    title: "Número de Neper - ln 10",
    value: "2.302585092994046",
  },
  {
    title: "Logarítmo - log₁₀ e",
    value: "0.4342944819032518",
  },
  {
    title: "Velocidad de la luz en el vacío  - c",
    value: "299,792,458 m/s",
  },
  {
    title: "Constante de Planck - h",
    value: "6.62607015e-34 J·s",
  },
  {
    title: "Constante de Planck reducida - h",
    value: "1.054571817e-34 J·s",
  },
  {
    title: "Carga elemental - e",
    value: "1.602176634e-19 C",
  },
  {
    title: "Constante de Boltzmann - k_B",
    value: "1.380649e-23 J/K ",
  },
  {
    title: "Constante de Avogadro - N_A",
    value: "6.02214076e23 mol⁻¹ ",
  },
  {
    title: "Constante de los gases - R",
    value: "8.314462618 J/(mol·K)",
  },
  {
    title: "Constante gravitatoria - G",
    value: "6.67430e-11 m³/(kg·s²)",
  },
  {
    title: "Gravedad estándar - g₀",
    value: "9.80665 m/s²",
  },
  {
    title: "Permitividad del vacío - ε₀",
    value: "≈ 8.8541878128e-12 F/m",
  },
  {
    title: "Permeabilidad del vacío - μ₀",
    value: "≈ 1.25663706212e-6 N/A²",
  },
  {
    title: "Constante de Coulomb - k_e",
    value: "8.9875517923e9 N·m²/C²",
  },
  {
    title: "Impedancia del vacío - Z₀",
    value: "376.730313668 Ω",
  },
  {
    title: "Constante de Stefan–Boltzmann - σ",
    value: "5.670374419e-8 W·m⁻²·K⁻⁴",
  },
  {
    title: "Desplazamiento de Wien - b",
    value: "2.897771955e-3 m·K",
  },
  {
    title: "Constante de Rydberg - R∞",
    value: "1.0973731568160e7 m⁻¹",
  },
  {
    title: "Constante de Faraday - F",
    value: "96485.33212 C/mol",
  },
  {
    title: "Constante de masa atómica - m_u",
    value: "1.66053906660e-27 kg",
  },
  {
    title: "Masa del electrón - m_e",
    value: "9.1093837015e-31 kg",
  },
  {
    title: "Masa del protón - m_p",
    value: "1.67262192369e-27 kg",
  },
  {
    title: "Masa del neutrón - m_n",
    value: "1.67492749804e-27 kg",
  },
  {
    title: "Masa del neutrón - m_n",
    value: "1.67492749804e-27 kg",
  },
  {
    title: "Radio de Bohr - a₀",
    value: "5.29177210903e-11 m",
  },
  {
    title: "Magnetón de Bohr - μ_B",
    value: "9.2740100783e-24 J/T",
  },
];

// Función para parsear la fórmula y extraer tabla, columna y constante
const parseFormula = (formulaString) => {
  try {
    // Buscar el patrón: (tabla:columna)equalTo((constante))
    const match = formulaString.match(/\(([^:)]+):([^)]+)\)equalTo\(\(([^)]+)\)\)/);
    
    if (!match) {
      throw new Error('Formato de fórmula no válido');
    }

    const [, tableName, columnName, constantName] = match;
    
    return {
      tableName: tableName.trim(),
      columnName: columnName.trim(),
      constantName: constantName.trim()
    };
  } catch (error) {
    console.error('Error parseando fórmula:', error);
    return null;
  }
};

// Función para encontrar una constante por nombre
const findConstant = (constantName) => {
  return constants.find(constant => 
    constant.title.toLowerCase().includes(constantName.toLowerCase()) ||
    constantName.toLowerCase().includes(constant.title.toLowerCase())
  );
};

// Función para procesar una fórmula y comparar valores
const processFormulaComparison = (formulaString, tableData) => {
  const parsed = parseFormula(formulaString);
  
  if (!parsed) {
    return {
      error: 'No se pudo parsear la fórmula',
      results: []
    };
  }

  const { tableName, columnName, constantName } = parsed;
  const constant = findConstant(constantName);
  
  if (!constant) {
    return {
      error: `Constante '${constantName}' no encontrada`,
      results: []
    };
  }

  // Procesar cada registro de la tabla
  const results = tableData.map((record, index) => {
    const columnValue = record[columnName];
    const constantValue = parseFloat(constant.value.replace(/,/g, ''));
    const recordValue = parseFloat(columnValue);
    
    // Comparar si los valores son iguales (con tolerancia para números decimales)
    const isEqual = !isNaN(recordValue) && !isNaN(constantValue) && 
                   Math.abs(recordValue - constantValue) < 0.000001;
    
    return {
      recordId: record.id || index,
      _id: record._id || record.id || index,
      isEqual: isEqual
    };
  });

  return {
    tableName,
    columnName,
    results: results
  };
};

const processFormula = async (req, res) => {
  try {
    const { formulaData } = req.body;
    console.log('formulaData', formulaData)
    // Validar que se reciba formulaData
    if (!formulaData) {
      return res.status(400).json({
        success: false,
        message: 'formulaData es requerido'
      });
    }

    // Validar que formulaData sea un array
    if (!Array.isArray(formulaData)) {
      return res.status(400).json({
        success: false,
        message: 'formulaData debe ser un array'
      });
    }

    // Procesar cada fórmula
    const processedFormulas = formulaData.map(formula => {
      const { columnId, columnName, formulaString, tableData } = formula;
      
      // Validar campos requeridos
      if (!columnId || !formulaString) {
        return {
          columnId,
          columnName,
          error: 'columnId y formulaString son requeridos'
        };
      }

      // Procesar la fórmula
      const formulaResult = processFormulaComparison(formulaString, tableData);
      
      return {
        columnId,
        columnName,
        formulaString,
        ...formulaResult
      };
    });

    res.json({
      success: true,
      message: 'Fórmulas procesadas correctamente',
      data: processedFormulas
    });

  } catch (error) {
    console.error('Error en processFormula:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};


// Función para parsear la fórmula y extraer todas las variables
const parseFormulaVariables = (formulaString) => {
  const variables = [];
  const tableVariables = [];
  const globalVariables = [];
  
  // Regex para encontrar variables entre paréntesis
  const variableRegex = /\(([^)]+)\)/g;
  let match;
  
  while ((match = variableRegex.exec(formulaString)) !== null) {
    const variable = match[1].trim();
    variables.push(variable);
    
    // Determinar si es variable de tabla (contiene :) o variable global
    if (variable.includes(':')) {
      tableVariables.push(variable);
    } else {
      globalVariables.push(variable);
    }
  }
  
  return {
    allVariables: variables,
    tableVariables,
    globalVariables
  };
};

// Función para validar variables de tabla
const validateTableVariables = async (tableVariables, selectedWorkspace) => {
  const errors = [];
  const warnings = [];
  
  try {
    // Conectar a la base de datos de tablas
    const dbTables = await connectDB(`db_${selectedWorkspace}_table`);
    
    // Obtener todos los _id de las tablas
    const tablesResult = await dbTables.find({ selector: {}, fields: ['_id'] });
    const tableIds = (tablesResult?.docs || []).map(doc => doc._id).filter(Boolean);
    
    // Para cada variable de tabla, validar
    for (const tableVar of tableVariables) {
      const [tableName, columnName] = tableVar.split(':');
      console.log('tableName',tableName)
      if (!tableName || !columnName) {
        errors.push(`Variable de tabla mal formateada: ${tableVar}`);
        continue;
      }
      
      // Buscar tablas con el mismo nombre
      const tablesWithSameName = [];
      
      for (const tableId of tableIds) {
        try {
          const dbTableData = await connectDB(`db_${selectedWorkspace}_table_${tableId}`);
          const mainDocsQuery = await dbTableData.find({ selector: { main: true } });
          const mainDocs = mainDocsQuery.docs || [];
          
          for (const mainDoc of mainDocs) {
            if (mainDoc.name === tableName) {
              console.log('mainDoc',mainDoc)
              tablesWithSameName.push({
                tableId,
                tableName: mainDoc.name,
                mainDoc
              });
            }
          }
        } catch (e) {
          console.warn(`Error accediendo a tabla ${tableId}:`, e?.message || e);
        }
      }
      
      // Verificar si hay múltiples tablas con el mismo nombre
      if (tablesWithSameName.length > 1) {
        warnings.push(`Múltiples tablas encontradas con el nombre "${tableName}": ${tablesWithSameName.map(t => t.tableId).join(', ')}`);
      } else if (tablesWithSameName.length === 0) {
        errors.push(`No se encontró ninguna tabla con el nombre "${tableName}"`);
      } else {
        // Verificar si la columna existe en la tabla
        const table = tablesWithSameName[0];
        const headers = table.mainDoc.headers || [];
        const columnExists = headers.some(header => 
          header.key === columnName || 
          header.label === columnName || 
          header.title === columnName
        );
        
        if (!columnExists) {
          errors.push(`La columna "${columnName}" no existe en la tabla "${tableName}"`);
        }
      }
    }
    
    return { errors, warnings };
  } catch (error) {
    console.error('Error validando variables de tabla:', error);
    return { 
      errors: [`Error validando variables de tabla: ${error.message}`], 
      warnings: [] 
    };
  }
};

// Función para validar variables globales
const validateGlobalVariables = async (globalVariables, selectedWorkspace) => {
  const errors = [];
  const warnings = [];
  
  try {
    // Conectar a la base de datos de variables
    const dbVariables = await connectDB(`db_${selectedWorkspace}_variables`);
    
    for (const globalVar of globalVariables) {
      // Buscar en variables globales
      const globalVarsQuery = await dbVariables.find({
        selector: {
          category: "global",
          title: globalVar
        }
      });
      
      const globalVars = globalVarsQuery.docs || [];
      
      if (globalVars.length > 1) {
        warnings.push(`Múltiples variables globales encontradas con el título "${globalVar}"`);
      } else if (globalVars.length === 0) {
        // Buscar en constantes
        const constant = findConstant(globalVar);
        if (!constant) {
          errors.push(`Variable global "${globalVar}" no encontrada en variables ni en constantes`);
        }
      }
    }
    
    return { errors, warnings };
  } catch (error) {
    console.error('Error validando variables globales:', error);
    return { 
      errors: [`Error validando variables globales: ${error.message}`], 
      warnings: [] 
    };
  }
};

const validateFormulaBasic = async (req, res) => {
  try {
    const { variableData } = req.body;
    const user = req.user;
    const selectedWorkspace = user?.selectedWorkspace || 'defaultworkspace';
    
    console.log('Validando formula en modo basic:', variableData);
    
    if (variableData.type === 'formula' && variableData.modeRelationship === 'basic') {
      let formulaString = '';
      let relationshipType = '';
      
      // Determinar qué fórmula usar según el databaseRelationship
      switch (variableData.databaseRelationship) {
        case 'oneToOne':
          formulaString = variableData.oneToOneFormulaString || '';
          relationshipType = 'oneToOne';
          break;
        case 'oneToMany':
          formulaString = variableData.oneToManyFormulaString || '';
          relationshipType = 'oneToMany';
          break;
        case 'manyToMany':
          formulaString = variableData.manyToManyFormulaString || '';
          relationshipType = 'manyToMany';
          break;
        default:
          return res.status(400).json({
            success: false,
            error: "Tipo de relación de base de datos no válido"
          });
      }
      console.log('formulaString', formulaString)
      

      // Validar que la fórmula específica esté presente
      if (!formulaString || formulaString.trim() === '') {
        return res.status(400).json({
          success: false,
          error: `Se requiere una fórmula para la relación ${relationshipType} en modo básico`
        });
      }
      
      console.log(`Validando fórmula ${relationshipType}:`, formulaString);
      
      // Parsear variables de la fórmula
      const { allVariables, tableVariables, globalVariables } = parseFormulaVariables(formulaString);
      
      console.log('Variables encontradas:', {
        allVariables,
        tableVariables,
        globalVariables
      });
      
      // Validar variables de tabla
      const tableValidation = await validateTableVariables(tableVariables, selectedWorkspace);
      
      // Validar variables globales
      const globalValidation = await validateGlobalVariables(globalVariables, selectedWorkspace);
      
      // Combinar errores y advertencias
      const allErrors = [...tableValidation.errors, ...globalValidation.errors];
      const allWarnings = [...tableValidation.warnings, ...globalValidation.warnings];
      console.log('allErrors',allErrors)
      console.log('allWarnings',allWarnings)

      // Si hay errores, devolver error
      if (allErrors.length > 0) {
        return res.status(400).json({
          success: false,
          error: "Errores de validación encontrados",
          details: {
            errors: allErrors,
            warnings: allWarnings,
            variables: {
              all: allVariables,
              table: tableVariables,
              global: globalVariables
            }
          }
        });
      }
      
      // Si solo hay advertencias, devolver éxito con advertencias
      if (allWarnings.length > 0) {
        return res.status(200).json({
          success: true,
          message: `Validación de fórmula ${relationshipType} exitosa con advertencias`,
          warnings: allWarnings,
          formulaString: formulaString,
          relationshipType: relationshipType,
          variables: {
            all: allVariables,
            table: tableVariables,
            global: globalVariables
          }
        });
      }
      
      // Si no hay errores ni advertencias, devolver éxito
      return res.status(200).json({
        success: true,
        message: `Validación de fórmula ${relationshipType} exitosa`,
        formulaString: formulaString,
        relationshipType: relationshipType,
        variables: {
          all: allVariables,
          table: tableVariables,
          global: globalVariables
        }
      });
    }
    
    return res.status(200).json({
      success: true,
      message: "No se requiere validación especial"
    });
    
  } catch (error) {
    console.error("Error en validateFormulaBasic:", error);
    return res.status(500).json({ 
      success: false,
      error: "Error interno en la validación de fórmula" 
    });
  }
}


module.exports = {
  processFormula,
  validateFormulaBasic: catchedAsync(validateFormulaBasic)
};
