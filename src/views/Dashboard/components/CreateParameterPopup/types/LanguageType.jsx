import { useTranslation } from "react-i18next";
import React, { useState } from 'react'
import styles from "../CreateParameterPopup.module.css";
import { ReactComponent as PencilEdit } from "../../../assets/pencilEdit.svg";
import DropdownFlags from '../../NavbarAdmin/GeneralSettings/components/DropdownFlags/DropdownFlags';

const languageType = ({
  parameterData,
  setParameterData,
}) => {
  const [t] = useTranslation("Contacts");
  const [editing, setEditing] = useState(false);

  return (
    <div>
      <p className={styles.textContent}>{t("language")}</p>
      <div className={styles.languageContainer}>
        <DropdownFlags
          selectedCountry={parameterData?.language}
          setSelectedCountry={(option) => setParameterData((prev) => ({
            ...prev,
            language: option
          }))}
          editing={editing}
          type="language"
          accountDefault={true}
        />
        <PencilEdit onClick={() => setEditing((prev) => !prev)} />
      </div>
    </div>
  )
}

export default languageType