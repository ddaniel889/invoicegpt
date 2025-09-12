import React, { useState } from 'react';
import ActionDropdownList from './ActionDropdownList';

const ActionDropdownListExample = () => {
  const [dropdownItems, setDropdownItems] = useState([
    {
      id: 'example-1',
      selectedOption: 'Tabla1/campo1',
      selectedVariable: {
        type: 'contacts',
        name: 'Contacto Principal',
        tableName: 'Tabla1',
        variableName: 'campo1',
        _id: '64a1b2c3d4e5f6789',
        createdAt: '2023-07-01T10:30:00Z'
      },
      data: {
        type: 'contacts',
        name: 'Contacto Principal',
        tableName: 'Tabla1',
        variableName: 'campo1',
        _id: '64a1b2c3d4e5f6789',
        createdAt: '2023-07-01T10:30:00Z'
      }
    }
  ]);

  // Opciones de ejemplo para los dropdowns
  const options = [
    'Opción 1',
    'Opción 2', 
    'Opción 3',
    'Opción 4',
    'Opción 5'
  ];

  const handleItemsChange = (newItems) => {
    setDropdownItems(newItems);
    console.log('Items actualizados:', newItems);
  };

  const handleVariableSelect = (itemId, type, variableData) => {
    console.log('Variable seleccionada:', { itemId, type, variableData });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px' }}>
      <h2>Ejemplo de ActionDropdownList</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Dropdowns básicos:</h3>
        <ActionDropdownList
          initialItems={dropdownItems}
          onItemsChange={handleItemsChange}
          type="blank"
          options={options}
          placeholder="Seleccionar una opción"
          maxItems={5}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Con modal de variables (con datos iniciales):</h3>
        <ActionDropdownList
          initialItems={[
            {
              id: 'preloaded-1',
              selectedOption: 'Clientes/email',
              selectedVariable: {
                type: 'contacts',
                name: 'Email del Cliente',
                tableName: 'Clientes',
                variableName: 'email',
                _id: '64a1b2c3d4e5f6790',
                createdAt: '2023-07-02T14:20:00Z'
              },
              data: {
                type: 'contacts',
                name: 'Email del Cliente',
                tableName: 'Clientes',
                variableName: 'email',
                _id: '64a1b2c3d4e5f6790',
                createdAt: '2023-07-02T14:20:00Z'
              }
            }
          ]}
          onItemsChange={(items) => console.log('Variables:', items)}
          type="contacts"
          options={[]}
          placeholder="Seleccionar variable"
          showVariableModal={true}
          onVariableSelect={handleVariableSelect}
          maxItems={3}
        />
      </div>

      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <h4>Items actuales:</h4>
        <pre style={{ fontSize: '12px', overflow: 'auto' }}>
          {JSON.stringify(dropdownItems, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default ActionDropdownListExample;
