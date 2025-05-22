import React from "react";
import styles from "./HeaderFormsComponent.module.css";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import { useTranslation } from "react-i18next";

const HeaderFormsComponent = ({
  icon,
  action,
  emailConnections = [],
  selectedEmailConnection,
  setSelectedEmailConnection = () => {},
  placeholder ,
  headerStyle = {},
  emailConnectionsId = [],
  handleConfigurationChange,
  CustomDropdownOptionStyles,
  type  
}) => {
  const {t} = useTranslation('Preview')

  console.log("emailConnections", emailConnections)

  return (
    <div className={styles.header} style={headerStyle}>
      <div className={styles.headerMail}>
        <div className={styles.iconContainer}>{icon}</div>
        <CustomDropdown
          options={emailConnections}
          isEmail={true}
          height="27px"
          borderRadius="0px 8px 8px 0px"
          placeholder={placeholder ||  t('addAnEmailAccount')}
          selectedOption={selectedEmailConnection}
          setSelectedOption={setSelectedEmailConnection}
          emailsDropdown={true}
          emailConnectionsId={emailConnectionsId}
          fromHeader={true}
          handleConfigurationChange={handleConfigurationChange}
          customStylesOptions={CustomDropdownOptionStyles}
          type={type}
        />
      </div>
      {<p className={styles.addConnection} onClick={() => type !== "XML" && action()}>
        {type !== "XML" ? t('addConnection') : ""}
      </p>}
    </div>
  );
};

export default HeaderFormsComponent;
