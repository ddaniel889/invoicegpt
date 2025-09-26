// Función para transformar la estructura del JSON moviendo operadores
// Ejemplo de uso:
// const originalJson = { "operands": [...] };
// const transformedJson = transformOperatorsToNestedStructure(originalJson);
export const transformOperatorsToNestedStructure = (jsonData) => {
  if (!jsonData || !jsonData.operands) return jsonData;

  const transformOperands = (operands) => {
    if (!Array.isArray(operands)) return operands;

    const result = [];
    let i = 0;

    while (i < operands.length) {
      const currentItem = operands[i];
      
      // Si el elemento actual es un operador, lo movemos al elemento anterior
      if (currentItem.type === "operator") {
        // Buscar el elemento anterior que no sea operador
        let prevIndex = result.length - 1;
        while (prevIndex >= 0 && result[prevIndex].type === "operator") {
          prevIndex--;
        }
        
        if (prevIndex >= 0) {
          // Agregar el operador al elemento anterior
          result[prevIndex].operator = {
            type: currentItem.type,
            operator: currentItem.operator,
            symbol: currentItem.symbol,
            description: currentItem.description,
            _id: currentItem._id
          };
        }
      } else {
        // Si no es un operador, procesar recursivamente sus operands
        const transformedItem = { ...currentItem };
        
        if (currentItem.operands && Array.isArray(currentItem.operands)) {
          transformedItem.operands = transformOperands(currentItem.operands);
        }
        
        result.push(transformedItem);
      }
      
      i++;
    }

    return result;
  };

  return {
    ...jsonData,
    operands: transformOperands(jsonData.operands)
  };
};

export const useConvertRelationshipToJsonFormulas = (data, level = 1) => {
  console.log('datajisfdsdf', data);
    if (!data) return null;

    // Función auxiliar para detectar si un elemento es un operador lógico
    const isLogicalOperator = (item) => {
      if (!item) return false;
      return item.type === "logical" || 
             (item.name && ["and", "or", "not", "&&", "||", "!"].includes(item.name.toLowerCase())) ||
             (item.symbol && ["&&", "||", "!"].includes(item.symbol));
    };

    const createOperand = (comparasionData) => {
      if (!comparasionData) return null;

      if (comparasionData.type === "variable") {
        return {
          type: "column",
          tableId: comparasionData.table?._id || comparasionData.tableId || `table_${Date.now()}`,
          columnName: comparasionData.variableName || comparasionData.name,
          tableAlias: comparasionData.tableName || comparasionData.table?.name,
          columnAlias: comparasionData.variableName || comparasionData.name,
          source: "local",
          _id: comparasionData._id || `item-${Date.now()}-${Math.random()}`
        };
      } else if (comparasionData.type === "constant") {
        return {
          type: "constant",
          value: comparasionData.name || comparasionData.displayName,
          symbol: comparasionData.symbol || comparasionData.name,
          description: comparasionData.description || `Constante: ${comparasionData.name}`,
          valueResolved: parseFloat(comparasionData.value) || 0,
          _id: comparasionData._id || `item-${Date.now()}-${Math.random()}`
        };
      } else if (comparasionData.type === "value") {
        return {
          type: "constant",
          value: comparasionData.name || comparasionData.displayName,
          symbol: comparasionData.symbol || comparasionData.name,
          description: comparasionData.description || `Valor: ${comparasionData.name}`,
          valueResolved: parseFloat(comparasionData.value) || 0,
          _id: comparasionData._id || `item-${Date.now()}-${Math.random()}`
        };
      } else if (comparasionData.type === "logical") {
        return {
          type: "logical",
          operator: comparasionData.name || comparasionData.displayName,
          symbol: comparasionData.symbol || comparasionData.name,
          description: comparasionData.description || `Operador lógico: ${comparasionData.name}`,
          _id: comparasionData._id || `item-${Date.now()}-${Math.random()}`
        };
      } else if (comparasionData.type === "comparasion" || comparasionData.type === "action") {
        return {
          type: "operator",
          operator: comparasionData.name || comparasionData.displayName,
          symbol: comparasionData.symbol || comparasionData.name,
          description: comparasionData.description || `Operador: ${comparasionData.name}`,
          _id: comparasionData._id || `item-${Date.now()}-${Math.random()}`
        };
      } else {
        return {
          type: "unknown",
          value: comparasionData.name || comparasionData.displayName,
          description: `Elemento: ${comparasionData.name}`,
          _id: comparasionData._id || `item-${Date.now()}-${Math.random()}`
        };
      }
    };

    // Si es un elemento simple (solo tiene comparasionData y no tiene children)
    if (data.comparasionData && (!data.children || data.children.length === 0)) {
      return createOperand(data.comparasionData);
    }

    // Si tiene children, es una operación compleja
    if (data.children && data.children.length > 0) {
      const operands = [];
      let operator = "and"; // Operador por defecto

      // Determinar el operador basado en los datos disponibles
      if (data.rightLogicalData?.name) {
        operator = data.rightLogicalData.name;
      } else if (data.rightComparasionData?.name) {
        operator = data.rightComparasionData.name;
      } else if (data.comparasionData?.name) {
        operator = data.comparasionData.name;
      }

      // Buscar operadores lógicos en los children
      data.children.forEach((child) => {
        if (isLogicalOperator(child)) {
          operator = child.name || child.displayName || child.symbol;
        }
      });

      // Si tiene comparasionData Y children, el comparasionData es el operando principal
      // y los children son operaciones anidadas
      if (data.comparasionData) {
        const mainOperand = createOperand(data.comparasionData);
        if (mainOperand) {
          // Si el operando principal tiene children, procesarlos recursivamente
          if (data.children && data.children.length > 0) {
            const nestedOperands = [];
            let nestedOperator = null;
            
            data.children.forEach((child) => {
              if (isLogicalOperator(child)) {
                nestedOperator = child.name || child.displayName || child.symbol;
              } else {
                const childResult = useConvertRelationshipToJsonFormulas(child, level + 1);
                if (childResult) {
                  nestedOperands.push(childResult);
                }
              }
            });
            
            // Crear una estructura anidada con operador
            mainOperand.operands = nestedOperands;
            if (nestedOperator) {
              mainOperand.operator = {
                type: "operator",
                operator: nestedOperator,
                symbol: nestedOperator,
                description: `Operador: ${nestedOperator}`,
                _id: `operator-${Date.now()}-${Math.random()}`
              };
            }
          }
          operands.push(mainOperand);
        }
      } else {
        // Si no tiene comparasionData pero tiene children, procesar los children directamente
        let currentOperator = null;
        data.children.forEach((child) => {
          // Si es un operador lógico, lo guardamos para el siguiente operando
          if (isLogicalOperator(child)) {
            currentOperator = child.name || child.displayName || child.symbol;
          } else {
            const childResult = useConvertRelationshipToJsonFormulas(child, level + 1);
            if (childResult) {
              // Agregar operador al childResult si existe
              if (currentOperator && currentOperator !== "and") {
                childResult.operator = currentOperator;
              }
              operands.push(childResult);
              currentOperator = null; // Reset para el siguiente operando
            }
          }
        });
      }

      // Agregar operadores adicionales si existen
      if (data.rightComparasionData) {
        const rightOperand = createOperand(data.rightComparasionData);
        if (rightOperand) {
          // Solo agregar operador si no es ya un operador
          if (rightOperand.type !== "operator" && operator && operator !== "and") {
            rightOperand.operator = {
              type: "operator",
              operator: operator,
              symbol: operator,
              description: `Operador: ${operator}`,
              _id: `operator-${Date.now()}-${Math.random()}`
            };
          }
          operands.push(rightOperand);
        }
      }

      if (data.rightLogicalData) {
        const logicalOperand = createOperand(data.rightLogicalData);
        if (logicalOperand) {
          // Solo agregar operador si no es ya un operador
          if (logicalOperand.type !== "operator" && operator && operator !== "and") {
            logicalOperand.operator = {
              type: "operator",
              operator: operator,
              symbol: operator,
              description: `Operador: ${operator}`,
              _id: `operator-${Date.now()}-${Math.random()}`
            };
          }
          operands.push(logicalOperand);
        }
      }

      // Si solo hay un operando y no es una operación compleja, devolverlo directamente
      if (operands.length === 1 && !operands[0].operator) {
        return operands[0];
      }

      // Agregar operador principal al último operando si existe
      if (operands.length > 0 && operator && operator !== "and") {
        const lastOperand = operands[operands.length - 1];
        // Solo agregar operador si no es ya un operador y no tiene operador
        if (lastOperand.type !== "operator" && !lastOperand.operator) {
          lastOperand.operator = {
            type: "operator",
            operator: operator,
            symbol: operator,
            description: `Operador: ${operator}`,
            _id: `operator-${Date.now()}-${Math.random()}`
          };
        }
      }

      // Crear estructura mejorada con operador claro
      return {
        operands: operands
      };
    }

    // Si solo tiene comparasionData pero no children, es un operando simple
    if (data.comparasionData) {
      return createOperand(data.comparasionData);
    }

    return null;
  };