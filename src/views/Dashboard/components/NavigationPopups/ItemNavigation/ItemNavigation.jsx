import React, { useState, useEffect, useRef } from 'react';
import styles from './ItemNavigation.module.css';

const ItemNavigation = ({ items, typeContainer, father,setTypeState }) => {
  const [activeId, setActiveId] = useState(null);
  const isProgrammaticScroll = useRef(false); // ⬅️ Referencia para evitar interferencias
  const [checkedItems, setCheckedItems] = useState(false);

  const handleClick = (id,index) => {
    setTypeState && setTypeState(id)
    setActiveId(id);
   setCheckedItems(index)
    isProgrammaticScroll.current = true;

    const container = document.getElementById('scrollContainer');
    const element = document.getElementById(id);

    if (container && element) {
      const yOffset = -100; // Ajustá si tenés un header fijo
      const y = element.offsetTop + yOffset;

      container.scrollTo({
        top: y,
        behavior: 'smooth',
      });

      // 🕒 Esperar que termine el scroll antes de volver a permitir scrollListener
      setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 500); // ajustá este valor según la velocidad de tu scroll
    }
  };

  useEffect(() => {
    const container = document.getElementById('scrollContainer');
    if (!container) return;

    const handleScroll = () => {
      if (isProgrammaticScroll.current) return; // ⛔ Ignorar scrolls automáticos

      const scrollPosition = container.scrollTop;
      const offset = 110;

      let currentId = null;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop - offset <= scrollPosition) {
          currentId = item.id;
        }
      }

      if (currentId !== activeId) {
        setActiveId(currentId);
      }
    };

    container.addEventListener('scroll', handleScroll);

    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [items, activeId]);

  return (
    <ul className={styles.ItemNavigation}>
      {items.map(({ id, label,Icon },index) => (
        <li
          key={id}
          onClick={() => handleClick(id,index)}
          className={activeId === id && father !== "asset" ? styles.active : ""}
        >
          <button type="button"> {Icon && <Icon className={activeId === id && father !== "asset" ? styles.activeIcon : ''}/>} {label}</button>
        {typeContainer === "popup" && father === "asset" && 
           <input type="checkbox" checked={checkedItems === index} style={{opacity: checkedItems === index ? 1 : 0 }}/>
           }
        </li>
      ))}
    </ul>
  );
};

export default ItemNavigation;
