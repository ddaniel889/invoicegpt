// Ejemplo de uso del hook useConvertRelationshipToJsonFormulas
// Este archivo muestra cómo se transforman los datos de entrada en la estructura JSON deseada

import { useConvertRelationshipToJsonFormulas } from './useConvertRelationshipToJsonFormulas';

// Ejemplo de datos de entrada que recibe el hook desde RelationshipsFormulas
const exampleInputData = {
  id: "main-relationship",
  level: 1,
  selectedOption: "formulapiiii",
  comparasionData: {
    type: "variable",
    name: "formulapiiii",
    variableName: "formulapiiii",
    tableName: "probar formulas",
    table: {
      _id: "f4f6bc47-0c29-43ea-8bfc-f8e835070e14",
      name: "probar formulas"
    },
    _id: "item-1758686431360-0.6979602756894461"
  },
  rightComparasionData: {
    type: "comparasion",
    name: "exactlyEqual",
    symbol: "exactlyEqual",
    description: "equalToValue",
    _id: "item-1758686431362-0.43104681847464843"
  },
  children: [
    {
      id: "child-1",
      level: 2,
      comparasionData: {
        type: "variable",
        name: "tablesSelected",
        variableName: "tablesSelected",
        tableName: "aloha",
        table: {
          _id: "d16f0d08-433d-473a-a09a-981f22872a1b",
          name: "aloha"
        },
        _id: "item-1758686431361-0.5403052137374244"
      },
      children: [
        {
          id: "child-1-1",
          level: 3,
          comparasionData: {
            type: "constant",
            name: "Constante de Stefan–Boltzmann - σ",
            symbol: "Constante de Stefan–Boltzmann - σ",
            description: "Constante: Constante de Stefan–Boltzmann - σ = 5.670374419e-8 W·m⁻²·K⁻⁴",
            value: "5.670374419e-8",
            _id: "item-1758686431361-0.8952456553565392"
          },
          rightComparasionData: {
            type: "comparasion",
            name: "equalTo",
            symbol: "equalTo",
            description: "equalToValue",
            _id: "item-1758686431361-0.1357009772961808"
          }
        }
      ]
    },
    {
      id: "child-2",
      level: 2,
      comparasionData: {
        type: "variable",
        name: "dni",
        variableName: "dni",
        tableName: "aloha",
        table: {
          _id: "d16f0d08-433d-473a-a09a-981f22872a1b",
          name: "aloha"
        },
        _id: "item-1758686431361-0.8384140809970457"
      },
      children: [
        {
          id: "child-2-1",
          level: 3,
          comparasionData: {
            type: "variable",
            name: "name",
            variableName: "name",
            tableName: "aloha",
            table: {
              _id: "d16f0d08-433d-473a-a09a-981f22872a1b",
              name: "aloha"
            },
            _id: "item-1758686431361-0.7195965406281324"
          }
        },
        {
          id: "child-2-2",
          level: 3,
          comparasionData: {
            type: "variable",
            name: "Texto",
            variableName: "Texto",
            tableName: "probar formulas",
            table: {
              _id: "f4f6bc47-0c29-43ea-8bfc-f8e835070e14",
              name: "probar formulas"
            },
            _id: "item-1758686431361-0.5780855405181039"
          },
          rightComparasionData: {
            type: "comparasion",
            name: "isTomorrow",
            symbol: "isTomorrow",
            description: "comparisonWithTomorrow",
            _id: "item-1758686431362-0.49705844810291555"
          },
          children: [
            {
              id: "child-2-2-1",
              level: 4,
              comparasionData: {
                type: "constant",
                name: "Carga elemental - e",
                symbol: "Carga elemental - e",
                description: "Constante: Carga elemental - e = 1.602176634e-19 C",
                value: "1.602176634e-19",
                _id: "item-1758686431362-0.584547727570551"
              }
            }
          ]
        }
      ]
    }
  ]
};

// Función para demostrar el uso del hook
export const demonstrateHookUsage = () => {
  console.log('=== DATOS DE ENTRADA ===');
  console.log(JSON.stringify(exampleInputData, null, 2));
  
  console.log('\n=== RESULTADO DEL HOOK ===');
  const result = useConvertRelationshipToJsonFormulas(exampleInputData);
  console.log(JSON.stringify(result, null, 2));
  
  return result;
};

// Estructura JSON esperada (basada en el ejemplo proporcionado)
export const expectedJSONStructure = {
  "operands": [
    {
      "type": "column",
      "tableId": "f4f6bc47-0c29-43ea-8bfc-f8e835070e14",
      "columnName": "formulapiiii",
      "tableAlias": "probar formulas",
      "columnAlias": "formulapiiii",
      "source": "local",
      "_id": "item-1758686431360-0.6979602756894461",
      "operator": {
        "type": "operator",
        "operator": "exactlyEqual",
        "symbol": "exactlyEqual",
        "description": "equalToValue",
        "_id": "item-1758686431362-0.43104681847464843"
      },
      "operands": [
        {
          "operands": [
            {
              "type": "column",
              "tableId": "d16f0d08-433d-473a-a09a-981f22872a1b",
              "columnName": "tablesSelected",
              "tableAlias": "aloha",
              "columnAlias": "tablesSelected",
              "source": "local",
              "_id": "item-1758686431361-0.5403052137374244",
              "operands": [
                {
                  "type": "constant",
                  "value": "Constante de Stefan–Boltzmann - σ",
                  "symbol": "Constante de Stefan–Boltzmann - σ",
                  "description": "Constante: Constante de Stefan–Boltzmann - σ = 5.670374419e-8 W·m⁻²·K⁻⁴",
                  "valueResolved": 5.670374419e-8,
                  "_id": "item-1758686431361-0.8952456553565392",
                  "operator": {
                    "type": "operator",
                    "operator": "equalTo",
                    "symbol": "equalTo",
                    "description": "equalToValue",
                    "_id": "item-1758686431361-0.1357009772961808"
                  }
                }
              ]
            }
          ]
        },
        {
          "operands": [
            {
              "type": "column",
              "tableId": "d16f0d08-433d-473a-a09a-981f22872a1b",
              "columnName": "dni",
              "tableAlias": "aloha",
              "columnAlias": "dni",
              "source": "local",
              "_id": "item-1758686431361-0.8384140809970457",
              "operands": [
                {
                  "type": "column",
                  "tableId": "d16f0d08-433d-473a-a09a-981f22872a1b",
                  "columnName": "name",
                  "tableAlias": "aloha",
                  "columnAlias": "name",
                  "source": "local",
                  "_id": "item-1758686431361-0.7195965406281324"
                },
                {
                  "operands": [
                    {
                      "type": "column",
                      "tableId": "f4f6bc47-0c29-43ea-8bfc-f8e835070e14",
                      "columnName": "Texto",
                      "tableAlias": "probar formulas",
                      "columnAlias": "Texto",
                      "source": "local",
                      "_id": "item-1758686431361-0.5780855405181039",
                      "operator": {
                        "type": "operator",
                        "operator": "isTomorrow",
                        "symbol": "isTomorrow",
                        "description": "comparisonWithTomorrow",
                        "_id": "item-1758686431362-0.49705844810291555"
                      },
                      "operands": [
                        {
                          "type": "constant",
                          "value": "Carga elemental - e",
                          "symbol": "Carga elemental - e",
                          "description": "Constante: Carga elemental - e = 1.602176634e-19 C",
                          "valueResolved": 1.602176634e-19,
                          "_id": "item-1758686431362-0.584547727570551"
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

// Tipos de datos soportados
export const supportedDataTypes = {
  variable: {
    description: "Variables de base de datos (columnas de tablas)",
    structure: {
      type: "column",
      tableId: "string",
      columnName: "string",
      tableAlias: "string",
      columnAlias: "string",
      source: "local",
      _id: "string"
    }
  },
  constant: {
    description: "Constantes matemáticas o físicas",
    structure: {
      type: "constant",
      value: "string",
      symbol: "string",
      description: "string",
      valueResolved: "number",
      _id: "string"
    }
  },
  value: {
    description: "Valores numéricos o de texto",
    structure: {
      type: "constant",
      value: "string",
      symbol: "string",
      description: "string",
      valueResolved: "number",
      _id: "string"
    }
  },
  logical: {
    description: "Operadores lógicos (AND, OR, NOT)",
    structure: {
      type: "operator",
      operator: "string",
      symbol: "string",
      description: "string",
      _id: "string"
    }
  },
  comparison: {
    description: "Operadores de comparación (=, !=, >, <, etc.)",
    structure: {
      type: "operator",
      operator: "string",
      symbol: "string",
      description: "string",
      _id: "string"
    }
  }
};
