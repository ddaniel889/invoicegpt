import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./DocumentManagement.module.css";
import { ReactComponent as GreenDotsAppIcon } from "../../../assets/GreenDotsAppIcon.svg";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as BlackWarningIcon } from "../../../assets/BlackWarningIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as HouseIcon } from "../../../assets/HouseIcon.svg";
import { ReactComponent as RocketIcon } from "../../../assets/rocketIcon.svg";
import { ReactComponent as ArrowRightText } from "../../../assets/arrowRightText.svg";
import { ReactComponent as FilterIconBars } from "../../../assets/S3/filterIconBars.svg";

const DocumentManagement = ({setSelectedCategory}) => {
  // Inicializa todos los artículos como visibles (true)
  const [activeArticles, setActiveArticles] = useState({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
    6: true,
  });

  // Función para manejar el clic en los títulos
  const handleClick = (index) => {
    setActiveArticles((prevState) => ({
      ...prevState,
      [index]: !prevState[index], // Cambia el estado de visibilidad
    }));
  };

  return (
    <div>
      <TemplateArticleHelp
        title={"Gestión Documental"}
        description="Las carpetas inteligentes permiten la gestión eficiente y automatizada de documentos, optimizando la operativa de tu negocio. "
        Icon={GreenDotsAppIcon}
        setSelectedCategory={setSelectedCategory}
      >
        <div className={styles.articlesContent}>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(1)} // Establecer el índice correspondiente
            >
              Subida de archivos <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[1] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              Para gestionar documentos en FacturaGPT, puedes:
              <ul>
                <li>
                  Subir archivos manualmente desde el botón “ + ” &gt; Subir
                  Documento
                </li>
                <br />
                <br />
                <li>Arrastrar y soltar archivos para cargarlos rápidamente.</li>
              </ul>
              <br />
              <br />
              Automatiza la sincronización con fuentes de datos para actualizar
              la información en tiempo real. <ConectionsGrayIcon />
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} // Establecer el índice correspondiente
            >
              Moverse entre carpetas <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              En la parte inferior de la pantalla puedes visualizar la carpeta
              en la que te encuentras
              <br />
              <div className={styles.bottomMenu}>
                <div
                  className={styles.houseContainer}
                  onClick={() => dispatch(setCurrentPath(user.id + "/"))}
                >
                  <HouseIcon className={`${styles.icon} ${styles.house}`} />{" "}
                </div>
                <ArrowRightText /> 2025 <ArrowRightText /> {""}
                <strong>Q1</strong>
              </div>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              Clasificación y conceptos <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              Personaliza los conceptos a los documentos para mejorar la
              organización y trazabilidad:
              <ul>
                <li>Viajes: Registro y cálculo de gastos de desplazamiento.</li>
                <li>
                  Nóminas: Cálculo automático de impuestos y deducciones
                  salariales.
                </li>
                <li>
                  Acuerdos y Contratos: Extracción y gestión del ciclo de vida
                  del contrato.
                </li>
                <li>
                  Inscripciones y Matrículas: Aplicable en educación, automoción
                  y otros sectores.
                </li>
                <li>
                  Documentos Aduaneros: Automatización y validación de
                  cumplimiento normativo.
                </li>
                <li>
                  Otros conceptos: Adaptación flexible según necesidades
                  específicas.
                </li>
              </ul>
              <br />
              <span>Filtros avanzados con:</span>{" "}
              <FilterIconBars
                style={{
                  transform: "translateY(6px)",
                  display: "inline-block",
                }}
              />
            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              Acciones rápidas <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              <ul>
                <li>
                  Comparte y envía por correo documentos directamente desde
                  FacturaGPT.
                </li>
                <li>
                  Duplica archivos para generar copias sin perder información
                  clave.
                </li>
                <li>
                  Descarga archivos en múltiples formatos según tus necesidades.
                </li>
                <li>
                  Añade notas y comentarios para un mejor seguimiento y
                  colaboración.
                </li>
                <li>
                  Cambia la ubicación de los documentos dentro del sistema de
                  manera flexible.
                </li>
                <li>
                  Imprime documentos directamente desde FacturaGPT sin necesidad
                  de descargas previas.
                </li>
                <li>
                  Automatiza una o varias tareas con interoperabilidad entre
                  plataformas para reducir la carga manual.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </TemplateArticleHelp>
    </div>
  );
};

export default DocumentManagement;
