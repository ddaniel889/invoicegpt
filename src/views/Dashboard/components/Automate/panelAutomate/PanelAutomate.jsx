import React, { useEffect, useRef, useState } from "react";
import styles from "./panelAutomate.module.css";
import CardAutomate from "../Components/CardAutomate/CardAutomate";
import { AutomateDataComponent } from "../utils/automatesJson";
import { useDispatch, useSelector } from "react-redux";
import ModalBlackBgTemplate from "../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import { ReactComponent as MoreInfoIcon } from "../../../assets/moreInfoIcon.svg";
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
  telematelFiles,
  tryConnectionAutomate,
  whatsappFiles,
} from "../../../../../actions/automate";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import i18next from "i18next";
import FiltersDropdownContainer from "../../FiltersDropdownContainer/FiltersDropdownContainer";


const PanelAutomate = ({
  type,
  close,
  typeContent,
  isAnimating,
  automationData,
  setIsModalAutomate,
  typeVariableModal, setTypeVariableModal,
  showVariableListModal, setShowVariableListModal,
  showVariableModal, setShowVariableModal,
  setShowSelectAgent,
  selectedAgent,
  setHideAutomate
}) => {
  const {
    selectedEmailConnection,
    automateSelected,
    automateNameTitleIn,
    automateNameTitleOut,
    filteredAutomateSelected,
  } = useSelector((state) => state.automate); // Aca tenemos el array de automates del user (con toda la info dentro, no solo ids)
  const data = AutomateDataComponent();
  const [t] = useTranslation("Panelautomate");
  const automate = useSelector((state) => state.automate);
  const [dataFilter, setDataFilter] = useState(data);
  const [filterType, setfilterType] = useState(t("all"));
  const [filterCategory, setfilterCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  // const [typeFilterButton, setTypeFilterButton] = useState("input");
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const formAutomateContainerRef = useRef(null);
  const [saveConfiguration, setSaveConfiguration] = useState(false);
  const [renderKey, setRenderKey] = useState(0);
  const [filterUserAutomations, setFilterUserAutomations] = useState([]);
  const [categoryInput, setCategoryInput] = useState(null)
  const [categoryOutput, setCategoryOutput] = useState(null)

  const { userAutomations } = useSelector((state) => state.automate);
  const navigate = useNavigate()
  const dispatch = useDispatch();

  const [selectedOption, setSelectedOption] = useState({
    // ['Orden Alfabético']: "A-Z",
    [t("orderByType")]: t('all'), // Valor predeterminado para "Orden Alfabético"

  });

  const options = [
    {
      name: "Orden Alfabético",
      label: t("alphabeticOrder"),
      subOptions: [
        { display: "A-Z", value: "A-Z" },
        { display: "Z-A", value: "Z-A" },
      ],
    },
    {
      name: t("orderByType"),
      label: t("orderByType"),
      subOptions: [
        { display: t('all'), value: t('all') },
        { display: t('input'), value: t('input') },
        { display: t('output'), value: t('output') },
      ],
    },
      {
      name: t("orderByCategory"),
      label: t("orderByCategory"),
      subOptions: [
        // { display: t('all'), value: t('all') },
        { display: t('Import'), value: t('Import') },
        { display: t('ERP'), value: t('ERP') },
        { display: t('CRM'), value: t('CRM') },
        { display: t('PublicAdministration'), value: t('PublicAdministration') },
        { display: t('Files'), value: t('Files') },
        { display: t('Communications'), value: t('Communications') },
        { display: t('Meetings'), value: t('Meetings') },
        { display: t('AI'), value: t('AI') },
        { display: t('HR'), value: t('HR') },
        { display: t('Logistics'), value: t('Logistics') },
        { display: t('Fintech'), value: t('Fintech') },
        { display: t('Ecommerce'), value: t('Ecommerce') },
        
      ],
    },




    // { name: "# Transacciones", subOptions: ["Mayor a menos", "Menor a mayor"] },
  ];

  useEffect(() => {
    setfilterType(selectedOption[t("orderByType")]);
  }, [selectedOption[t("orderByType")]]);

  useEffect(() => {
    setfilterCategory(selectedOption[t("orderByCategory")]);
  }, [selectedOption[t("orderByCategory")]]);

  useEffect(() => {
     setCategoryInput(dataFilter.filter((card) => {
                     if(card.role === "input")  {
                      if(filterCategory)  return card.category == filterCategory
                     else  return card.role === "input"}} ).length)  
                     
                      setCategoryOutput(dataFilter.filter((card) => {
                     if(card.role === "output")  {
                      if(filterCategory)  return card.category == filterCategory
                     else  return card.role === "output"}} ).length) 
  }, [filterCategory]);


  useEffect(() => {
    orderedData();
  }, [selectedOption['Orden Alfabético']]);

  useEffect(() => {
    if (filterType === t('all')) {
      setRenderKey((prev) => prev + 1);
    } else if (filterType === t('input')) {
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

  const handleTestConnection = async () => {
    if (type === "Gmail") {
      if (automationData.selectedEmailConnection.email) {
        dispatch(tryConnectionAutomate({ id: automationData.id }));
      }
    } else if (type === "Outlook") {
      dispatch(outlookEmails({ automationId: automationData.id }));
    } else if (type === "Google Drive") {
      dispatch(driveFiles({ id: automationData.id }));
    } else if (type === "WhatsApp") {
      dispatch(whatsappFiles({ id: automationData.id }));
    } else if (type === "One Drive") {
      dispatch(oneDriveFiles({ id: automationData.id }));
    } else if (type === "Telematel") {
      const automateListId = filteredAutomateSelected.map((ele) => ele.id);
      dispatch(telematelFiles({ ids: automateListId }));
    }
  };

  useEffect(() => {
    if (userAutomations.length > 0) {
      const filterUserAutomations = userAutomations?.filter((automate) => {
        const foundAutomate = data?.find((ele) => {
          return ele.type === automate.type && ele.role === "input";
        });

        if (foundAutomate) {
          return foundAutomate;
        }

        return null;
      });
      setFilterUserAutomations(filterUserAutomations);
    }
  }, [userAutomations]);

  const handleTestConnectionOut = (automateType) => {
    if (
      automateType === "Gmail" ||
      automateType === "Outlook" ||
      automateType === "Google Drive" ||
      automateType === "WhatsApp" ||
      automateType === "One Drive" ||
      automateType === "Sharepoint" ||
      automateType === "Dropbox"
    ) {
      return {
        height: "38px",
        minWidth: "160px",
        border: "1px solid gray",
        backgroundColor: "white",
        color: "gray",
      };
    } else if (filteredAutomateSelected.length === 0) {

      return {
        height: "38px",
        minWidth: "160px",
        border: "1px solid #ced1e4",
        backgroundColor: "white",
        color: "#ced1e4",
        cursor: "default",
      };
    } else {
      return {
        height: "38px",
        minWidth: "160px",
        border: "1px solid gray",
        backgroundColor: "white",
        color: "gray",
      };
    }
  };

  const question = `${i18next.language === 'Español' ? '¿' : ''}${t('automationQuestion', { type })}?`;
  useEffect(() => {
    if (selectedAgent._id) {
      navigate(`/admin/chat/${selectedAgent._id}`, {
        state: {
          rowId: question,
          selectedAgentState: selectedAgent
        },
      });
    }


  }, [selectedAgent])

  const handleShowTestConnection = () => {
    if (type === "Gmail") {
      return true;
    } else if (type === "Outlook") {
      return true;
    } else if (type === "Google Drive") {
      return true;
    } else if (type === "WhatsApp") {
      return true;
    } else if (type === "One Drive") {
      return true;
    } else if (type === "Dropbox") {
      return true;
    } else if (type === "Sharepoint") {
      return true;
    }
  }

  const orderedData = () => {
    dataFilter.sort((a, b) => {
      const order = selectedOption['Orden Alfabético'];
      const nameA = (
        a.type ||
        ""
      ).toLowerCase();
      const nameB = (
        b.type ||
        ""
      ).toLowerCase();
      if (order == "A-Z") return nameA.localeCompare(nameB);
      if (order == "Z-A") return nameB.localeCompare(nameA);
      return 0; // sin orden si el valor no está definido
    })
  }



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
            title={title || t("addAutomation")}
            setState={close}
            setIsModalAutomate={setIsModalAutomate}
            setHideAutomate={setHideAutomate}
            childrenLeft={<Button headerStyle={{ all: "unset" }}
              action={() => {
                setShowSelectAgent(true)
                // navigate(`/admin/chat/${selectedAgent._id}`, {
                //   state: {
                //     rowId: finalTranscript,
                //   },
                // });
              }}>
              <MoreInfoIcon className={styles.moreInfoContainer} />
              {/* <div className={styles.moreInfoContainer}>
                       <img style={{color:"black"}}
                         className={styles.iconIfno}
                         src={moreInfoIcon}
                         alt="help"
                       />{" "}
                       </div> */}
            </Button>}
          >
            {selectedEmailConnection.email && handleShowTestConnection() ? (
              <Button
                action={() => {
                  filterUserAutomations.length > 0
                    ? handleTestConnection()
                    : null;
                }}
                // fromWhere="testConection"
                headerStyle={handleTestConnectionOut(type)}
                filteredUserAutomationSelected={filteredAutomateSelected.length === 0}
              >
                {automate.loadingTryConnectionAutomate ? (
                  <span className={styles.loaderTestConnection}></span>
                ) : (
                  t("testConnection")
                )}
              </Button>
            ) : selectedEmailConnection && filteredAutomateSelected.length > 0 && (
              <Button
                action={() => {
                  filterUserAutomations.length > 0
                    ? handleTestConnection()
                    : null;
                }}
                // fromWhere="testConection"
                headerStyle={handleTestConnectionOut(type)}
                filteredUserAutomationSelected={filteredAutomateSelected.length === 0}
              >
                {automate.loadingTryConnectionAutomate ? (
                  <span className={styles.loaderTestConnection}></span>
                ) : (
                  t("testConnection")
                )}
              </Button>
            )}
            <Button
              action={async () => {
                await handleAddAutomation();
                close();
                setTimeout(() => {
                  setIsModalAutomate(true);
                  setHideAutomate(false)
                }, 300);
              }}
            >
              {" "}
              {/* <img src={automation} alt="automation" /> */}
              {t("save")}
            </Button>
          </HeaderCard>
          <div className={styles.body}>
            <div className={styles.leftContainer}>
              <CustomSearchbar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                father={"panelAutomate"}
                customStyle={{
                  justifyContent: "center"
                }}
              />
              <FiltersDropdownContainer
                setSelectedFilters={setSelectedOption}
                selectedFilters={selectedOption}
                options={options}
              />

              {/* <div className={styles.buttons_header}>
                <button
                  onClick={() => setfilterType("Todas")}
                  className={`${styles.button_header} ${filterType === "Todas" && styles.button_header_active}`}
                >
                  {t("all")}
                </button>
                <button
                  onClick={() => setfilterType("Entrada")}
                  className={`${styles.button_header} ${filterType === "Entrada" && styles.button_header_active}`}
                >
                  {t("input")}
                </button>
                <button
                  onClick={() => setfilterType("Salida")}
                  className={`${styles.button_header} ${filterType === "Salida" && styles.button_header_active}`}
                >
                  {t("output")}
                </button>
              </div> */}
              {filterType === t("all") ? (
                <React.Fragment key={renderKey}>
                  <p style={{ fontWeight: "bold", fontSize: "14px" }}>
                    {/* {`(${dataFilter.filter((card) => {
                     if(card.role === "input")  {
                      if(filterCategory)  return card.category == filterCategory
                     else  return card.role === "input"}} ).length})`} */}
                     {`(${categoryInput})`}
                     {" "}
                    {t("inputAutomations")}
                     {filterCategory && categoryInput > 0 && <p>{filterCategory}</p>}
                  </p>
                  <div className={styles.cardsContainer}>
                    {dataFilter.filter((card) => card.role === "input")
                      .length === 0
                      ? t("thereAreNoAutomationsAvailableInput")
                      : filterCategory ?  categoryInput == 0 ? t("thereAreNoAutomationsAvailableInput"):
                         dataFilter
                        .filter((card) => card.role === "input" && card.category == filterCategory)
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
                        )) : dataFilter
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
                        ))
                        }
                  </div>

                  <p style={{ fontWeight: "bold", fontSize: "14px" }}>
                    {/* {`(${dataFilter.filter((card) => card.role === "output").length})`} */}
                    {`(${categoryOutput})`}
                    {" "}
                    {t("outputAutomations")}
                    {/* {filterCategory && categoryOutput > 0 &&  <p>{filterCategory}</p>} */}
                  </p>
                  <div className={styles.cardsContainer}>
                    {dataFilter.filter((card) => card.role === "output")
                      .length == 0
                      ? t("thereAreNoAutomationsAvailableOutput")
                      : filterCategory ? categoryOutput == 0 ? t("thereAreNoAutomationsAvailableOutput") :
                       dataFilter
                        .filter((card) => card.role === "output" && card.category == filterCategory)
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
                        )) : dataFilter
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
                        ))
                        }
                  </div>
                </React.Fragment>
              ) : (
                <React.Fragment key={renderKey}>
                  <p style={{ fontWeight: "bold" }}>
                    {filterType === t("input") ? (
                      <p style={{ fontWeight: "bold", fontSize: "14px" }}>
                        {/* {`(${dataFilter.filter((card) => card.role === "input").length})`} */}
                        {`(${categoryInput})`}
                        {" "}
                        {t("inputAutomations")}
                        {filterCategory && categoryInput > 0 &&  <p>{filterCategory}</p>}
                      </p>
                    ) : (
                      <p style={{ fontWeight: "bold", fontSize: "14px" }}>
                        {/* {`(${dataFilter.filter((card) => card.role === "output").length})`} */}
                        {`(${categoryOutput})`}
                        {" "}
                        {t("outputAutomations")}
                        {filterCategory && categoryOutput > 0 &&  <p>{filterCategory}</p>}
                      </p>
                    )}
                  </p>
                  <div className={styles.cardsContainer}>
                      {filterCategory && filterType == t("output") && categoryOutput == 0 &&  <p>{`${t("thereNoAutomationsAvailableType")} ${filterType}`}</p>}
                     {filterCategory && filterType == t("input")  && categoryInput == 0 &&  <p>{`${t("thereNoAutomationsAvailableType")} ${filterType}`}</p>}
                    {filterCategory && filterType == t("output") && categoryOutput > 0 && dataFilter.filter(
                          (cardFilter) =>
                            cardFilter.role ===
                            (filterType === t("input") ? "input" : "output") && cardFilter.category == filterCategory
                          )
                         .map((card, index) => {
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

                          {filterCategory && filterType == t("input") && categoryInput > 0 && dataFilter.filter(
                          (cardFilter) =>
                            cardFilter.role ===
                            (filterType === t("input") ? "input" : "output") && cardFilter.category == filterCategory
                          )
                         .map((card, index) => {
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

                         {!filterCategory && dataFilter.length > 0 && dataFilter.filter(
                          (cardFilter) =>
                            cardFilter.role ===
                            (filterType === t("input") ? "input" : "output")
                          )
                         .map((card, index) => {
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

                         {!filterCategory && dataFilter.length <= 0 && `${t("thereNoAutomationsAvailableType")} ${filterType}`}

                     
                    {/* {dataFilter.length <= 0
                       ? `${t("thereNoAutomationsAvailableType")} ${filterType}`
                       : filterType === "input" ? (
                        
                        filterCategory  ? (
                         categoryInput > 0 ? 
                        (dataFilter.filter(
                          (cardFilter) =>
                            cardFilter.role ===
                            (filterType === t("input") ? "input" : "output") && cardFilter.category == filterCategory
                          )
                         .map((card, index) => {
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
                         })): <p>{`${t("thereNoAutomationsAvailableType")} ${filterType}`}</p> )
                         : (dataFilter
                         .filter(
                          (cardFilter) =>
                            cardFilter.role ===
                            (filterType === t("input") ? "input" : "output") 
                          )
                         .map((card, index) => {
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
                        }))): filterType === "output" ? (
                        
                        filterCategory  ? (
                         categoryOutput > 0 ? 
                        dataFilter
                        .filter(
                          (cardFilter) =>
                            cardFilter.role ===
                            (filterType === t("input") ? "input" : "output") && cardFilter.category == filterCategory
                          )
                         .map((card, index) => {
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
                         }): <p>{`${t("thereNoAutomationsAvailableType")} ${filterType}`}</p> )
                         : (dataFilter
                         .filter(
                          (cardFilter) =>
                            cardFilter.role ===
                            (filterType === t("input") ? "input" : "output") 
                          )
                         .map((card, index) => {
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
                        }))):""
                        
                      } */}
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
                close={close}
                setIsModalAutomate={setIsModalAutomate}
                setHideAutomate={setHideAutomate}


                typeVariableModal={typeVariableModal}
                setTypeVariableModal={setTypeVariableModal}
                showVariableListModal={showVariableListModal}
                setShowVariableListModal={setShowVariableListModal}
                showVariableModal={showVariableModal}
                setShowVariableModal={setShowVariableModal}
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
                typeVariableModal={typeVariableModal}
                setTypeVariableModal={setTypeVariableModal}
                showVariableListModal={showVariableListModal}
                setShowVariableListModal={setShowVariableListModal}
                showVariableModalIn={showVariableModal}
                setShowVariableModalIn={setShowVariableModal}
              />
              <div className={styles.footer}>
                <IconLock />
                <span>{t("facturaWillAnalyzeData")}</span>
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
