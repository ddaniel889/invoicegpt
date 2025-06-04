import React, { useState, useRef, useEffect } from "react";
import Button from "../../../Button/Button";
import styles from "./ConnectedApps.module.css";
import { ReactComponent as OpenaiIcon } from "../../../../assets/openaiIcon.svg";
import { AutomateDataComponent } from "../../../Automate/utils/automatesJson";
import { useDispatch, useSelector } from "react-redux";
import CardAutomate from "../../../Automate/Components/CardAutomate/CardAutomate";
import { deleteAutomation, getAllUserAutomationsWithFilter } from "../../../../../../actions/automate";
import { useTranslation } from "react-i18next";
import SearchIconWithIcon from "../../../SearchIconWithIcon/SearchIconWithIcon";
import PaginationTables from "../../../PaginationTables/PaginationTables";
import FiltersDropdownContainer from "../../../FiltersDropdownContainer/FiltersDropdownContainer";
import useFocusShortcut from "../../../../../../utils/useFocusShortcut";
import KIcon from "../../../../assets/KIcon.svg";
import { ReactComponent as LittleCopy } from "../../../../assets/littleCopy.svg";
import { ReactComponent as LittleCopyCheck } from "../../../../assets/littleCopyCheck.svg";
import TokenModal from "./tokenModal/tokenModal.jsx";

const ConnectedApps = ({ setShowTokenModal, openModalAutomate }) => {
  const [t] = useTranslation('accountSetting')
  const data = AutomateDataComponent()
  const { userAutomations } = useSelector((state) => state.automate);
  const dispatch = useDispatch();



  const searchInputRef = useRef(null);

  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "k");
  const totalAutomations = userAutomations.length
  const [limit, setLimit] = useState(20);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const { user } = useSelector((state) => state.user);
  const [userId, setUserId] = useState()
  const [localAutomations, setLocalAutomations] = useState([])


  useEffect(() => {
    setLocalAutomations(userAutomations)
  }, [])

  useEffect(() => {
    let userId = user.id.split("_").pop()
    setUserId(userId)
  }, [user])




  const [selectedOption, setSelectedOption] = useState({
    "Orden Alfabético": "A-Z", // Subopción predeterminada
    Estado: "Todos", // Subopción predeterminada
    "Moneda Preferida": "USD", // Subopción predeterminada (puedes cambiarla si es necesario)
    "# Transacciones": "Mayor a menos", // Subopción predeterminada
    "Ingresos/Costes": "Ingresos de mayor a menor", // Subopción predeterminada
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
    // dispatch(getAllContacts({ search: searchTerm, limit, skip: page * limit }));
    const fn = async () => {
      let localAutomations = await dispatch(
        getAllUserAutomationsWithFilter({
          search: searchTerm,
          limit,
          skip: page * limit,
          sortAlpha: selectedOption["Orden Alfabético"], // Ajuste aquí
          statusFilter: selectedOption.Estado,
          sortQuantity: selectedOption.Generado,
          userId: userId
        })
      )
      console.log('esto es data filtrada', localAutomations.payload.automations)
      setLocalAutomations(localAutomations.payload.automations)
    }
    fn()


    // setContacts(data.contacts);
    // setTotalPages(data.pages);
  }, [limit, page, searchTerm, selectedOption]);



  const filteredData = localAutomations.filter((item) => {
    // if (selectedType === "all") return true;
    // if (selectedType === "input") return item.inputType;
    // if (selectedType === "output") return !item.inputType;
    return true;
  });

  console.log('esto es filteredData', filteredData)

  const handleDelete = async (automationData) => {
    console.log("Deleting automation...", automationData);
    const res = await dispatch(
      deleteAutomation({
        automationId: automationData.id,
        userId: automationData.userId,
      })
    );
    setLocalAutomations(res.payload)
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

  // Mostrar los primeros y últimos 4 caracteres, el resto como asteriscos
  const enmascararTexto = (txt) => {
    if (txt.length <= 8) return txt; // si es muy corto, no se enmascara
    const inicio = txt.slice(0, 4);
    const fin = txt.slice(-4);
    const medio = "•".repeat(10);
    return `${inicio}${medio}${fin}`;
  };


  return (
    <div>
      <div className={styles.headerConnectedApps}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <p>{t('tokens')}</p>

          <Button
            headerStyle={{ fontSize: "20px", padding: "0px 3px 1px 3px" }}
            action={() => setShowTokenModal(true)}
          >
            +
          </Button>
        </div>
        {totalAutomations > 20 && (

          <div  >
            <PaginationTables totalData={totalAutomations}
              limit={limit}
              page={page}
              setPage={setPage}
              setLimit={setLimit}
              father={"connectedApps"} />
          </div>
        )}
      </div>
      <div style={{ color: "#666666", fontSize: "14px", marginBottom: "5%" }}>
        {/* <p >{t(`noActiveAutomationsFound`)}</p>{" "} */}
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
      </div>
      {filteredData.length == 0 ? (
        <span className={styles.noFoundAutomate} style={{ color: "#666666", fontSize: "14px", marginBottom: "5%" }} >
          {t('noActiveAutomationsFound')}
        </span>
      ) : (
        <div className={styles.automatesConnectedApps}>
          {filteredData.map((card, index) => {
            const filteredAutomation = data.find(
              (automation) => automation?.type === card?.type
            );
            // console.log(filteredAutomation);

            return (
              <div className={styles.automateConnectedApps}>
                <div className={styles.container}>
                  <img src={filteredAutomation?.image} alt="" />
                  <div className={styles.automateConnectedAppsInfo}>
                    <div>
                      <p>{filteredAutomation?.type}</p>
                      <Button headerStyle={{ fontSize: "9px", padding: "3px" }}>
                        {t('conected')}
                      </Button>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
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

                      {/* {copiado && <span style={{ fontSize: "0.8rem", color: "green" }}>¡Copiado!</span>} */}
                      <p style={{ fontFamily: "monospace", margin: 0, fontSize: "18px" }}>
                        {enmascararTexto(card.id)}
                      </p>

                    </div>
                    {/* <p>{card.id}</p>{" "} */}
                  </div>
                </div>
                <Button
                  type="white"
                  headerStyle={{
                    borderRadius: "999px",
                    fontSize: "10px",
                    padding: "5px",
                    color: "#666666"
                  }}
                  action={() => handleDelete(card)}
                >
                  {t('diconnect')}
                </Button>

                {/* <div className={styles.option}>
                  <label className={styles.toggleSwitch}>
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        if (e.target.checked) {
                          handleDelete(card); // Solo si el toggle queda activado
                        }
                      }}
                    />
                    <span className={styles.slider}></span>
                  </label>
                </div> */}
              </div>
            );
          })}
        </div>
      )}
      {/* {showTokenModal &&
              <ModalBlackBgTemplate
                close={() => setShowTokenModal(false)}
                customStyle={{
                  maxWidth: "700px",
                  width: "100vw",
                  height: "80vh",
                  minHeight: "80vh",
                }}
              >
                <div className={`${styles.sidebar}`}>
      <TokenModal 
        setShowTokenModal={setShowTokenModal} 
    />
    </div>
    </ModalBlackBgTemplate>
    } */}
    </div>
  );
};

export default ConnectedApps;
