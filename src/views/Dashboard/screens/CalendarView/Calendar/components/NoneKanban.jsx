import React from "react"

import styles from "./NoneKanban.module.css"

const NoneKanban = () => {
  return (
    <div className={styles.noneKanban}>
      <div>
      <div className={styles.header}>
        <b>
            No hay 
            <strong>
            kanban 
            </strong>
            creado todavia
            </b>
        <p>- Crea tu proyecto ahora mismo - </p>
      </div>
      <div className={styles.container}>
        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="0.5"
              d="M4 13h3.439a.991.991 0 0 1 .908.6 3.978 3.978 0 0 0 7.306 0 .99.99 0 0 1 .908-.6H20M4 13v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6M4 13l2-9h12l2 9"
            />
          </svg>

          <p>
          El proyecto sincroniza un sistema Kanban, que está interconectado proporcionando una 
          visión integral del progreso del proyecto. 
          
          </p>
        </div>

        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinejoin="round"
              strokeWidth="0.5"
              d="M4 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5Zm16 14a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2ZM4 13a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6Zm16-2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6Z"
            />
          </svg>

          <p>
          Cada tarea dentro de las tarjetas del Kanban está diseñada para tener un título 
          descriptivo, una descripción detallada y un conjunto de tiempos clave.
           </p>
        </div>

        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="0.5"
              d="M4 13h3.439a.991.991 0 0 1 .908.6 3.978 3.978 0 0 0 7.306 0 .99.99 0 0 1 .908-.6H20M4 13v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6M4 13l2-9h12l2 9M9 7h6m-7 3h8"
            />
          </svg>

          <p>
          Ten la flexibilidad de seleccionar tareas de una lista general 
          de to-do y pueden realizar estas tareas incluso si pertenecen a diferentes 
          proyectos.
          </p>
        </div>
      </div>
      </div>
    </div>
  )
}

export default NoneKanban
