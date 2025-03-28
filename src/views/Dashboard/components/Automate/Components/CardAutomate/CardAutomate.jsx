import React, { useState } from "react";
import styles from "./cardAutomate.module.css";
import CircleDeleteSVG from "../../svgs/CircleDeleteSVG";
import ConfirmationPopup from "../../../ConfirmationPopup/ConfirmationPopup";
import { deleteAutomation } from "../../../../../../actions/automate";
import { ReactComponent as PencilEdit } from "../../../../assets/pencilEdit.svg";
import { useDispatch } from "react-redux";

const CardAutomate = ({
  name,
  image,
  available = true,
  contactType,
  typeContent,
  type,
  fullContent,
  isActive,
  onCardClick,
  last,
  fromPanel,
  automationData,
  nameTitle,
  contentTelematel,
  id,
  prueba
}) => {
  const dispatch = useDispatch();
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const handleDelete = async () => {
    console.log("Deleting automation...", automationData);
    const res = await dispatch(
      deleteAutomation({
        automationId: automationData.id,
        userId: automationData.userId,
      })
    );
    return res;
  };
  console.log("prueba 123 ==>", prueba, typeContent);
  return (
    <React.Fragment key={id}>
      <div
        onClick={() => {
          console.log("type 654 ==>", type);
          console.log("available 654 ==>", available);
          console.log("typeContent 654 ==>", typeContent);
          console.log("automationData 654 ==>", automationData);
          available && typeContent(type, automationData);
        }}
        className={`${contentTelematel === "contentTelematel" ? styles.contentTelematel : styles.content} 
        ${fromPanel && styles.content_panel} 
        ${isActive ? styles.content_active : ""}
        ${!available ? styles.content_disabled : ""}
        `}
        style={{ borderBottom: !last && !fromPanel && "1px solid #e2f4f0" }}
      >
        <div className={styles.data_contain}>
          <div className={contentTelematel && `${styles.boxShadow}`}>
            <img
              className={styles.image}
              src={image}
              alt="logo"
              style={contentTelematel && { width: "34px", height: "34px" }}
            />
          </div>
          <div className={styles.title}>
            {nameTitle && (
              <h3 style={{ fontSize: "14px", margin: "0px" }}>{nameTitle}</h3>
            )}
            <p
              style={{
                marginBottom: !fromPanel && "4px",
                marginTop: nameTitle && "4px",
              }}
              className={styles.automate_name}
            >
              {name}
            </p>

            {/* {!fromPanel && fullContent && (
              <p className={styles.contact}>
                {contactType || "Nombre de la automatización"}
              </p>
            )} */}
          </div>
        </div>
        {fullContent && (
          <div className={styles.buttons_contains}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                console.log("typeContent 123 ==>", prueba, typeContent);
                typeContent(automationData.type, automationData, true)
              }}
              className={styles.button_edit}
            >
              <PencilEdit />
            </button>
            <div
              onClick={(e) => {
                e.stopPropagation();
                setShowDeletePopup(true);
              }}
            >
              <CircleDeleteSVG />
            </div>
          </div>
        )}
      </div>
      {showDeletePopup && (
        <ConfirmationPopup
          onClose={() => setShowDeletePopup(false)}
          message="¿Estás seguro de que deseas eliminar esta automatización?"
          titleMessage="Eliminar Automatización"
          handleAccept={handleDelete}
          customStyles={{
            minHeight: "300px",
            padding: "20px 0px",
          }}
          customStylesMessage={{
            textAlign: "center",
          }}
        />
      )}
    </React.Fragment>
  );
};

export default CardAutomate;
