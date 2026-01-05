import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useEffect, useState, useRef } from "react";
import styles from "./VariableListModal.module.css";
import { ReactComponent as PlusIconGray } from "../../assets/plusIconGray.svg";
import KIcon  from "../../assets/KIcon.svg";
import { getVariable } from "../../../../actions/user";
import SearchIconWithIcon from "../SearchIconWithIcon/SearchIconWithIcon";

const VariableListModal = ({
  type,
  setShowVariableListModal,
  setShowVariableModal,
  fromAutomateOut,
  setSelectedVariable,
  customStyles,
  searchTerm = "",
  setSearchTerm,
  triggerRef,
  showOnlySelected = true

}) => {
  const dispatch = useDispatch();
  const [showVariables, setShowVariables] = useState([]);
  const variables = useSelector((state) => state.variables.variables);
  const [t] = useTranslation("InvoiceForm");
  const modalRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    dispatch(getVariable({ type: type }));
  }, [dispatch]);

  useEffect(() => {
    if (Array.isArray(variables.data)) {
      if(type === 'typeOfAsset' && variables?.data[0]?.typesOfAssets) {
        setShowVariables(variables?.data[0]?.typesOfAssets)
      }else{
        if (showOnlySelected) {
          const filteredVariables = variables.data.filter(
            (variable) => variable.selected
          );
          setShowVariables(filteredVariables);
        } else {
          setShowVariables(variables.data);
        }
      }
    }
  }, [variables, showOnlySelected]);

  const calculatePosition = () => {
    if (fromAutomateOut) {
      return { left: type == "category" ? "" : "", top: "100%", minWidth: "100px", width: "100%" };
    }

    if (!triggerRef?.current) {
      // Fallback a valores por defecto si no hay triggerRef
      return { left: type == "category" ? "245px" : "460px" };
    }

    const triggerElement = triggerRef.current;
    const triggerRect = triggerElement.getBoundingClientRect();
    const modalWidth = 400; // min-width del modal
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Calcular posición horizontal
    let left = triggerRect.left;
    
    // Ajustar si el modal se saldría por la derecha
    if (left + modalWidth > viewportWidth) {
      left = viewportWidth - modalWidth - 10; // 10px de margen
    }
    
    // Asegurar que no se salga por la izquierda
    if (left < 10) {
      left = 10;
    }

    // Calcular posición vertical
    let top = triggerRect.bottom + 5; // 5px de separación del trigger
    
    // Ajustar si el modal se saldría por abajo
    const modalHeight = 300; // altura estimada del modal
    if (top + modalHeight > viewportHeight) {
      top = triggerRect.top - modalHeight - 5; // Mostrar arriba del trigger
    }

    return {
      left: `${left}px`,
      top: `${top}px`,
      position: 'fixed'
    };
  };

  return (
    <>
      <div
        className={styles.overlay}
        onClick={() => setShowVariableListModal(false)}
      ></div>
      <div
        ref={modalRef}
        className={styles.variableListModal}
        style={{
          ...calculatePosition(),
          ...customStyles,
        }}
      >
            <SearchIconWithIcon
        ref={searchInputRef}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        classNameIconRight={styles.searchContainerL}
        placeholder={t("searchVariables")}
        stylesComponent={{ padding: "0" }}
      >
        <>
          <div
            style={{ marginLeft: "5px" }}
            className={styles.searchIconsWrappers}
          >
            <img src={KIcon} alt="kIcon" />
          </div>
        </>
      </SearchIconWithIcon>
        {showVariables.length > 0 ? (
          <div className={styles.variablesList}>
            {showVariables.filter((variable) => variable.title.toLowerCase().includes(searchTerm.toLowerCase())).map((variable) => (
              <p key={variable._id} className={styles.variableItem}

              onMouseDown={() => {
                if(type === 'typeOfAsset') {
                  setSelectedVariable((prev) => ({
                    ...prev,
                    typeOfAsset: variable,
                  }));
                } }}
              onClick={() => {
                if (fromAutomateOut) {
                  setSelectedVariable({
                    ...(type === 'category' ? { category: variable } : { concept: variable }),
                  });
                } else {
                  setSelectedVariable((prev) => ({
                    ...prev,
                    ...(type === 'category' ? { category: variable } : { concept: variable }),
                  }));
                }
                setShowVariableListModal(false)
              }}
              >
                {t(variable.title) || variable.title}
              </p>
            ))}
          </div>
        ) : (
          <p>{t("noVariablesSelected")}.</p>
        )}
        <div
          className={styles.newConcept}
          onMouseDown={() => {
            if(type === 'typeOfAsset') {
            setShowVariableListModal(false);
            setShowVariableModal(true);
            }
          }}
          onClick={() => {
            setShowVariableListModal(false);
            setShowVariableModal(true);
          }}
        >
          <PlusIconGray />{" "}
          {type === "concept"
            ? t("newConcept")
            : type === "category"
              ? t("newCategory")
              : t("newVariable_generic", { type: t(type) })}
        </div>
      </div>
    </>
  );
};

export default VariableListModal;
