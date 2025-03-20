import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./Transactions.module.css";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as BlackWarningIcon } from "../../../assets/BlackWarningIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as HouseIcon } from "../../../assets/HouseIcon.svg";
import { ReactComponent as RocketIcon } from "../../../assets/rocketIcon.svg";
import { ReactComponent as ArrowRightText } from "../../../assets/arrowRightText.svg";
import { ReactComponent as FilterIconBars } from "../../../assets/S3/filterIconBars.svg";
import { ReactComponent as PenIconOutline } from "../../../assets/PenIconOutlineGray.svg";
import { ReactComponent as TransactionsGreenIcon } from "../../../assets/TransactionsGreenIcon.svg";

import { ReactComponent as ContactsGreenIcon } from "../../../assets/ContactsGreenIcon.svg";
import { ReactComponent as DownloadButtonIcon } from "../../../assets/DownloadButtonIcon.svg";

const Transactions = ({setSelectedCategory}) => {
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
        title={"Transacciones"}
        description="Optimiza la gestión financiera mediante conciliación automatizada y reportes en tiempo real con Stripe. Facilita la generación de facturas, aprobación de documentos y automatización de pagos y cobros."
        Icon={TransactionsGreenIcon}
        setSelectedCategory={setSelectedCategory}
      >
        <div className={styles.articlesContent}>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(1)} // Establecer el índice correspondiente
            >
              Emisión y gestión de facturas <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[1] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
       Crea una factura desde "+" &gt; Nueva Factura o directamente desde la ficha de un contacto.
          <div style={{ margin: "20px auto", width: "fit-content" }}>
                <PenIconOutline />
              </div>
            </div>
            Configura ubicación y recurrencia de facturas, con opción de renombrar documentos generados.
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} // Establecer el índice correspondiente
            >
              Consultas en transacciones <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
             Analiza transacciones desde el chat de FacturaGPT con análisis generativo o consulta “Ingresos y Gastos” en el panel de control.
             
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              Aprobación de Documentos <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
                Solo el administrador y editores pueden aprobar documentos. Los colaboradores requieren permisos específicos para gestionar documentos facturables.
                <ul>
                    <li>Revisión y autorización de facturas, órdenes de pago y transacciones.</li>
                    <li>Flujo de aprobación configurable según roles dentro de la empresa.</li>
                    <li>Notificaciones automáticas sobre documentos pendientes de aprobación.</li>
                </ul>

            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              Estados en una transacción <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
        Cada documento impacta en la contabilidad según su estado financiero:
             <ul>
                <li>Borrador → En edición, sin efectos fiscales.</li>
                <li>Pendiente → A la espera de pago.</li>
                <li>Incumplido → No pagado en el plazo acordado.</li>
                <li>Vencido → Superó la fecha límite sin recibir el importe.</li>
                <li>Anulado → Documento cancelado, sin impacto contable.</li>
                <li>Pagado → Pago recibido y registrado.</li>
             </ul>
            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(4)} // Establecer el índice correspondiente
            >
              Automatización de Pagos y Domiciliaciones <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[4] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
                Registra y categoriza automáticamente los pagos en ingresos y gastos. Permite automatizar pagos a proveedores y gestionar domiciliaciones de forma eficiente, evitando retrasos y optimizando la conciliación financiera.
              <ol>
                <li>Accede a “+” &gt; Automatiza.</li>
                <div style={{ margin: "20px auto", width: "fit-content" }}>
                <ConectionsGrayIcon />
              </div>
                <li>Selecciona “Stripe” y define las condiciones del pago.</li>
                <li>Configura la recurrencia del pago:
                    <ul>
                        <li>Pagos únicos o recurrentes (mensual, semanal, anual).</li>
                        <li>Métodos de pago disponibles: SEPA, tarjetas, transferencias bancarias.</li>
                    </ul>
                </li>
                <li>Habilita alertas de vencimiento para recibir recordatorios antes del pago.</li>
                <li>Guarda y activa la automatización para que FacturaGPT gestione los pagos de forma automática.</li>
              </ol>
              <br />
              <br />
              Automatiza tus pagos con FacturaGPT y mantén un control financiero sin esfuerzo.
             
            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(4)} // Establecer el índice correspondiente
            >
              Reembolsos Stripe (en progreso) <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[4] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
             Próximamente, FacturaGPT permitirá gestionar reembolsos automatizados de facturas y activos a través de Stripe.
            </div>
          </div>
        </div>
      </TemplateArticleHelp>
    </div>
  );
};

export default Transactions;
