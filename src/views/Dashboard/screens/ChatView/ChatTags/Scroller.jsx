import React, { useEffect, useRef } from "react";
import styles from "./Scroller.module.css";
import { ReactComponent as Arrow } from "../../../assets/BlackDiagonalArrow.svg";

const Scroller = ({ direction = "left", speed = "fast", content = [] }) => {
  const listRef = useRef(null); // Referencia al contenedor de las listas de `li`

  useEffect(() => {
    // Si el usuario no ha optado por reducir el movimiento, añadir la animación
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      addAnimation();
    }

    function addAnimation() {
      const scrollers = document.querySelectorAll(`.${styles.scroller}`);
      scrollers.forEach((scroller) => {
        // Añadir data-animated="true" a cada `.scroller`
        scroller.setAttribute("data-animated", true);

        // Obtener el contenedor `.scroller__inner`
        const scrollerInner = scroller.querySelector(
          `.${styles.scrollerInner}`
        );
        const scrollerContent = Array.from(scrollerInner.children);

        // Clonar cada elemento y añadir aria-hidden
        scrollerContent.forEach((item) => {
          const duplicatedItem = item.cloneNode(true);
          duplicatedItem.setAttribute("aria-hidden", true);
          scrollerInner.appendChild(duplicatedItem);
        });
      });
    }

    // Crear el Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Si el item es visible
            entry.target.classList.remove(styles.hidden);
          } else {
            // Si el item ya no es visible
            entry.target.classList.add(styles.hidden);
          }
        });
      },
      {
        threshold: 1, // todo el texto debe ser visible
      }
    );

    // Asegurarse de que la referencia no sea nula y que los elementos existan
    const observeItems = () => {
      if (listRef.current) {
        const items = listRef.current.querySelectorAll("li");
        items.forEach((item) => observer.observe(item));
      }
    };

    // Retraso mínimo para asegurarse de que el DOM esté completamente cargado
    setTimeout(() => {
      observeItems();
    }, 0);

    // Limpiar el observer cuando el componente se desmonte
    return () => {
      if (listRef.current) {
        const items = listRef.current.querySelectorAll("li");
        items.forEach((item) => observer.unobserve(item));
      }
    };
  }, []);

  return (
    <div>
      <div
        className={`${styles.scroller}`}
        data-speed={speed}
        data-direction={direction}
      >
        <ul
          ref={listRef}
          className={`${styles.tagList} ${styles.scrollerInner}`}
        >
          {content.map((tag, index) => (
            <li key={index}>
              {tag}
              <Arrow />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Scroller;
