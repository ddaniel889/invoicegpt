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

module.exports = {
  processFormula
};
