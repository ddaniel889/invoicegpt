import React from "react";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import styles from "./CancelDocument.module.css";
import { ReactComponent as WhiteLock } from "../../assets/WhiteLock.svg";
const WantCancelDocument = ({ setWantCancelDocument }) => {
  const close = () => {
    setWantCancelDocument(false);
  };
  return (
    <div>
      <div>
        {" "}
        <div>
          <ModalBlackBgTemplate close={close} customStyle={{ width: "700px" }}>
            <HeaderCard
              title={"¿Quieres anular el documento?"}
              setState={setWantCancelDocument}
            >
              <Button type="white">Descartar</Button>
              <Button type="discard">
                Anular <WhiteLock />{" "}
              </Button>
            </HeaderCard>
            <div className={styles.wantCancellDocument}>
              Al anular un documento este no se podrá modificar y se eliminará
              en un plazo de 30 días
            </div>
          </ModalBlackBgTemplate>
        </div>
      </div>
    </div>
  );
};

export default WantCancelDocument;
