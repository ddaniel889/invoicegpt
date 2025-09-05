import React, { useState, forwardRef, useEffect } from "react";
import styles from "./ContactsPopup.module.css";
import emptyImage from "../../assets/ImageEmpty.svg";
import iconImageDefaultProdOrServ from "../../assets/imageDefaultProdOrServ.svg";
import { ReactComponent as PlusIconGray } from "../../assets/plusIconGray.svg";
import { useDispatch, useSelector } from "react-redux";
import { getAllContacts, getContactImage } from "../../../../actions/contacts";
import { getAllAssets } from "../../../../actions/assets";
import { useTranslation } from "react-i18next";
import { setAsset } from "@src/slices/assetsSlices";
import { clearContact, setFatherNewContact } from "../../../../slices/contactsSlices";
import { setFatherNewAsset } from "../../../../slices/assetsSlices";
import { getTableDataFiltered, getTables, getVariable } from "../../../../actions/user";


const ContactsPopup = forwardRef(
  ({ handleContactClick,
    handleAssetClick,
    type,
    inputValue,
    setNewContact,
    setNewAsset,
    handleSelectItem,
    customStyle,
    handleClickFocus,
    father,
    currentAsset
  }, ref) => {
    const dispatch = useDispatch();
    const { contacts } = useSelector((state) => state.contacts);
    const { t } = useTranslation("Assets");
    const { assets } = useSelector((state) => state.assets);
    const [contactImages, setContactImages] = useState({});
    const [contactsAssetsContainer, setContactsAssetsContainer] = useState([])
    const [falloCarga, setFalloCarga] = useState(false)
    const { tables, contactsTable, assetsTable, docsTable, tablesFiltered } = useSelector((state) => state.user)
    const { tableView } = useSelector(state => state.user)
    const [parametersTables, setParametersTables] = useState([])
    const [parametersTablesBackup, setParametersTablesBackup] = useState([])
    const [tablesFilteredCurrent, setTablesFilteredCurrent] = useState([])

    useEffect(() => {
      if (inputValue.length > 0) {
        setTablesFilteredCurrent(tablesFiltered)
      }
    }, [tablesFiltered])

    // useEffect(() => {
    //   const processedData = (() => {
    //     if (!tableView?.parametersTables) {
    //       dispatch(getVariable({ type: 'tableView' }))
    //       return [];
    //     }

    //     const allObjects = Object.values(tableView.parametersTables).flat();

    //     const uniqueObjects = allObjects.filter((obj, index, self) => {
    //       if (!obj.name) return true;

    //       const firstIndex = self.findIndex(item => item.name === obj.name);
    //       return firstIndex === index;
    //     });

    //     return uniqueObjects;
    //   })()
    //   setParametersTablesBackup(processedData)

    // }, [tableView])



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
            await dispatch(getTableDataFiltered({ tableId: table._id, search: inputValue, }));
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




    return (
      <div
        className={styles.contacts}
        ref={ref}
        style={customStyle}
      >
        {type === "contact" ? (
          contacts.map((contact) => (
            <div
              key={contact._id}
              className={styles.contact}
              onMouseDown={() => handleContactClick(contact)}
            >
              <img
                src={contactImages[contact._id] || emptyImage}
                width={30}
                height={30}
                alt=""
              />
              <div>
                <p>{contact.contactName}</p>
                <span>
                  {contact.companyEmail}
                </span>
              </div>
            </div>
          ))
        ) : type === "asset" ? ( father === "productsOrServicesRelated" ? (
          assetsTable.filter(asset => asset.financialInformation && asset._id !== currentAsset).map((asset) => (
            <div className={styles.assetContainer} onMouseDown={() => {
              console.log('esto onclick de add asset', father)
              handleSelectItem(asset)
            }
            }>
            <div
              key={asset._id}
              className={`${ styles.asset} ${styles.chatCard} ${father === "productsOrServicesRelated" ? styles.transparent : ""}`}
              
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
                handleSelectItem(asset)
                setTimeout(() => {
                  handleClickFocus();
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
          contactsAssetsContainer.map((item) => (
            <div
              key={item._id}
              className={`${styles.asset} ${styles.chatCard}`}
              onMouseDown={() => {
                handleSelectItem(item)
                setTimeout(() => {
                  handleClickFocus();
                }, 0);
              }
              }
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
              <div >
                <p>{item.name ? item.name : "substitute" in item ? "Nombre del Activo" : "accessPermitType" in item ? "Elemento" :
                  item.contactName ? item.contactName : "contactName" in item ? "Nombre de la Cuenta" :
                    item.documentTitle ? item.documentTitle : "stateStripe" in item ? "Nombre del documento" :
                      "hidden" in item ? "Nombre de variable" : ""}</p>

                <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.description ? item.description : "substitute" in item ? 'Descripción' :
                  item.companyEmail ? item.companyEmail : "contactName" in item ? 'Email adress, Dirección, Población, Provincia, Código Postal, País' :
                    item.category ? item.category : "stateStripe" in item ? "Categoria" : item.headers?.length ? item.headers?.length :
                      "accessPermitType" in item ? "Numero de parámetros" : ""}</span>
              </div>
            </div>
          ))
        ) : null}
        {(type === 'asset' && father !== 'newAsset' || type === 'contact') &&
          <div
            className={`${styles.newContactInfoClient} ${father === 'productsOrServicesRelated' ? styles.littleAndGrey : ''}`}
            onMouseDown={(e) => {
              if (type === 'contact') {
                dispatch(clearContact());
                dispatch(setFatherNewContact('panel'))
                setNewContact(true)
              } else if (type === 'asset') {
                dispatch(setAsset(null))
                if(father === 'productsOrServicesRelated'){
                  dispatch(setFatherNewAsset('tables'))
                }else{
                  dispatch(setFatherNewAsset('panel'))
                }
                setNewAsset(true)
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
