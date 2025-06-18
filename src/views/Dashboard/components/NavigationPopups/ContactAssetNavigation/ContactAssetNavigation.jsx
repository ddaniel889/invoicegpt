import React, { useRef, useState,useEffect } from "react";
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
import { ReactComponent as EyePassword } from "../../../assets/eyePassword.svg";
import { ReactComponent as EyePasswordSlash } from "../../../assets/eyePasswordSlash.svg";
import ItemNavigation from "../ItemNavigation/ItemNavigation";

import QRCodeGenerator from "../../QRCodeGenerator/QRCodeGenerator";
import { useLocation, useParams } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { createVariable,getVariable } from "../../../../../actions/user";
// import { state } from "mermaid/dist/rendering-util/rendering-elements/shapes/state.js";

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

  const [showButtonAdd,setShowButtonAdd] = useState(false)
  const {tableView} = useSelector(state => state.user)
  const [showEye, setShowEye] = useState(false)
  const [showEyes, setShowEyes] = useState(false)

  const dispatch = useDispatch()
  const addParameterColumn = async(parameter) => {
    const now = new Date().toISOString();
   if(location.pathname.split("/").find(path => path == "assets")) {
   if(!(tableView?.assets.find(param => param.key == parameter))){
    await dispatch(createVariable({variableData:{title:"tableView", type:"tableView", assets:[{label:parameter, key:parameter,createdAt: now,hidden:false },...tableView.assets ]}}))
   let newParameters = [...parameters]
          newParameters = newParameters.map(param => {
            if(param.name === parameter){
              return {...param, hidden:false}
            } else return param
          })
          setParameters((prev) => ({
        ...prev,
        parameters: [...newParameters],
      }));
  }}
  else if(location.pathname.split("/").find(path => path == "contacts")){
        if(!(tableView?.contacts.find(param => param.key == parameter))){
    await dispatch(createVariable({variableData:{title:"tableView", type:"tableView", contacts:[{label:parameter, key:parameter,createdAt: now, hidden:false },...tableView.contacts ]}}))
   let newParameters = [...parameters]
          newParameters = newParameters.map(param => {
            if(param.name === parameter){
              return {...param, hidden:false}
            } else return param
          })
          setParameters((prev) => ({
        ...prev,
        parameters: [...newParameters],
      }));
  }}
    await dispatch(getVariable({type:'tableView'}))
  }


  const handleHidden = async(boolean, parameter) => {
    if(location.pathname.split("/").find(path => path == "assets")) {
     const index = tableView?.assets.findIndex( param => param.key === parameter.name)

     let newAssets = [...tableView.assets]
        newAssets[index] = {...newAssets[index], hidden:boolean}

       if(index !== -1){
        await dispatch(createVariable({variableData:{title:"tableView", type:"tableView", assets:[...newAssets ]}}))
         let newParameters = [...parameters]
          newParameters = newParameters.map(param => {
            if(param.name === parameter.name){
              return {...param, hidden:boolean}
            } else return param
          })
          setParameters((prev) => ({
        ...prev,
        parameters: [...newParameters],
      }));
       }
    }
      else if(location.pathname.split("/").find(path => path == "contacts")){
        const index = tableView?.contacts.findIndex( param => param.key === parameter.name)

        let newContacts = [...tableView.contacts]
        newContacts[index] = {...newContacts[index], hidden:boolean}

        if(index !== -1){
          await dispatch(createVariable({variableData:{title:"tableView", type:"tableView", contacts:[...newContacts ]}}))
          let newParameters = [...parameters]
          newParameters = newParameters.map(param => {
            if(param.name === parameter.name){
              return {...param, hidden:boolean}
            } else return param
          })
          setParameters((prev) => ({
        ...prev,
        parameters: [...newParameters],
      }));
        }

      }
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
    } else {
      setParameters((prev) => ({
        ...prev,
        parameters: [
          ...prev.parameters,
          { name: "", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) }, // Asegúrate de tener un id único
        ],
      }));
    }
  };

  useEffect(() => {
if(location.pathname.split("/").find(path => path == "assets")) {
  let newParameters = tableView?.assets?.filter(contact => contact.label !== t("code") &&
    contact.label !== t("nameOrDescription") && contact.label !== t("supplier") && contact.label !== t("category") &&
    contact.key !== "quantity" && contact.label !== t("generated") && contact.label !== t("maxPrice") &&
    contact.label !== t("minPrice") && contact.label !== t("averagePrice") && contact.label !== t("from")
   )
   if(newParameters?.length > 0){

 let newParametersFilteres =  newParameters.filter((parameter => {
      if(!parameters || !(parameters.find(param => { return param.name == parameter.label}))){
                    return true;
    }
    }))

    newParametersFilteres.forEach((parameter => {
      setParameters((prev) => ({
        ...prev,
        parameters: [
          ...prev.parameters,
          { name:parameter.label, value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36),hidden:parameter?.hidden || false }, // Asegúrate de tener un id único
        ],
      }));
    }))

    if(newParametersFilteres.length > 0){
    let defaultParameters = ["Precio Maximo","Precio Minimo","Precio Medio","Categoria"]

    defaultParameters = defaultParameters.filter(parameter => {
       if(!(newParametersFilteres.find(param => { return param.label == parameter}))){
                    return true;
    }
    })

    defaultParameters.forEach((parameter => {
      setParameters((prev) => ({
        ...prev,
        parameters: [
          ...prev.parameters,
          { name:parameter, value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) }, // Asegúrate de tener un id único
        ],
      }));
    }))
  }

    
   } else if(newParameters?.length === 0){
     setParameters((prev) => ({
        ...prev,
        parameters: [
          ...prev.parameters,
          { name: "Precio Maximo", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
          { name: "Precio Minimo", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
          { name: "Precio Medio", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
          { name: "Categoria", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
          
        ],
      }));
   }

}else if(location.pathname.split("/").find(path => path == "contacts")) {
   let newParameters = tableView?.contacts?.filter(contact => contact.label !== t("name") &&
    contact.label !== t("mail") && contact.label !== t("phone") && contact.label !== t("physicalAddress") &&
    contact.label !== t("taxNumber") && contact.label !== t("preferredCurrency") && contact.label !== t("from") &&
    contact.label !== t("transactions") && contact.label !== t("payMethod")
   )
   if(newParameters?.length > 0){
    let newParametersFilteres =  newParameters.filter((parameter => {
      if(!(parameters?.length > 0) || !(parameters?.find(param => { return param.name == parameter.label}))){
                    return true;
    }
    }))

    setTimeout(() => {
      newParametersFilteres.forEach((parameter => {
        setParameters((prev) => ({
          ...prev,
          parameters: [
            ...(prev?.parameters || []),
            { name:parameter.label, value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36), hidden:parameter?.hidden || false }, // Asegúrate de tener un id único
          ],
        }));
      }))
    },300)


    if(newParametersFilteres.length > 0){
    let defaultParameters = ["Precio Maximo","Precio Minimo","Precio Medio","Categoria"]

    defaultParameters = defaultParameters.filter(parameter => {
       if(!(newParametersFilteres.find(param => { return param.label == parameter}))){
                    return true;
    }
    })

    setTimeout(() => {
    defaultParameters.forEach((parameter => {
      setParameters((prev) => ({
        ...prev,
        parameters: [
          ...prev.parameters,
          { name:parameter, value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) }, // Asegúrate de tener un id único
        ],
      }));
    }))
     },350)
     }


   } else if(newParameters?.length === 0){
    setTimeout(() => {
     setParameters((prev) => ({
        ...prev,
        parameters: [
          ...(prev?.parameters || []),
          { name: "Dirección", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
          { name: "Teléfono", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
          { name: "Localidad", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
          { name: "País", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
        ],
      }));
      },300)
   }
}
  },[tableView])

  const [searchTerm, setSearchTerm] = useState("");

  const searchInputRef = useRef(null);
  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "/");

//   useEffect(() => {
//     if(location.pathname.split("/").find(path => path == "contacts")){
// setParameters((prev) => ({
//         ...prev,
//         parameters: [
//           ...prev.parameters,
//           { name: "Dirección", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//           { name: "Teléfono", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//           { name: "Localidad", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//           { name: "País", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
      
      
//         ],
//       }));
//     } else if(location.pathname.split("/").find(path => path == "assets")){
//       console.log(parameters)
//       setParameters((prev) => ({
//         ...prev,
//         parameters: [
//           ...prev.parameters,
//           { name: "Precio Maximo", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//           { name: "Precio Minimo", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//           { name: "Precio Medio", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//           { name: "Categoria", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
          
//         ],
//       }));
//     }
    
//   },[])

 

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
            .map((parameter,index) => (
              <li key={index}  onMouseEnter={() =>{
                // console.log("esto es parameter", parameter)
                setShowEyes(index)
                setShowButtonAdd(index)}}
                    onMouseLeave={() => {
                      setShowEyes(null)
                      setShowButtonAdd(null)}}>{parameter.name || t("parameterName")}
                        <span

                             className={`${styles.icon} ${
                                           showEyes === index ? styles.visible : ""
                                         }`}
                             onClick={() => setShowEye(!showEye)}
                           >
                             {parameter.hasOwnProperty('hidden') && (parameter?.hidden ? (
                               <EyePasswordSlash onClick={() => handleHidden(false,parameter)} className={styles.eye} />
                              ) : (
                               <EyePassword onClick={() => handleHidden(true, parameter) } className={styles.eye} />
                             ))}
                           </span>
                    {showButtonAdd === index && !(parameter.hasOwnProperty('hidden')) && <Button action={(e) => addParameterColumn(parameter.name)} headerStyle={{padding: "0px 4px 1px 4px",
    marginLeft: "10px",
    fontSize: "16px"}}>+</Button>}</li>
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
