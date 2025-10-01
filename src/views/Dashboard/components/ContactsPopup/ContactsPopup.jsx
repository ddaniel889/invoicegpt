import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useState, forwardRef, useEffect } from "react";
import styles from "./ContactsPopup.module.css";
import { ReactComponent as PlusIconGray } from "../../assets/plusIconGray.svg";
import emptyImage from "../../assets/ImageEmpty.svg";
import iconImageDefaultProdOrServ from "../../assets/imageDefaultProdOrServ.svg";
import { clearContact, setFatherNewContact, setFatherIdNewContact } from "../../../../slices/contactsSlices";
import { getTableDataFiltered, getTables, getVariable } from "../../../../actions/user";
import { setAsset } from "@src/slices/assetsSlices";
import { setFatherNewAsset } from "../../../../slices/assetsSlices";
import { setShowModal } from "../../../../slices/userSlices";
import { getDocsBGColor } from "../../../../actions/docs";
import codeIcon from "../../assets/S3/codeIcon.svg";
import fileIcon from "../../assets/S3/fileIcon.svg";
import folderIcon from "../../assets/folderClosed.svg";
import horizontalDots from "../../assets/S3/horizontalDots.svg";
import imageIcon from "../../assets/S3/imageIcon.svg";
import imageIcon2 from "../../assets/imageIcon2.svg";
import pdfIcon2 from "../../assets/pdfIcon2.svg";
import { ReactComponent as ContactIconColor } from "../../assets/contactIconColor.svg";
import { ReactComponent as AssetIconColor } from "../../assets/assetIconColor.svg";
import { ReactComponent as DocIconColor } from "../../assets/docIconColor.svg";
import { ReactComponent as TableIconColor } from "../../assets/tableIconColor.svg";
import { ReactComponent as TableIconDefault } from "../../assets/tableIconDefault.svg";

import { ReactComponent as AmountIcon } from "../../assets/AmountIcon.svg";
import { ReactComponent as AssessmentIcon } from "../../assets/AssessmentIcon.svg";
import { ReactComponent as AssetIcon } from "../../assets/AssetIcon.svg";
import { ReactComponent as BlackCircleChecked } from "../../assets/blackCircleChecked.svg";
import { ReactComponent as CategoryIcon } from "../../assets/CategoryIcon.svg";
import { ReactComponent as CharacterParamIcon } from "../../assets/CharacterParamIcon.svg";
import { ReactComponent as ChecklistIcon } from "../../assets/ChecklistIcon.svg";
import { ReactComponent as ChronometerIcon } from "../../assets/ChronometerIcon.svg";
import { ReactComponent as ContactIcon } from "../../assets/ContactIcon.svg";
import { ReactComponent as ContactIdentification } from "../../assets/contactIdentificationIcon.svg";
import { ReactComponent as DateIcon } from "../../assets/DateIcon.svg";
import { ReactComponent as DateParamIcon } from "../../assets/DateParamIcon.svg";
import { ReactComponent as DateRangesIcon } from "../../assets/DateRangesIcon.svg";
import { ReactComponent as DiscountIcon } from "../../assets/DiscountIcon.svg";
import { ReactComponent as EmailIcon } from "../../assets/EmailIconNew.svg";
import { ReactComponent as FilesMediaIcon } from "../../assets/FilesMediaIcon.svg";
import { ReactComponent as FormulaIcon } from "../../assets/FormulaIcon.svg";
import { ReactComponent as LanguageIcon } from "../../assets/LanguageIcon.svg";
import { ReactComponent as listIcon } from "../../assets/ListIconNew.svg";
import { ReactComponent as LocationIcon } from "../../assets/LocationIcon.svg";
import { ReactComponent as LocationParamIcon } from "../../assets/LocationParamIcon.svg";
import { ReactComponent as NumberIcon } from "../../assets/NumberIcon.svg";
import { ReactComponent as PencilEditIcon } from "../../assets/pencilEdit.svg";
import { ReactComponent as PercentageIcon } from "../../assets/PercentageIcon.svg";
import { ReactComponent as PhoneIcon } from "../../assets/phoneIcon.svg";
import { ReactComponent as StatusIcon } from "../../assets/StatusIcon.svg";
import { ReactComponent as TagIcon } from "../../assets/TagIconNew.svg";
import { ReactComponent as TextBoxIcon } from "../../assets/TextBoxIcon.svg";
import { ReactComponent as TextBoxParamIcon } from "../../assets/TextBoxParamIcon.svg";
import { ReactComponent as UnitMeasureParamIcon } from "../../assets/UnitMeasureParamIcon.svg";
import { ReactComponent as UnitOfMeasurementIcon } from "../../assets/UnitOfMeasurementIcon.svg";
import { ReactComponent as UrlIcon } from "../../assets/UrlIcon.svg";
import { ReactComponent as VoiceRecorderIcon } from "../../assets/VoiceRecorderIcon.svg";



const ContactsPopup = forwardRef(
  ({ 
    handleContactClick,
    type,
    inputValue,
    setNewContact,
    setNewAsset,
    handleSelectItem,
    customStyle,
    handleClickFocus,
    father,
    currentAsset,
    customAssetAction,
    slice = undefined,
    customContactStyle,
    fatherId,
    showModal
  }, ref) => {
    const dispatch = useDispatch();
    const { t } = useTranslation("Assets");
    const [contactsAssetsContainer, setContactsAssetsContainer] = useState([])
    const [falloCarga, setFalloCarga] = useState(false)
    const { tables, contactsTable, assetsTable, docsTable, tablesFiltered } = useSelector((state) => state.user)
    const { variables } = useSelector((state) => state.variables)
    const [parametersTables, setParametersTables] = useState([])
    const [parametersTablesBackup, setParametersTablesBackup] = useState([])
    const [tablesFilteredCurrent, setTablesFilteredCurrent] = useState([])
    const [globalVariables, setGlobalVariables] = useState([])
    const [bgDocuments, setBgDocuments] = useState([])
    const {  userFiles } = useSelector((state) => state.scaleway);
    const [iconSkeleton, setIconSkeleton] = useState(false);


    
    const typeIcons = {
      contacts: <ContactIconColor />,
      docs: <DocIconColor />,
      assets: <AssetIconColor />,
      blank: <TableIconColor />,
  };

    useEffect(() => {
      if (inputValue.length > 0) {
        setTablesFilteredCurrent(tablesFiltered)
      }
    }, [tablesFiltered])


    useEffect(() => {
      let res;
      let tables = [];

      const fn = async () => {
        res = await dispatch(getTables())

        if (res.payload?.tables) {
          tables = res.payload.tables;
        }
        if (tables.length > 0) {
          for (let table of tables) {
            await dispatch(getTableDataFiltered({ tableId: table._id, search: inputValue, father: "contactsPopup" }));
          }
        }
        if (inputValue.length > 0) {
          await dispatch(getTables({ search: inputValue }))
        }
      }

      fn()
    }, [inputValue, parametersTablesBackup])

    useEffect(() => {
      if (parametersTablesBackup.length > 0) {
        if (inputValue.length > 0) {
          setParametersTables(parametersTablesBackup.filter(item =>
            item.name.toLowerCase().includes(inputValue.toLowerCase())
          ))
        } else {
          setParametersTables(parametersTablesBackup)
        }
      }
    }, [inputValue, parametersTablesBackup])

    useEffect(() => {
      if (inputValue.length === 0) { setTablesFilteredCurrent(tables) }
    }, [inputValue])

    // Cargar variables globales
    useEffect(() => {
      const getGlobalVariables = async () => {
        const res = await dispatch(
          getVariable({ type: "global", search: inputValue })
        );
        if (res.payload?.data) {
          setGlobalVariables(res.payload.data);
        }
      };
      getGlobalVariables();
    }, [dispatch, inputValue])

    function ordenarAlfabeticamente(array) {
      return array.sort((a, b) => {
        const nombreA = (a.contactName || a.name || '').toLowerCase();
        const nombreB = (b.contactName || b.name || '').toLowerCase();
        return nombreA.localeCompare(nombreB);
      });
    }


    useEffect(() => {
      let contactsAndAssetsArray = [...docsTable.slice(0, 2), ...assetsTable.slice(0, 2),
      ...contactsTable.slice(0, 2), ...tablesFilteredCurrent.slice(0, 2), ...parametersTables?.slice(0, 2)]

      setContactsAssetsContainer(contactsAndAssetsArray)

    }, [docsTable, assetsTable, contactsTable, tablesFilteredCurrent, parametersTables])

    
  const getBackground = (key) => {
    if (key.endsWith("/")) {
      return "#ADD8E6";
    }

    const extension = key.split(".").pop().toLowerCase();

    if (["svg", "gif"].includes(extension)) {
      return "#7FFFD4";
    }

    if (["jpg", "jpeg"].includes(extension)) {
      return "#90EE90";
    }

    if (["js", "css", "java"].includes(extension)) {
      return "#B0C4DE";
    }

    if (["pdf"].includes(extension)) {
      return "#FFB6C1";
    }

    if (["xml"].includes(extension)) {
      return "#DAA520";
    }

    if (["html"].includes(extension)) {
      return "#FFA07A";
    }

    if (["json"].includes(extension)) {
      return "#D8BFD8";
    }

    if (["png"].includes(extension)) {
      return "#ADFF2F";
    }

    return "#D3D3D3";
  };

  const getFileIcon = (key) => {
    if (key.endsWith("/")) {
      return folderIcon;
    }

    const extension = key.split(".").pop().toLowerCase();

    if (["svg", "gif"].includes(extension)) {
      return imageIcon2;
    }

    if (["jpg", "jpeg", "JPG", "JPEG"].includes(extension)) {
      return imageIcon2;
    }

    if (["js", "css", "java"].includes(extension)) {
      return codeIcon;
    }

    if (["pdf", "PDF"].includes(extension)) {
      return pdfIcon2;
    }

    if (["xml", "XML"].includes(extension)) {
      return codeIcon;
    }

    if (["html", "HTML"].includes(extension)) {
      return codeIcon;
    }

    if (["json", "JSON"].includes(extension)) {
      return codeIcon;
    }

    if (["png", "PNG"].includes(extension)) {
      return imageIcon2;
    }

    return fileIcon;
  };


    const getBGDocs = async () => {
      const res = await dispatch(getDocsBGColor())
      setBgDocuments(res?.payload?.docs)
    }
  

    const iconToUserFiles = (key, ETag, isFolder) => {
      let matchedDoc = null;
  
      if (isFolder) {
        matchedDoc = bgDocuments.find(doc => doc.path === key);
      } else {
        matchedDoc = bgDocuments.find(doc => doc.ETag === ETag);
      }
  
      const customBgColor = matchedDoc?.bgColor;
  
      const color = customBgColor || getBackground(key);
  
      return (
        <>
    
          <div
            style={{ background: color }}
            className={styles.backGroundImg}
          >
            <img
              src={getFileIcon(key)}
              className={`${styles.iconImages} ${key.split('/').pop() === "" ? styles.iconClosed : ""}`}
              onLoad={() => setIconSkeleton(true)}
              alt="file-icon"
            />
          </div>
        </>
      );
    };
  
    const typeVariable = {
      textBox: <TextBoxIcon style={{ fill: '#656b74' }}/>,
      number: <NumberIcon style={{ fill: '#656b74' }}/>,
      unitOfMeasurement: <UnitOfMeasurementIcon style={{ fill: '#656b74' }}/>,
      amount: <AmountIcon style={{ fill: '#656b74' }}/>,
      percentage: <PercentageIcon style={{ fill: '#656b74' }}/>,
      email: <EmailIcon style={{ fill: '#656b74' }}/>,
      url: <UrlIcon style={{ fill: '#656b74' }}/>,
      phone: <PhoneIcon style={{ fill: '#656b74' }}/>,
      date: <DateIcon style={{ fill: '#656b74' }}/>,
      hour: <DateIcon style={{ fill: '#656b74' }}/>,
      dateAndHour: <DateIcon style={{ fill: '#656b74' }}/>,
      chronometer: <ChronometerIcon style={{ fill: '#656b74' }}/>,
      richTextEditor: <ChronometerIcon style={{ fill: '#656b74' }}/>,
      tag: <TagIcon style={{ fill: '#656b74' }}/>,
      html: <TagIcon style={{ fill: '#656b74' }}/>,
      array: <TagIcon style={{ fill: '#656b74' }}/>,
      object: <TagIcon style={{ fill: '#656b74' }}/>,
      filesMedia: <FilesMediaIcon style={{ fill: '#656b74' }}/>,
      voiceRecorder: <VoiceRecorderIcon style={{ fill: '#656b74' }}/>,
      checklist: <ChecklistIcon style={{ fill: '#656b74' }}/>,
      json: <ChecklistIcon style={{ fill: '#656b74' }}/>,
      xml: <ChecklistIcon style={{ fill: '#656b74' }}/>,
      currency: <ChecklistIcon style={{ fill: '#656b74' }}/>,
      uuid: <ChecklistIcon style={{ fill: '#656b74' }}/>,
      qr: <ChecklistIcon style={{ fill: '#656b74' }}/>,
      barCode: <ChecklistIcon style={{ fill: '#656b74' }}/>,
      digitalSignature: <ChecklistIcon style={{ fill: '#656b74' }}/>,
      coordinates: <ChecklistIcon style={{ fill: '#656b74' }}/>,
      location: <LocationIcon style={{ fill: '#656b74' }}/>,
      colorList: <ContactIdentification style={{ fill: '#656b74' }}/>,
      status: <StatusIcon style={{ fill: '#656b74' }}/>,
      contact: <ContactIcon style={{ fill: '#656b74' }}/>,
      asset: <AssetIcon style={{ fill: '#656b74' }}/>,
      language: <LanguageIcon style={{ fill: '#656b74' }}/>,
      audio: <LanguageIcon style={{ fill: '#656b74' }}/>,
      formula: <FormulaIcon style={{ fill: '#656b74' }}/>,
      assessment: <AssessmentIcon style={{ fill: '#656b74' }}/>,
    };
    return (
      <div
        className={styles.contacts}
        ref={ref}
        style={customStyle}
      >
        {type === "contact" ? (

          contactsTable.filter(contact => !contact.main).slice(0, slice).map((contact) => (
            <div
              style={customContactStyle}
              key={contact._id}
              className={styles.contact}
              onMouseDown={() => handleContactClick(contact)}
            >
              <img
                src={contact.image || emptyImage}
                width={30}
                height={30}
                alt=""
              />
              <div>
                <p>{contact.name}</p>
                <span>
                  {contact.companyEmail}
                </span>
              </div>
            </div>
          ))
        ) : type === "asset" ? (father === "productsOrServicesRelated" ? (
          assetsTable.filter(asset => asset.financialInformation && asset._id !== currentAsset).slice(0,slice).map((asset) => (
            <div className={styles.assetContainer} onMouseDown={() => {
              handleSelectItem(asset)
            }
            }>
              <div
                key={asset._id}
                className={`${styles.asset} ${styles.chatCard} ${father === "productsOrServicesRelated" ? styles.transparent : ""}`}

              >
                <img style={{ borderRadius: falloCarga ? "0px" : asset.image ? "999px" : "0px" }}
                  src={asset.image || iconImageDefaultProdOrServ}
                  width={30}
                  height={30}
                  alt=""
                  onError={(e) => {
                    setFalloCarga(true)
                    e.target.onerror = null;
                    e.target.src = emptyImage;
                  }}
                />
                <div >
                  <p>{asset.name ? asset.name : "substitute" in asset ? "Nombre del Activo" : "accessPermitType" in asset ? "Elemento" :
                    asset.contactName ? asset.contactName : "contactName" in asset ? "Nombre de la Cuenta" :
                      asset.documentTitle ? asset.documentTitle : "stateStripe" in asset ? "Nombre del documento" :
                        "hidden" in asset ? "Nombre de variable" : ""}</p>

                  <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{asset.description ? asset.description : "substitute" in asset ? 'Descripción' :
                    asset.companyEmail ? asset.companyEmail : "contactName" in asset ? 'Email adress, Dirección, Población, Provincia, Código Postal, País' :
                      asset.category ? asset.category : "stateStripe" in asset ? "Categoria" : asset.headers?.length ? asset.headers?.length :
                        "accessPermitType" in asset ? "Numero de parámetros" : ""}</span>
                </div>
              </div>
              <div className={styles.baseImport}>
                <span>{asset.baseImport || t("baseImport")}</span>
              </div>
            </div>
          ))
        ) : (
          assetsTable.map((asset) => (
            <div
              key={asset._id}
              className={`${styles.asset} ${styles.chatCard}`}
              onMouseDown={() => {
                handleSelectItem && handleSelectItem(asset)
                handleContactClick && handleContactClick(asset)
                setTimeout(() => {
                  handleClickFocus && handleClickFocus();
                }, 0);
              }
              }
            >
              <img style={{ borderRadius: falloCarga ? "0px" : asset.image ? "999px" : "0px" }}
                src={asset.image || emptyImage}
                width={30}
                height={30}
                alt=""
                onError={(e) => {
                  setFalloCarga(true)
                  e.target.onerror = null;
                  e.target.src = emptyImage;
                }}
              />
              <div >
                <p>{asset.name ? asset.name : "substitute" in asset ? "Nombre del Activo" : "accessPermitType" in asset ? "Elemento" :
                  asset.contactName ? asset.contactName : "contactName" in asset ? "Nombre de la Cuenta" :
                    asset.documentTitle ? asset.documentTitle : "stateStripe" in asset ? "Nombre del documento" :
                      "hidden" in asset ? "Nombre de variable" : ""}</p>

                <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{asset.description ? asset.description : "substitute" in asset ? 'Descripción' :
                  asset.companyEmail ? asset.companyEmail : "contactName" in asset ? 'Email adress, Dirección, Población, Provincia, Código Postal, País' :
                    asset.category ? asset.category : "stateStripe" in asset ? "Categoria" : asset.headers?.length ? asset.headers?.length :
                      "accessPermitType" in asset ? "Numero de parámetros" : ""}</span>
              </div>
            </div>
          ))
        )
        ) : type === "chat" ? (
          <>
            {/* Documentos */}
            {docsTable.filter(item => !item.main).length > 0 && (
              <>
                <div className={styles.sectionTitle}>
                  <span>Documentos</span>
                </div>
                {docsTable.filter(item => !item.main).slice(0, 2).map((item) => (
                  <div
                    key={item._id}
                    className={`${styles.asset} ${styles.chatCard}`}
                    onMouseDown={() => {
                      handleSelectItem(item)
                      setTimeout(() => {
                        handleClickFocus();
                      }, 0);
                    }}
                  >
                    <img style={{ borderRadius: falloCarga ? "0px" : item.image ? "999px" : "0px" }}
                      src={item.image || emptyImage}
                      width={30}
                      height={30}
                      alt=""
                      onError={(e) => {
                        setFalloCarga(true)
                        e.target.onerror = null;
                        e.target.src = emptyImage;
                      }}
                    />
                    <div>
                      <p>{item.documentTitle || "Nombre del documento"}</p>
                      <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {item.category || "Categoria"}
                      </span>
                    </div>
                  </div>
                ))}
              </>
            )}

            {/* Assets */}
            {assetsTable.filter(item => !item.main).length > 0 && (
              <>
                <div className={styles.sectionTitle}>
                  <span>Activos</span>
                </div>
                {assetsTable.filter(item => !item.main).slice(0, 2).map((item) => (
                  <div
                    key={item._id}
                    className={`${styles.asset} ${styles.chatCard}`}
                    onMouseDown={() => {
                      handleSelectItem(item)
                      setTimeout(() => {
                        handleClickFocus();
                      }, 0);
                    }}
                  >
                    <img style={{ borderRadius: falloCarga ? "0px" : item.image ? "999px" : "0px" }}
                      src={item.image || emptyImage}
                      width={30}
                      height={30}
                      alt=""
                      onError={(e) => {
                        setFalloCarga(true)
                        e.target.onerror = null;
                        e.target.src = emptyImage;
                      }}
                    />
                    <div>
                      <p>{item.name || "Nombre del Activo"}</p>
                      <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {item.description || item.category || "Descripción"}
                      </span>
                    </div>
                  </div>
                ))}
              </>
            )}

            {/* Contactos */}
            {contactsTable.filter(item => !item.main).length > 0 && (
              <>
                <div className={styles.sectionTitle}>
                  <span>Contactos</span>
                </div>
                {contactsTable.filter(item => !item.main).map((item) => (
                  <div
                    key={item._id}
                    className={`${styles.asset} ${styles.chatCard}`}
                    onMouseDown={() => {
                      handleSelectItem(item)
                      setTimeout(() => {
                        handleClickFocus();
                      }, 0);
                    }}
                  >
                    <img style={{ borderRadius: falloCarga ? "0px" : item.image ? "999px" : "0px" }}
                      src={item.image || emptyImage}
                      width={30}
                      height={30}
                      alt=""
                      onError={(e) => {
                        setFalloCarga(true)
                        e.target.onerror = null;
                        e.target.src = emptyImage;
                      }}
                    />
                    <div>
                      <p>{item.contactName || item.name || "Nombre de la Cuenta"}</p>
                      <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {item.companyEmail || "Email adress, Dirección, Población, Provincia, Código Postal, País"}
                      </span>
                    </div>
                  </div>
                ))}
              </>
            )}

            {/* Elementos principales */}
            {[
              ...docsTable.filter(item => item.main),
              ...assetsTable.filter(item => item.main),
              ...contactsTable.filter(item => item.main),
              ...parametersTables.filter(item => item.main)
            ].length > 0 && (
              <>
                <div className={styles.sectionTitle}>
                  <span>Tablas</span>
                </div>
                {[
                  ...docsTable.filter(item => item.main),
                  ...assetsTable.filter(item => item.main),
                  ...contactsTable.filter(item => item.main),
                  ...parametersTables.filter(item => item.main)
                ].slice(0, 6).map((item) =>{
                  console.log('item',item)
                  return (
                  <div
                    key={item._id}
                    className={`${styles.asset} ${styles.chatCard}`}
                    onMouseDown={() => {
                      handleSelectItem(item)
                      setTimeout(() => {
                        handleClickFocus();
                      }, 0);
                    }}
                  >
                  <div style={{ color: item?.color || "#000000" }}>
                  {typeIcons[item.type] || typeIcons['blank']}
                  </div>
                    {/* <img style={{ borderRadius: falloCarga ? "0px" : item.image ? "999px" : "0px" }}
                      src={item.image || emptyImage}
                      width={30}
                      height={30}
                      alt=""
                      onError={(e) => {
                        setFalloCarga(true)
                        e.target.onerror = null;
                        e.target.src = emptyImage;
                      }}
                    /> */}
                    <div>
                      <p>{item.name || item.contactName || item.documentTitle || "Elemento Principal"}</p>
                      <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {item.description || item.companyEmail || item.category || "Descripción del elemento"}
                      </span>
                    </div>
                  </div>
                )})}
              </>
            )}
{(() => {
  const filteredUserFiles = userFiles.filter((item) => {
    // Excluir carpetas (elementos que terminan con "/")
    if (item.Key.endsWith("/")) return false;
    
    if (!inputValue) return true;
    let fileName = item.Key.split("/").pop();
    return fileName.toLowerCase().includes(inputValue.toLowerCase());
  });
  
  return filteredUserFiles.length > 0 && (
    <>
      <div className={styles.sectionTitle}>
        <span>Documentos</span>
      </div>
      {filteredUserFiles.slice(0, 2).map((item) => {
        let fileName = item.Key.split("/").pop();
        return(
          <div key={item.Key} className={`${styles.asset} ${styles.chatCard}`}>
            {iconToUserFiles(item.Key, item?.ETag?.replace(/"/g, ""), item?.isFolder)}
            <div>
              <p>{fileName}</p>
            </div>
          </div>
        );
      })}
    </>
  );
})()}

            {/* Parámetros de tablas */}
            {parametersTables.filter(item => !item.main).length > 0 && (
              <>
                <div className={styles.sectionTitle}>
                  <span>⚙️ Parámetros</span>
                </div>
                {parametersTables.filter(item => !item.main).slice(0, 2).map((item) => (
                  <div
                    key={item._id}
                    className={`${styles.asset} ${styles.chatCard}`}
                    onMouseDown={() => {
                      handleSelectItem(item)
                      setTimeout(() => {
                        handleClickFocus();
                      }, 0);
                    }}
                  >
                    <img style={{ borderRadius: falloCarga ? "0px" : item.image ? "999px" : "0px" }}
                      src={item.image || emptyImage}
                      width={30}
                      height={30}
                      alt=""
                      onError={(e) => {
                        setFalloCarga(true)
                        e.target.onerror = null;
                        e.target.src = emptyImage;
                      }}
                    />
                    <div>
                      <p>{item.name || "Nombre de variable"}</p>
                      <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {item.description || "Numero de parámetros"}
                      </span>
                    </div>
                  </div>
                ))}
              </>
            )}

            {/* Variables Globales */}
            {globalVariables.length > 0 && (
              <>
                <div className={styles.sectionTitle}>
                  <span>Variables</span>
                </div>
                {globalVariables.slice(0, 2).map((item) => (
                  <div
                    key={item._id}
                    className={`${styles.asset} ${styles.chatCard}`}
                    onMouseDown={() => {
                      handleSelectItem(item)
                      setTimeout(() => {
                        handleClickFocus();
                      }, 0);
                    }}
                  >
                    {/* <img style={{ borderRadius: falloCarga ? "0px" : item.image ? "999px" : "0px" }}
                      src={item.image || emptyImage}
                      width={30}
                      height={30}
                      alt=""
                      onError={(e) => {
                        setFalloCarga(true)
                        e.target.onerror = null;
                        e.target.src = emptyImage;
                      }}
                    /> */}
                    {typeVariable[item.type] || typeVariable['textBox']}
                    <div>
                      <p>{item.title || "Variable Global"}</p>
                      <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {item.description || item.type || "Descripción de la variable"}
                      </span>
                    </div>
                  </div>
                ))}
              </>
            )}
          </>
        ) : null}
        {(type === 'asset' && father !== 'newAsset' || type === 'contact') &&
          <div
            className={`${styles.newContactInfoClient} ${father === 'productsOrServicesRelated' ? styles.littleAndGrey : ''}`}
            onMouseDown={(e) => {
              if (type === 'contact') {
                dispatch(clearContact());
                if (father === 'newAsset') {
                  dispatch(setFatherNewContact('newAsset'))
                  dispatch(setFatherIdNewContact(fatherId))
                  dispatch(setShowModal({type: "newContact", customStyleOverlay: {zIndex: 1000}}))
                } else{
                if (father === 'clientNewBill') {
                  dispatch(setFatherNewContact('docs'))
                } else {
                  dispatch(setFatherNewContact('panel'))
                }
                setNewContact(true)}
              } else if (type === 'asset') {
                if (customAssetAction) {
                  customAssetAction()
                }else{
                dispatch(setAsset(null))
                if (showModal) {
                  dispatch(setShowModal({type: "newAsset", customStyleOverlay: {zIndex: 1000}}))
                } else {
                if (father === 'productsOrServicesRelated') {
                  dispatch(setFatherNewAsset('tables'))
                } else {
                  dispatch(setFatherNewAsset('panel'))
                }
                setNewAsset(true)
                }
              }
              }
            }}
          >
            {type === 'asset' ? <span>+</span> : type === 'contact' ? <PlusIconGray /> : ""}
            {type === 'asset' ? t('newAsset') : type === 'contact' ? t('newContact') : ""}
          </div>}
      </div>
    );
  }
);

export default ContactsPopup;
