import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./Team.module.css";
import { ReactComponent as SettingGreenIcon } from "../../../assets/TeamWithHearthGreenIcon.svg";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";

const Team = ({setSelectedCategory}) => {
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
        title={"Equipo"}
        description="Asigna y controla los permisos para una colaboración eficiente y segura. Define niveles de acceso según el rol de cada usuario, asegurando la trazabilidad y una gestión optimizada de documentos y transacciones."
        Icon={SettingGreenIcon}
        setSelectedCategory={setSelectedCategory}
      >
        <div className={styles.articlesContent}>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(1)} // Establecer el índice correspondiente
            >
              Acceso y permisos <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[1] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              Gestiona tu equipo en  Ajustes&gt; Equipo. Cada miembro del equipo tiene una ubicación asignada dentro de
              FacturaGPT por el administrador general. Los usuarios con permisos
              en dicha ubicación pueden acceder a los archivos y funciones según
              su rol.
              <br />
              <br />
              Tipos de roles y permisos disponibles
              <ul>
                <li>
                  <strong>Editor:</strong> Permite la aprobación/anulación de
                  documentos y modificación de estados.
                </li>
                <li>
                  <strong>Colaborador:</strong> Solicita acceso para la
                  aprobación/anulación de documentos y modificación de estados.
                </li>
              </ul>
              <br />
              Niveles de acceso
              <br />
              Tanto editores como colaboradores pueden tener diferentes niveles
              de acceso:
              <ul>
                <li>
                  <strong>Acceso completo:</strong> Sincronización total con el
                  equipo. Acceso a documentos, automatizaciones, contactos,
                  activos, descuentos e impuestos.
                </li>
                <li>
                  <strong>Acceso restringido:</strong> Sincronización limitada
                  solo a documentos y funciones específicas según permisos
                  asignados.
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} // Establecer el índice correspondiente
            >
              Configuracion sistema de fichaje y firma digital <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
            FacturaGPT ofrece herramientas avanzadas para la trazabilidad de Recursos Humanos, permitiendo el registro de jornada laboral y la validación digital de documentos.

            <br />
            <br />
            <strong>
            Sistema de fichaje
            </strong>
            <ul>
                <li>Registra la jornada laboral de los empleados con control de horarios.</li>
                <li>Automatiza reportes de asistencia y sincroniza con nóminas.</li>
                <li>Gestiona permisos y vacaciones dentro del sistema.</li>
            </ul>

            <br />
            <strong>Firma digital</strong>
            <ul>
                <li>Permite la firma electrónica de documentos de RRHH, contratos y facturas.</li>
                <li>Garantiza autenticidad y trazabilidad.</li>
                <li>Compatible con normativas de firma digital segura.</li>
            </ul>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              Fusionar Plan <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
            Puedes fusionar tu plan con otra cuenta para consolidar la facturación y recibir una única factura a final de mes.
            <ol>
                <li>Accede a Configuración &gt; Equipo y Accesos.</li>
                <li>Elige la cuenta con la que deseas unificar la facturación.</li>
                <li>Selecciona Fusionar Plan.</li>
                <li>Confirma la fusión y revisa los cambios en el área de facturación.</li>
            </ol>
            <br />
            <br />
            Ideal para empresas que usan el reconocimiento de documentos desde diferentes cuentas.
            </div>
          </div>

        </div>
      </TemplateArticleHelp>
    </div>
  );
};

export default Team;
