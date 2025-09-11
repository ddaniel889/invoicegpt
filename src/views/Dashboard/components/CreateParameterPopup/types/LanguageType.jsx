import { FaChevronDown } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import React, { useState } from 'react'
import styles from "../CreateParameterPopup.module.css";
import { ReactComponent as PencilEdit } from "../../../assets/pencilEdit.svg";
import { ReactComponent as WhiteXCloseIcon } from "../../../assets/WhiteXCloseIcon.svg";
import {ReactComponent as SearchGray} from '../../../assets/searchGray.svg'
import imageEmpty from '../../../assets/ImageEmpty.svg'
import ContactsPopup from "../../ContactsPopup/ContactsPopup";
import CustomDropdown from '../../CustomDropdown/CustomDropdown';
import DeleteButton from "../../DeleteButton/DeleteButton";
import DropdownFlags from '../../GeneralSettings/components/DropdownFlags/DropdownFlags';
import LabelParameters from "../LabelParameters";

const languageType = ({
    parameterData,
    setParameterData,
    handleChange,
    editingInput,
    setEditingInput,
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
                language:option
            }))}
            editing={editing}
            type="language"
            accountDefault={true}
          />
          <PencilEdit onClick={() => setEditing((prev) => !prev)}/>
     </div>
    </div>
  )
}

export default languageType