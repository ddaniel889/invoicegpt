import { useState, useRef, useEffect } from "react";
import styles from "./CarouselSelector.module.css";
import { ReactComponent as IgualA } from "../../../../../assets/IgualA.svg";
import { ReactComponent as DistintoDe } from "../../../../../assets/DistintoDe.svg";
import { ReactComponent as MayorA } from "../../../../../assets/MayorA.svg";
import { ReactComponent as MenorA } from "../../../../../assets/MenorA.svg";
import { ReactComponent as MayorOIGualQue } from "../../../../../assets/MayorOIgualQue.svg";
import { ReactComponent as MenorOIGualQue } from "../../../../../assets/MenorOIgualQue.svg";
import { ReactComponent as Entre } from "../../../../../assets/Entre.svg";
import { ReactComponent as NoEntre } from "../../../../../assets/NoEntre.svg";
import { ReactComponent as In } from "../../../../../assets/En.svg";
import { ReactComponent as NoEn } from "../../../../../assets/NoEn.svg";
import { ReactComponent as Contiene } from "../../../../../assets/Contiene.svg";
import { ReactComponent as NoContiene } from "../../../../../assets/NoContiene.svg";
import { ReactComponent as ComienzaCon } from "../../../../../assets/EmpiezaCon.svg";
import { ReactComponent as TerminaCon } from "../../../../../assets/TerminaCon.svg";
import { ReactComponent as CoincideConRegex } from "../../../../../assets/CoincideConLaExpresionRegular.svg";
import { ReactComponent as Antes } from "../../../../../assets/Antes.svg";
import { ReactComponent as Despues } from "../../../../../assets/Despues.svg";
import { ReactComponent as EnFechaEspecifica } from "../../../../../assets/EnFechaEspecifica.svg";
import { ReactComponent as EntreFechas } from "../../../../../assets/EntreFechas.svg";
import { ReactComponent as DiaDeLaSemana } from "../../../../../assets/DiaDeLaSemana.svg";
import { ReactComponent as EsNulo } from "../../../../../assets/EsNulo.svg";
import { ReactComponent as NoEsNulo } from "../../../../../assets/NoEsNulo.svg";

// cambiar por un array de objetos
const operatorOptions = [
  { icon: IgualA, description: "Igual a", title: "=" },
  { icon: DistintoDe, description: "Distinto de", title: "!=" },
  { icon: MayorA, description: "Mayor a", title: ">" },
  { icon: MenorA, description: "Menor a", title: "<" },
  { icon: MayorOIGualQue, description: "Mayor o igual que", title: ">=" },
  { icon: MenorOIGualQue, description: "Menor o igual que", title: "<=" },
  { icon: Entre, description: "Entre", title: "between" },
  { icon: NoEntre, description: "No entre", title: "not between" },
  { icon: In, description: "En", title: "in" },
  { icon: NoEn, description: "No en", title: "not in" },
  { icon: Contiene, description: "Contiene", title: "contains" },
  { icon: NoContiene, description: "No contiene", title: "not contains" },
  { icon: ComienzaCon, description: "Comienza con", title: "starts with" },
  { icon: TerminaCon, description: "Termina con", title: "ends with" },
  {
    icon: CoincideConRegex,
    description: "Coincide con regex",
    title: "matches regex",
  },
  { icon: Antes, description: "Antes", title: "before" },
  { icon: Despues, description: "Después", title: "after" },
  { icon: EnFechaEspecifica, description: "En (fecha específica)", title: "on" },
  { icon: EntreFechas, description: "Entre fechas", title: "between dates" },
  {
    icon: DiaDeLaSemana,
    description: "Día de la semana",
    title: "day of week",
  },
  { icon: EsNulo, description: "Es nulo", title: "is null" },
  { icon: NoEsNulo, description: "No es nulo", title: "is not null" },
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
      {options.map((Option, index) => (
        <div key={index} className={styles.optionContainer}>
          <button
            key={index}
            className={`${styles.optionButton} ${selected.includes(Option.title) ? styles.selected : ""}`}
            onClick={(e) => {
              setShowCarousel(false);
              handleSelect(e, Option.title);
            }}
          >
            {<Option.icon />}
          </button>
          <h3 className={styles.description}>{Option.description}</h3>
        </div>
      ))}
    </div>
  );
}
