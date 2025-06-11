import React, { useRef, useState } from 'react'
import styles from './AgentNavigation.module.css'
import Button from "../../Button/Button";
import { useTranslation } from "react-i18next";
import SearchIconWithIcon from "../../SearchIconWithIcon/SearchIconWithIcon";
import useFocusShortcut from "../../../../../utils/useFocusShortcut";
import KIcon from "../../../assets/KIcon.svg";
import lIcon from "../../../assets/lIcon.svg";
import { ReactComponent as RedTrash } from "../../../assets/redTrash.svg";
import { ReactComponent as PlayIcon } from "../../../assets/PlayIcon.svg";
import { ReactComponent as ArrowDown } from "../../../assets/arrowDownGray.svg";
import { ReactComponent as AddBlack } from "../../../assets/addBlack.svg";
import ItemNavigation from "../ItemNavigation/ItemNavigation";

import QRCodeGenerator from "../../QRCodeGenerator/QRCodeGenerator";
import { useLocation, useParams } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { createVariable,getVariable } from "../../../../../actions/user";
// import { state } from "mermaid/dist/rendering-util/rendering-elements/shapes/state.js";

const AgentNavigation = ({  type,
    setParameters,
    parameters,
    newContact,
    handleDelete,
    text,
    setShowCreateParameter,
    showCreateParameter,
    data,
    setShowTestAgent,
    handleAddScheduledResponse
}) => {

    const [t] = useTranslation("ChatView");
    const [isParametersVisible, setIsParameterVisible] = useState(true);
    const [activeId, setActiveId] = useState(null);
  
  const location = useLocation()
  
    const [showButtonAdd,setShowButtonAdd] = useState(false)
    const {tableView} = useSelector(state => state.user)
  
    const dispatch = useDispatch()
  
    const addParameterColumn = async(parameter) => {
      
     if(location.pathname.split("/").find(path => path == "assets")) { 
     if(!(tableView?.assets.find(param => param.key == parameter))){
      await dispatch(createVariable({variableData:{title:"tableView", type:"tableView", assets:[{label:parameter, key:parameter },...tableView.assets ]}}))}}
    else if(location.pathname.split("/").find(path => path == "contacts")){
          if(!(tableView?.contacts.find(param => param.key == parameter))){
      await dispatch(createVariable({variableData:{title:"tableView", type:"tableView", contacts:[{label:parameter, key:parameter },...tableView.contacts ]}}))}}
      await dispatch(getVariable({type:'tableView'}))
    }
  
  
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
  
  
    const agentItems = [
      { id: "generalInformation", label: t('generalInformation') },
      { id: "instructions", label: t('instructions') },
      { id: "temperature", label: t('temperature') },
      { id: "knowledgeAndSkills", label: t('knowledgeAndSkills') },
    ];
  
    const addParameter = () => {
      if (typeof showCreateParameter !== "undefined") {
        setShowCreateParameter(true);
      } else {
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
            <Button
            action={() => {
              if(data._id) {
                setShowTestAgent(true)
              }else{
                console.log('no se puede probar agente')
              }
            }}
            type="white"
            headerStyle={{ width: "100%",opacity: !data._id && '0.4',cursor:!data._id&& "not-allowed" }}
          >
            <PlayIcon width={18} height={18} style={{ color: "#B0B0B0" }} />
            Probar agente
          </Button>
    {/* <ul>{renderLinks(type === "contact" ? contactItems : assetItems)}</ul> */}
    <ItemNavigation items={agentItems} />
    <Button
      action={handleAddScheduledResponse}
      type="white"
      headerStyle={{
        borderRadius: "999px",
        width: "fit-content",
      }}
    >
     <AddBlack/> {t("addScheduledResponses")}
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
      {t("scheduledResponse")}{" "}
      <span>
        {parameters?.length > 1 &&
          `(${
            parameters?.filter((item) =>
              item.title.toLowerCase().includes(searchTerm.toLowerCase())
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
            item.title.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .map((parameter) => (
            <li  onMouseEnter={() =>setShowButtonAdd(true)}
                  onMouseLeave={() => setShowButtonAdd(false)}>{parameter.title || t("scheduledResponseName")} 
                </li>
          ))}
      </ul>
    </div>

    {/* {!newContact && (
     <>
      <div className={styles.deleteContact} onClick={handleDelete}>
        <RedTrash className={styles.icon} /> {t("delete")} {text}
      </div>
     </>
    )} */}
  </div>
  )
}

export default AgentNavigation