import { useState } from 'react';
import styles from './checklist.module.css';

const Checklist = ({ 
  title = "Lista de Verificación",
  initialItems = [],
  prompts = [
    "Agregar nueva tarea...",
    "¿Qué necesitas verificar?",
    "Siguiente elemento...",
    "Añadir otro punto...",
    "¿Algo más por revisar?"
  ],
  onItemsChange = () => {}
}) => {
  const [items, setItems] = useState(initialItems.length > 0 ? initialItems : [
    { id: Date.now(), text: '', completed: false, isEditing: true }
  ]);
  const [promptIndex, setPromptIndex] = useState(0);

  const addNewItem = () => {
    const newItem = {
      id: Date.now(),
      text: '',
      completed: false,
      isEditing: true
    };
    const updatedItems = [...items, newItem];
    setItems(updatedItems);
    setPromptIndex((prevIndex) => (prevIndex + 1) % prompts.length);
    onItemsChange(updatedItems);
  };

  const updateItem = (id, text) => {
    const updatedItems = items.map(item =>
      item.id === id ? { ...item, text, isEditing: false } : item
    );
    setItems(updatedItems);
    onItemsChange(updatedItems);
  };

  const toggleComplete = (id) => {
    const updatedItems = items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setItems(updatedItems);
    onItemsChange(updatedItems);
  };

  const removeItem = (id) => {
    const updatedItems = items.filter(item => item.id !== id);
    setItems(updatedItems);
    onItemsChange(updatedItems);
  };

  const startEditing = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, isEditing: true } : item
    ));
  };

  const handleKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      const item = items.find(i => i.id === id);
      if (item && item.text.trim()) {
        updateItem(id, item.text.trim());
      }
    }
  };

  const handleTextChange = (id, text) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, text } : item
    ));
  };

  const getCurrentPrompt = () => {
    return prompts[promptIndex] || prompts[0];
  };

  return (
    <div className={styles.checklist}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.progress}>
          {items.filter(item => item.completed).length} / {items.length}
        </div>
      </div>

      <div className={styles.items}>
        {items.map((item) => (
          <div key={item.id} className={`${styles.item} ${item.completed ? styles.completed : ''}`}>
            <div className={styles.checkbox}>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleComplete(item.id)}
                className={styles.checkboxInput}
              />
              <span className={styles.checkmark}></span>
            </div>

            <div className={styles.content}>
              {item.isEditing ? (
                <input
                  type="text"
                  value={item.text}
                  onChange={(e) => handleTextChange(item.id, e.target.value)}
                  onBlur={() => {
                    if (item.text.trim()) {
                      updateItem(item.id, item.text.trim());
                    } else {
                      removeItem(item.id);
                    }
                  }}
                  onKeyPress={(e) => handleKeyPress(e, item.id)}
                  placeholder={getCurrentPrompt()}
                  className={styles.input}
                  autoFocus
                />
              ) : (
                <span
                  className={styles.text}
                  onClick={() => startEditing(item.id)}
                >
                  {item.text}
                </span>
              )}
            </div>

            <button
              className={styles.removeBtn}
              onClick={() => removeItem(item.id)}
              title="Eliminar elemento"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <button
        className={styles.addBtn}
        onClick={addNewItem}
      >
        + Agregar elemento
      </button>

      <div className={styles.summary}>
        <div className={styles.stats}>
          <span>Total: {items.length}</span>
          <span>Completados: {items.filter(item => item.completed).length}</span>
          <span>Pendientes: {items.filter(item => !item.completed).length}</span>
        </div>
      </div>
    </div>
  );
};

export default Checklist;