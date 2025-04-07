import { useState } from "react";
import styles from "./PlanUpdatedModal.module.css";
import closeGray from "../../assets/closeGray.svg";
import greenTick from "../../assets/greenTick.svg";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import SeeHistory from "../SeeHistory/SeeHistory";
const PlanUpdatedModal = ({ onClose, setSeeHistory, seeHistory }) => {
  const [isClosing, setIsClosing] = useState(false);
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        handleClose();
      }}
      className={`${styles.modalOverlay} ${isClosing ? styles.fadeOut : ""}`}
    >
      <div
        onClick={(e) => {
          e.stopPropagation();
        }}
        className={`${styles.modalContent} ${isClosing ? styles.scaleDown : ""}`}
      >
     
        <HeaderCard title="¡Plan actualizado con éxito!" setState={handleClose}>
          <Button
            type="white"
            action={() => {
              onClose();
              setSeeHistory(true);
            }}
          >
            Ver Historial
          </Button>
          <Button action={handleClose}>Aceptar</Button>
        </HeaderCard>
        <div className={styles.upgradePlanContent}>
          <div className={styles.checkCircle}>
            <img src={greenTick} alt="greenTick" />
          </div>
          <span className={styles.upgradePlanText}>
            La facturación se realizará el primer día de cada mes, teniendo en
            cuenta los documentos reconocidos durante el mes anterior.
          </span>
          <span className={styles.upgradePlanText}>
            Si superas los límites de tu plan actual, solicitaremos tu
            autorización antes de realizar cualquier cargo adicional.
          </span>
        </div>
     
      </div>
    </div>
  );
};

export default PlanUpdatedModal;
