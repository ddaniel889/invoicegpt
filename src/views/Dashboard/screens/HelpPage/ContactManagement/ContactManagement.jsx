import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./ContactManagement.module.css";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as BlackWarningIcon } from "../../../assets/BlackWarningIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as HouseIcon } from "../../../assets/HouseIcon.svg";
import { ReactComponent as RocketIcon } from "../../../assets/rocketIcon.svg";
import { ReactComponent as ArrowRightText } from "../../../assets/arrowRightText.svg";
import { ReactComponent as FilterIconBars } from "../../../assets/S3/filterIconBars.svg";
import { ReactComponent as ContactsGreenIcon } from "../../../assets/ContactsGreenIcon.svg";
import { ReactComponent as DownloadButtonIcon } from "../../../assets/DownloadButtonIcon.svg";

const ContactManagement = ({setSelectedCategory}) => {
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
        title={"Gestión de Contactos"}
        description="Administra contactos de manera eficiente, facilitando la creación, importación, configuración y exportación de datos."
        Icon={ContactsGreenIcon}
        setSelectedCategory={setSelectedCategory}
      >
        <div className={styles.articlesContent}>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(1)} // Establecer el índice correspondiente
            >
              Registro y control de contactos <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[1] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              <ul>
                <li>
                  Añade contactos desde "Añadir contacto" o al escanear un
                  documento, guardándolo para futuras transacciones.
                </li>

                <li>
                  Edita información en tiempo real desde Gestión de Contactos,
                  seleccionando el contacto para actualizar datos o eliminarlo.
                </li>
                <li>
                  FacturaGPT detecta duplicados y te permite gestionarlos para
                  mantener tu base de datos organizada.
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} // Establecer el índice correspondiente
            >
              Importa contactos <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              La importación masiva permite integrar bases de datos en
              FacturaGPT de forma rápida y eficiente.
              <ul>
                <li>
                  Importa contactos desde archivos CSV o XLS utilizando el icono
                  y subiendo el archivo
                </li>
              </ul>
              <div style={{ margin: "20px auto", width: "fit-content" }}>
                <DownloadButtonIcon />
              </div>
              <ul>
                <li>
                  Sincroniza contactos con plataformas contables y CRM desde “ +
                  ” &gt; Automatiza
                </li>
              </ul>
              <div style={{ margin: "20px auto", width: "fit-content" }}>
                <ConectionsGrayIcon />
              </div>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              Configuración y parámetros <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              Opciones de configuración:
              <ul>
                <li>
                  Etiquetas y categorías personalizadas para segmentar clientes
                  y proveedores de manera eficiente.
                </li>
                <li>
                  Definición de condiciones de pago y configuración de múltiples
                  detalles de facturación.
                </li>
                <li>
                  Parámetros personalizados que permiten adaptar la información
                  a cada empresa.
                </li>
              </ul>
              <br />
              <br />
              Define parámetros para mejorar la organización y personalización
              de la base de datos según las necesidades de tu negocio.
            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              Exportar contactos <ArrowDownBold />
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
          Analiza el comportamiento de clientes y proveedores a través de métricas clave y registros de transacciones. Consulta métricas financieras desde el chat para análisis generativos o desde el panel de control para una visión más detallada.
              <ul>
                <li>Visualiza la evolución de transacciones y patrones financieros asociados a cada contacto.</li>
                <li>Consulta transacciones en formato tabla utilizando el botón "Ver transacciones" en la tabla de Gestión de Contactos para una revisión estructurada.</li>
                <li>Accede a información clave desde el chat principal para agilizar la consulta de datos.</li>
                <li>Compara transacciones entre contactos y detecta tendencias en proveedores para optimizar la toma de decisiones.</li>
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

export default ContactManagement;
