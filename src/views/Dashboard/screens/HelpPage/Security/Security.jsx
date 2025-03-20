import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./Security.module.css";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as DotsNotification } from "../../../assets/DotsNotificationGray.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as HouseIcon } from "../../../assets/HouseIcon.svg";
import { ReactComponent as RocketIcon } from "../../../assets/rocketIcon.svg";
import { ReactComponent as ArrowRightText } from "../../../assets/arrowRightText.svg";
import { ReactComponent as FilterIconBars } from "../../../assets/S3/filterIconBars.svg";
import { ReactComponent as PenIconOutline } from "../../../assets/PenIconOutlineGray.svg";
import { ReactComponent as SecurityGreenIcon } from "../../../assets/SecurityGreenIcon.svg";
import { ReactComponent as BlackWarningIcon } from "../../../assets/BlackWarningIcon.svg";

import { ReactComponent as ContactsGreenIcon } from "../../../assets/ContactsGreenIcon.svg";
import { ReactComponent as DownloadButtonIcon } from "../../../assets/DownloadButtonIcon.svg";

const Security = ({setSelectedCategory}) => {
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
        title={"Seguridad"}
        description="En Ajustes puedes administrar la configuración de tu cuenta en FacturaGPT, asegurando que se adapte a tus necesidades y preferencias. Para más información visita la página de Términos y Política de Privacidad"
        Icon={SecurityGreenIcon}
        setSelectedCategory={setSelectedCategory}
      >
        <div className={styles.articlesContent}>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(1)} // Establecer el índice correspondiente
            >
              Cústodia de documentos <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[1] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              Periodo legal estándar: 4 años. Aunque algunas industrias requieren hasta 7 años de custodia documental.
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} // Establecer el índice correspondiente
            >
              Eliminar cuenta <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
          <BlackWarningIcon/>  Importante: El borrado de cuenta es permanente e irreversible. Se eliminarán todos tus documentos, configuraciones y datos almacenados.
          Cómo eliminar tu cuenta en FacturaGPT:
          <ol>
            <li>Accede a Ajustes &gt; Data Controls.</li>
            <li>Haz clic en Eliminar cuenta.</li>
            <li>Ingresa tu contraseña para confirmar.</li>
          </ol>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              Recuperación de acceso y contraseña olvidada <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
            Si olvidaste tu contraseña o no puedes acceder, sigue estos pasos para restablecerla:
         <br />
         <br />
         <ol>
            <li>En la pantalla de inicio de sesión, selecciona "¿Olvidaste tu contraseña?".</li>
            <li>Introduce el correo electrónico asociado a tu cuenta.</li>
            <li>Recibirás un código de validación por correo.</li>
            <li>Introduce el código en FacturaGPT.</li>
            <li>Crea una nueva contraseña y confírmala.</li>
            <li>Inicia sesión nuevamente con tu nueva contraseña.</li>
         </ol>
<br />
<br />
Si no recibes el código, revisa la carpeta de spam o espera unos minutos antes de intentarlo nuevamente.
            </div>
          </div>
        
        </div>
      </TemplateArticleHelp>
    </div>
  );
};

export default Security;
