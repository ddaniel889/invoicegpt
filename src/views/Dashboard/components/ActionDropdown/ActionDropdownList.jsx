import React, { useState, useEffect } from 'react';
import ActionDropdown from './ActionDropdown';
import styles from './ActionDropdownList.module.css';
import { ReactComponent as IconPlus } from "../../assets/addPlus.svg";
import DeleteButton from '../DeleteButton/DeleteButton';
import { FormulaJSONProvider } from '../CreateParameterPopup/DatabaseRelationship/RelationshipsFormulas/RelationshipsFormulas';

const ActionDropdownList = ({ 
  initialItems = [], 
  onItemsChange, 
  type = "blank", 
  options = [], 
  placeholder = "Seleccionar opción",
  showVariableModal = false,
  onVariableSelect,
  maxItems = 10
}) => {
  const ensureMinimumItems = (items) => {
    if (items.length === 0) {
      return [{
        id: `item-${Date.now()}-${Math.random()}`,
        selectedOption: '',
        selectedVariable: null,
        data: null
      }];
    }
    return items;
  };

  const [items, setItems] = useState(ensureMinimumItems(initialItems));

  useEffect(() => {
    const ensuredItems = ensureMinimumItems(initialItems);
    setItems(ensuredItems);
  }, []);

  const handleAddItem = () => {
    if (items.length >= maxItems) {
      console.warn(`No se pueden agregar más de ${maxItems} elementos`);
      return;
    }

    const newItem = {
      id: `item-${Date.now()}-${Math.random()}`,
      selectedOption: '',
      selectedVariable: null,
      data: null
    };

    const newItems = [...items, newItem];
    setItems(newItems);
    
    if (onItemsChange) {
      onItemsChange(newItems);
    }
  };

  const handleRemoveItem = (itemId) => {
    if (items.length <= 1) {
      console.warn('No se puede eliminar el último elemento');
      return;
    }

    const newItems = items.filter(item => item.id !== itemId);
    const ensuredItems = ensureMinimumItems(newItems);
    setItems(ensuredItems);
    
    if (onItemsChange) {
      onItemsChange(ensuredItems);
    }
  };

  const handleItemChange = (itemId, newValue) => {
    const newItems = items.map(item => 
      item.id === itemId 
        ? { ...item, selectedOption: newValue, data: newValue }
        : item
    );
    setItems(newItems);
    if (onItemsChange) {
      onItemsChange(newItems);
    }
  };

  const handleVariableSelect = (itemId, type, variableData) => {
    const newItems = items.map(item => 
      item.id === itemId 
        ? { 
            ...item, 
            selectedVariable: variableData,
            selectedOption: variableData.tableName && variableData.variableName 
              ? `${variableData.tableName}/${variableData.variableName}` 
              : variableData.tableName || '',
            data: variableData
          }
        : item
    );
    setItems(newItems);
    
    if (onItemsChange) {
      onItemsChange(newItems);
    }

    if (onVariableSelect) {
      onVariableSelect(itemId, type, variableData);
    }
  };

  return (
    <div className={styles.actionDropdownListContainer}>
      {items.map((item, index) => (
        <div key={item.id} className={styles.actionDropdownItem}>
          <div className={styles.actionDropdownWrapper}>
          <FormulaJSONProvider>
            <ActionDropdown
              type={type}
              options={options}
              placeholder={placeholder}
              data={item.data}
              initialVariable={item.selectedVariable}
              handleOptionChange={(value) => handleItemChange(item.id, value)}
              showVariableModal={showVariableModal}
              onVariableSelect={(type, variableData) => handleVariableSelect(item.id, type, variableData)}
              />
              </FormulaJSONProvider>
          </div>
          
          <div className={styles.actionButtons}>
            <button
              className={styles.addButton}
              onClick={handleAddItem}
              disabled={items.length >= maxItems}
              title={items.length >= maxItems ? `Máximo ${maxItems} elementos` : 'Agregar elemento'}
            >
           <IconPlus/>
            </button>
            
            {items.length > 1 && (
                 <DeleteButton
                 action={() =>  handleRemoveItem(item.id)}
                 customStyleAssetLine={{
                   height: "20px",
                   minWidth: "20px",
                   maxWidth:"20px",
                 }}
                 />
             
            )}
          </div>
        </div>
      ))}
      
      
    </div>
  );
};

export default ActionDropdownList;
