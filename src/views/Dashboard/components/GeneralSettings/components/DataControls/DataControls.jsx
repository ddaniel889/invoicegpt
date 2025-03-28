import React, { useState } from "react";
import styles from "./DataControls.module.css";
import Button from "../../../Button/Button";
import ModalBlackBgTemplate from "../../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import { ReactComponent as WhiteLock } from "../../../../assets/WhiteLock.svg";

import HeaderCard from "../../../HeaderCard/HeaderCard";
import { useNavigate } from "react-router-dom";
const DataControls = ({ setShowImportContacts }) => {
  const [deleteChats, setDeleteChats] = useState(false);

  const close = () => {
    setDeleteChats(false);
  };

  const navigate = useNavigate();
  return (
    <div>
      <div className={styles.labelGeneral}>
        <p>Export Data</p>{" "}
        <Button
          type="white"
          action={() => {
            navigate("/admin/contacts", { state: { showImport: true } });
          }}
        >
          Export
        </Button>
      </div>
      <div className={styles.labelGeneral}>
        <p>Export contacts</p>{" "}
        <Button
          type="white"
          action={() => {
            navigate("/admin/contacts", { state: { showImport: true } });
          }}
        >
          Export
        </Button>
      </div>
      <div className={styles.labelGeneral}>
        <p>Export assets</p>{" "}
        <Button
          type="white"
          action={() => {
            navigate("/admin/products", { state: { showImport: true } });
          }}
        >
          Export
        </Button>
      </div>
      <div className={styles.labelGeneral}>
        <p>Delete account</p>{" "}
        <Button
          type="discard"
          headerStyle={{ background: "#DC3545", borderRadius: "999px" }}
          action={() => setDeleteChats(true)}
        >
          Delete
        </Button>
      </div>

      {deleteChats && (
        <ModalBlackBgTemplate close={close}>
          <HeaderCard
            title={"¿Quieres borrar todos tus chats?"}
            setState={setDeleteChats}
          >
            <Button type="white" action={() => setDeleteChats(false)}>
              Descartar
            </Button>
            <Button type="discard">
              Eliminar chats <WhiteLock />
            </Button>
          </HeaderCard>
          <div className={styles.deleteChatsContainer}>
            <p>
              Si eliminas tus chats se perderán todos los conversaciones
              guardadas
            </p>
            <div className={styles.password}>
              <span>Introduce tu contraseña</span>
              <div>
                <input type="password" placeholder="****" />
                <span>Debes introducir tu contraseña</span>
              </div>
            </div>
          </div>
        </ModalBlackBgTemplate>
      )}
    </div>
  );
};

export default DataControls;
