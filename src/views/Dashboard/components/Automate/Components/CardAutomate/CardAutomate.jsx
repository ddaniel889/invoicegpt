import React, { useEffect, useRef, useState } from "react";
import styles from "./cardAutomate.module.css";
import CircleDeleteSVG from "../../svgs/CircleDeleteSVG";
import ConfirmationPopup from "../../../ConfirmationPopup/ConfirmationPopup";
import { deleteAutomation } from "../../../../../../actions/automate";
import { ReactComponent as PencilEdit } from "../../../../assets/pencilEdit.svg";
import { useDispatch, useSelector } from "react-redux";
import { setAutomateSelected } from "../../../../../../slices/automateSlices";
import { useTranslation } from "react-i18next";
import AgoDate, { agoDateUtil } from "../../../../../../utils/agoDateUtil";
import { useLocation, useParams } from "react-router-dom";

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
  description,
  handleCloseNewClient,
  showDeletePopup, 
  setShowDeletePopup,
  setSelectedAutomateToDelete,
  close,
  data_contain_styles={}
}) => {
  const params = useLocation()
  console.log('params',window.location)
  const [t] = useTranslation("Preview");
  const dispatch = useDispatch();
  // const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [variables, setVariables] = useState([]);
  const { automateSelected } = useSelector((state) => state.automate);
  const [iconSkeleton, setIconSkeleton] = useState(false);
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

  const findTerm = (text, highlight) => {
    if (!highlight.trim()) return <span>{text}</span>;

    // Usamos una expresión regular para encontrar todas las coincidencias (incluyendo subcadenas)
    const regex = new RegExp(`(${highlight})`, "gi");
    const parts = text.split(regex);

    return (
      <span>
        {parts.map((part, i) => {
          // Comparamos en minúsculas para hacerlo case-insensitive
          if (part.toLowerCase() === highlight.toLowerCase()) {
            return (
              <strong style={{ color: "black" }} key={i}>
                {part}
              </strong>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </span>
    );
  };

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
            if(automationData.id && window.location.search){

              window.history.pushState(
                {},
                "",
                `${window.location.pathname}?automation=${automationData.id}`
              );
            }else{
              console.log('window.location.pathnamewindow.location.pathname',window.location.pathname)
              window.history.pushState(
                {},
                "",
                `${window.location.pathname}`
              );

            }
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
              window.history.pushState(
                {},
                "",
                `${window.location.pathname}?automation=${automationData.id}`
              );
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
        <div className={styles.data_contain} style={data_contain_styles}>
          {console.log("imagen")}
          <div className={contentTelematel && `${styles.boxShadow}`}>
            <div
              style={iconSkeleton ? { opacity: "0" } : { opacity: "1" }}
              className={styles.loadingImage}
            ></div>
            <img
              className={styles.image}
              src={image}
              alt="logo"
              onLoad={() => setIconSkeleton(true)}
              style={contentTelematel && { width: "34px", height: "34px" }}
            />
          </div>
          <div className={styles.title}>
            {nameTitle ? (
              <div
                style={{
                  fontSize: description && "14px",
                  margin: "0px",
                  ...customStyles,
                  fontWeight: searchTerm ? "400" : "550",
                  color: searchTerm ? "gray" : "#1e1e20",
                }}
              >
                {searchTerm ? findTerm(nameTitle, searchTerm) : nameTitle}{" "}
                <span className={styles.dateAutomate}>
                  {" "}
                  <AgoDate
                    dateString={
                      automationData?.updatedAt
                        ? Date.parse(automationData.updatedAt)
                        : automationData?.createdAt
                        ? Date.parse(automationData.createdAt)
                        : null
                    }
                  />
                </span>
              </div>
            ) : fullContent ? (
              <div>
                {t("noTitleIn")} {automationData?.type}{" "}
                <span className={styles.dateAutomate}>
                <AgoDate
                    dateString={
                      automationData?.updatedAt
                        ? Date.parse(automationData.updatedAt)
                        : automationData?.createdAt
                        ? Date.parse(automationData.createdAt)
                        : null
                    }
                  />
                </span>
              </div>
            ) : null}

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
                  fontWeight: searchTerm ? "300" : "500",
                  margin: "4px 0px",
                  fontSize: description ? "12px" : "13px",
                }}
                className={styles.automate_name}
              >
                {searchTerm ? findTerm(name, searchTerm) : name}
              </p>
            )}

            {description && (
              <div style={{ fontSize: "10px" }}>{description}</div>
            )}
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
                close()
                console.log('seleccionando la vaina para eliminar',automationData)
                setSelectedAutomateToDelete(automationData)
              }}
            >
              <CircleDeleteSVG />
            </div>
          </div>
        )}
      </div>
      {/* {showDeletePopup && (
        <ConfirmationPopup
          onClose={() => setShowDeletePopup(false)}
          message={t("wantToDeleteAutomation")}
          titleMessage={t("deleteAutomation")}
          handleAccept={handleDelete}
          customStyles={{
            minHeight: "300px",
          }}
          customStylesMessage={{
            textAlign: "center",
          }}
          handleCloseNewClient={handleCloseNewClient}
        />
      )} */}
    </React.Fragment>
  );
};

export default CardAutomate;
