import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useState, useRef, useEffect } from "react";
import styles from "./ConnectedApps.module.css";
import { ReactComponent as CheckCircleToken } from "../../../../assets/checkCircleToken.svg";
import { ReactComponent as ClaudeAnthropic } from "../../../../assets/claudeAnthropic.svg";
import { ReactComponent as IconDownload } from "./assets/icon-download.svg";
import { ReactComponent as IconUpload } from "./assets/icon-upload.svg";
import { ReactComponent as LittleCopy } from "../../../../assets/littleCopy.svg";
import { ReactComponent as LittleCopyCheck } from "../../../../assets/littleCopyCheck.svg";
import { ReactComponent as OpenaiIcon } from "../../../../assets/openaiIcon.svg";
import { ReactComponent as TokenDeepSeek } from "../../../../assets/tokenDeepSeek.svg";
import { ReactComponent as TokenOpenAI } from "../../../../assets/tokenOpenAI.svg";
import KIcon from "../../../../assets/KIcon.svg";
import { usePermissions } from "../../../../../../utils/usePermissions.js";
import Button from "../../../Button/Button";
import CardAutomate from "../../../Automate/Components/CardAutomate/CardAutomate";
import FiltersDropdownContainer from "../../../FiltersDropdownContainer/FiltersDropdownContainer";
import PaginationTables from "../../../PaginationTables/PaginationTables";
import SearchIconWithIcon from "../../../SearchIconWithIcon/SearchIconWithIcon";
import TokenModal from "./tokenModal/tokenModal.jsx";
import { AutomateDataComponent } from "../../../Automate/utils/automatesJson";
import useFocusShortcut from "../../../../../../utils/useFocusShortcut";

import { 
  deleteAutomation, 
  getAllUserAutomationsWithFilter, 
  uploadAuths, 
  downloadAuths, 
} from "../../../../../../actions/automate";
import { updateAccount } from "../../../../../../actions/user";

const ConnectedApps = ({ setShowTokenModal, openModalAutomate }) => {
  const [t] = useTranslation('accountSetting')
  const data = AutomateDataComponent()
  const dispatch = useDispatch();
  const { canDeleteWorkflows } = usePermissions();

  const { userAutomations, auths } = useSelector((state) => state.automate);
  const { user } = useSelector((state) => state.user);



  const searchInputRef = useRef(null);

  useFocusShortcut(searchInputRef, "k");
  const totalAutomations = userAutomations.length
  const [limit, setLimit] = useState(20);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  // const [userId, setUserId] = useState()
  const [localAutomations, setLocalAutomations] = useState([])


  useEffect(() => {
    setLocalAutomations(userAutomations)
  }, [])

  // useEffect(() => {
  //   let userId = user.id.split("_").pop()
  //   setUserId(userId)
  // }, [user])




  const [selectedOption, setSelectedOption] = useState({
    "Orden Alfabético": "A-Z",
    Estado: "Todos",
    "Moneda Preferida": "USD",
    "# Transacciones": "Mayor a menos",
    "Ingresos/Costes": "Ingresos de mayor a menor",
  });

  const options = [
    {
      name: "Orden Alfabético",
      label: t("alphabeticOrder"),
      subOptions: [
        { display: "A-Z", value: "A-Z" },
        { display: "Z-A", value: "Z-A" }
      ],
    },
    {
      name: "Estado",
      label: t("status"),
      subOptions: [
        { display: t("all"), value: "Todos" },
        { display: t("approved"), value: "Aprobados" },
        { display: t("notApproved"), value: "No aprobados" },
        { display: t("paid"), value: "Pagados" },
        { display: t("pending"), value: "Pendiente" },
        { display: t("defaulted"), value: "Incumplidos" },
        { display: t("expired"), value: "Vencido" },
        { display: t("cancelled"), value: "Anulados" }
      ],
    },
    {
      name: "Moneda Preferida",
      label: t("preferredCurrency"),
      subOptions: "currencies",
    },
    {
      name: "# Transacciones",
      label: t("transactions"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menos" },
        { display: t("lowerToHigher"), value: "Menor a mayor" }
      ],
    },
    {
      name: "Ingresos/Costes",
      label: t("incomeCosts"),
      subOptions: [
        { display: t("incomeHigherToLower"), value: "Ingresos de mayor a menor" },
        { display: t("incomeLowerToHigher"), value: "Ingresos de menor a mayor" },
        { display: t("costsHigherToLower"), value: "Costes de mayor a menor" },
        { display: t("costsLowerToHigher"), value: "Costes de menor a mayor" }
      ],
    },
  ];


  useEffect(() => {

    const fn = async () => {
      let localAutomations = await dispatch(
        getAllUserAutomationsWithFilter({
          search: searchTerm,
          limit,
          skip: page * limit,
          sortAlpha: selectedOption["Orden Alfabético"],
          statusFilter: selectedOption.Estado,
          sortQuantity: selectedOption.Generado,
          // userId: userId
        })
      )

      if(localAutomations.payload) {
        setLocalAutomations(localAutomations.payload.automations)
      }
    }
    fn()


  }, [limit, page, searchTerm, selectedOption]);



  const filteredData = localAutomations?.filter((item) => {
    return true;
  });


  const handleDelete = async (automationData) => {
    const res = await dispatch(
      deleteAutomation({
        automationId: automationData.id,
        // userId: automationData.userId,
      })
    );

    console.log("res delete automation", res)

    if (res.payload) {
      setLocalAutomations(res.payload)
    }
    return res;
  };

  const [copiado, setCopiado] = useState(null);

  const copiarAlClipboard = async (texto, index) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(index);
      setTimeout(() => setCopiado(null), 1000);
    } catch (err) {
      console.error("Error al copiar", err);
    }
  };

  const enmascararTexto = (txt) => {
    if (txt?.length <= 8) return txt;
    else if (txt?.length > 8) {
      const inicio = txt?.slice(0, 4);
      const fin = txt?.slice(-4);
      const medio = "•".repeat(10);
      return `${inicio}${medio}${fin}`;
    }
  };

  const [typeSelected, setTypeSelected] = useState(1)
  const fileInputRef = useRef(null)

  const selectType = (e) => {
    setTypeSelected(e.target.id)
  }

  const handleUploadClick = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  }

  const handleFileSelected = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await dispatch(uploadAuths({ file }));
    const local = await dispatch(
      getAllUserAutomationsWithFilter({
        search: searchTerm,
        limit,
        skip: page * limit,
        sortAlpha: selectedOption["Orden Alfabético"],
        statusFilter: selectedOption.Estado,
        sortQuantity: selectedOption.Generado,
        // userId: userId
      })
    )

    if (local.payload) {
      setLocalAutomations(local.payload.automations)
    }
    
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleDownloadClick = async () => {
    const blob = await dispatch(downloadAuths()).unwrap().catch(() => null)
    if (!blob) return;
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'auths.js'
    document.body.appendChild(a)
    a.click()
    a.remove()
    window.URL.revokeObjectURL(url)
  }

  const tokenSelected = async (tokenText) => {
    await dispatch(updateAccount({
      data: {
        ...user,
        tokenGPT: tokenText
      }
    }));


    await dispatch(updateAuth({
      data: {
        ...auths,
        auths: [...auths?.auths?.map(tok => {
          if (tok.token === tokenText) return { 
            token: tok.token, 
            active: true, 
            type: tok.type 
          }
          else return { 
            token: tok.token, 
            active: false, 
            type: tok.type 
          }
        }).sort((a, b) => {
          if (a.active === b.active) return 0;
          return a.active ? -1 : 1;
        })],
        tokenGPT: tokenText
      },
      id: user?.id?.split("_").pop()
    }));

  }


  return (
    <div>
      {totalAutomations > 20 && (
        <div className={styles.headerConnectedApps}>


          <div  >
            <PaginationTables totalData={totalAutomations}
              limit={limit}
              page={page}
              setPage={setPage}
              setLimit={setLimit}
              father={"connectedApps"} />
          </div>

        </div>
      )}
      <div style={{ color: "#666666", fontSize: "14px", marginBottom: "5%" }}>
        <div>
          <SearchIconWithIcon
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            ref={searchInputRef} >
            <>
              <div
                style={{ marginLeft: "5px" }}
                className={styles.searchIconsWrappers}
              >
                <img src={KIcon} alt="kIcon" />
              </div>

              <FiltersDropdownContainer
                setSelectedFilters={setSelectedOption}
                selectedFilters={selectedOption}
                options={options}
              />
            </>
          </SearchIconWithIcon>

        </div>
        <div className={styles.buttonsContainer}>
          <div className={styles.buttonContainer}>
            <button
              className={typeSelected == 1 && styles.buttonActive}
              id={1}
              onClick={(e) => selectType(e)}
            >
              {t('all')}
            </button>
            <button
              className={typeSelected == 2 && styles.buttonActive}
              id={2}
              onClick={(e) => selectType(e)}
            >
              {t('apps')}
            </button>
            <button
              className={typeSelected == 3 && styles.buttonActive}
              id={3}
              onClick={(e) => selectType(e)}
            >
              {t('tokens')}
            </button>
          </div>
          <div className={styles.buttonActions}>
            <input ref={fileInputRef} type="file" accept=".js,.json" style={{ display: 'none' }} onChange={handleFileSelected} />
            <button onClick={handleUploadClick}>
              <IconUpload />
            </button>
            <button onClick={handleDownloadClick}>
              <IconDownload />
            </button>
          </div>
        </div>
      </div>
      {typeSelected != 2 &&
        <div>
          <div>
            <h4 style={{ margin: "5px 0px" }}>{t('tokens')} </h4>
            {auths?.auths?.length > 0 ?

              auths?.auths.map(token => {
                return (
                  <div className={styles.automatesConnectedApps} >
                    <div className={styles.automateConnectedApps}>
                      <div
                        onClick={() => tokenSelected(token.token)}
                        className={styles.container}
                        style={{ cursor: "pointer" }}
                      >
                        {token.type === "gpt" ? <TokenOpenAI /> : <ClaudeAnthropic />}
                        <div className={styles.automateConnectedAppsInfo}>
                          <div className={styles.automateConnectedAppsInfoTitle}>
                            <p style={{ color: "#222222", fontSize: "12px" }}>{token.type === "gpt" ? t('TokenOpenAI') : t('claudeAnthropic')}</p>
                          </div>
                          <div className={styles.automateConnectedAppsInfoButton}>
                            <Button headerStyle={{ all: "unset", color: "#71717a" }}>
                              <span >
                                {token.active && <>
                                  {t('conected')} <CheckCircleToken />
                                </>}
                              </span>
                            </Button>
                          </div>
                        </div>
                      </div>
                      <div className={styles.inputTokenContainer} >
                        <input type="text" value={token.token} />
                      </div>
                    </div>
                  </div>)

              }) : (<p style={{ color: "#717171", fontSize: "12px" }}>
                {t('connectYourAccountWithYourLanguageModels')}
              </p>
              )}
          </div>
        </div>

      }

      {typeSelected != 3 ? (filteredData.length == 0 ? (
        <span className={styles.noFoundAutomate}  >
          {t('noActiveAutomationsFound')}
        </span>
      ) : (
        <div className={styles.automatesConnectedApps}>
          <h4 >{t('apps')} </h4>
          {filteredData.map((card, index) => {
            const filteredAutomation = data.find(
              (automation) => automation?.type === card?.type
            );

            return (
              <div className={styles.automateConnectedApps}>
                <div className={styles.container}>
                  <img src={filteredAutomation?.image} alt="" />
                  <div className={styles.automateConnectedAppsInfo}>
                    <div className={styles.automateConnectedAppsInfoTitle}>
                      <p>{filteredAutomation?.type}</p>

                    </div>
                    <div className={styles.automateConnectedAppsInfoButton}>
                      {copiado == index ? <button
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontSize: "1.2rem",
                          color: "green"
                        }}
                        title="Copiar al portapapeles"
                      >
                        <LittleCopyCheck />
                      </button> :
                        <button
                          onClick={() => copiarAlClipboard(card.id, index)}
                          style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            fontSize: "1.2rem"
                          }}
                          title="Copiar al portapapeles"
                        >
                          <LittleCopy />
                        </button>}

                      <p style={{ fontFamily: "monospace", margin: 0 }}>
                        {enmascararTexto(card.id)}
                      </p>

                    </div>
                  </div>
                </div>
                <Button
                  type="white"
                  headerStyle={{
                    borderRadius: "999px",
                    fontSize: "10px",
                    padding: "5px",
                    color: "#666666",
                    border: "none"
                  }}
                  action={() => {
                    handleDelete(card)
                  }}
                >
                  {t('diconnect')} <CheckCircleToken />
                </Button>
              </div>
            );
          })}
        </div>
      )) : ""}
    </div>
  );
};

export default ConnectedApps;
