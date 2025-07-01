import React, { useEffect, useRef, useState } from "react";
import styles from "./cardAutomate.module.css";
import CircleDeleteSVG from "../../svgs/CircleDeleteSVG";
// import ConfirmationPopup from "../../../ConfirmationPopup/ConfirmationPopup";
// import { deleteAutomation } from "../../../../../../actions/automate";
import { ReactComponent as PencilEdit } from "../../../../assets/pencilEdit.svg";
import { useDispatch, useSelector } from "react-redux";
import { setAutomateSelected } from "../../../../../../slices/automateSlices";
import { useTranslation } from "react-i18next";
import { formatAgoDate } from "../../../../../../utils/agoDateUtil";
import { useLocation, useNavigate } from "react-router-dom";
// import { useLocation, useParams } from "react-router-dom";

const CardAutomate = ({
  name,
  image,
  available = true,
  // contactType,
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
  // prueba,
  labelsNames,
  actionsVariables,
  customStyles,
  action,
  fromWhere,
  searchTerm,
  description,
  // handleCloseNewClient,
  showDeletePopup = () => {}, 
  setShowDeletePopup,
  setSelectedAutomateToDelete,
  close,
  data_contain_styles={},
  setHideAutomate,
  // handleAnimationEffect
}) => {
  // const params = useLocation()
  const [t] = useTranslation("Preview");
  
  const dispatch = useDispatch();

  const [variables, setVariables] = useState([]);
  const { automateSelected } = useSelector((state) => state.automate);
  const [iconSkeleton, setIconSkeleton] = useState(false);
  const navigate = useNavigate()
  const location = useLocation()
  // const handleDelete = async () => {
  //   const res = await dispatch(
  //     deleteAutomation({
  //       automationId: automationData.id,
  //       userId: automationData.userId,
  //     })
  //   );
  //   return res;
  // };


  const addFilterPath = (nuevoFiltro) => {
    const searchParams = new URLSearchParams(location.search);
    // searchParams.delete('search');
    searchParams.delete('filter');
    // searchParams.delete('page');
    // searchParams.delete('search');


    // navigate({
    //   pathname: location.pathname,
    //   search: `?automation=${nuevoFiltro}`,
    // }, { replace: true }); 
  }

  useEffect(() => {
    if (labelsNames) {
      const filtros = [];

      labelsNames.forEach((filtro) => {
        filtro.conditions.forEach((variable) => {
          filtros.push(variable);
        });
      });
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

    const regex = new RegExp(`(${highlight})`, "gi");
    const parts = text.split(regex);

    return (
      <span>
        {parts.map((part, i) => {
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
         setHideAutomate &&  setHideAutomate(true)
         onCardClick && onCardClick(id)
          if (fromPanel) {
            available && typeContent(type, automateSelected);
            if(automationData.id && window.location.search){

              addFilterPath()
              setTimeout(() => {

                window.history.pushState(
                  {},
                  "",
                  `${window.location.pathname}?automation=${automationData.id}`
                );
              },300)
            }else{
              window.history.pushState(
                {},
                "",
                `${window.location.pathname}`
              );

            }
          } else {
   
            if (!labelsNames && available && typeContent) {
              typeContent(type, automationData);
            } else {
              action && action();
            }

            if (fromWhere === "selectedAutomate") {
              dispatch(setAutomateSelected(automationData));
              addFilterPath()

               setTimeout(() => {

                window.history.pushState(
                  {},
                  "",
                  `${window.location.pathname}?automation=${automationData.id}`
                );
              },300)

            }
          }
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
          <div className={`${styles.icon} ${contentTelematel && `${styles.boxShadow}`}`}>
           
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
                  {formatAgoDate({dateString: automationData?.updatedAt,t})}

                </span>
              </div>
            ) : fullContent ? (
              <div>
                {t("noTitleIn")} {automationData?.type}{" "}
                <span className={styles.dateAutomate}>
               
                {formatAgoDate({dateString: automationData?.updatedAt,t})}
 
                </span>
              </div>
            ) : null}

            {labelsNames ? (
              <div className={styles.labelsContainer} ref={carouselRef}>
                {variables.map((variable) => {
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
                typeContent(automationData.type, automationData, true);
              }}
              className={styles.button_edit}
            >
              <PencilEdit />
            </button>
            <div
              onClick={(e) => {
                e.stopPropagation();
                // setShowDeletePopup(true);
                setSelectedAutomateToDelete(automationData)
                showDeletePopup()
                // dispatch(setShowModal('deleteAutomate'))
                // close()
              }}
            >
              <CircleDeleteSVG />
            </div>
          </div>
        )}
      </div>
    </React.Fragment>
  );
};

export default CardAutomate;
