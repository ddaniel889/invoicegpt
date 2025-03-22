import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./AssetManagement.module.css";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as BlackWarningIcon } from "../../../assets/BlackWarningIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as HouseIcon } from "../../../assets/HouseIcon.svg";
import { ReactComponent as RocketIcon } from "../../../assets/rocketIcon.svg";
import { ReactComponent as ArrowRightText } from "../../../assets/arrowRightText.svg";
import { ReactComponent as FilterIconBars } from "../../../assets/S3/filterIconBars.svg";
import { ReactComponent as AssetsGreenIcon } from "../../../assets/AssetsGreenIcon.svg";

import { ReactComponent as ContactsGreenIcon } from "../../../assets/ContactsGreenIcon.svg";
import { ReactComponent as DownloadButtonIcon } from "../../../assets/DownloadButtonIcon.svg";

const AssetManagement = ({setSelectedCategory}) => {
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
        title={"Gestión de Activos"}
        description="Gestión avanzada de productos y servicios, asegurando el control total de activos mediante asignación de parámetros, trazabilidad y automatización."
        Icon={AssetsGreenIcon}
        setSelectedCategory={setSelectedCategory}
      >
        <div className={styles.articlesContent}>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(1)} // Establecer el índice correspondiente
            >
              Registro y control de activos <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[1] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
          Añade activos de forma manual o al escanear documentos relacionados con inventarios o compras.
          <br />
          Registra especificaciones técnicas, proveedor, costo, ubicación y estado de cada activo.
          <br />
          Edita información en tiempo real desde Gestión de Activos, seleccionando el activo para actualizar datos o eliminarlo.
          <br />
          FacturaGPT detecta activos duplicados y te permite gestionarlos para mantener tu inventario organizado.
          <br />
          Automatiza el control de inventario con reglas programadas desde " + " &gt; Automatiza (en progreso).
          <div style={{ margin: "20px auto", width: "fit-content" }}>
                <ConectionsGrayIcon />
              </div>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} // Establecer el índice correspondiente
            >
              Descuentos y Impuestos <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
             Gestiona descuentos e impuestos aplicados a productos y servicios registrados como activos.
             
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              Configuración personalizada <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
                <ul>
                    <li>Asigna múltiples parámetros personalizados a cada activo para una gestión detallada.</li>
                    <li>Define artículos similares (suplentes) y complementarios (insumos).</li>
                    <li>Gestiona activos por ubicación en diferentes almacenes o puntos de venta.</li>
                    <li>Añade archivos adjuntos a cada activo (PDFs, fichas técnicas, manuales)</li>
                </ul>

            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              Exportar Activos <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              Exporta tu lista de contactos de forma estructurada para
              integrarlos en otros sistemas empresariales.
              <ul>
                <li>Exportación en hoja de cálculo.</li>
              </ul>
              <div
                style={{
                  margin: "20px auto", 
                  width: "fit-content",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                Gestión de Contactos &gt; <DownloadButtonIcon /> &gt; Exportar
              </div>
              <div
                style={{
                  margin: "20px auto",
                  width: "fit-content",
                  color: "#B4B1B1",
                }}
              >
                o desde
              </div>
              <div style={{ margin: "20px auto", width: "fit-content" }}>
                Ajustes &gt; Control de datos
              </div>
              <ul>
                <li>
                  Automatiza tu lista de contactos “ + ” &gt; Automatiza para
                  añadir la conexión con herramientas contables y CRM.
                </li>
              </ul>
              <div style={{ margin: "20px auto", width: "fit-content" }}>
                <ConectionsGrayIcon />
              </div>
              <ul>
                <li>
                  Filtrado avanzado de contactos para seleccionar y extraer solo
                  la información relevante.
                </li>
              </ul>
              <div style={{ margin: "20px auto", width: "fit-content" }}>
                <FilterIconBars />
              </div>
            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(4)} // Establecer el índice correspondiente
            >
              Historial y trazabilidad <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[4] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
          Analiza el desempeño de los activos a través de métricas clave y registros de transacciones.
              <ul>
                <li>Consulta métricas clave desde el chat principal para un análisis rápido o desde el panel de control para una visión más detallada.</li>
                <li>Visualiza la evolución de los activos y patrones de uso asociados a cada uno.</li>
                <li>Consulta transacciones en formato tabla utilizando el botón "Ver transacciones" en la tabla de Gestión de Activos.</li>
                <li>Compara activos y detecta tendencias en compras o mantenimiento para optimizar decisiones.</li>
              </ul>
              <br />
              <br />
              Accede a los datos desde el chat para consultas rápidas o desde el panel para un análisis detallado. 
             
            </div>
          </div>
        </div>
      </TemplateArticleHelp>
    </div>
  );
};

export default AssetManagement;
