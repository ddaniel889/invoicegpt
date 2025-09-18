import { useTranslation } from "react-i18next";
import React, { useState, useRef, useEffect } from "react";
import styles from "../CreateParameterPopup.module.css";
import { ReactComponent as IconAdvertency } from "../../../assets/GreenExclamationIcon.svg";
import { ReactComponent as IconClock } from "../../../assets/ClockTimerIcon.svg";
import { ReactComponent as IconGmailCircle } from "../../../assets/gmailwithoutbg.svg";
import { ReactComponent as IconHelp } from "../../../assets/HelpExclamationIcon.svg";
import { ReactComponent as IconOutlookCircle } from "../../../assets/outlook-icon.svg";
import { ReactComponent as IconRelationFieldToField } from "../../../assets/RelationFieldToFieldIcon.svg";
import { ReactComponent as IconWhatsappCircle } from "../../../assets/whatsapp-icon-green.svg";
import BasicAdvancedSelector from "../components/BasicAdvancedSelector";
import Button from "../../Button/Button";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import EditableField from "../components/EditableField";
import ManyToManyRelationship from "./ManyToManyRelationship/ManyToManyRelationship";
import OneToMany from "./OneToMany/OneToMany";
import ActionDropdown from "../../ActionDropdown/ActionDropdown";
import RelationshipsFormulas from "./RelationshipsFormulas/RelationshipsFormulas";
import CustomNotify from "../../Automate/Components/SectionsAutomate/CustomNotify/CustomNotify";
import ParameterNavigation from "../../NavigationPopups/ParameterNavigation/ParameterNavigation";
import { FaChevronDown } from "react-icons/fa";
import { typeVariable } from "../../NavigationPopups/ParameterNavigation/TypeVariable";

const DatabaseRelationship = ({ parameterData, handleChange }) => {
  const [t] = useTranslation("Contacts");
  const [showParameterPopup, setShowParameterPopup] = useState(false);
  const parameterButtonRef = useRef(null);
  const popupRef = useRef(null);

  // Referencias necesarias para CustomNotify
  const formAutomateContainerRef = React.useRef(null);

  // Función para manejar cambios de configuración usando parameterData
  const handleConfigurationChange = React.useCallback(
    (key, value) => {
      if (key === "showContentCustomNotify") {
        // Manejar específicamente el showContentCustomNotify
        handleChange({
          name: "showContentCustomNotify",
          newValue: value,
        });
      } else {
        // Manejar otros cambios de configuración
        handleChange({
          name: key,
          newValue: value,
        });
      }
    },
    [handleChange]
  );

  const handleModalAddConnection = React.useCallback(() => {
    // Función para manejar la adición de conexiones
    console.log("Agregar conexión");
  }, []);

  const setShowCategory = React.useCallback(
    (value) => {
      handleChange({
        name: "showCategory",
        newValue: value,
      });
    },
    [handleChange]
  );

  const setSelectedEmailConnection = React.useCallback(
    (value) => {
      handleChange({
        name: "selectedEmailConnection",
        newValue: value,
      });
    },
    [handleChange]
  );

  // Función para manejar el cambio de tipo de parámetro
  const handleParameterTypeChange = React.useCallback(
    (parameterType) => {
      handleChange({
        name: "FormulaType",
        newValue: parameterType,
      });
      setShowParameterPopup(false);
    },
    [handleChange]
  );

  // Efecto para cerrar el popup cuando se hace clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target) &&
        parameterButtonRef.current &&
        !parameterButtonRef.current.contains(event.target)
      ) {
        setShowParameterPopup(false);
      }
    };

    if (showParameterPopup) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showParameterPopup]);
  const databaseRelationship = [
    {
      type: t("oneToOne"),
      description: t("oneToOneDescription"),
      explanation: t("oneToOneExplanation"),
    },
    {
      type: t("oneToMany"),
      description: t("oneToManyDescription"),
      explanation: t("oneToManyExplanation"),
    },
    {
      type: t("manyToMany"),
      description: t("manyToManyDescription"),
      explanation: t("manyToManyExplanation"),
    },
  ];

  // console.log('parameterData', parameterData)
  // console.log('oneToOneFormulaString:', parameterData.oneToOneFormulaString)
  // console.log('oneToManyFormulaString:', parameterData.oneToManyFormulaString)
  // console.log('manyToManyFormulaString:', parameterData.manyToManyFormulaString)
  // console.log('oneToOneRelationships:', parameterData.oneToOneRelationships)
  // console.log('oneToManyRelationships:', parameterData.oneToManyRelationships)
  // console.log('manyToManyRelationships:', parameterData.manyToManyRelationships)
  console.log('parameterData',parameterData)
  return (
    <div>
      {/* Div clickeable que muestra el tipo de parámetro actual */}
      <p className={styles.textContent}>{t("identifier")}</p>

      <div className={styles.identifierContainer}>
        <div
          ref={parameterButtonRef}
          className={styles.parameterTypeButton}
          onClick={() => setShowParameterPopup(!showParameterPopup)}
        >
          <span>
            {" "}
            {typeVariable[parameterData.FormulaType]
              ? React.createElement(typeVariable[parameterData.FormulaType], {})
              : React.createElement(typeVariable.formula, {})}
          </span>
          <FaChevronDown
            className={styles.dropdownArrow}
            style={{ transform: showParameterPopup ? "rotate(180deg)" : "" }}
          />
        </div>

        {/* Popup flotante con ParameterNavigation */}
        {showParameterPopup && (
          <div ref={popupRef} className={styles.parameterPopup}>
            <ParameterNavigation
              setParameterType={handleParameterTypeChange}
              initialParameterType={parameterData.FormulaType}
            />
          </div>
        )}
      </div>
      {/* <div className={styles.identifierContainer}>
        <EditableField
          title={t("identifier")}
          type="text"
          name="identifier"
          value={parameterData.identifier}
          onChange={handleChange}
          placeholder={t("tableNameVariableName")}
          toggleEdit={false}
        />
        <Button
          type="white"
          headerStyle={{ background: "transparent", border: "none" }}
        >
          {t("copy")}
        </Button>
      </div> */}

      <p className={styles.textContent}>{t("relationshipsType")}</p>
      <div className={styles.databaseRelationshipContainer}>
        {databaseRelationship.map((item, index) => (
          <div
            key={index}
            className={`${styles.databaseRelationshipItem} ${parameterData?.databaseRelationship === item.type ? styles.active : ""}`}
            onClick={() =>
              handleChange({
                name: "databaseRelationship",
                newValue: item.type,
              })
            }
          >
            <div className={styles.databaseRelationshipItemContent}>
              <div className={styles.databaseRelationshipItemHeader}>
                <div className={styles.databaseRelationshipOption}>
                  <input
                    type="radio"
                    name="databaseRelationship"
                    value={item.type}
                    checked={parameterData?.databaseRelationship === item.type}
                    onChange={() =>
                      handleChange({
                        name: "databaseRelationship",
                        newValue: item.type,
                      })
                    }
                  />
                </div>
                <p>{item.type}</p>
              </div>
              <p>{item.description}</p>
            </div>
            <span>
              <IconHelp />
              {item.explanation}
            </span>
          </div>
        ))}
      </div>
      <CustomNotify
        configuration={{
          showContentCustomNotify: parameterData.showContentCustomNotify || {
            info1: false,
            info2: false,
            info3: false,
            info4: false,
            info5: false,
            info6: false,
            info7: false,
            info8: false,
            info9: false,
          },
          notificateErrors: parameterData.notificateErrors || false,
          mailBox: parameterData.mailBox || { box1: false, box2: false },
          gmailTo: parameterData.gmailTo || [],
          gmailSubject: parameterData.gmailSubject || "",
          phoneListNotificate: parameterData.phoneListNotificate || [],
          mailBoxWhatsapp: parameterData.mailBoxWhatsapp || {
            box1: false,
            box2: false,
          },
          selectedEmailCustomNotify:
            parameterData.selectedEmailCustomNotify || null,
          selectedNumberCustomNotify:
            parameterData.selectedNumberCustomNotify || null,
          selectedOutlookCustomNotify:
            parameterData.selectedOutlookCustomNotify || null,
        }}
        handleConfigurationChange={handleConfigurationChange}
        emailConnections={parameterData.emailConnections || []}
        selectedEmailConnection={
          parameterData.selectedEmailConnection || "ejemplo@email.com"
        }
        setSelectedEmailConnection={setSelectedEmailConnection}
        setShowCategory={setShowCategory}
        setShowGmailModalAddConnection={handleModalAddConnection}
      />
      {/* <div className={styles.wantCreateWorkspace}>
           <div className={styles.wantCreateWorkspaceHeader}>
           <IconAdvertency />
            <div className={styles.wantCreateWorkspaceContent}>
              <p>{t("wantCreateWorkflow")}</p>
              <span>{t("wantCreateWorkflowDescription")}</span>
              <div className={styles.wantCreateWorkspaceIcons}>
                <div>
                  <IconGmailCircle />
                </div>
                <IconOutlookCircle />
                <IconWhatsappCircle />
              </div>
            </div>
           </div>
            <Button>{t("yesCreateWorkspace")}</Button>
          </div> */}
      <BasicAdvancedSelector
        selectedMode={parameterData.modeRelationship || "basic"}
        onModeChange={(mode) =>
          handleChange({ target: { name: "modeRelationship", value: mode } })
        }
      />
      {parameterData.modeRelationship === "basic" ? (
        <div>
          {parameterData.databaseRelationship === t("oneToOne") && (
            <EditableField
              key={`oneToOne-${parameterData.oneToOneFormulaString || ""}`}
              title={t("resultOneToOne")}
              type="text"
              name="oneToOneFormulaString"
              value={parameterData.oneToOneFormulaString || ""}
              onChange={handleChange}
              placeholder={t("tableNameVariableName")}
              toggleEdit={false}
            />
          )}

          {parameterData.databaseRelationship === t("oneToMany") && (
            <EditableField
              key={`oneToMany-${parameterData.oneToManyFormulaString || ""}`}
              title={t("resultOneToMany")}
              type="text"
              name="oneToManyFormulaString"
              value={parameterData.oneToManyFormulaString || ""}
              onChange={handleChange}
              placeholder={`${t("tableNameVariableName")}+${t("tableNameVariableName")}`}
              toggleEdit={false}
            />
          )}

          {parameterData.databaseRelationship === t("manyToMany") && (
            <EditableField
              key={`manyToMany-${parameterData.manyToManyFormulaString || ""}`}
              title={t("resultManyToMany")}
              type="text"
              name="manyToManyFormulaString"
              value={parameterData.manyToManyFormulaString || ""}
              onChange={handleChange}
              placeholder={`(${t("tableNameVariableName")}+${t("tableNameVariableName")}) + ${t("tableNameVariableName")}+${t("tableNameVariableName")}`}
              toggleEdit={false}
            />
          )}
        </div>
      ) : (
        <div>
          {parameterData.databaseRelationship === t("oneToOne") && (
            <>
              <p className={styles.textContent}>{t("oneToOne")}</p>
              <ActionDropdown
                type={"oneToOne"}
                data={parameterData?.oneToOneSelectedOption}
                initialVariable={parameterData?.oneToOneSelectedOption}
                handleOptionChange={(option) => {
                  // Generar formulaString personalizado para oneToOne
                  const formulaString = option?.tableName
                    ? `(${option.tableName}${option.variableName ? `/${option.variableName}` : ""})`
                    : "";

                  handleChange({
                    name: "oneToOneSelectedOption",
                    newValue: option,
                  });

                  handleChange({
                    name: "oneToOneFormulaString",
                    newValue: formulaString,
                  });
                }}
                placeholder={t("table/Variable")}
                showVariableModal={true}
                onVariableSelect={(type, variableData) => {
                  // Generar formulaString personalizado para oneToOne
                  const formulaString = variableData?.tableName
                    ? `(${variableData.tableName}${variableData.variableName ? `:${variableData.variableName}` : ""})`
                    : "";

                  handleChange({
                    name: "oneToOneSelectedOption",
                    newValue: variableData,
                  });

                  handleChange({
                    name: "oneToOneFormulaString",
                    newValue: formulaString,
                  });
                }}
                blockScrollClasses={["contentParameter"]}
              />
              {/* <RelationshipsFormulas 
            parameterData={{
              ...parameterData, 
              databaseRelationship: 'One to One',
              oneToOneRelationships: parameterData.oneToOneRelationships
            }} 
            handleChange={handleChange} 
          /> */}
            </>
          )}

          {parameterData.databaseRelationship === t("oneToMany") && (
            <OneToMany
              handleChange={handleChange}
              parameterData={parameterData}
            />
          )}

          {parameterData.databaseRelationship === t("manyToMany") && (
            <ManyToManyRelationship
              handleChange={handleChange}
              parameterData={parameterData}
            />
          )}

          <div className={styles.relationFieldToField}>
            <p>
              <IconRelationFieldToField />
              {t("relationFieldToField")}
            </p>
            <ul>
              <li>{t("relationFieldToField1")}</li>
              <li>{t("relationFieldToField2")}</li>
              <li>{t("relationFieldToField3")}</li>
              <li>{t("relationFieldToField4")}</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default DatabaseRelationship;
