import React, { useEffect, useRef, useState } from "react";
import styles from "./ExploreCommuniti.module.css";
import HeaderCard from "../../../components/HeaderCard/HeaderCard";
import Button from "../../../components/Button/Button";
import { useTranslation } from "react-i18next";
import CardExplore from "./CardExplore/CardExplore";
import {ReactComponent as StarExploreWhite} from "../../../assets/starExploreWhite.svg"
import {ReactComponent as FilterIcon1InExplore} from "../../../assets/filterIcon1InExplore.svg"
import {ReactComponent as FilterIcon2InExplore} from "../../../assets/filterIcon2InExplore.svg"
import searchMagnify from "../../../assets/searchMagnify.svg";
import k from "../../../assets/k.svg";
import FiltersDropdownContainer from "../../../components/FiltersDropdownContainer/FiltersDropdownContainer";
import PaginationTables from "../../../components/PaginationTables/PaginationTables";
const ExploreCommuniti = ({
  setShowExplore,
}) => {
    const [t] = useTranslation("ChatView");
    const [selected, setSelected] = useState(false)
    const [inputValue,setInputValue] = useState("")
    const searchInputRef = useRef(null);

      const [limit, setLimit] = useState(20);
      const [page, setPage] = useState(0);
      const [selectedOption, setSelectedOption] = useState({
        [t("alphabeticOrder")]: "A-Z",
        "# Transacciones": "Mayor a menos",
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

    // useFocusShortcut(searchInputRef, "k");

    const close = () => {
        setShowExplore(false)
    }

  return (
    <>
      <div className={styles.container} onClick={() => console.log()} >
      <div className={`${styles.exploreContainer} ${styles.iniAutomateContainer}`}>
        <HeaderCard headerStyle={{padding:"4px 8px"}}
          title={"Marketplace de Orquestadores"}
          setState={close}
        >
            <>
              <Button type="white" action={() => console.log()}>
                        {"Descartar"}
                      </Button>
              <Button action={() => console.log()}>
                {" "}
                {"Publicar proyecto"} <StarExploreWhite/>
              </Button>
            </>
        
        </HeaderCard>
        <div className={styles.searchContainer}>
                      <div className={styles.searchInputWrapper}>
                        <div className={styles.searchIcon}>
                          <img src={searchMagnify} alt="searchMagnify" />
                        </div>
                        <input
                          ref={searchInputRef}
                          type="text"
                          placeholder={"Busca tus automatizaciones o crea una nueva"}
                          className={styles.searchInput}
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                        />
                        <FiltersDropdownContainer
                          setSelectedFilters={setSelectedOption}
                          selectedFilters={selectedOption}
                          options={options}
                        />
                        <FilterIcon1InExplore/>
                        <div onClick={() => searchInputRef.current.focus()}
                          style={{ marginLeft: "7px" }}
                          className={styles.searchIconsWrappers}
                        >
                          <img src={k} alt="kIcon" />
                        </div>
                      </div>
                      <FilterIcon2InExplore style={{paddingRight:"15px"}} />
                    </div>
         <div id="typeContact" className={`${styles.typeContact}`}>

                                  <React.Fragment >
                                    <button
                                      className={`${styles.categoryButton} ${selected == 1 && styles.selected}`}
                                      onClick={() => setSelected(1) }
                                      type="button"
                                    >
                                      {"Todos"}
                                    </button>
                                  </React.Fragment>
                                  <React.Fragment >
                                    <button
                                      className={`${styles.categoryButton} ${selected == 2 && styles.selected}`}
                                      onClick={() => setSelected(2)}
                                      type="button"
                                    >
                                      {"Orquestadores"}
                                    </button>
                                  </React.Fragment>
                                  <React.Fragment >
                                    <button
                                      className={`${styles.categoryButton} ${selected == 3 && styles.selected}`}
                                      onClick={() => setSelected(3)}
                                      type="button"
                                    >
                                      {"agentes"}
                                    </button>
                                  </React.Fragment>

                            </div>
          <div className={styles.cardsContainer}>
            <CardExplore buttonText={"Try Orchestrator"}/>
             <CardExplore buttonText={"Try Chat"}/>
              <CardExplore buttonType={"white"} buttonText={"Buy Orchestrator"}/>
               <CardExplore buttonText={"Try Orchestrator"}/>
                <CardExplore buttonType={"white"} buttonText={"Buy Orchestrator"}/>
                 <CardExplore buttonText={"Try Chat"}/>
          
            </div>
           <div className={styles.paginationTableContainer}>
      <PaginationTables
              totalData={100}
              limit={limit}
              page={page}
              setPage={setPage}
              setLimit={setLimit}
              father={'automate'}
              customStyleExplore={{padding:"0px 15px 15px 15px"}}
            />
            </div>
          </div>
      </div>
    </>
  );
};

export default ExploreCommuniti;
