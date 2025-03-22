import React, { useState, useCallback, useMemo } from "react";
import HeaderCard from "../HeaderCard/HeaderCard";
import styles from "./GeneralSettings.module.css";
import { ReactComponent as GeneralIcon } from "../../assets/GeneralSettingIcon.svg";
import { ReactComponent as AccountSettingIcon } from "../../assets/AccountSettingIcon.svg";
import { ReactComponent as TeamSettingIcon } from "../../assets/TeamSettingIcon.svg";
import { ReactComponent as DataControlsSettingIcon } from "../../assets/DataControlsSettingIcon.svg";
import { ReactComponent as ConnectedAppsSettingIcon } from "../../assets/ConnectedAppsSettingIcon.svg";
import { ReactComponent as SecuritySettingIcon } from "../../assets/SecuritySettingIcon.svg";
import { ReactComponent as WhiteLock } from "../../assets/WhiteLock.svg";
import General from "./components/General";
import Team from "./components/Team/Team";
import AccountSettings from "../AccountSettings/AccountSettings";
import DataControls from "./components/DataControls/DataControls";
import ConnectedApps from "./components/ConnectedApps/ConnectedApps";
import Security from "./components/Security/Security";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import Button from "../Button/Button";

// Objeto con los nombres de las opciones y sus respectivos iconos
const settingsOptions = [
  { id: "general", icon: <GeneralIcon />, label: "General" },
  { id: "account", icon: <AccountSettingIcon />, label: "Cuenta" },
  { id: "team", icon: <TeamSettingIcon />, label: "Equipo" },
  {
    id: "data-controls",
    icon: <DataControlsSettingIcon />,
    label: "Data controls",
  },
  {
    id: "connected-apps",
    icon: <ConnectedAppsSettingIcon />,
    label: "Connected apps",
  },
  { id: "security", icon: <SecuritySettingIcon />, label: "Security" },
];

// Objeto con los componentes asociados a cada opción


const GeneralSettings = ({ showSidebar,setDeleteChats,setShowColorPicker,colors }) => {
  const [selectedOption, setSelectedOption] = useState("general");

  const handleClick = useCallback((id) => {
    setSelectedOption(id);
  }, []);
  const settingsComponents = {
    general: () => <General setDeleteChats={setDeleteChats} setShowColorPicker={setShowColorPicker} colors={colors}/>,
    account: () => <AccountSettings />,
    team: () => <Team />,
    "data-controls": () => <DataControls />,
    "connected-apps": () => <ConnectedApps />,
    security: () => <Security />,
  };

  const renderedOptions = useMemo(
    () =>
      settingsOptions.map(({ id, icon, label }) => (
        <li
          key={id}
          onClick={() => 
            label != 'Equipo' && handleClick(id)
          }
          className={`${selectedOption === id ? styles.selected : ""} ${label == 'Equipo' && styles.disabledOption}`}
        >
          {icon} {label}
        </li>
      )),
    [selectedOption, handleClick]
  );

  // Renderizar el componente correspondiente a la opción seleccionada
  const SelectedComponent = selectedOption
    ? settingsComponents[selectedOption]
    : null;



  return (
    <div className={styles.GeneralSettings}>
      <HeaderCard title={"Settings"} setState={showSidebar} />

      <div className={styles.GeneralSettingsContent}>
        <div className={styles.leftGeneralSetting}>
          <div className={styles.optionsSetting}>
            <ul>{renderedOptions}</ul>
          </div>
        </div>
        <div className={styles.rightGeneralSetting}>
          {SelectedComponent ? <SelectedComponent /> : "Seleccione una opción"}
        </div>
      </div>

     
    </div>
  );
};

export default GeneralSettings;
