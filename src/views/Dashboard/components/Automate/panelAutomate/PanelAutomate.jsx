import React, { useEffect, useRef, useState } from "react";
import styles from "./panelAutomate.module.css";
import CardAutomate from "../Components/CardAutomate/CardAutomate";
import { AutomateDataComponent  } from "../utils/automatesJson";
import { useDispatch, useSelector } from "react-redux";
import ModalBlackBgTemplate from "../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import automation from "../../../assets/automation.svg";
import CustomSearchbar from "../../CustomSearchbar/CustomSearchbar";
import SelectCurrencyPopup from "../../SelectCurrencyPopup/SelectCurrencyPopup";
import HeaderCard from "../../HeaderCard/HeaderCard";
import Button from "../../Button/Button";
import { ReactComponent as IconLock } from "../panelAutomate/assets/icon_lock.svg";
import AutomatesComponentOut from "../Components/AutomatesComponentOut/AutomatesComponentOut";
import AutomatesComponentIn from "../Components/AutomatesComponentIn/AutomatesComponentIn";
import {
  driveFiles,
  driveIsAuthenticated,
  oneDriveFiles,
  oneDriveIsAuthenticated,
  outlookEmails,
  outlookIsAuthenticated,
  tryConnectionAutomate,
  whatsappFiles,
} from "../../../../../actions/automate";
import { setAddConnectionAutomationsByGmail } from "../../../../../slices/automateSlices";
import { useTranslation } from "react-i18next";

const PanelAutomate = ({
  type,
  close,
  typeContent,
  isAnimating,
  automationData,
  setIsModalAutomate,
}) => {
  const {
    selectedEmailConnection,
    automateSelected,
    automateNameTitleIn,
    automateNameTitleOut,
  } = useSelector((state) => state.automate); // Aca tenemos el array de automates del user (con toda la info dentro, no solo ids)
  const data =AutomateDataComponent()
  const [t] = useTranslation('Panelautomate')
  const automate = useSelector((state) => state.automate);
  const [dataFilter, setDataFilter] = useState(data);
  const [filterType, setfilterType] = useState("Todas");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  // const [typeFilterButton, setTypeFilterButton] = useState("input");
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const formAutomateContainerRef = useRef(null);
  const [saveConfiguration, setSaveConfiguration] = useState(false);
  const [renderKey, setRenderKey] = useState(0);

  const dispatch = useDispatch();

  useEffect(() => {
    if (filterType === "Todas") {
      setRenderKey((prev) => prev + 1);
    } else if (filterType === "Entrada") {
      setRenderKey((prev) => prev + 1);
    }
  }, [filterType]);

  const handleDataFilter = (searchTerm) => {
    const filteredData = data.filter((card) =>
      card.automateName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setDataFilter(filteredData);
  };

  useEffect(() => {
    if (searchTerm === "") {
      setDataFilter(data);
    } else {
      handleDataFilter(searchTerm);
    }
  }, [searchTerm]);

  useEffect(() => {
    const newData = [...data];
    setDataFilter(newData);
  }, [filterType]);

  useEffect(() => {
    if (type === "Outlook") {
      console.log("dispatching outlookIsAuthenticated");
      dispatch(outlookIsAuthenticated());
    } else if (type === "Google Drive") {
      dispatch(driveIsAuthenticated());
    } else if (type === "One Drive") {
      dispatch(oneDriveIsAuthenticated());
    }
    return () => {
      dispatch(setAddConnectionAutomationsByGmail());
    };
  }, []);

  const [activeCard, setActiveCard] = useState(null);

  const handleCardClick = (id) => {
    setActiveCard(id);
  };

  const handleAddAutomation = async () => {
    setSaveConfiguration(true);
    setTimeout(() => setSaveConfiguration(false), 500);
  };

  let title;
  if (type === "Gmail") {
    title = automateNameTitleIn;
  } else if (type === "Outlook") {
    title = automateNameTitleIn;
  } else if (type === "Google Drive") {
    title = automateNameTitleIn;
  } else if (type === "Dropbox") {
    title = automateNameTitleIn;
  } else if (type === "WhatsApp") {
    title = automateNameTitleIn;
  } else if (type === "One Drive") {
    title = automateNameTitleIn;
  } else if (type === "Sharepoint") {
    title = automateNameTitleIn;
  } else {
    title = automateNameTitleOut;
  }

  console.log("filterType 234", dataFilter);

  const handleTestConnection = async () => {
    if (type === "Gmail") {
      if (automationData.selectedEmailConnection.email) {
        dispatch(tryConnectionAutomate({ id: automationData.id }));
      }
    } else if (type === "Outlook") {
      dispatch(outlookEmails());
    } else if (type === "Google Drive") {
      dispatch(driveFiles({ id: automationData.id }));
    } else if (type === "WhatsApp") {
      console.log("dispatching whatsappFiles");
      dispatch(whatsappFiles({ id: automationData.id }));
    } else if (type === "One Drive") {
      dispatch(oneDriveFiles({ id: automationData.id }));
    }
  };
  
  return (
    <ModalBlackBgTemplate
      close={close}
      isAnimating={isAnimating}
      cssToPanelAutomate="cssToPanelAutomate"
      setIsModalAutomate={setIsModalAutomate}
    >
      <div className={styles.container}>
        <div className={styles.content}>
          <HeaderCard
            title={title || t('addAutomation')}
            setState={close}
            setIsModalAutomate={setIsModalAutomate}
          >
            {selectedEmailConnection && (
              <Button
                action={() => {
                  handleTestConnection();
                }}
                // fromWhere="testConection"
                headerStyle={{
                  height: "38px",
                  minWidth: "160px",
                  border: "1px solid gray",
                  backgroundColor: "white",
                  color: "gray",
                }}
              >
                {automate.loadingTryConnectionAutomate ? (
                  <span className={styles.loaderTestConnection}></span>
                ) : (
                  t('testConnection')
                )}
              </Button>
            )}
            <Button
              action={async () => {
                await handleAddAutomation();
                close();
                setTimeout(() => {
                  setIsModalAutomate(true);
                }, 300);
              }}
            >
              {" "}
              <img src={automation} alt="automation" />
              {t('save')}
            </Button>
          </HeaderCard>
          <div className={styles.body}>
            <div className={styles.leftContainer}>
              <CustomSearchbar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
              />
              <div className={styles.buttons_header}>
                <button
                  onClick={() => setfilterType("Todas")}
                  className={`${styles.button_header} ${filterType === "Todas" && styles.button_header_active}`}
                >
                  {t('all')}
                </button>
                <button
                  onClick={() => setfilterType("Entrada")}
                  className={`${styles.button_header} ${filterType === "Entrada" && styles.button_header_active}`}
                >
                  {t('input')}
                </button>
                <button
                  onClick={() => setfilterType("Salida")}
                  className={`${styles.button_header} ${filterType === "Salida" && styles.button_header_active}`}
                >
                  {t('output')}
                </button>
              </div>
              {filterType === "Todas" ? (
                <React.Fragment key={renderKey}>
                  <p style={{ fontWeight: "bold", fontSize: "14px" }}>
                    {`(${dataFilter.filter((card) => card.role === "input").length})`}{" "}
                    {t('inputAutomations')}
                  </p>
                  <div className={styles.cardsContainer}>
                    {dataFilter.filter((card) => card.role === "input")
                      .length === 0
                      ? t('thereAreNoAutomationsAvailableInput')
                      : dataFilter
                          .filter((card) => card.role === "input")
                          .map((card, index) => (
                            <React.Fragment key={card.id}>
                              <CardAutomate
                                fromPanel={true}
                                key={card.id}
                                type={card.type}
                                name={card.automateName}
                                image={card.image}
                                available={card.available}
                                contactType={card.contactType}
                                typeContent={typeContent}
                                isActive={activeCard === card.id}
                                onCardClick={() => handleCardClick(card.id)}
                                id={index}
                                automationData={automateSelected}
                                searchTerm={searchTerm}
                                description={card.description}
                              />
                            </React.Fragment>
                          ))}
                  </div>

                  <p style={{ fontWeight: "bold", fontSize: "14px" }}>
                    {`(${dataFilter.filter((card) => card.role === "output").length})`}{" "}
                    {t('outpuAutomations')}
                  </p>
                  <div className={styles.cardsContainer}>
                    {dataFilter.filter((card) => card.role === "output")
                      .length == 0
                      ? t('thereAreNoAutomationsAvailableOutput')
                      : dataFilter
                          .filter((card) => card.role === "output")
                          .map((card, index) => (
                            <React.Fragment key={card.id}>
                              <CardAutomate
                                key={card.id}
                                fromPanel={true}
                                type={card.type}
                                name={card.automateName}
                                image={card.image}
                                available={card.available}
                                contactType={card.contactType}
                                typeContent={typeContent}
                                isActive={activeCard === card.id}
                                onCardClick={() => handleCardClick(card.id)}
                                id={index}
                                automationData={automateSelected}
                                searchTerm={searchTerm}
                                description={card.description}
                              />
                            </React.Fragment>
                          ))}
                  </div>
                </React.Fragment>
              ) : (
                <React.Fragment key={renderKey}>
                  <p style={{ fontWeight: "bold" }}>
                    {filterType === "Entrada" ? (
                      <p style={{ fontWeight: "bold", fontSize: "14px" }}>
                        {`(${dataFilter.filter((card) => card.role === "input").length})`}{" "}
                        {t('inputAutomations')}
                      </p>
                    ) : (
                      <p style={{ fontWeight: "bold", fontSize: "14px" }}>
                        {`(${dataFilter.filter((card) => card.role === "output").length})`}{" "}
                        {t('outputAutomations')}
                      </p>
                    )}
                  </p>
                  <div className={styles.cardsContainer}>
                    {dataFilter.length <= 0
                      ? `${t('thereNoAutomationsAvailableType')} ${filterType}`
                      : dataFilter
                          .filter(
                            (cardFilter) =>
                              cardFilter.role ===
                              (filterType === "Entrada" ? "input" : "output")
                          )
                          .map((card, index) => {
                            console.log("card123 111", card);
                            return (
                              <React.Fragment key={card.id}>
                                <CardAutomate
                                  key={card.id}
                                  fromPanel={true}
                                  type={card.type}
                                  name={card.automateName}
                                  image={card.image}
                                  available={card.available}
                                  contactType={card.contactType}
                                  typeContent={typeContent}
                                  isActive={activeCard === card.id}
                                  onCardClick={() => handleCardClick(card.id)}
                                  id={index}
                                  automationData={automateSelected}
                                  searchTerm={searchTerm}
                                  description={card.description}
                                />
                              </React.Fragment>
                            );
                          })}
                  </div>
                </React.Fragment>
              )}
            </div>

            <div
              className={styles.formAutomateContainer}
              ref={formAutomateContainerRef}
            >
              <AutomatesComponentOut
                type={type}
                typeContent={typeContent}
                isAnimating={isAnimating}
                automationData={automationData}
                formAutomateContainerRef={formAutomateContainerRef}
                saveConfiguration={saveConfiguration}
                setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                setSelectedCurrency={setSelectedCurrency}
                selectedCurrency={selectedCurrency}
              />
              <AutomatesComponentIn
                type={type}
                typeContent={typeContent}
                isAnimating={isAnimating}
                automationData={automationData}
                formAutomateContainerRef={formAutomateContainerRef}
                saveConfiguration={saveConfiguration}
                setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                setSelectedCurrency={setSelectedCurrency}
                selectedCurrency={selectedCurrency}
              />
              <div className={styles.footer}>
                <IconLock />
                <span>
                  {t('facturaWillAnalyzeData')}
                </span>
              </div>
            </div>
          </div>

          {/* Nueva Catogoria */}
          {showSelectCurrencyPopup && (
            <SelectCurrencyPopup
              setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
              setSelectedCurrency={setSelectedCurrency}
              selectedCurrency={selectedCurrency}
            />
          )}
        </div>
      </div>
    </ModalBlackBgTemplate>
  );
};

export default PanelAutomate;
