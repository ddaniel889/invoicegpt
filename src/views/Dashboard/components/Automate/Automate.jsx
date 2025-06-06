import React, { useEffect, useRef, useState } from "react";
import CardAutomate from "./Components/CardAutomate/CardAutomate";
import { AutomateDataComponent } from "./utils/automatesJson";
import styles from "./automate.module.css";
import { useDispatch, useSelector } from "react-redux";
import k from "../../assets/k.svg";
import { ReactComponent as IconLock } from "./panelAutomate/assets/icon_lock.svg";
import { ReactComponent as Automation } from "../../assets/automation.svg";
import { ReactComponent as AutomationBlack } from "../../assets/automateBlack.svg";
import { ReactComponent as EmptyAutomate} from '../../assets/emptyAutomate.svg'
import { IoShareSocialSharp } from "react-icons/io5";
import searchMagnify from "../../assets/searchMagnify.svg";

import automation from "../../assets/automation.svg";

import {ReactComponent as AutomationIconGrey} from "../../assets/automationIconGrey.svg"
// import {ReactComponent as AutomationIconGreyHover} from "../../assets/automationIconGreyHover.svg"
import IniAutomate from "./panelAutomate/IniAutomate";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import useFocusShortcut from "../../../../utils/useFocusShortcut";
import {
  driveIsAuthenticated,
  getAuth,
  getUserAutomatiosByInputSearch,
  getUserDevices,
  oneDriveIsAuthenticated,
  outlookIsAuthenticated,
  telematelIsAuthenticated,
} from "../../../../actions/automate";
import { useTranslation } from "react-i18next";
import PaginationTables from "../PaginationTables/PaginationTables";
import FiltersDropdownContainer from "../FiltersDropdownContainer/FiltersDropdownContainer";
import { setAutomateSelected } from "../../../../slices/automateSlices";

const Automate = ({
  close,
  newData,
  typeContent,
  isModalAutomate,
  setIsModalAutomate,
  isAnimating,
  setIsAnimating,
  type,
  showDeletePopup, setShowDeletePopup,
  setSelectedAutomateToDelete,
  search,
  setHideAutomate,
  hideAutomate
}) => {
  const data = AutomateDataComponent();
  const [t] = useTranslation("Automate");
  const { userAutomations } = useSelector((state) => state.automate);
  const { user } = useSelector((state) => state.user);
  const [selectedType, setSelectedType] = useState("all");
  const [dataFilter, setDataFilter] = useState(data || newData);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [showIniAutomate, setShowIniAutomate] = useState(false);
  const [hovered,setHovered] = useState(false)
  const [animationDirection, setAnimationDirection] = useState("in"); 
  const [visible, setVisible] = useState(true)
  const [animate, setAnimate] = useState(false);
    const [animateState, setAnimateState] = useState(null);

      const triggerAnimation = () => {
    // Reinicia estado para re-disparar la animación si ya se había hecho antes
    setAnimate(false);
    setTimeout(() => setAnimate(true), 300); // Delay mínimo para forzar reflow
  };

   useEffect(() => {
          if(search){
            if(userAutomations.length > 0 ) {

              let automationData = userAutomations.find(automation => automation._id == search )
              dispatch(setAutomateSelected(automationData));
              typeContent(automationData.type, automationData)
            }

          }          
    },[userAutomations])

  const handleDataFilter = (searchTerm) => {
    const filteredData = data.filter((card) =>
      card.automateName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setDataFilter(filteredData);
  };

  const userId = useSelector((state) => state.user.user.id);
  useEffect(() => {
    dispatch(getAuth("Gmail"));
    dispatch(getUserDevices(userId));
    dispatch(outlookIsAuthenticated());
    dispatch(driveIsAuthenticated());
    dispatch(oneDriveIsAuthenticated());
    dispatch(telematelIsAuthenticated());
  }, []);

  useEffect(() => {
    if (searchTerm === "") {
      setDataFilter(data || newData);
    } else {
      handleDataFilter(searchTerm);
    }
  }, [searchTerm]);

  const handleCloseNewClient = () => {
    setIsAnimating(true);
    setAnimationDirection( "out")
    setAnimateState('out');
    window.history.pushState(
      {},
      "",
      `${window.location.pathname}`
    );
    setTimeout(() => {
      setIsModalAutomate(false);
      setIsAnimating(false);
    }, 300);
  };

  //   const handleAnimationEffect = () => {
  //   setIsAnimating(true);
  //   setTimeout(() => {
  //     setIsAnimating(false);
  //   }, 300);
  // };

  // useEffect(() => {
  //   const handleKeyDown = (event) => {
  //     if (event.key === "Escape" && isModalAutomate) {
  //       setIsAnimating(true);
  //       setTimeout(() => {
  //         setIsModalAutomate(false);
  //         setIsAnimating(false);
  //       }, 300);
  //     }
  //   };

  //   window.addEventListener("keydown", handleKeyDown);

  //   return () => {
  //     window.removeEventListener("keydown", handleKeyDown);
  //   };
  // }, [isModalAutomate]);

  // useEffect(() => {
  //     if(!hideAutomate){
  //       setIsAnimating(true);
  //       setTimeout(() => {
  //         // setIsModalAutomate(false);
  //         setIsAnimating(false);
  //       }, 300)
  //     }
  // }, [hideAutomate])

//   useEffect(() => {
//     console.log('esto es el use effect de la animación')
//     console.log('esto es hideAutomate',hideAutomate)
//   setIsAnimating(true);
//   setAnimationDirection(hideAutomate ? "out" : "in");
//   if(!hideAutomate) setVisible(!hideAutomate)

//   const timeout = setTimeout(() => {
//     setIsAnimating(false);
//    if(hideAutomate) setVisible(!hideAutomate)
//   }, 300);

//   // return () => clearTimeout(timeout);
// }, [hideAutomate]);

// const contentRef = useRef();

// useEffect(() => {
//   if (!hideAutomate) {
//     setIsAnimating(true);
//     setAnimationDirection("in");

//     // ⚠️ Forzamos reinicio de animación
//     if (contentRef.current) {
//       contentRef.current.classList.remove(styles.scaleUp);
//       void contentRef.current.offsetWidth; // ← trigger reflow
//       contentRef.current.classList.add(styles.scaleUp);
//     }

//     const timeout = setTimeout(() => {
//       setIsAnimating(false);
//       setVisible(true);
//     }, 300);

//     return () => clearTimeout(timeout);
//   } else {
//     setIsAnimating(true);
//     setAnimationDirection("out");
//     setTimeout(() => {
//       setIsAnimating(false);
//       setVisible(false);
//     }, 300);
//   }
// }, [hideAutomate]);

 useEffect(() => {
    if (hideAutomate) {
       setVisible(false);
      setAnimateState('out');
      // Desmontar el modal después de 300ms:
      setTimeout(() => {
        // setIsModalAutomate(false);
        setAnimateState(null);
      }, 300);
    } else {
      setVisible(true)
      // Si hideAutomate = false, queremos que el modal “entre”
      // setIsModalAutomate(true);    // primero aseguramos que el modal esté visible
      setAnimateState('init');     // ponemos la clase inicial
      setTimeout(() => setAnimateState('in'), 10); // +10ms para forzar reflow y que se vea la transición
    }
  }, [hideAutomate]);



  const searchInputRef = useRef(null);

  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "k");
  const filteredData = userAutomations?.filter((item) => {
    if (selectedType === t("all")) return true;
    if (selectedType === t('input')) return item.inputType;
    if (selectedType === t("output")) return !item.inputType;
    return true;
  });

  const inputFilterAutomate = (e) => {
    const inputSearchTerm = e.target.value;
    setSearchTerm(inputSearchTerm);
    dispatch(
      getUserAutomatiosByInputSearch({
        userId: user.id,
        inputValue: inputSearchTerm,
      })
    );
  };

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
         { display: t('output'), value: t('output')},
      ],
    },

    // { name: "# Transacciones", subOptions: ["Mayor a menos", "Menor a mayor"] },
  ];
  useEffect(() => {
    setSelectedType(selectedOption[t("orderByType")]);
  }
  , [selectedOption[t("orderByType")]]);

  const handleIniAutomate = () => {
   setShowIniAutomate(false)
  }



  //${isAnimating ? styles.scaleDown : styles.scaleUp}
  return (
    <>
      <div className={styles.container} onClick={handleCloseNewClient} ></div>
      <div 
      // ref={contentRef} 
      style={{opacity: visible ? 1 : 0}}
        // className={`
        //   ${styles.content} 
        //  ${ isAnimating  ? animationDirection === "in" ? styles.scaleUp : styles.scaleDown: ""}
        //   ${true ? styles.expand : ""} ${styles.scaleUp} ${ animate ? styles.scaleUpActive : ''}
        //   ${userAutomations?.length <= 0 && searchTerm.length === 0 ? styles.iniAutomateContainer : showIniAutomate ? styles.iniAutomateContainer : styles.automateContainer}
        //   `}
        className={`
          ${styles.content} 
          ${styles.expand}
          ${animateState === 'init' ? styles.scaleInitial : ''}
          ${animateState === 'in'   ? styles.scaleIn : ''}
          ${animateState === 'out'  ? styles.scaleOut : ''}
          ${ userAutomations?.length <= 0 && searchTerm.length === 0
              ? styles.iniAutomateContainer
              : showIniAutomate
                ? styles.iniAutomateContainer
                : styles.automateContainer
          }
        `}
      >
        <HeaderCard
          title={
            userAutomations?.length <= 0
              ? t("selectWhereHaveYourDocuments")
              : showIniAutomate
                ? t("selectWhereHaveYourDocuments")
                : t("automate")
          }
          setState={showIniAutomate ||
            (userAutomations?.length <= 0 && searchTerm.length) === 0 ? handleIniAutomate :handleCloseNewClient}
          titleStyle={{
            color: "#000",
            textAlign: "center",
            fontFamily: "Inter",
            fontSize: "19px",
            fontStyle: "normal",
            fontWeight: "500",
            lineHeight: "130%",
          }}
        >
          {showIniAutomate ||
            (userAutomations?.length <= 0 && searchTerm.length) === 0 ? "" :(
            <>
              <Button    headerStyle={{all:'unset'}}
                // headerStyle={{
                //   height: "37px",
                //   width: "37px",
                //   border: "none",
                //   padding: "0",
                // }}
                action={() => setShowIniAutomate((prev) => !prev) }
              >
                {/* <div className={styles.automationIconContainer}>

                <img src={automationIconGrey} alt="automation" />
                </div> */}
                <div className={styles.automationIconContainer}>

                <AutomationIconGrey  />
                </div>
                {/* <AutomationIconGrey  className={styles.automationIconContainer}/> */}

                {/* <IoShareSocialSharp size={24} /> */}
              </Button>
              <Button action={() => typeContent("Gmail")}>
                {" "}
                {t("newAutomate")}
              </Button>
            </>
          )}
        </HeaderCard>
        {showIniAutomate ||
        (userAutomations?.length <= 0 && searchTerm.length) === 0 ? (
          <div className={styles.iniContainer}>
            <IniAutomate typeContent={typeContent} type={type} />
          </div>
        ) : (
          <div className={styles.automate_content}>
            <div className={styles.searchContainer}>
              <div className={styles.searchInputWrapper}>
                <div className={styles.searchIcon}>
                  <img src={searchMagnify} alt="searchMagnify" />
                </div>
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder={t("searchYourAutomates")}
                  className={styles.searchInput}
                  value={searchTerm}
                  onChange={(e) => inputFilterAutomate(e)}
                />
                <FiltersDropdownContainer
                  setSelectedFilters={setSelectedOption}
                  selectedFilters={selectedOption}
                  options={options}
                />
                <div
                  style={{ marginLeft: "7px" }}
                  className={styles.searchIconsWrappers}
                >
                  <img src={k} alt="kIcon" />
                </div>
              </div>
            </div>
          

            {/* <div className={styles.buttonsTypeContainer}>
              <button
                onClick={() => setSelectedType("all")}
                className={selectedType == "all" && styles.selectedType}
              >
                {t("all")}
              </button>
              <button
                onClick={() => setSelectedType("input")}
                className={selectedType == "input" && styles.selectedType}
              >
                {t("input")}
              </button>
              <button
                onClick={() => setSelectedType("output")}
                className={selectedType == "output" && styles.selectedType}
              >
                {t("output")}
              </button>
            </div> */}
            <div className={styles.contentContainerScroll}>
              <div className={styles.contentContainer}>
                {!filteredData?.length && (
                  <div className={styles.noAutomations}>
                    <EmptyAutomate width={180} height={180} style={{marginBottom:"5%"}}/>
                    
                    <span style={{fontWeight:"bold"}}>{t("noAutomationsAvailable")}</span>
                    <div className={styles.noAutomationsTextWrapper}>
                     <span style={{color:"#666666"}}>{t("YourDashboardIsEmpty")}</span>
                     <span style={{color:"#666666"}}>{t("yourFirstWorkflow")}</span>
                    </div>
                     
                    <div style={{marginBottom:"5%"}} > 
                <Button action={() => typeContent("Gmail") }>
                {" "}
               <Automation height="21px" width="21px" style={{height:"21px", width:"21px"}} /> {t("newAutomate")}
              </Button>
              </div>
                    {/* <div className={styles.automationIcon}>
                      <AutomationBlack height="35px" width="35px" />
                    </div> */}
                  </div>
                )}
                {userAutomations?.length > 0 &&
                  filteredData
                    ?.sort((a, b) => {
                      const order = selectedOption[t("alphabeticOrder")];
                      const nameA = (
                        a.inputValue ||
                        a.type ||
                        ""
                      ).toLowerCase();
                      const nameB = (
                        b.inputValue ||
                        b.type ||
                        ""
                      ).toLowerCase();
                      if (order === "A-Z") return nameA.localeCompare(nameB);
                      if (order === "Z-A") return nameB.localeCompare(nameA);
                      return 0; // sin orden si el valor no está definido
                    })
                    .slice(page * limit, (page + 1) * limit)
                    .map((card, i) => {
                      const filteredAutomation = data.find(
                        (automation) => automation?.type === card?.type
                      );
                      return (
                        <CardAutomate
                          fullContent={true}
                          type={filteredAutomation?.type}
                          typeContent={typeContent}
                          key={card.id}
                          name={filteredAutomation?.automateName}
                          nameTitle={card.inputValue}
                          image={filteredAutomation?.image}
                          automationData={card}
                          isBorders={true}
                          last={i === dataFilter.length - 1}
                          id={card.id}
                          fromWhere={"selectedAutomate"}
                          searchTerm={searchTerm}
                          handleCloseNewClient={handleCloseNewClient}
                          // handleAnimationEffect={handleAnimationEffect}
                          showDeletePopup={showDeletePopup} setShowDeletePopup={setShowDeletePopup}
                          setSelectedAutomateToDelete={setSelectedAutomateToDelete}
                          close={close}
                          setHideAutomate={setHideAutomate}
                        />
                      );
                    })}
              </div>
            </div>
           { filteredData.length > 20 && <div className={styles.paginationTableContainer}>
      <PaginationTables
              totalData={filteredData.length}
              limit={limit}
              page={page}
              setPage={setPage}
              setLimit={setLimit}
              father={'automate'}
            />
            </div>}
          
          </div>
        )}

        {userAutomations?.length <= 0 && (
          <div className={styles.footer}>
            <IconLock />
            <span>{t("facturaAnalyzeData")}</span>
          </div>
        )}
      </div>
    </>
  );
};

export default Automate;
