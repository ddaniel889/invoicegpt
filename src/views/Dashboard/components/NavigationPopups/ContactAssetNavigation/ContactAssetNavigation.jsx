import React, { useRef, useState } from "react";
import styles from "./ContactAssetNavigation.module.css";
import Button from "../../Button/Button";
import { useTranslation } from "react-i18next";
import SearchIconWithIcon from "../../SearchIconWithIcon/SearchIconWithIcon";
import useFocusShortcut from "../../../../../utils/useFocusShortcut";
import KIcon from "../../../assets/KIcon.svg";
import lIcon from "../../../assets/lIcon.svg";
import { ReactComponent as RedTrash } from "../../../assets/redTrash.svg";

import { ReactComponent as ArrowDown } from "../../../assets/arrowDownGray.svg";
import { ReactComponent as AddBlack } from "../../../assets/addBlack.svg";
import ItemNavigation from "../ItemNavigation/ItemNavigation";
import QRCodeGenerator from "../../QRCodeGenerator/QRCodeGenerator";
import { useLocation } from "react-router-dom";
const ContactAssetNavigation = ({
  type,
  setParameters,
  parameters,
  newContact,
  handleDelete,
  text,
  setShowCreateParameter,
  showCreateParameter,
}) => {
  const [t] = useTranslation("Contacts");
  const [isParametersVisible, setIsParameterVisible] = useState(true);
  const [activeId, setActiveId] = useState(null);
const location = useLocation()
console.log('locationlocation',location)
  const handleClick = (id) => {
    setActiveId(id);
  };

  const renderLinks = (items) =>
    items.map(({ id, label }) => (
      <li
        key={id}
        onClick={() => handleClick(id)}
        className={activeId === id ? styles.active : ""}
      >
        <a href={`#${id}`}>{label}</a>
      </li>
    ));

  const contactItems = [
    { id: "contactIdentification", label: t('contactIdentification') },
    { id: "billingDetails", label: t('billingDetails') },
  ];

  const assetItems = [
    { id: "assetIdentification", label: t('assetIdentification') },
    { id: "financialInformation", label: t('financialInformation') },
    { id: "complementaryAndSubstitute", label: t('complementaryAndSubstitute') },
  ];

  const addParameter = () => {
    if (typeof showCreateParameter !== "undefined") {
      setShowCreateParameter(true);
      console.log("mostrando nuevo compoennte");
    } else {
      console.log("agregando al estado");
      setParameters((prev) => ({
        ...prev,
        parameters: [
          ...prev.parameters,
          { name: "", value: "", title: "", id: Date.now() }, // Asegúrate de tener un id único
        ],
      }));
    }
  };

  const [searchTerm, setSearchTerm] = useState("");

  const searchInputRef = useRef(null);
  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "/");

  return (
    <div className={styles.ContactAssetNavigation}>
      {/* <ul>{renderLinks(type === "contact" ? contactItems : assetItems)}</ul> */}
      <ItemNavigation items={type === "contact" ? contactItems : assetItems} />
      <Button
        action={addParameter}
        type="white"
        headerStyle={{
          borderRadius: "999px",
          width: "fit-content",
        }}
      >
       <AddBlack/> {t("addParameter")}
      </Button>

      <div
        className={styles.parameters}
        onClick={() => {
          setIsParameterVisible((prev) => !prev);
        }}
      >
        <ArrowDown
          style={{
            transform: isParametersVisible && "rotate(180deg)",
            transition: "all 300ms",
          }}
        />
        {t("parameters")}{" "}
        <span>
          {parameters?.length > 1 &&
            `(${
              parameters?.filter((item) =>
                item.name.toLowerCase().includes(searchTerm.toLowerCase())
              ).length
            })`}
        </span>
      </div>

      <SearchIconWithIcon
        ref={searchInputRef}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        classNameIconRight={styles.searchContainerL}
        onClickIconRight={() => setIsFilterOpen(true)}
        placeholder={t("searchAutomations")}
        stylesComponent={{ padding: "0" }}
      >
        <>
          <div
            style={{ marginLeft: "5px" }}
            className={styles.searchIconsWrappers}
          >
            <img src={lIcon} alt="kIcon" />
          </div>
        </>
      </SearchIconWithIcon>
      <div
        className={styles.parametersContainer}
        style={{
          height: isParametersVisible ? "auto" : "0px",
          overflow: "hidden",
        }}
      >
        <ul>
          {parameters
            ?.filter((item) =>
              item.name.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map((parameter) => (
              <li>{parameter.name || t("parameterName")}</li>
            ))}
        </ul>
      </div>

      {!newContact && (
       <>
        <div className={styles.deleteContact} onClick={handleDelete}>
          <RedTrash className={styles.icon} /> {t("delete")} {text}
        </div>
        <QRCodeGenerator url={`https://facturagpt.com${location?.pathname}`} />
       </>
      )}
    </div>
  );
};

export default ContactAssetNavigation;
