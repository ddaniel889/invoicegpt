import React, { useEffect, useRef, useState } from "react";
import styles from "./cardAutomate.module.css";
import CircleDeleteSVG from "../../svgs/CircleDeleteSVG";
import ConfirmationPopup from "../../../ConfirmationPopup/ConfirmationPopup";
import { deleteAutomation } from "../../../../../../actions/automate";
import { ReactComponent as PencilEdit } from "../../../../assets/pencilEdit.svg";
import { useDispatch, useSelector } from "react-redux";
import { setAutomateSelected } from "../../../../../../slices/automateSlices";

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
  prueba,
  labelsNames,
  actionsVariables,
  customStyles,
  action,
  fromWhere,
  searchTerm,
}) => {
  const dispatch = useDispatch();
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [variables, setVariables] = useState([]);
  const { automateSelected } = useSelector((state) => state.automate);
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

  useEffect(() => {
    if (labelsNames) {
      const filtros = [];

      labelsNames.forEach((filtro) => {
        filtro.conditions.forEach((variable) => {
          filtros.push(variable);
        });
      });
      console.log("filtros 123 ==>", filtros);
      setVariables(filtros);
    }
  }, [labelsNames]);

  const carouselRef = useRef(null);

  useEffect(() => {
    const handleWheelScroll = (event) => {
      if (carouselRef.current) {
        event.preventDefault();
        carouselRef.current.scrollLeft += event.deltaY > 0 ? 50 : -50;
      }
    };

    const currentRef = carouselRef.current;
    if (currentRef) {
      currentRef.addEventListener("wheel", handleWheelScroll, {
        passive: false,
      });
    }
    return () => {
      if (currentRef) {
        currentRef.removeEventListener("wheel", handleWheelScroll);
      }
    };
  }, []);

  console.log("automationData 123 ==>", automationData);

  return (
    <React.Fragment key={id}>
      <div
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log("log de rastreo 123");
          if (fromPanel) {
            console.log("entro en if");
            available && typeContent(type, automateSelected);
          } else {
            console.log(
              "entro en else",
              automationData,
              !labelsNames,
              available,
              typeContent
            );
            if (!labelsNames && available && typeContent) {
              typeContent(type, automationData);
            } else {
              action && action();
            }

            if (fromWhere === "selectedAutomate") {
              console.log("entro en fromwhere");
              dispatch(setAutomateSelected(automationData));
            }
          }

          console.log("automationData onCLick ==>", automationData);
        }}
        className={`${contentTelematel === "contentTelematel" ? styles.contentTelematel : styles.content} 
        ${fromPanel && styles.content_panel} 
        ${isActive ? styles.content_active : ""}
        ${!available ? styles.content_disabled : ""}
        `}
        style={{
          borderBottom: !last && !fromPanel && "1px solid #e2f4f0",
          cursor: labelsNames && "default",
          ...customStyles,
        }}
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
              <h3
                style={{
                  fontSize: "14px",
                  margin: "0px",
                  ...customStyles,
                  fontWeight: searchTerm
                    ? nameTitle.toLowerCase().includes(searchTerm.toLowerCase())
                      ? "800"
                      : "500"
                    : "600",
                  color: searchTerm
                    ? nameTitle.toLowerCase().includes(searchTerm.toLowerCase())
                      ? "black"
                      : "gray"
                    : "#1e1e20",
                }}
              >
                {nameTitle}
              </h3>
            )}
            {labelsNames ? (
              <div className={styles.labelsContainer} ref={carouselRef}>
                {variables.map((variable) => {
                  console.log("variable 123 ==>", variable);
                  return (
                    <button
                      className={styles.buttonLabel}
                      onClick={(e) => {
                        e.stopPropagation();
                        actionsVariables && actionsVariables(variable);
                      }}
                    >
                      <span>{variable.title}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p
                style={{
                  marginBottom: !fromPanel && "4px",
                  marginTop: nameTitle && "4px",
                  ...customStyles,
                  fontWeight:
                    searchTerm && fromPanel
                      ? name
                          .toLowerCase()
                          .includes(searchTerm.toLowerCase())
                        ? "600"
                        : "500"
                      : "400",
                  color:
                    searchTerm && fromPanel
                      ? name
                          .toLowerCase()
                          .includes(searchTerm.toLowerCase())
                        ? "black"
                        : "gray"
                      : "#1e1e20",
                }}
                className={styles.automate_name}
              >
                {name}
              </p>
            )}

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
                typeContent(automationData.type, automationData, true);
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
