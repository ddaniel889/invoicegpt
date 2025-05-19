import React, { useState } from 'react';
import styles from './ItemNavigation.module.css'; // Asegúrate de tener este archivo

const ItemNavigation = ({items}) => {
  const [activeId, setActiveId] = useState(null);

 

  const handleClick = (id) => {
    setActiveId(id);
  };

  return (
    <ul className={styles.ItemNavigation}>
      {items.map(({ id, label }) => (
        <li
          key={id}
          onClick={() => handleClick(id)}
          className={activeId === id ? styles.active : ""}
        >
          <a href={`#${id}`}>{label}</a>
        </li>
      ))}
    </ul>
  );
};

export default ItemNavigation;
