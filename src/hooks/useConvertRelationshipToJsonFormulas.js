export const useConvertRelationshipToJsonFormulas = (data, level = 1) => {
  console.log('data',data)
  if (!data) return { operands: [] };

  // Función auxiliar para detectar si un elemento es un operador lógico
  const isLogicalOperator = (item) => {
    if (!item) return false;
    return item.type === "logical" || 
           (item.name && ["and", "or", "not", "&&", "||", "!"].includes(item.name.toLowerCase())) ||
           (item.symbol && ["&&", "||", "!"].includes(item.symbol));
  };

  // Generador único de ID (mejor que Date.now() + Math.random())
  const generateId = () => `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  // Función para crear un operando basado en el tipo de datos
  const createOperand = (comparasionData) => {
    if (!comparasionData) return null;

    const baseId = comparasionData._id || generateId();

    switch (comparasionData.type) {
      case "variable":
        return {
          type: "column",
          tableId: comparasionData.table?._id || comparasionData.tableId || generateId(),
          columnName: comparasionData.variableName || comparasionData.name,
          tableAlias: comparasionData.tableName || comparasionData.table?.name,
          columnAlias: comparasionData.variableName || comparasionData.name,
          source: "local",
          _id: baseId
        };

      case "constant":
      case "value":
        const value = comparasionData.value !== undefined ? comparasionData.value : comparasionData.name;
        return {
          type: "constant",
          value: comparasionData.name || comparasionData.displayName,
          symbol: comparasionData.symbol || comparasionData.name,
          description: comparasionData.description || `${comparasionData.type === "constant" ? "Constante" : "Valor"}: ${comparasionData.name} = ${value}`,
          valueResolved: parseFloat(value) || 0,
          _id: baseId
        };

      case "logical":
      case "comparasion":
      case "action":
        return {
          type: "operator",
          operator: comparasionData.name || comparasionData.displayName,
          symbol: comparasionData.symbol || comparasionData.name,
          description: comparasionData.description || `Operador: ${comparasionData.name}`,
          _id: baseId
        };

      default:
        return {
          type: "unknown",
          value: comparasionData.name || comparasionData.displayName,
          description: `Elemento: ${comparasionData.name}`,
          _id: baseId
        };
    }
  };

  // Procesa children recursivamente y devuelve un array de operandos
  const processChildren = (children) => {
    if (!children || children.length === 0) return [];

    const operands = [];
    let currentOperator = null;

    for (const child of children) {
      if (isLogicalOperator(child)) {
        currentOperator = {
          type: "operator",
          operator: child.name || child.displayName,
          symbol: child.symbol || child.name,
          description: child.description || `Operador: ${child.name}`,
          _id: child._id || generateId()
        };
      } else {
        const childResult = useConvertRelationshipToJsonFormulas(child, level + 1);
        // childResult siempre es { operands: [...] }
        if (childResult.operands.length > 0) {
          // Tomamos el primer operando del resultado (asumimos que es uno solo)
          const operand = { ...childResult.operands[0] };
          if (currentOperator) {
            operand.operator = currentOperator;
            currentOperator = null;
          }
          operands.push(operand);
        }
      }
    }

    return operands;
  };

  // Caso 1: Tiene comparasionData y no tiene children → operando simple
  if (data.comparasionData && (!data.children || data.children.length === 0)) {
    console.log('data desde el otro', data)
    const operand = createOperand(data.comparasionData);
    
    if (operand) {
      // Asignar operator directamente en el operando principal si existe rightLogicalData o rightComparasionData
      let operatorToUse = null;
      if (data.rightLogicalData?.name) {
        operatorToUse = {
          type: "logical",
          operator: data.rightLogicalData.name,
          symbol: data.rightLogicalData.symbol || data.rightLogicalData.name,
          description: data.rightLogicalData.description || `Operador: ${data.rightLogicalData.name}`,
          _id: data.rightLogicalData._id || generateId()
        };
      } else if (data.rightComparasionData?.name) {
        operatorToUse = {
          type: "operator",
          operator: data.rightComparasionData.name,
          symbol: data.rightComparasionData.symbol || data.rightComparasionData.name,
          description: data.rightComparasionData.description || `Operador: ${data.rightComparasionData.name}`,
          _id: data.rightComparasionData._id || generateId()
        };
      }

      if (operatorToUse) {
        operand.operator = operatorToUse;
      }

      console.log('79899',operand)
      return { operands: [operand] };
    }
    
    return { operands: [] };
  }

  // Caso 2: Tiene children → operación compuesta
  if (data.children && data.children.length > 0) {
    const operands = [];

    // Si tiene comparasionData, es el operando raíz
    if (data.comparasionData) {
      console.log('000')
      const mainOperand = createOperand(data.comparasionData);
      if (mainOperand) {
        console.log('111')
        const nestedOperands = processChildren(data.children);
        if (nestedOperands.length > 0) {
          console.log('222')
          mainOperand.operands = nestedOperands;
        }

        // Asignar operador principal si existe
        let mainOperator = null;
        if (data.rightLogicalData?.name) {
          console.log('333')
          mainOperator = {
            type: "logical",
            operator: data.rightLogicalData.name,
            symbol: data.rightLogicalData.symbol || data.rightLogicalData.name,
            description: data.rightLogicalData.description || `Operador: ${data.rightLogicalData.name}`,
            _id: data.rightLogicalData._id || generateId()
          };
        } else if (data.rightComparasionData?.name) {
          console.log('444')
          mainOperator = {
            type: "operator",
            operator: data.rightComparasionData.name,
            symbol: data.rightComparasionData.symbol || data.rightComparasionData.name,
            description: data.rightComparasionData.description || `Operador: ${data.rightComparasionData.name}`,
            _id: data.rightComparasionData._id || generateId()
          };
        }

        if (mainOperator) {
          console.log('555')
          mainOperand.operator = mainOperator;
        }

        console.log('666')
        operands.push(mainOperand);
      }
    } else {
      // Sin comparasionData: procesar children directamente
      const processed = processChildren(data.children);
      console.log('777')
      operands.push(...processed);
    }

    // Ya no añadimos un operando separado para rightComparasionData aquí; el operador se asigna al mainOperand arriba
console.log('operandsajlksdljasdk',operands)
    return { operands };
  }

  // Caso fallback
  return { operands: [] };
};