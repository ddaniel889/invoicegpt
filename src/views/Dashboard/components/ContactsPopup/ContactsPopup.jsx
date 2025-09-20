import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useState, forwardRef, useEffect } from "react";
import styles from "./ContactsPopup.module.css";
import { ReactComponent as PlusIconGray } from "../../assets/plusIconGray.svg";
import emptyImage from "../../assets/ImageEmpty.svg";
import iconImageDefaultProdOrServ from "../../assets/imageDefaultProdOrServ.svg";
import { clearContact, setFatherNewContact } from "../../../../slices/contactsSlices";
import { getTableDataFiltered, getTables, getVariable } from "../../../../actions/user";
import { setAsset } from "@src/slices/assetsSlices";
import { setFatherNewAsset } from "../../../../slices/assetsSlices";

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
    customAssetAction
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
console.log('assetsTable',assetsTable)
console.log('tablesFilteredCurrent',tablesFilteredCurrent)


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
          contactsTable.filter(contact => !contact.main).map((contact) => (
            <div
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
          assetsTable.filter(asset => asset.financialInformation && asset._id !== currentAsset).map((asset) => (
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
                {contactsTable.filter(item => !item.main).slice(0, 2).map((item) => (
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
                ].slice(0, 6).map((item) => (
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
                      <p>{item.name || item.contactName || item.documentTitle || "Elemento Principal"}</p>
                      <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {item.description || item.companyEmail || item.category || "Descripción del elemento"}
                      </span>
                    </div>
                  </div>
                ))}
              </>
            )}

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
                if (father === 'clientNewBill') {
                  dispatch(setFatherNewContact('docs'))
                } else {
                  dispatch(setFatherNewContact('panel'))
                }
                setNewContact(true)
              } else if (type === 'asset') {
                if (customAssetAction) {
                  customAssetAction()
                }else{
                dispatch(setAsset(null))
                if (father === 'productsOrServicesRelated') {
                  dispatch(setFatherNewAsset('tables'))
                } else {
                  dispatch(setFatherNewAsset('panel'))
                }
                setNewAsset(true)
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
