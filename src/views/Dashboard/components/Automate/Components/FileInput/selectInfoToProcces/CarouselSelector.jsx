import { useState, useRef, useEffect } from "react";
import styles from "./CarouselSelector.module.css";

// cambiar por un array de objetos
const operatorOptions = [
  { title: "=", description: "Igual a" },
  { title: "!=", description: "Distinto de" },
  { title: ">", description: "Mayor a" },
  { title: "<", description: "Menor a" },
  { title: ">=", description: "Mayor o igual que" },
  { title: "<=", description: "Menor o igual que" },
  { title: "between", description: "Entre" },
  { title: "not between", description: "No entre" },
  { title: "in", description: "In" },
  { title: "not in", description: "No en" },
  { title: "contains", description: "Contiene" },
  { title: "not contains", description: "No contiene" },
  { title: "starts with", description: "Comienza con" },
  { title: "ends with", description: "Termina con" },
  { title: "matches regex", description: "Coincide con regex" },
  { title: "before", description: "Antes" },
  { title: "after", description: "Después" },
  { title: "on", description: "On" },
  { title: "between dates", description: "Entre fechas" },
  { title: "day of week", description: "Día de la semana" },
  { title: "is null", description: "Es nulo" },
  { title: "is not null", description: "No es nulo" },
];

export default function CarouselSelector({
  itemsOptions,
  selectedOperator,
  setSelectedOperator,
  setShowCarousel,
}) {
  const [selected, setSelected] = useState(
    selectedOperator ? [selectedOperator] : []
  );
  const [options, setOptions] = useState(itemsOptions || operatorOptions);
  const carouselRef = useRef(null);

  const handleSelect = (e, option) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("selectedOperator en carrusel", selectedOperator);
    setSelected([option]);
    setSelectedOperator(option);
  };

  useEffect(() => {
    if (selectedOperator && !selected.includes(selectedOperator)) {
      const selectedOperators = operatorOptions.filter((item) => {
        if (item.title !== selectedOperator) {
          return item.title;
        }
      });
      setSelected([selectedOperator]);
      setOptions([selectedOperator, ...selectedOperators]);
    }
  }, [selectedOperator]);

  useEffect(() => {
    console.log("selectedOperator ==>", itemsOptions);
    if (
      selectedOperator &&
      JSON.stringify([selectedOperator]) !== JSON.stringify(selected)
    ) {
      const selectedOperators = operatorOptions.filter((item) => {
        if (item.title !== selectedOperator) {
          return item.title;
        }
      });
      setSelected([selectedOperator]);
      setOptions([selectedOperator, ...selectedOperators]);
    }
  }, [itemsOptions]);

  useEffect(() => {
    const handleWheelScroll = (event) => {
      if (carouselRef.current) {
        event.preventDefault();
        carouselRef.current.scrollLeft += event.deltaY > 0 ? 50 : -50;
      }
    };

    const currentRef = carouselRef.current;
    if (currentRef) {
      currentRef.addEventListener("wheel", handleWheelScroll, {
        passive: false,
      });
    }
    return () => {
      if (currentRef) {
        currentRef.removeEventListener("wheel", handleWheelScroll);
      }
    };
  }, []);

  return (
    <div ref={carouselRef} className={styles.carouselContainer}>
      {options.map((option, index) => (
        <div key={index} className={styles.optionContainer}>
          <button
            key={index}
            className={`${styles.optionButton} ${selected.includes(option.title) ? styles.selected : ""}`}
            onClick={(e) => {
              setShowCarousel(false);
              handleSelect(e, option.title);
            }}
          >
            {option.title}
          </button>
          <h3 className={styles.description}>{option.description}</h3>
        </div>
      ))}
    </div>
  );
}
