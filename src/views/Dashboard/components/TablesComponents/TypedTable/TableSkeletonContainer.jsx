import { useDispatch } from "react-redux";
import { useRef } from "react";
import { useState } from "react";
import styles from "./TableSkeletonContainer.module.css";
import { ReactComponent as IconArrowLeft } from "./assets/icon-arrow-left.svg";
import { ReactComponent as IconArrowRight } from "./assets/icon-arrow-right.svg";
import { ReactComponent as IconMagic } from "./assets/icon-magic.svg";
import TableSkeleton from "./TableSkeleton2";
import { cancelHoverHideTimer, startHoverHideTimer } from "../../../../../slices/userSlices";
import { createTable, getTables, getTableDataFiltered, getTablesWithCounts } from "../../../../../actions/user";
import { setShowModal } from "../../../../../slices/userSlices";
import { useEffect } from "react";

const operationIdeas = [
  {
    key: "sum",
    title: "Sumar columnas coincidentes",
    description:
      "Suma los valores de dos columnas entre tablas cuando compartan la misma clave (por ejemplo, ID). Útil para consolidar métricas de orígenes distintos.",
  },
  {
    key: "subtract",
    title: "Restar para ver diferencias",
    description:
      "Resta el valor de una columna de la tabla B a la columna relacionada de la tabla A para identificar variaciones o brechas.",
  },
  {
    key: "multiply",
    title: "Multiplicar métricas relacionadas",
    description:
      "Multiplica columnas correlacionadas entre tablas para obtener índices compuestos o ponderaciones aplicadas a registros.",
  },
  {
    key: "divide",
    title: "Dividir para ratios",
    description:
      "Calcula el cociente entre columnas de ambas tablas y obtén razones (por ejemplo, conversión, eficiencia) por clave coincidente.",
  },
  {
    key: "weightedAverage",
    title: "Promedio ponderado cruzado",
    description:
      "Combina una métrica de la tabla A con pesos provenientes de la tabla B para calcular un promedio ponderado por grupo o clave.",
  },
  {
    key: "joinSum",
    title: "Unir y sumar por coincidencias",
    description:
      "Realiza una unión por clave y agrega (suma) los valores relacionados para obtener totales consolidados por entidad.",
  },
  {
    key: "matchCount",
    title: "Conteo de coincidencias",
    description:
      "Cuenta cuántos registros de la tabla B se asocian a cada registro o grupo de la tabla A para medir frecuencia o cobertura.",
  },
  {
    key: "max",
    title: "Máximo entre tablas",
    description:
      "Obtén el valor máximo entre columnas correlacionadas de ambas tablas para destacar el mejor rendimiento observado por clave.",
  },
  {
    key: "min",
    title: "Mínimo entre tablas",
    description:
      "Toma el valor mínimo entre columnas relacionadas de las dos tablas para identificar el peor caso o límite inferior.",
  },
  {
    key: "pctChange",
    title: "Variación porcentual",
    description:
      "Calcula el porcentaje de cambio entre una métrica de la tabla A y su contraparte en la tabla B: (B − A) / A.",
  },
];



const TableSkeletonContainer = ({
  mixedTableRef,
  isHoverMixedTable,
  user,
}) => {
  const dispatch = useDispatch();
  const timeoutRef = useRef(null);
  const [currentIdeaIndex, setCurrentIdeaIndex] = useState(0);
  const currentOperation = operationIdeas[currentIdeaIndex];
  const goNext = () => {
    setCurrentIdeaIndex((index) => (index + 1) % operationIdeas.length);
  };
  const goPrev = () => {
    setCurrentIdeaIndex((index) => (index - 1 + operationIdeas.length) % operationIdeas.length);
  };

const [pos, setPos] = useState({ top: 100, left: 100 });

useEffect(() => {
  if (!isHoverMixedTable) return;

  const PADDING = 12;
  const vw = window.innerWidth;
  const vh = window.innerHeight;


  let nextTop = isHoverMixedTable?.y ?? 100;
  let nextLeft = isHoverMixedTable?.x ?? 100;


  const el = mixedTableRef?.current;
  const rect = el ? el.getBoundingClientRect() : { width: 500, height: 300 };
  const width = rect.width || 500;
  const height = rect.height || 300;


  if (nextLeft + width > vw - PADDING) {
    nextLeft = Math.max(PADDING, vw - width - PADDING);
  }
  if (nextLeft < PADDING) nextLeft = PADDING;


  if (nextTop + height > vh - PADDING) {
    nextTop = Math.max(PADDING, vh - height - PADDING);
  }
  if (nextTop < PADDING) nextTop = PADDING;

  setPos({ top: nextTop, left: nextLeft });
}, [isHoverMixedTable, mixedTableRef]);







  return (
    <div
      ref={mixedTableRef}
      className={`${styles.mixedTable} ${!document.querySelector('[class*="activeTab"]') ? styles.expanded : ""}`}
      style={{
        display: isHoverMixedTable?.name == "add" ? "flex" : "none",
        top: pos.top,
        left: pos.left,
      }}
      onMouseEnter={() => {
        dispatch(cancelHoverHideTimer());
        clearTimeout(timeoutRef.current);
        dispatch(setShowModal({ name: "add" }));
      }}

      onMouseLeave={() => {
        dispatch(startHoverHideTimer(3000));
      }}
    >
      <div className={styles.mixedTableSkeleton}>
        <TableSkeleton
          skeletonConfig={''}
          onCellClick={() => { }}
          onFormulaApply={() => { }}
          isAnimating={true}
        />
      </div>
      <div className={styles.mixedTableContent}>
        <div className={styles.mixedTableContentButtons}>
          <button onClick={async () => {
            await dispatch(
              createTable({
                headers: [
                  {
                    "title": "parameter 1",
                    "key": "parameter 1",
                    "label": "parameter 1",
                    "type": "",
                    "selected": false,
                    "editing": false
                  }
                ],
                name: "newTable",
                type: "blank",
                color: "black",
                selectedTags: [],
                userEmail: user.email,
                activateAlerts: false,
                accessPermitType: "public",
                selectedColumnOption: "none",
                tags: []
              })
            );
            let tables = [];

            const res = await dispatch(getTables());
            if (res.payload?.tables) {
              tables = res.payload.tables;
            }

            if (tables.length > 0) {
              for (let table of tables) {
                await dispatch(
                  getTableDataFiltered({
                    tableId: table._id,
                  })
                );
              }
            }
            await dispatch(getTablesWithCounts())
          }}
          >
            AI Assistant
            <IconMagic />
          </button>
     
          <div className={styles.navTab}>
            <button onClick={goPrev}>
              <IconArrowLeft />
            </button>
            <button onClick={goNext}>
              <IconArrowRight />
            </button>
          </div>
          <small>
            {`Creado el ${new Date().getDate()} de ${new Date().toLocaleString('es-ES', { month: 'long' })} de ${new Date().getFullYear()}`}
          </small>
        </div>
        {currentOperation && (
          <>
            <h3>{currentOperation.title}</h3>
            <p>{currentOperation.description}</p>
          </>
        )}
      </div>
    </div>
  )
}


export default TableSkeletonContainer;