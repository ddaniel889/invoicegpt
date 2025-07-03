import React, { useRef, useState, useEffect } from "react";
import styles from "./ContactAssetNavigation.module.css";
import Button from "../../Button/Button";
import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from '@dnd-kit/utilities';
import { useTranslation } from "react-i18next";
import SearchIconWithIcon from "../../SearchIconWithIcon/SearchIconWithIcon";
import useFocusShortcut from "../../../../../utils/useFocusShortcut";
import { clearDoc } from "@src/slices/docsSlices";
// import KIcon from "../../../assets/KIcon.svg";
import lIcon from "../../../assets/lIcon.svg";
import { ReactComponent as RedTrash } from "../../../assets/redTrash.svg";
import { ReactComponent as Phone } from "../../../assets/phoneIcon.svg";
import { ReactComponent as GreenMailIcon } from "../../../assets/greenMailIcon.svg";
import { ReactComponent as GreenWebIcon } from "../../../assets/greenWebIcon.svg";
import { ReactComponent as GreenPhoneIcon } from "../../../assets/greenPhoneIcon.svg";
import { ReactComponent as GrayTagIcon } from "../../../assets/tagNewIcon.svg";
import { ReactComponent as GreenCopyIcon } from "../../../assets/greenCopyIcon.svg";
import { ReactComponent as LocationParamIcon } from "../../../assets/LocationParamIcon.svg";
// import { ReactComponent as Pencil } from "../../../assets/pencilEdit.svg";
// import { ReactComponent as BlackCheckboxIcon } from "../../../assets/blackCheckboxIcon.svg";
import { ReactComponent as ArrowDown } from "../../../assets/arrowDownGray.svg";
// import { ReactComponent as AddBlack } from "../../../assets/addBlack.svg";
// import { ReactComponent as EyePassword } from "../../../assets/eyePassword.svg";
// import { ReactComponent as WhiteXCloseIcon } from "../../../assets/WhiteXCloseIcon.svg";
// import { ReactComponent as EyePasswordSlash } from "../../../assets/eyePasswordSlash.svg";
import ItemNavigation from "../ItemNavigation/ItemNavigation";
import { ReactComponent as ContactIdentification } from "../../../assets/contactIdentificationIcon.svg";
import { ReactComponent as BillingDetailIcon } from "../../../assets/billingDetailIcon.svg";
import { ReactComponent as ParametersIcon } from "../../../assets/parametersIcon.svg";
import { ReactComponent as IconForSee } from "../../../assets/iconForSee.svg";
// import { ReactComponent as PencilForPopup } from "../../../assets/pencilForPopup.svg";
import { ReactComponent as FilterIcon1InExplore } from "../../../assets/filterIcon1InExplore.svg"
import k from "../../../assets/k.svg";
import { ReactComponent as ComplementaryAndSubstitute } from "../../../assets/complementaryAndSubstituteIcon.svg";
import SortableItem from './SortableItem.jsx'
import QRCodeGenerator from "../../QRCodeGenerator/QRCodeGenerator";
import { useLocation,useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { createVariable, getVariable } from "../../../../../actions/user";
import ProfileModalTemplate from "../../ProfileModalTemplate/ProfileModalTemplate";
import DeleteButton from "../../DeleteButton/DeleteButton";

const ContactAssetNavigation = ({
  type,
  setParameters,
  parameters,
  newContact,
  handleDelete,
  text,
  setShowCreateParameter,
  showCreateParameter,
  data,
  // setData,
  setImage,
  handleBtnsActions,
  setShowAddTags,
  showAddTags,
  copyClipboard,
  // setSelectedTags,
  setTypeLocation,
  setLocationState,
  typeContainer,
  father,
  parametersRef,
  billingRef,
  contactRef,
  assetRef,
  financialRef,
  complementaryRef,
  parameterAssetRef,
  contactId,
  setShowCreateParameterFromPopup
}) => {
  const [t] = useTranslation("Contacts");
  const [isParametersVisible, setIsParameterVisible] = useState(true);
  const [activeId, setActiveId] = useState(null);

  const location = useLocation()
  const navigate = useNavigate()
  const [showButtonAdd, setShowButtonAdd] = useState(false)
  const { tableView } = useSelector(state => state.user)
  const [showEye, setShowEye] = useState(false)
  const [showEyes, setShowEyes] = useState(false)

  const dispatch = useDispatch()


  const addParameterColumn = async (parameter, id) => {
    const now = new Date().toISOString();
    if (location.pathname.split("/").find(path => path == "assets")) {
      if (!(tableView?.assets.find(param => param.key == parameter))) {
        const index = tableView?.parametersAssets.findIndex(param => param.id == id)

        await dispatch(createVariable({
          variableData: {
            title: "tableView", type: "tableView", assets: [{ label: parameter, key: parameter, createdAt: now, hidden: false }, ...tableView.assets],
            parametersAssets: tableView.parametersAssets.map((item, i) =>
              i === index ? { ...item, hidden: false } : item)

          }
        }))
        //  let newParameters = [...parameters]
        //         newParameters = newParameters.map(param => {
        //           if(param.name === parameter){
        //             return {...param, hidden:false}
        //           } else return param
        //         })
        //         setParameters((prev) => ({
        //       ...prev,
        //       parameters: [...newParameters],
        //     }));
      }
    }
    else if (location.pathname.split("/").find(path => path == "contacts")) {
      // console.log('esta entrado al addParameterColumn')
      if (!(tableView?.contacts.find(param => param.key == parameter))) {
        const index = tableView?.parametersContacts.findIndex(param => param.id == id)

        await dispatch(createVariable({
          variableData: {
            title: "tableView", type: "tableView", contacts: [{ label: parameter, key: parameter, createdAt: now, hidden: false }, ...tableView.contacts],
            parametersContacts: tableView.parametersContacts.map((item, i) =>
              i === index ? { ...item, hidden: false } : item
            )
          }
        }))
        //  let newParameters = [...parameters]
        //         newParameters = newParameters.map(param => {
        //           if(param.name === parameter){
        //             return {...param, hidden:false}
        //           } else return param
        //         })
        //         setParameters((prev) => ({
        //       ...prev,
        //       parameters: [...newParameters],
        //     }));
      }
    }
    await dispatch(getVariable({ type: 'tableView' }))

  }


  const handleHidden = async (boolean, parameter) => {
    if (location.pathname.split("/").find(path => path == "assets")) {
      const index = tableView?.assets.findIndex(param => param.key === parameter.name)

      let newAssets = [...tableView.assets]
      newAssets[index] = { ...newAssets[index], hidden: boolean }


      const parameterIndex = tableView?.parametersAssets.findIndex(param => param.id == parameter.id)

      if (index !== -1) {
        await dispatch(createVariable({
          variableData: {
            title: "tableView", type: "tableView", assets: [...newAssets],
            parametersAssets: tableView.parametersAssets.map((item, i) =>
              i === parameterIndex ? { ...item, hidden: boolean } : item
            )
          }
        }))
        //    let newParameters = [...parameters]
        //     newParameters = newParameters.map(param => {
        //       if(param.name === parameter.name){
        //         return {...param, hidden:boolean}
        //       } else return param
        //     })
        //     setParameters((prev) => ({
        //   ...prev,
        //   parameters: [...newParameters],
        // }));
      }
    }
    else if (location.pathname.split("/").find(path => path == "contacts")) {
      const index = tableView?.contacts.findIndex(param => param.key === parameter.name)

      let newContacts = [...tableView.contacts]
      newContacts[index] = { ...newContacts[index], hidden: boolean }

      const parameterIndex = tableView?.parametersContacts.findIndex(param => param.id == parameter.id)

      if (index !== -1) {
        await dispatch(createVariable({
          variableData: {
            title: "tableView", type: "tableView", contacts: [...newContacts],
            parametersContacts: tableView.parametersContacts.map((item, i) =>
              i === parameterIndex ? { ...item, hidden: boolean } : item
            )
          }
        }))
        //     let newParameters = [...parameters]
        //     newParameters = newParameters.map(param => {
        //       if(param.name === parameter.name){
        //         return {...param, hidden:boolean}
        //       } else return param
        //     })
        //     setParameters((prev) => ({
        //   ...prev,
        //   parameters: [...newParameters],
        // }));
      }


    }
    await dispatch(getVariable({ type: 'tableView' }))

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
  { id: "contactIdentification", label: t('contactIdentification'), Icon: ContactIdentification, ref:contactRef },
  { id: "billingDetails", label: t('billingDetails'), Icon: BillingDetailIcon, ref:billingRef },
  { id: "parameters", label: t('parameters'), Icon: ParametersIcon, ref:parametersRef },
];

const assetItems = [
  { id: "assetIdentification", label: t('assetIdentification'), Icon: ContactIdentification, ref:assetRef },
  { id: "financialInformation", label: t('financialInformation'), Icon: BillingDetailIcon, ref:financialRef },
  { id: "complementaryAndSubstitute", label: t('complementaryAndSubstitute'), Icon: ComplementaryAndSubstitute, ref:complementaryRef },
  { id: "parameters", label: t('parameters'), Icon: ParametersIcon, ref:parameterAssetRef },
];

const addParameter = () => {
  // console.log('esta entrando al addParameter')
  if (typeof showCreateParameter !== "undefined") {
    if(typeContainer == "popup")setShowCreateParameterFromPopup(true)
      else    setShowCreateParameter(true);
  } else {
    setParameters((prev) => ({
      ...prev,
      parameters: [
        ...prev.parameters,
        { name: "", value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
      ],
    }));
  }
};

//   useEffect(() => {
// if(location.pathname.split("/").find(path => path == "assets")) {
//   let newParameters = tableView?.assets?.filter(contact => contact.label !== t("code") &&
//     contact.label !== t("nameOrDescription") && contact.label !== t("supplier") && contact.label !== t("category") &&
//     contact.key !== "quantity" && contact.label !== t("generated") && contact.label !== t("maxPrice") &&
//     contact.label !== t("minPrice") && contact.label !== t("averagePrice") && contact.label !== t("from")
//    )
//    if(newParameters?.length > 0){

//  let newParametersFilteres =  newParameters.filter((parameter => {
//       if(!parameters || !(parameters.find(param => { return param.name == parameter.label}))){
//                     return true;
//     }
//     }))

//     newParametersFilteres.forEach((parameter => {
//       setParameters((prev) => ({
//         ...prev,
//         parameters: [
//           ...prev.parameters,
//           { name:parameter.label, value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36),hidden:parameter?.hidden || false },
//         ],
//       }));
//     }))

//     if(newParametersFilteres.length > 0){
//     let defaultParameters = ["Precio Maximo","Precio Minimo","Precio Medio","Categoria"]

//     defaultParameters = defaultParameters.filter(parameter => {
//        if(!(newParametersFilteres.find(param => { return param.label == parameter}))){
//                     return true;
//     }
//     })

//     defaultParameters.forEach((parameter => {
//       setParameters((prev) => ({
//         ...prev,
//         parameters: [
//           ...prev.parameters,
//           { name:parameter, value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) }, 
//         ],
//       }));
//     }))
//   }


//    } else if(newParameters?.length === 0){
//      setParameters((prev) => ({
//         ...prev,
//         parameters: [
//           ...prev.parameters,
//           { name: "Precio Maximo", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//           { name: "Precio Minimo", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//           { name: "Precio Medio", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//           { name: "Categoria", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },

//         ],
//       }));
//    }

// }else if(location.pathname.split("/").find(path => path == "contacts")) {




//    let newParameters = tableView?.contacts?.filter(contact => contact.label !== t("name") &&
//     contact.label !== t("mail") && contact.label !== t("phone") && contact.label !== t("physicalAddress") &&
//     contact.label !== t("taxNumber") && contact.label !== t("preferredCurrency") && contact.label !== t("from") &&
//     contact.label !== t("transactions") && contact.label !== t("payMethod")
//    )
//    if(newParameters?.length > 0){
//     let newParametersFilteres =  newParameters.filter((parameter => {
//       if(!(parameters?.length > 0) || !(parameters?.find(param => { return param.name == parameter.label}))){
//                     return true;
//     }
//     }))

//     setTimeout(() => {
//       newParametersFilteres.forEach((parameter => {
//         setParameters((prev) => ({
//           ...prev,
//           parameters: [
//             ...(prev?.parameters || []),
//             { name:parameter.label, value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36), hidden:parameter?.hidden || false },
//           ],
//         }));
//       }))
//     },300)


//     if(newParametersFilteres.length > 0){
//     let defaultParameters = ["Precio Maximo","Precio Minimo","Precio Medio","Categoria"]

//     defaultParameters = defaultParameters.filter(parameter => {
//        if(!(newParametersFilteres.find(param => { return param.label == parameter}))){
//                     return true;
//     }
//     })

//     setTimeout(() => {
//     defaultParameters.forEach((parameter => {
//       setParameters((prev) => ({
//         ...prev,
//         parameters: [
//           ...prev.parameters,
//           { name:parameter, value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) }, 
//         ],
//       }));
//     }))
//      },350)
//      }


//    } else if(newParameters?.length === 0){
//     setTimeout(() => {
//      setParameters((prev) => ({
//         ...prev,
//         parameters: [
//           ...(prev?.parameters || []),
//           { name: "Dirección", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//           { name: "Teléfono", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//           { name: "Localidad", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//           { name: "País", value: "", title: "", id: Date.now().toString(36) +  Math.random().toString(36) },
//         ],
//       }));
//       },300)
//    }
// }
//   },[tableView])


useEffect(() => {


  // console.log("tableView parametersContacts", tableView.parametersContacts)

  if (location.pathname.split("/").find(path => path == "assets")) {
    let newParameters = []
    tableView?.parametersAssets?.forEach(parameter => {
      newParameters = [...newParameters, parameter]
      // const hasHidden = parameter.hasOwnProperty("hidden")
      // if (hasHidden) newParameters = [...newParameters, { name: parameter.name, value: parameter.value, title: "", id: parameter.id, hidden: parameter.hidden }]
      // else newParameters = [...newParameters, { name: parameter.name, value: parameter.value, title: "", id: parameter.id }]
    })

    const ordenado = newParameters.sort((a, b) => {
      const getPriority = (item) => {
        if (item.hasOwnProperty("hidden")) {
          return item.hidden ? 1 : 0;
        }
        return 2;
      };

      return getPriority(a) - getPriority(b);
    });

    setParameters((prev) => ({
      ...prev,
      parameters: ordenado
    }));



  }
  else if (location.pathname.split("/").find(path => path == "contacts")) {
    // console.log("tableView parametersContacts")
    // if(parameters.length !== tableView.parametersContacts?.length) {
    let newParameters = []
    tableView?.parametersContacts?.forEach(parameter => {
      newParameters = [...newParameters, parameter]
      // const hasHidden = parameter.hasOwnProperty("hidden")
      // if (hasHidden) newParameters = [...newParameters, { name: parameter.name, value: parameter.value, title: "", id: parameter.id, hidden: parameter.hidden }]
      // else newParameters = [...newParameters, { name: parameter.name, value: parameter.value, title: "", id: parameter.id }]
    })

    const ordenado = newParameters.sort((a, b) => {
      const getPriority = (item) => {
        if (item.hasOwnProperty("hidden")) {
          return item.hidden ? 1 : 0;
        }
        return 2;
      };

      return getPriority(a) - getPriority(b);
    });
    // setTimeout(() => {
      setParameters((prev) => ({
        ...prev,
        parameters: ordenado
      }));
    // }, 50)

    // }
  }


}, [tableView.parametersContacts, tableView.parametersAssets])

useEffect(() => {
  if (location.pathname.split("/").find(path => path === "assets")) {
    if (tableView.title === "tableView") {
      if (tableView?.parametersAssets?.length == 0 || tableView?.parametersAssets === undefined) {
        const fnAssets = async () => {
          await dispatch(createVariable({
            variableData: {
              title: "tableView", type: "tableView", parametersAssets: [
                { name: "Precio Maximo",delete:true,noDelete:true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
                { name: "Precio Minimo",delete:true,noDelete:true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
                { name: "Precio Medio",delete:true,noDelete:true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
                { name: "Categoria",delete:true,noDelete:true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
              ]
            }
          }))

          await dispatch(getVariable({ type: 'tableView' }))
        }
        fnAssets()

      }
    }

  } else if (location.pathname.split("/").find(path => path === "contacts")) {
    if (tableView.title === "tableView") {
      if (tableView?.parametersContacts?.length == 0 || tableView?.parametersContacts === undefined) {
        const fnContacts = async () => {
          await dispatch(createVariable({
            variableData: {
              title: "tableView", type: "tableView", parametersContacts: [
                { name: "Dirección",delete:true,noDelete:true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
                { name: "Teléfono",delete:true,noDelete:true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
                { name: "Localidad",delete:true,noDelete:true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
                { name: "País",delete:true,noDelete:true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
              ]
            }
          }))

          await dispatch(getVariable({ type: 'tableView' }))
        }
        fnContacts()

      }
    }
  }
}, [tableView]);


// if (parameters?.length === 0 && tableView?.title === "tableView") {
// if (location.pathname.split("/").find(path => path === "assets")) {

//     if (parameters?.length !== tableView?.parametersAssets?.length) {

//       let newParameters = []
//       tableView?.parametersAssets?.forEach(parameter => {
//         newParameters = [...newParameters, parameter]
//         // const hasHidden = parameter.hasOwnProperty("hidden")
//         // if (hasHidden) newParameters = [...newParameters, { name: parameter.name, value: parameter.value, title: "", id: parameter.id, hidden: parameter.hidden }]
//         // else newParameters = [...newParameters, { name: parameter.name, value: parameter.value, title: "", id: parameter.id }]
//       })

//       const ordenado = newParameters.sort((a, b) => {
//         const getPriority = (item) => {
//           if (item.hasOwnProperty("hidden")) {
//             return item.hidden ? 1 : 0;
//           }
//           return 2;
//         };

//         return getPriority(a) - getPriority(b);
//       });

//       setParameters((prev) => ({
//         ...prev,
//         parameters: ordenado
//       }));



//     }

//   } else if (location.pathname.split("/").find(path => path === "contacts")) {
//     if (parameters?.length !== tableView?.parametersContacts?.length) {

//       let newParameters = []
//         // newParameters = [...tableView?.parametersContacts]
//       tableView?.parametersContacts?.forEach(parameter => {
//         newParameters = [...newParameters, parameter]
//         // const hasHidden = parameter.hasOwnProperty("hidden")
//         // if (hasHidden) newParameters = [...newParameters, { name: parameter.name, value: parameter.value, title: "", id: parameter.id, hidden: parameter.hidden }]
//         // else newParameters = [...newParameters, { name: parameter.name, value: parameter.value, title: "", id: parameter.id }]
//       })

//       const ordenado = newParameters.sort((a, b) => {
//         const getPriority = (item) => {
//           if (item.hasOwnProperty("hidden")) {
//             return item.hidden ? 1 : 0;
//           }
//           return 2;
//         };


//         return getPriority(a) - getPriority(b);
//       });

//         setParameters((prev) => ({
//           ...prev,
//           parameters: ordenado
//         }));


//     }
//   }

// }

useEffect(() => {

  if (location.pathname.split("/").find(path => path === "assets")) {

    if (parameters?.length !== tableView?.parametersAssets?.length) {

      let newParameters = []
      tableView?.parametersAssets?.forEach(parameter => {
        newParameters = [...newParameters, parameter]
        // const hasHidden = parameter.hasOwnProperty("hidden")
        // if (hasHidden) newParameters = [...newParameters, { name: parameter.name, value: parameter.value, title: "", id: parameter.id, hidden: parameter.hidden }]
        // else newParameters = [...newParameters, { name: parameter.name, value: parameter.value, title: "", id: parameter.id }]
      })

      const ordenado = newParameters.sort((a, b) => {
        const getPriority = (item) => {
          if (item.hasOwnProperty("hidden")) {
            return item.hidden ? 1 : 0;
          }
          return 2;
        };

        return getPriority(a) - getPriority(b);
      });

      setParameters((prev) => ({
        ...prev,
        parameters: ordenado
      }));



    }

  } else if (location.pathname.split("/").find(path => path === "contacts")) {
    // if(tableView.title !== "tableView"){
    if (parameters?.length !== tableView?.parametersContacts?.length) {

      let newParameters = []
        // newParameters = [...tableView?.parametersContacts]
      tableView?.parametersContacts?.forEach(parameter => {
        newParameters = [...newParameters, parameter]
        // const hasHidden = parameter.hasOwnProperty("hidden")
        // if (hasHidden) newParameters = [...newParameters, { name: parameter.name, value: parameter.value, title: "", id: parameter.id, hidden: parameter.hidden }]
        // else newParameters = [...newParameters, { name: parameter.name, value: parameter.value, title: "", id: parameter.id }]
      })

      const ordenado = newParameters.sort((a, b) => {
        const getPriority = (item) => {
          if (item.hasOwnProperty("hidden")) {
            return item.hidden ? 1 : 0;
          }
          return 2;
        };


        return getPriority(a) - getPriority(b);
      });

        setParameters((prev) => ({
          ...prev,
          parameters: ordenado
        }));


    // }
  }
  }

}, [parameters]);

const [searchTerm, setSearchTerm] = useState("");

const searchInputRef = useRef(null);



useFocusShortcut(searchInputRef, "/");

const sensors = useSensors(useSensor(PointerSensor));

const filteredParameters = parameters?.filter((item) =>
  item.name.toLowerCase().includes(searchTerm.toLowerCase())
);

const handleDragEnd = (event) => {
  const { active, over } = event;
  if (!over) return;

  if (active.id !== over.id) {
    const oldIndex = parameters.findIndex((p) => p.id === active.id);
    const newIndex = parameters.findIndex((p) => p.id === over.id);

    const reordered = arrayMove(parameters, oldIndex, newIndex);
    setParameters((prev) => ({
      ...prev,
      parameters: reordered
    }));

        if (location.pathname.split("/").find(path => path == "assets")) {
     const fn = async () => {
       await dispatch(createVariable({
      variableData: {
        title: "tableView",
        type: "tableView",
        parametersAssets: reordered
      }
    }));
     dispatch(getVariable({ type: 'tableView' }))
     }
      fn()
   }
   else if (location.pathname.split("/").find(path => path == "contacts")) {
    const fn = async () => {
       await dispatch(createVariable({
      variableData: {
        title: "tableView",
        type: "tableView",
        parametersContacts: reordered
      }
    }));
     dispatch(getVariable({ type: 'tableView' }))
     }
     fn()
   }
  }
};

const [arrayText, setArrayText] = useState(
  [{ name: "Sin categoria (1)", id: 'cat1' }, { name: "Texto", id: "texto1" }, { name: "Texto", id: "texto2" }, { name: "Texto", id: "texto3" }, { name: "Texto", id: "texto4" }]
)

const handleDragEndText = (event) => {
  const { active, over } = event;
  if (!over) return;

  if (active.id !== over.id) {
    const oldIndex = arrayText.findIndex((p) => p.id === active.id);
    const newIndex = arrayText.findIndex((p) => p.id === over.id);

    const reordered = arrayMove(arrayText, oldIndex, newIndex);
    setArrayText(reordered);
  }
};


const deleteParameter = async (parameter) => {
  if (location.pathname.split("/").find(path => path == "assets")) {
    if (tableView?.assets.find(param => param.key == parameter.name)) {
      const newAssets = tableView.contacts.filter(param => param.key !== parameter.name)
      const parameterIndex = tableView?.parametersAssets.findIndex(param => param.id == parameter.id)
      // const newParameters = tableView.parametersAssets.filter(param => param.name !== parameter.name)

     await dispatch(createVariable({
  variableData: {
    title: "tableView",
    type: "tableView",
    assets: [...newAssets],
    parametersAssets: tableView.parametersAssets.map((item, i) =>
      i === parameterIndex
        ? (() => {
            const { hidden, ...rest } = item;
            return { ...rest, delete: true };
          })()
        : item
    )
  }
}));
    } else {
       const parameterIndex = tableView?.parametersAssets.findIndex(param => param.id == parameter.id)

        await dispatch(createVariable({
          variableData: {
            title: "tableView", type: "tableView",
             parametersAssets: tableView.parametersAssets.map((item, i) =>
      i === parameterIndex
        ? (() => {
            const { hidden, ...rest } = item;
            return { ...rest, delete: true };
          })()
        : item
    )
          }
        }))
      // const newParameters = tableView.parametersAssets.filter(param => param.name !== parameter.name)
      // await dispatch(createVariable({ variableData: { title: "tableView", type: "tableView", parametersAssets: [...newParameters] } }))
    }

  }
  else if (location.pathname.split("/").find(path => path == "contacts")) {
    if (tableView?.contacts.find(param => param.key == parameter.name)) {
      const newContacts = tableView.contacts.filter(param => param.key !== parameter.name)
      const parameterIndex = tableView?.parametersContacts.findIndex(param => param.id == parameter.id)

      await dispatch(createVariable({
        variableData: {
          title: "tableView", type: "tableView", contacts: [...newContacts],
            parametersContacts: tableView.parametersContacts.map((item, i) =>
      i === parameterIndex
        ? (() => {
            const { hidden, ...rest } = item;
            return { ...rest, delete: true };
          })()
        : item
    )
        }
      }))
    } else {
      const parameterIndex = tableView?.parametersContacts.findIndex(param => param.id == parameter.id)
 await dispatch(createVariable({
          variableData: {
            title: "tableView", type: "tableView",
             parametersContacts: tableView.parametersContacts.map((item, i) =>
      i === parameterIndex
        ? (() => {
            const { hidden, ...rest } = item;
            return { ...rest, delete: true };
          })()
        : item
    )
          }
        }))


      // const newParameters = tableView.parametersContacts.filter(param => param.name !== parameter.name)
      // await dispatch(createVariable({ variableData: { title: "tableView", type: "tableView", parametersContacts: [...newParameters] } }))
    }

  }

  await dispatch(getVariable({ type: 'tableView' }))
}


const addParameterVisibleList = async (parameter) => {

    if (location.pathname.split("/").find(path => path == "assets")) {
const parameterIndex = tableView?.parametersAssets.findIndex(param => param.id == parameter.id)

   await dispatch(createVariable({
          variableData: {
            title: "tableView", type: "tableView",
            parametersAssets: tableView.parametersAssets.map((item, i) =>
              i === parameterIndex ? { ...item, delete: false } : item
            )
          }
        }))

    }
      else if (location.pathname.split("/").find(path => path == "contacts")) {


const parameterIndex = tableView?.parametersContacts.findIndex(param => param.id == parameter.id)

   await dispatch(createVariable({
          variableData: {
            title: "tableView", type: "tableView",
            parametersContacts: tableView.parametersContacts.map((item, i) =>
              i === parameterIndex ? { ...item, delete: false } : item
            )
          }
        }))
      }
       await dispatch(getVariable({ type: 'tableView' }))
}

const handleGetOneContact = async (contactId) => {
    try {
      navigate(`/admin/docs/${contactId}`);
    } catch (error) {
      console.error("Error al obtener el contacte:", error);
    }
  };


  const deleteParameterDB = async (parameter) => {


      if (location.pathname.split("/").find(path => path == "assets")) {

         if (tableView?.assets.find(param => param.key == parameter.name)) {
      const newAssets = tableView.contacts.filter(param => param.key !== parameter.name)
      const newParameters = tableView?.parametersAssets.filter(param => param.id != parameter.id)

     await dispatch(createVariable({
  variableData: {
    title: "tableView",
    type: "tableView",
    assets: [...newAssets],
    parametersAssets: newParameters
  }
}));
    } else {
        const newParameters = tableView?.parametersAssets.filter(param => param.id != parameter.id)
        await dispatch(createVariable({
          variableData: {
            title: "tableView", type: "tableView",
             parametersAssets: newParameters
          }
        }))
        }
  }
  else if (location.pathname.split("/").find(path => path == "contacts")) {


if (tableView?.contacts.find(param => param.key == parameter.name)) {
      const newContacts = tableView.contacts.filter(param => param.key !== parameter.name)
      const newParameters = tableView?.parametersContacts.filter(param => param.id != parameter.id)

      await dispatch(createVariable({
        variableData: {
          title: "tableView", type: "tableView", contacts: [...newContacts],
            parametersContacts: newParameters
        }
      }))
    } else {

      const newParameters = tableView?.parametersContacts.filter(param => param.id != parameter.id)
 await dispatch(createVariable({
          variableData: {
            title: "tableView", type: "tableView",
             parametersContacts: newParameters
          }
        }))
      }
  }

  await dispatch(getVariable({ type: 'tableView' }))

  }

return (
  <div className={styles.ContactAssetNavigation}>
    <ProfileModalTemplate
      type={typeContainer}
      image={data.image}
      handleContactData={setImage}
      id={data._id}
      sticky={true}
      customStyle={{
        width: "150px",
        height: "150px",
        borderRadius: typeContainer === "popup" && father === "asset" && "8px"
      }}
    />
    <div className={styles.dataInfo}>
      <p>
        {type === "contact"
          ? data.contactName || t("contactName")
          : data.name || t("assetName")}
      </p>

      <span>
        {type === "contact" ? data.type || t("contactType") : data.type || t("assetType")}
      </span>

    </div>
    {type === 'contact' ? (
      <div className={styles.btnContactInfoContainer}>
        <Button
          type="border"
          action={() => handleBtnsActions("clipboard")}
        >
          <GreenCopyIcon
            className={copyClipboard && styles.activeBtn}
          />
        </Button>
        <Button
          type="border"
          action={() => {
            setShowAddTags(true);
          }}
        >
          <GrayTagIcon
            className={showAddTags && styles.activeBtn}
          />
        </Button>
        {data?.companyPhoneNumber?.length > 0 && (
          <Button
            type="border"
            action={() => handleBtnsActions("callPhoneNumber")}
          >
            <GreenPhoneIcon />
          </Button>
        )}
        {data?.webSite && (
          <Button
            type="border"
            action={() => handleBtnsActions("website")}
          >
            <GreenWebIcon />
          </Button>
        )}
        {data?.companyEmail && (
          <Button
            type="border"
            action={() => handleBtnsActions("email")}
          >
            <GreenMailIcon />
          </Button>
        )}
      </div>
    ) : (

      <div className={styles.btnContactInfoContainer}>

        <Button
          type="border"
          action={() => handleBtnsActions("clipboard")}
        >
          <GreenCopyIcon
            className={copyClipboard && styles.activeBtn}
          />
        </Button>
        <Button
          type="border"
          action={() => {
            setShowAddTags(true);
          }}
        >
          <GrayTagIcon
            className={showAddTags && styles.activeBtn}
          />
        </Button>
        <Button
          type="border"
          action={() => {
            setTypeLocation('location')
            setLocationState(true)
          }}
        >
          <LocationParamIcon
            className={showAddTags && styles.activeBtn}
          />
        </Button>
        {/* <Button
            headerStyle={{ all: "unset", cursor: "pointer" }}
            type="border"
            action={() => console.log("")}
          >
            <PencilForPopup />
          </Button> */}
      </div>
    )}
    { typeContainer !== "popup" &&
    
<SearchIconWithIcon>
    <>
      <FilterIcon1InExplore />
      <div onClick={() => searchInputRef.current.focus()}
        style={{ marginLeft: "7px" }}
        className={styles.searchIconsWrappers}
      >
        <img src={k} alt="kIcon" />
      </div>

    </>
  </SearchIconWithIcon>
    }


  {/* { typeContainer === "popup" &&
      <div style={{pointerEvents: "auto"}}>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEndText}>
      <SortableContext items={arrayText} strategy={verticalListSortingStrategy}>
         {arrayText.map((parameter, index) => (
            <SortableItem
              key={parameter.id}
              parameter={parameter}
              index={index}
              showEyes={showEyes}
              setShowEyes={setShowEyes}
              showButtonAdd={showButtonAdd}
              setShowButtonAdd={setShowButtonAdd}
              setShowEye={setShowEye}
              showEye={showEye}
              handleHidden={handleHidden}
              addParameterColumn={addParameterColumn}
              type={typeContainer}
              deleteParameter={deleteParameter}

            />
        ))}
      </SortableContext>
      </DndContext>
      </div>
      } */}

      <div style={{ pointerEvents: "auto" }}>

        <ItemNavigation items={type === "contact" ? contactItems : assetItems}
          typeContainer={typeContainer}
          father={father}
        />
      </div>

{
  typeContainer === "popup" &&
  <div className={styles.buttonsForSeeContainer}>
    {type === "contact" &&
    <button  onClick={(e) => {
                            e.stopPropagation();
                            dispatch(clearDoc());
                            // dispatch(
                            //   setPaginationSlice({
                            //     contactLimitSlice: limit,
                            //     contactPageSlice: page,
                            //   })
                            // );
                            handleGetOneContact(contactId);
                          }} className={styles.buttonForSee} >

      <IconForSee /> {t('seeDocuments')} {`(${data.totalDocs})`}
    </button>
}
    {/* <button className={styles.buttonForSee} >

      <IconForSee /> {t('seeTable')} {"(99)"}
    </button>
    <button className={styles.buttonForSee}>
      <IconForSee /> {t('seeTransactions')} {"(22)"}
    </button> */}
  </div>
}
      <div style={{ pointerEvents: "auto" }}>

        <Button
          action={addParameter}
          type="white"
          headerStyle={{
            borderRadius: "999px",
            width: "100%",
          }}
        >
          {t("newParameterLinkeram")}
        </Button>
      </div>


      <div style={{ pointerEvents: "auto" }}>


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
            <FilterIcon1InExplore />
            <div onClick={() => searchInputRef.current.focus()}
              style={{ marginLeft: "7px" }}
              className={styles.searchIconsWrappers}
            >
              <img src={k} alt="kIcon" />
            </div>

          </>
        </SearchIconWithIcon>
      </div>
      <div className={`${styles.expandableContainer} ${searchTerm.length > 0 && styles.searchOpen}`}>
         <ul>
          {/* {console.log("filteredParameters", filteredParameters)} */}
          {filteredParameters?.map((parameter, index) => {
         return <li key={parameter.id} className={styles.parameterItem}>
          {!(parameter.noDelete) && <DeleteButton action={() => deleteParameterDB(parameter)}/>}
            <span>{parameter.name}</span>
             <div
              className={styles.addParameterColumn}
              onClick={() => addParameterVisibleList(parameter)}
            >
              +
            </div>
            </li>
          }).slice(0, 5)}
        </ul>
      </div>

{/* {
  typeContainer === "popup" &&
  <div style={{ pointerEvents: "auto" }}>
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEndText}>
      <SortableContext items={arrayText} strategy={verticalListSortingStrategy}>
        {arrayText.map((parameter, index) => (
          <SortableItem
            key={parameter.id}
            parameter={parameter}
            index={index}
            showEyes={showEyes}
            setShowEyes={setShowEyes}
            showButtonAdd={showButtonAdd}
            setShowButtonAdd={setShowButtonAdd}
            setShowEye={setShowEye}
            showEye={showEye}
            handleHidden={handleHidden}
            addParameterColumn={addParameterColumn}
            type={typeContainer}
          />
        ))}
      </SortableContext>
    </DndContext>
  </div>
} */}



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
        `(${parameters?.filter((item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) && item.delete == false
        ).length

        })`}
    </span>
  </div>


  <div
    className={styles.parametersContainer}
    style={{
      height: isParametersVisible ? "auto" : "0px",
      overflow: "hidden",
    }}
  >
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={filteredParameters?.length > 0 ? filteredParameters.map(p => p.id) : []} strategy={verticalListSortingStrategy}>
        <ul>
          {/* {console.log("parameters", parameters)  }
          {console.log(parameters?.filter((item) =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) && item.delete == false
          ))} */}
          {parameters?.filter((item) =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) && item.delete == false
          ).map((parameter, index) => (
            <SortableItem
              key={parameter.id}
              parameter={parameter}
              index={index}
              showEyes={showEyes}
              setShowEyes={setShowEyes}
              showButtonAdd={showButtonAdd}
              setShowButtonAdd={setShowButtonAdd}
              setShowEye={setShowEye}
              showEye={showEye}
              handleHidden={handleHidden}
              addParameterColumn={addParameterColumn}
              deleteParameter={deleteParameter}
            />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  </div>


{
  !newContact && typeContainer !== "popup" && (
    <>
      <div className={styles.deleteContact} onClick={handleDelete}>
        <RedTrash className={styles.icon} /> {t("delete")} {text}
      </div>
      <QRCodeGenerator url={`https://facturagpt.com${location?.pathname}`} />
    </>

  )
}
    </div >
    
  );
};

export default ContactAssetNavigation;
