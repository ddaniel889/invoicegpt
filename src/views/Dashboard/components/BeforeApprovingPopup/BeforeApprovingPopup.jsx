import React, { useState } from "react";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../HeaderCard/HeaderCard";
import styles from "./BeforeApprovingPopup.module.css";
import Button from "../Button/Button";
import { ReactComponent as CheckedGreenLockBlackIcon } from "../../assets/checkedGreenLockBlackIcon.svg";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import useCloseOnEsc from "../../../../utils/useClose";
const BeforeApprovingPopup = ({
  setBeforeApproveDocument,
  setApproveDocument,
}) => {
  const close = () => {
    setBeforeApproveDocument(false);
  };

  useCloseOnEsc(setBeforeApproveDocument)

  const [stateStripe, setStateStripe] = useState("Pagado");
  return (
    <div>
      <ModalBlackBgTemplate
        close={close}
        customStyle={{
          maxHeight: "fit-content",
          minHeight: "fit-content",
          width: "600px"
        }}>
        <HeaderCard
          title={"Información importante antes de aprobar"}
          setState={setBeforeApproveDocument}
        >
          <Button action={() => setApproveDocument(true)}>Aprobar</Button>
        </HeaderCard>
        <div className={styles.BeforeApproving}>
          <CheckedGreenLockBlackIcon />
          <p>
            {" "}
            Tu documento es un <span className={styles.draft}>Borrador</span>,
            modifica el estado antes de aprobar el documento, solo los
            documentos con estado <span className={styles.paid}>Pagado</span>{" "}
            tienen impacto en Gastos y Ingresos
          </p>
          <p>¿Quieres cambiar el estado?</p>
          <div className={styles.dropdownContainer}>
            <CustomDropdown
              editable={true}
              editing={true}
              scrollDropdown={true}
              heightScroll={"80px"}
              options={[
                "Pagado",
                "Pendiente",
                "Incumplido",
                "Vencido",
                "Anulado",
              ]}
              stateStripe={true}
              selectedOption={stateStripe}
              setSelectedOption={(option) => {
                console.log("optionooooooooooooooooo", option);
                setStateStripe(option);
              }}
            />
          </div>
          {/* <p>
            Una vez aprobado, solo se podrá modificar el estado del documento.
            En caso de error, tendrás que crear un documento rectificativo.
          </p> */}
        </div>
      </ModalBlackBgTemplate>
    </div>
  );
};

export default BeforeApprovingPopup;
