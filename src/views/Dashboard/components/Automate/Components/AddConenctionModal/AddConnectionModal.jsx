import React from "react";
import Header from "./components/Header";
import styles from "./addConnection.module.css";
import HeaderCard from "../../../HeaderCard/HeaderCard";
const AddConnectionModal = ({
  children,
  type,
  icon,
  close,
  headerColor,
  IconHeader,
  customCss
}) => {
  return (
    <div onClick={close} className={customCss ? styles.containerCustom : styles.container}>
      <div onClick={(e) => e.stopPropagation()} className={styles.content}>
        {/* <Header
          headerColor={headerColor}
          type={type}
          icon={icon}
          close={close}
        /> */}
        <HeaderCard
          title={
            <div className={styles.title}>
              Añadir conexión con {type}
              {IconHeader && (
                <div className={styles.iconTitle}>
                  <IconHeader style={{ height: "30px", width: "30px" }} />
                </div>
              )}
            </div>
          }
          setState={close}
        />
        <div className={styles.children_content}>{children}</div>
      </div>
    </div>
  );
};

export default AddConnectionModal;
