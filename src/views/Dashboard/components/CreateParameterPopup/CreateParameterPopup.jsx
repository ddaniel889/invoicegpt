import React, { useState } from "react";
import styles from "./CreateParameterPopup.module.css";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import { useTranslation } from "react-i18next";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import { ReactComponent as CharacterParamIcon } from "../../assets/CharacterParamIcon.svg";
import { ReactComponent as TextBoxParamIcon } from "../../assets/TextBoxParamIcon.svg";
import { ReactComponent as UnitMeasureParamIcon } from "../../assets/UnitMeasureParamIcon.svg";
import { ReactComponent as DateParamIcon } from "../../assets/DateParamIcon.svg";
import { ReactComponent as LocationParamIcon } from "../../assets/LocationParamIcon.svg";

const CreateParameterPopup = ({ setState, setShowCreateParameter,setLocationState,setTypeLocation,locationParameter }) => {
  const [t] = useTranslation("Contacts");

  const [parameterType, setParameterType] = useState("input");
  const [parameterData, setParameterData] = useState({
    name: "",
    type: "input",
    value: "",
    value2: "", // solo se usará si el tipo lo requiere
  });

  const parameterOptions = [
    { type: "input", icon: <CharacterParamIcon />, label: "character" },
    { type: "textarea", icon: <TextBoxParamIcon />, label: "textBox" },
    { type: "selects", icon: <UnitMeasureParamIcon />, label: "unitMeasure" },
    { type: "date", icon: <DateParamIcon />, label: "date" },
    { type: "button", icon: <LocationParamIcon />, label: "location" },
  ];
  const handleChange = (eOrObj) => {
    // Si viene de un input nativo (event.target)
    if (eOrObj?.target) {
      const { name, value } = eOrObj.target;
      setParameterData((prev) => ({ ...prev, [name]: value }));
    } 
    // Si viene de un dropdown (objeto personalizado con name y newValue)
    else if (eOrObj?.name && eOrObj?.newValue !== undefined) {
      const { name, newValue } = eOrObj;
      setParameterData((prev) => ({ ...prev, [name]: newValue }));
    }
  };
  

  const handleAddParameter = () => {
    const newParam = {
      ...parameterData,
      id: Date.now(), // ID único
    };

    setState((prev) => ({
      ...prev,
      parameters: [...(prev.parameters || []), newParam],
    }));
    setShowCreateParameter(false);
    // Limpiar el formulario (opcional)
    setParameterData({
      name: "",
      type: parameterType,
      value: "",
      value2: "",
    });
  };

  const renderParameterInput = () => {
    switch (parameterType) {
      case "input":
        return (
          <input
            name="value"
            type="text"
            value={parameterData.value}
            onChange={handleChange}
            placeholder={t("parameterValue")}
          />
        );
      case "textarea":
        return (
          <textarea
            name="value"
            value={parameterData.value}
            onChange={handleChange}
            placeholder={t("parameterValue")}
          />
        );
      case "selects":
        return (
          <div className={styles.unitMeasure}>
            <CustomDropdown
              editable={true}
              editing={true}
              options={[
                t("length"),
                t("weight"),
                t("volumen"),
                t("time"),
                t("speed"),
              ]}
              customStyles={styles.noPadding}
              selectedOption={parameterData?.physicalQuantities}
              setSelectedOption={(option) =>
                handleChange({ name: "physicalQuantities", newValue: option })
              }
              father={'automate'}
            />
            <CustomDropdown
              editable={true}
              editing={true}
              options={[
                t("length"),
                t("weight"),
                t("volumen"),
                t("time"),
                t("speed"),
              ]}
              customStyles={styles.noPadding}
              selectedOption={parameterData?.unitMeasure}
              setSelectedOption={(option) =>
                handleChange({ name: "unitMeasure", newValue: option })
              } 
              father={'automate'}
            />
          </div>
        );
      case "date":
        return (
          <input
            name="value"
            type="date"
            value={parameterData.value}
            onChange={handleChange}
          />
        );
      case "button":
        return (
          <>
          <Button type="white" headerStyle={{ width: "100%" }} action={() =>{
            setTypeLocation('parameter')
           setLocationState(true)
          }}>
            {t("addLocation")} 
          </Button>
          {locationParameter?.email}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className={styles.CreateParameterPopup}>
      <div
        className={styles.bg}
        onClick={() => setShowCreateParameter(false)}
      ></div>
      <div className={styles.CreateParameterPopupContent}>
        <HeaderCard
          title={t("newParameterLinkeram")}
          setState={setShowCreateParameter}
        >
          <Button type="white">{t("discard")}</Button>
          <Button action={handleAddParameter}>{t("add")}</Button>
        </HeaderCard>

        <div className={styles.contentContiner}>
          <div className={styles.contentParameter}>
            <div>
              <p className={styles.textContent}>{t("parameterTitle")}</p>
              <input
                type="text"
                name="name"
                value={parameterData.title}
                onChange={handleChange}
                placeholder={t("parameterTitle")}
              />
            </div>

            <div className={styles.types}>
              {parameterOptions.map(({ type, icon, label }) => (
                <button
                  key={type}
                  onClick={() => {
                    setParameterType(type);
                    setParameterData((prev) => ({ ...prev, type }));
                  }}
                >
                  <div
                    className={parameterType === type ? styles.selected : ""}
                  >
                    {icon}
                  </div>
                  {t(label)}
                </button>
              ))}
            </div>

            <div>
              <p className={styles.textContent}>{t("parameterValue")}</p>
              {renderParameterInput()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateParameterPopup;
