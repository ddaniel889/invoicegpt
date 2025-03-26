import { useState, useRef, useEffect } from "react";
import styles from "./CarouselSelector.module.css";

const operatorOptions = [
  "=",
  "!=",
  ">",
  "<",
  ">=",
  "<=",
  "between",
  "not between",
  "in",
  "not in",
  "contains",
  "not contains",
  "starts with",
  "ends with",
  "matches regex",
  "before",
  "after",
  "on",
  "between dates",
  "day of week",
  "is null",
  "is not null",
];

export default function CarouselSelector({
  itemsOptions,
  selectedOperator,
  setSelectedOperator,
}) {
  const [selected, setSelected] = useState(selectedOperator ? [selectedOperator] : []);
  const [options, setOptions] = useState(itemsOptions || operatorOptions);
  const carouselRef = useRef(null);

  const handleSelect = (e, option) => {
    e.preventDefault();
    e.stopPropagation();
    const selectedOperator = operatorOptions.filter((item) => item !== option);
    setSelected([option]);
    setOptions([option, ...selectedOperator]);
    setSelectedOperator(option);
  };

  useEffect(() => {
    if (selectedOperator && !selected.includes(selectedOperator)) {
      const selectedOperators = operatorOptions.filter(
        (item) => item !== selectedOperator
      );
      setSelected([selectedOperator]);
      setOptions([selectedOperator, ...selectedOperators]);
    }
  }, [selectedOperator]);

  useEffect(() => {
    console.log("selectedOperator ==>", selectedOperator);
    if (
      selectedOperator &&
      JSON.stringify([selectedOperator]) !== JSON.stringify(selected)
    ) {
      const selectedOperators = operatorOptions.filter(
        (item) => item !== selectedOperator
      );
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
        <button
          key={index}
          className={`${styles.optionButton} ${selected.includes(option) ? styles.selected : ""}`}
          onClick={(e) => handleSelect(e, option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
