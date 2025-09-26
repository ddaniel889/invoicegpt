import { useTranslation } from "react-i18next";
import React, { useState, useRef, useEffect } from "react";
import styles from "../CreateParameterPopup.module.css";
import { ReactComponent as IconHelp } from "../../../assets/HelpExclamationIcon.svg";
import { ReactComponent as IconRelationFieldToField } from "../../../assets/RelationFieldToFieldIcon.svg";
import BasicAdvancedSelector from "../components/BasicAdvancedSelector";
import EditableField from "../components/EditableField";
import ManyToManyRelationship from "./ManyToManyRelationship/ManyToManyRelationship";
import OneToMany from "./OneToMany/OneToMany";
import ActionDropdown from "../../ActionDropdown/ActionDropdown";
import CustomNotify from "../../../screens/Automate/Components/SectionsAutomate/CustomNotify/CustomNotify";
import ParameterNavigation from "../../NavigationPopups/ParameterNavigation/ParameterNavigation";
import { FaChevronDown } from "react-icons/fa";
import { typeVariable } from "../../NavigationPopups/ParameterNavigation/TypeVariable";
import RelationshipsFormulas, { FormulaJSONProvider } from "./RelationshipsFormulas/RelationshipsFormulas";

const DatabaseRelationship = ({ parameterData, handleChange }) => {
  const [t] = useTranslation("Contacts");
  const [showParameterPopup, setShowParameterPopup] = useState(false);
  const parameterButtonRef = useRef(null);
  const popupRef = useRef(null);

  const formAutomateContainerRef = React.useRef(null);

  const handleConfigurationChange = React.useCallback(
    (key, value) => {
      if (key === "showContentCustomNotify") {
        handleChange({
          name: "showContentCustomNotify",
          newValue: value,
        });
      } else {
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
      key: "oneToOne",
      type: t("oneToOne"),
      description: t("oneToOneDescription"),
      explanation: t("oneToOneExplanation"),
    },
    {
      key: "oneToMany",
      type: t("oneToMany"),
      description: t("oneToManyDescription"),
      explanation: t("oneToManyExplanation"),
    },
    {
      key: "manyToMany",
      type: t("manyToMany"),
      description: t("manyToManyDescription"),
      explanation: t("manyToManyExplanation"),
    },
  ];


  return (
    <div>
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

        {showParameterPopup && (
          <div ref={popupRef} className={styles.parameterPopup}>
            <ParameterNavigation
              setParameterType={handleParameterTypeChange}
              initialParameterType={parameterData.FormulaType}
            />
          </div>
        )}
      </div>
    

      <p className={styles.textContent}>{t("relationshipsType")}</p>
      <div className={styles.databaseRelationshipContainer}>
        {databaseRelationship.map((item, index) => (
          <div
            key={index}
            className={`${styles.databaseRelationshipItem} ${parameterData?.databaseRelationship === item.key ? styles.active : ""}`}
            onClick={() =>
              handleChange({
                name: "databaseRelationship",
                newValue: item.key,
              })
            }
          >
            <div className={styles.databaseRelationshipItemContent}>
              <div className={styles.databaseRelationshipItemHeader}>
                <div className={styles.databaseRelationshipOption}>
                  <input
                    type="radio"
                    name="databaseRelationship"
                    value={item.key}
                    checked={parameterData?.databaseRelationship === item.key}
                    onChange={() =>
                      handleChange({
                        name: "databaseRelationship",
                        newValue: item.key,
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
    
      <BasicAdvancedSelector
        selectedMode={parameterData.modeRelationship || "basic"}
        onModeChange={(mode) =>
          handleChange({ target: { name: "modeRelationship", value: mode } })
        }
      />
      {parameterData.modeRelationship === "basic" ? (
        <div>
          {parameterData.databaseRelationship === "oneToOne" && (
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

          {parameterData.databaseRelationship === "oneToMany" && (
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

          {parameterData.databaseRelationship === "manyToMany" && (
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
          {parameterData.databaseRelationship === "oneToOne" && (
            <FormulaJSONProvider>
            <>
              <p className={styles.textContent}>{t("oneToOne")}</p>
              <ActionDropdown
                type={"oneToOne"}
                data={parameterData?.oneToOneSelectedOption}
                initialVariable={parameterData?.oneToOneSelectedOption}
                handleOptionChange={(option) => {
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
              databaseRelationship: parameterData.databaseRelationship,
              oneToOneRelationships: parameterData.oneToOneRelationships
            }} 
            handleChange={handleChange} 
          /> */}

            </>
              </FormulaJSONProvider>

          )}

          {parameterData.databaseRelationship === "oneToMany" && (
            <OneToMany
              handleChange={handleChange}
              parameterData={parameterData}
            />
          )}

          {parameterData.databaseRelationship === "manyToMany" && (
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
