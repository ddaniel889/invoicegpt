import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./YourAccount.module.css";
import { ReactComponent as SettingGreenIcon } from "../../../assets/SettingGreenIcon.svg";
import { ReactComponent as SettingGrayIcon } from "../../../assets/SettingGrayIcon.svg";
import { ReactComponent as GrayDotsAppIcon } from "../../../assets/GrayDotsAppIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";

const YourAccount = ({setSelectedCategory}) => {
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
        title={"Tu Cuenta"}
        description="En Ajustes puedes administrar la configuración de tu cuenta, asegurando que se adapte a tus necesidades y preferencias."
        Icon={SettingGreenIcon}
        setSelectedCategory={setSelectedCategory}
      >
        <div className={styles.articlesContent}>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(1)} // Establecer el índice correspondiente
            >
              Plan actual y historial <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[1] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              Consulta y gestiona tu plan en Ajustes &gt; General:
              <ul>
                <li>
                  Revisa tu historial de pagos y administra tu suscripción.
                </li>
                <li>
                  Realiza cambios en tu plan según las necesidades de tu
                  negocio.
                </li>
                <li>
                  Reconocimientos: si superas el límite contratado en el mes, el
                  sistema te notificará automáticamente.
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} // Establecer el índice correspondiente
            >
              Idioma <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              FacturaGPT está disponible en inglés y español. Puedes cambiar el
              idioma en Ajustes &gt; General.
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              Divisa <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              Selecciona la moneda de visualización de facturación desde Ajustes
              &gt; General.
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(4)} // Establecer el índice correspondiente
            >
              Chats <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[4] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              Puedes eliminar conversaciones antiguas para mantener tu espacio
              organizado. Una vez eliminados, los chats no pueden recuperarse.
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(5)} // Establecer el índice correspondiente
            >
              Conexiones <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[5] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              Optimiza la integración de tus sistemas empresariales conectando
              FacturaGPT con otras herramientas.
              <ol>
                <li>
                  Ve a Ajustes &gt; Conexiones &gt; Nueva automatización para
                  configurar una integración personalizada.
                </li>
                <li>
                  También puedes acceder desde el botón “+” &gt; Automatiza para
                  la orquestración de flujos de trabajo.
                </li>
              </ol>
              <ConectionsGrayIcon />
              <p>
                Gestiona y supervisa todas las conexiones activas desde Ajustes
                &gt; Conexiones.
              </p>
              <div className={styles.YourAccountConfigIcons}>
                <SettingGrayIcon /> &gt; <GrayDotsAppIcon />
              </div>
            </div>
          </div>
        </div>
      </TemplateArticleHelp>
    </div>
  );
};

export default YourAccount;
