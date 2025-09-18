import { FaChevronDown } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";
import { IoShareSocialSharp } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { use, useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from 'uuid';

import styles from "./automate.module.css";

import { ReactComponent as AdministrationAndLegaldcategoryIcon } from "../../assets/AdministrationAndLegal.svg";
import { ReactComponent as AIAndMachineLearningcategoryIcon } from "../../assets/AIAndMachineLearning.svg";
import { ReactComponent as AnalitycsReportscategoryIcon } from "../../assets/AnalitycsReportsCategoryIcon.svg";
import { ReactComponent as AutomateEmpty } from "../../assets/automateEmpty.svg";
import { ReactComponent as AutomateWhiteGrey } from "../../assets/AutomateWhite.svg";
import { ReactComponent as Automation } from "../../assets/automation.svg";
import { ReactComponent as AutomationBlack } from "../../assets/automateBlack.svg";
import { ReactComponent as AutomationIconGrey } from "../../assets/automationIconGrey.svg";
import { ReactComponent as BackupRecoverycategoryIcon } from "../../assets/BackupRecoveryCategoryIcon.svg";
import { ReactComponent as BlackCheckboxIcon } from "../../assets/blackCheckboxIcon.svg";
import { ReactComponent as CommunicationcategoryIcon } from "../../assets/CommunicationCategoryIcon.svg";
import { ReactComponent as ContentManagementcategoryIcon } from "../../assets/ContentManagementCategoryIcon.svg";
import { ReactComponent as CRMcategoryIcon } from "../../assets/CRMCategoryIcon.svg";
import { ReactComponent as DataProcessingcategoryIcon } from "../../assets/DataProcessingCategoryIcon.svg";
import { ReactComponent as DevelopmentDevopscategoryIcon } from "../../assets/DevelopmentDevopsCategoryIcon.svg";
import { ReactComponent as EcommercecategoryIcon } from "../../assets/EcommerceCategoryIcon.svg";
import { ReactComponent as EmptyAutomate } from "../../assets/emptyAutomate.svg";
import { ReactComponent as ERPcategoryIcon } from "../../assets/ERPCategoryIcon.svg";
import { ReactComponent as FilescategoryIcon } from "../../assets/FilesCategoryIcon.svg";
import { ReactComponent as FilterIcon1InExplore } from "../../assets/filterIcon1InExplore.svg"
import { ReactComponent as FintechcategoryIcon } from "../../assets/FintechCategoryIcon.svg";
import { ReactComponent as GreenIcon } from "../../assets/GreenIconBackgroundWhiteCheck.svg";
import { ReactComponent as HumanResourcecategoryIcon } from "../../assets/HumanResourceCategoryIcon.svg";
import { ReactComponent as IconLock } from "./panelAutomate/assets/icon_lock.svg";
import { ReactComponent as IconToken } from "../../assets/icon-token.svg";
import { ReactComponent as ImportCategoryIcon } from "../../assets/ImportCategoryIcon.svg";
import { ReactComponent as IntegrationSynccategoryIcon } from "../../assets/IntegrationSyncCategoryIcon.svg";
import { ReactComponent as InterrogateGreenIcon } from "../../assets/interrogaGreenIcon.svg";
import { ReactComponent as LogisticscategoryIcon } from "../../assets/LogisticsCategoryIcon.svg";
import { ReactComponent as MarketingcategoryIcon } from "../../assets/MarketingCategoryIcon.svg";
import { ReactComponent as MedicalGreenIcon } from "../../assets/medicalGreenIcon.svg";
import { ReactComponent as MeetingscategoryIcon } from "../../assets/MeetingsCategoryIcon.svg";
import { ReactComponent as NotificationAlertscategoryIcon } from "../../assets/NotificationAlertsCategoryIcon.svg";
import { ReactComponent as QualityAssurancecategoryIcon } from "../../assets/QualityAssuranceCategoryIcon.svg";
import { ReactComponent as SecurityMonitoringcategoryIcon } from "../../assets/SecurityMonitoringCategoryIcon.svg";
import { ReactComponent as SocialMediacategoryIcon } from "../../assets/SocialMediaCategoryIcon.svg";
import { ReactComponent as SystemMonitoringcategoryIcon } from "../../assets/SystemMonitoringCategoryIcon.svg";
// import { ReactComponent as WalletGreenicon } from "../../assets/walletGreenIcon.svg";
import { ReactComponent as WorkflowApprovalcategoryIcon } from "../../assets/WorkflowApprovalCategoryIcon.svg";
import { ReactComponent as XGreenIcon } from "../../assets/xGreenIcon.svg";

import automation from "../../assets/automation.svg";
import k from "../../assets/k.svg";

import searchMagnify from "../../assets/searchMagnify.svg";
import Button from "../Button/Button";
import CardAutomate from "./Components/CardAutomate/CardAutomate";
import HeaderCard from "../HeaderCard/HeaderCard";
import IniAutomate from "./panelAutomate/IniAutomate";
import PaginationTables from "../PaginationTables/PaginationTables";
import FiltersDropdownContainer from "../FiltersDropdownContainer/FiltersDropdownContainer";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import DontHavePermissions from "../DontHavePermissions/DontHavePermissions";
import HelpPopup from "../../../../components/HelpPopup/HelpPopup";

import useFocusShortcut from "../../../../utils/useFocusShortcut";
import { AutomateDataComponent } from "./utils/automatesJson";
import { setAutomateSelected } from "../../../../slices/automateSlices";
import { 
  setRoleAutomateSlice, 
  setIsEditingAutomation, 
  setSelectedAutomationDataSlice,
  setTypeContentAutomateSlice 
} from "../../../../slices/userSlices";

// import { Background } from "reactflow";
import { usePermissions } from "../../../../utils/usePermissions";

import {
  driveIsAuthenticated,
  getAuth,
  getUserAutomatiosByInputSearch,
  getUserDevices,
  oneDriveIsAuthenticated,
  outlookIsAuthenticated,
  telematelIsAuthenticated,
} from "../../../../actions/automate";


const Automate = ({
  close,
  newData,
  typeContent,
  isModalAutomate,
  setIsModalAutomate,
  isAnimating,
  setIsAnimating,
  type,
  showDeletePopup,
  setShowDeletePopup,
  setSelectedAutomateToDelete,
  search,
  setHideAutomate,
  hideAutomate,
  setRoleAutomate,
}) => {
  const navigate = useNavigate();
  const data = AutomateDataComponent();
  const [t] = useTranslation("Automate");
  const { showModal, isAppleOS } = useSelector((state) => state.user);
  const { userAutomations } = useSelector((state) => state.automate);
  const { user } = useSelector((state) => state.user);
  const [selectedType, setSelectedType] = useState(t("all"));


  const [dataFilter, setDataFilter] = useState(data || newData);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [showIniAutomate, setShowIniAutomate] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [animationDirection, setAnimationDirection] = useState("in");
  const [visible, setVisible] = useState(true);
  const [animate, setAnimate] = useState(false);
  const [animateState, setAnimateState] = useState(null);
  const [filterCategory, setfilterCategory] = useState(null);
  const [filteredDate, setFilteredDate] = useState(null);
  const [selected, setSelected] = useState(1)
  const [selected2, setSelected2] = useState()

  const handleShowContentAutomate = (
    type,
    automationData,
    fromSelectedAutomation
  ) => {
    console.log('automationData', automationData)
    console.log('type', type)
    console.log('fromSelectedAutomation', fromSelectedAutomation)
    if (fromSelectedAutomation) {
      dispatch(setTypeContentAutomateSlice(""))
      setTimeout(() => {
        dispatch(setTypeContentAutomateSlice(type))
        dispatch(setSelectedAutomationDataSlice(automationData))
      }, 300);
    } else {
      dispatch(setTypeContentAutomateSlice(""))
      dispatch(setSelectedAutomationDataSlice(''))
      setTimeout(() => {
        dispatch(setTypeContentAutomateSlice(type))
        dispatch(setSelectedAutomationDataSlice(automationData))
      }, 300);
    }
  };

  useEffect(() => {
    if (search) {
      if (userAutomations.length > 0) {
        let automationData = userAutomations.find(
          (automation) => automation._id == search
        );
        dispatch(setAutomateSelected(automationData));
        typeContent ? typeContent(automationData?.type, automationData) :
          handleShowContentAutomate(automationData?.type, automationData)
      }
    }
  }, [userAutomations]);

  const handleDataFilter = (searchTerm) => {
    const filteredData = data.filter((card) =>
      card.automateName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setDataFilter(filteredData);
  };

  
  // const userId = useSelector((state) => state?.user?.user?.id);
//   useEffect(() => {
//     console.log('type', typeContent)
//     dispatch(getAuth(typeContent));
//     // dispatch(getAuth("Gmail"));
//     // dispatch(getUserDevices(userId));
//     dispatch(getUserDevices());
//     dispatch(outlookIsAuthenticated());
//     dispatch(driveIsAuthenticated());
//     dispatch(oneDriveIsAuthenticated());
//     dispatch(telematelIsAuthenticated());
//   // }, [type]);
// }, [typeContent]);

  useEffect(() => {
    if (searchTerm === "") {
      setDataFilter(data || newData);
    } else {
      handleDataFilter(searchTerm);
    }
  }, [searchTerm]);

  const handleCloseNewClient = () => {
    setIsAnimating(true);
    setAnimationDirection("out");
    setAnimateState("out");
    window.history.pushState({}, "", `${window.location.pathname}`);
    setTimeout(() => {
      setIsModalAutomate(false);
      setIsAnimating(false);
      close();
    }, 300);
  };

  useEffect(() => {
    if (hideAutomate) {
      setVisible(false);
      setAnimateState("out");
      setTimeout(() => {
        setAnimateState(null);
      }, 300);
    } else {
      setVisible(true);
      setAnimateState("init");
      setTimeout(() => setAnimateState("in"), 10);
    }
  }, [hideAutomate]);

  const searchInputRef = useRef(null);
  useFocusShortcut(searchInputRef, "k");

  const filteredData = React.useMemo(() => {
    if (!userAutomations || userAutomations.length === 0) {
      return [];
    }

    let result = [...userAutomations];

    if (selectedType && selectedType !== "all") {
      result = result.filter((item) => item.role === selectedType);
    }

    if (filterCategory && filterCategory !== "all") {
      result = result.filter((item) => item.category === filterCategory);
    }

    if (filteredDate) {
      const getLimitDate = (period) => {
        const now = new Date();
        switch (period) {
          case "1month":
            return new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
          case "3month":
            return new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
          case "6month":
            return new Date(now.getFullYear(), now.getMonth() - 6, now.getDate());
          case "1year":
            return new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
          default:
            return null;
        }
      };

      const limitDate = getLimitDate(filteredDate);
      if (limitDate) {
        result = result.filter((item) => {
          if (!item.createdAt) return false;
          const createdAt = new Date(item.createdAt);

          return !isNaN(createdAt.getTime()) && createdAt >= limitDate;
        });
      }
    }

    return result;
  }, [userAutomations, selectedType, filterCategory, filteredDate]);
  
  
  const inputFilterAutomate = (e) => {
    const inputSearchTerm = e.target.value;
    setSearchTerm(inputSearchTerm);
    dispatch(
      getUserAutomatiosByInputSearch({
        // userId: user.id,
        inputValue: inputSearchTerm,
      })
    );
  };

  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(0);

  const [selectedOption, setSelectedOption] = useState({
    [t("alphabeticOrder")]: "A-Z",
    [t("orderByType")]: "all",
    [t("orderByCategory")]: "all",
  });

  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isTypeDropdownOpen, setIsTypeDropdownOpen] = useState(false);
  const [categoryFilterInput, setCategoryFilterInput] = useState("");
  const [filteredCategoryOptions, setFilteredCategoryOptions] = useState([]);
  const dropdownRef = useRef(null);
  const typeDropdownRef = useRef(null);
  const categoryInputRef = useRef(null);

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Import': <ImportCategoryIcon />,
      'ERP': <ERPcategoryIcon />,
      'CRM': <CRMcategoryIcon />,
      'AdministrationAndLegal': <AdministrationAndLegaldcategoryIcon />,
      'Files': <FilescategoryIcon />,
      'Communications': <CommunicationcategoryIcon />,
      'Meetings': <MeetingscategoryIcon />,
      'AIAndMachineLearning': <AIAndMachineLearningcategoryIcon />,
      'HR': <HumanResourcecategoryIcon />,
      'Logistics': <LogisticscategoryIcon />,
      'Fintech': <FintechcategoryIcon />,
      'Ecommerce': <EcommercecategoryIcon />,
      'MarketingAndSeo': <MarketingcategoryIcon />,
      'SecurityMonitoring': <SecurityMonitoringcategoryIcon />,
      'AnalyticsAndReports': <AnalitycsReportscategoryIcon />,
      'SocialNetworks': <SocialMediacategoryIcon />,
      'DevelopmentAndDevops': <DevelopmentDevopscategoryIcon />,
      'QualityAssurance': <QualityAssurancecategoryIcon />,
      'DataProcessing': <DataProcessingcategoryIcon />,
      'BackupRecovery': <BackupRecoverycategoryIcon />,
      'notificationsAndAlerts': <NotificationAlertscategoryIcon />,
      'integrationAndSync': <IntegrationSynccategoryIcon />,
      'contentManagement': <ContentManagementcategoryIcon />,
      'workflowAndApproval': <WorkflowApprovalcategoryIcon />,
      'systemMonitoring': <SystemMonitoringcategoryIcon />
    };

    return iconMap[category] || <ImportCategoryIcon />;
  };

  const getCategoryCount = (category) => {
    if (!userAutomations || userAutomations.length === 0) return 0;
    return userAutomations.filter(automation => {
      const categoryMap = {
        'Import': 'Import',
        'AdministrationAndLegal': 'AdministrationAndLegal',
        'NotificationsAndAlerts': 'NotificationsAndAlerts',
        'Fintech': 'Fintech',
        'ERP': 'ERP',
        'CRM': 'CRM',
        'Communications': 'Communications',
        'Ecommerce': 'Ecommerce',
        'HR': 'HR',
        'Events': 'Events',
        'IntegrationsAndSync': 'IntegrationsAndSync',
        'Documentation': 'Documentation',
        'WorkflowAndApproval': 'WorkflowAndApproval',
        'MarketingAndSeo': 'MarketingAndSeo',
        'SocialNetworks': 'SocialNetworks',
        'AnalyticsAndReports': 'AnalyticsAndReports',
        'AIAndMachineLearning': 'AIAndMachineLearning',
        'DataProcessing': 'DataProcessing',
        'Logistics': 'Logistics',
        'QualityAssurance': 'QualityAssurance',
        'ContentManagement': 'ContentManagement',
        'DevelopmentAndDevops': 'DevelopmentAndDevops',
        'SystemMonitoring': 'SystemMonitoring'
      };

      const mappedCategory = categoryMap[category];
      return automation.category === mappedCategory || automation.type === mappedCategory;
    }).length;
  };

  const categoryOptions = [
    {
      label: "Todas las categorías",
      value: "all",
      count: userAutomations ? userAutomations.length : 0
    },
    {
      label: "Import",
      value: "Import",
      icon: <ImportCategoryIcon />,
      count: getCategoryCount("Import")
    },
    {
      label: "ERP",
      value: "ERP",
      icon: <ERPcategoryIcon />,
      count: getCategoryCount("ERP")
    },
    {
      label: "CRM",
      value: "CRM",
      icon: <CRMcategoryIcon />,
      count: getCategoryCount("CRM")
    },
    {
      label: "AdministrationAndLegal",
      value: "AdministrationAndLegal",
      icon: <AdministrationAndLegaldcategoryIcon />,
      count: getCategoryCount("AdministrationAndLegal")
    },
    {
      label: "Files",
      value: "Files",
      icon: <FilescategoryIcon />,
      count: getCategoryCount("Files")
    },
    {
      label: "Communications",
      value: "Communications",
      icon: <CommunicationcategoryIcon />,
      count: getCategoryCount("Communications")
    },
    {
      label: "Meetings",
      value: "Meetings",
      icon: <MeetingscategoryIcon />,
      count: getCategoryCount("Meetings")
    },
    {
      label: "AIAndMachineLearning",
      value: "AIAndMachineLearning",
      icon: <AIAndMachineLearningcategoryIcon />,
      count: getCategoryCount("AIAndMachineLearning")
    },
    {
      label: "HR",
      value: "HR",
      icon: <HumanResourcecategoryIcon />,
      count: getCategoryCount("HR")
    },
    {
      label: "Logistics",
      value: "Logistics",
      icon: <LogisticscategoryIcon />,
      count: getCategoryCount("Logistics")
    },
    {
      label: "Fintech",
      value: "Fintech",
      icon: <FintechcategoryIcon />,
      count: getCategoryCount("Fintech")
    },
    {
      label: "Ecommerce",
      value: "Ecommerce",
      icon: <EcommercecategoryIcon />,
      count: getCategoryCount("Ecommerce")
    },
    {
      label: "MarketingAndSeo",
      value: "MarketingAndSeo",
      icon: <MarketingcategoryIcon />,
      count: getCategoryCount("MarketingAndSeo")
    },
    {
      label: "SecurityMonitoring",
      value: "SecurityMonitoring",
      icon: <SecurityMonitoringcategoryIcon />,
      count: getCategoryCount("SecurityMonitoring")
    },
    {
      label: "AnalyticsAndReports",
      value: "AnalyticsAndReports",
      icon: <AnalitycsReportscategoryIcon />,
      count: getCategoryCount("AnalyticsAndReports")
    },
    {
      label: "SocialNetworks",
      value: "SocialNetworks",
      icon: <SocialMediacategoryIcon />,
      count: getCategoryCount("SocialNetworks")
    },
    {
      label: "DevelopmentAndDevops",
      value: "DevelopmentAndDevops",
      icon: <DevelopmentDevopscategoryIcon />,
      count: getCategoryCount("DevelopmentAndDevops")
    },

    {
      label: "QualityAssurance",
      value: "QualityAssurance",
      icon: <QualityAssurancecategoryIcon />,
      count: getCategoryCount("QualityAssurance")
    },
    {
      label: "DataProcessing",
      value: "DataProcessing",
      icon: <DataProcessingcategoryIcon />,
      count: getCategoryCount("DataProcessing")
    },
    {
      label: "BackupRecovery",
      value: "BackupRecovery",
      icon: <BackupRecoverycategoryIcon />,
      count: getCategoryCount("BackupRecovery")
    },
    {
      label: "notificationsAndAlerts",
      value: "notificationsAndAlerts",
      icon: <NotificationAlertscategoryIcon />,
      count: getCategoryCount("notificationsAndAlerts")
    },
    {
      label: "integrationAndSync",
      value: "integrationAndSync",
      icon: <IntegrationSynccategoryIcon />,
      count: getCategoryCount("integrationAndSync")
    },
    {
      label: "contentManagement",
      value: "contentManagement",
      icon: <ContentManagementcategoryIcon />,
      count: getCategoryCount("contentManagement")
    },
    {
      label: "workflowAndApproval",
      value: "workflowAndApproval",
      icon: <WorkflowApprovalcategoryIcon />,
      count: getCategoryCount("workflowAndApproval")
    },
    {
      label: "systemMonitoring",
      value: "systemMonitoring",
      icon: <SystemMonitoringcategoryIcon />,
      count: getCategoryCount("systemMonitoring")
    },

  ];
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
        { display: t("all"), value: "all" },
        { display: t("input"), value: "input" },
        { display: t("output"), value: "output" },
      ],
    },
    {
      name: t("orderByCategory"),
      label: t("orderByCategory"),
      subOptions: [
        { display: t("Import"), value: t("Import") },
        { display: t("ERP"), value: t("ERP") },
        { display: t("CRM"), value: t("CRM") },
        {
          display: t("PublicAdministration"),
          value: t("PublicAdministration"),
        },
        { display: t("Files"), value: t("Files") },
        { display: t("Communications"), value: t("Communications") },
        { display: t("Meetings"), value: t("Meetings") },
        { display: t("AI"), value: t("AI") },
        { display: t("HR"), value: t("HR") },
        { display: t("Logistics"), value: t("Logistics") },
        { display: t("Fintech"), value: t("Fintech") },
        { display: t("Ecommerce"), value: t("Ecommerce") },
      ],
    },
    {
      name: "date",
      label: t("date"),
      subOptions: [
        { display: t("1month"), value: "1month" },
        { display: t("3month"), value: "3month" },
        { display: t("6month"), value: "6month" },
        { display: t("1year"), value: "1year" },
      ],
    },
  ];

  useEffect(() => {
    setSelectedType(selectedOption[t("orderByType")]);
  }, [selectedOption[t("orderByType")]]);

  useEffect(() => {
    setfilterCategory(selectedOption[t("orderByCategory")]);
  }, [selectedOption[t("orderByCategory")]]);

  useEffect(() => {
    setFilteredDate(selectedOption["date"]);
  }, [selectedOption["date"]]);

  // Inicializar las opciones filtradas
  useEffect(() => {
    setFilteredCategoryOptions(categoryOptions);
  }, [categoryOptions]);

  // Filtrar las opciones de categoría basado en el input
  useEffect(() => {
    if (categoryFilterInput.trim() === "") {
      setFilteredCategoryOptions(categoryOptions);
    } else {
      const filtered = categoryOptions.filter(option =>
        option.label.toLowerCase().includes(categoryFilterInput.toLowerCase())
      );
      setFilteredCategoryOptions(filtered);
    }
  }, [categoryFilterInput, categoryOptions]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsCategoryDropdownOpen(false);
      }
      if (typeDropdownRef.current && !typeDropdownRef.current.contains(event.target)) {
        setIsTypeDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  const handleIniAutomate = () => {
    setShowIniAutomate(false);
  };

  const { shouldShowWorkflows, canCreateWorkflows } = usePermissions();

  if (!shouldShowWorkflows) {
    return (
      <DontHavePermissions text={t("noWorkflowPermissions")} description={t("contactAdminForAccess")} />
    )
  }

  return (
    <>
      <div
        style={{ opacity: visible ? 1 : 0 }}
        className={`
          ${styles.content}
          ${styles.expand}
          ${userAutomations?.length <= 0 && searchTerm.length === 0
            ? styles.iniAutomateContainer
            : showIniAutomate
              ? styles.iniAutomateContainer
              : styles.automateContainer
          }
        `}
      >


        <div id="typeContact" className={`${styles.typeContact}`}>

          < >
            <div className={styles.categorContainerButton}>
              <GreenIcon />
              <div className={styles.ContainerRowDirection}>
                <button
                  className={`${styles.categoryButton} ${styles.selected}`}
                  onClick={() => setSelected(1)}
                  type="button"
                >
                  <p>
                    {t('completedSuccessfully')}
                  </p>
                  <span>0</span>
                </button>
              </div>
            </div>
          </>
          < >
            <div className={styles.categorContainerButton}>
              <XGreenIcon />
              <div className={styles.ContainerRowDirection}>

                <button
                  className={`${styles.categoryButton} ${styles.selected}`}
                  onClick={() => setSelected(2)}
                  type="button"
                >
                  <p>
                    {t('failedByError')}
                  </p>
                  <span>0</span>
                </button>
              </div>
            </div>
          </>
          < >
            <div className={styles.categorContainerButton}>
              <InterrogateGreenIcon />
              <div className={styles.ContainerRowDirection}>
                <button
                  className={`${styles.categoryButton} ${styles.selected}`}
                  onClick={() => setSelected(3)}
                  type="button"
                >
                  <p>
                    {t('pendingGluing')}
                  </p>
                  <span>0</span>
                </button>
              </div>
            </div>
          </>
          < >
            <div className={styles.categorContainerButton}>
              <MedicalGreenIcon />
              <div className={styles.ContainerRowDirection}>
                <button
                  className={`${styles.categoryButton} ${styles.selected}`}
                  onClick={() => setSelected(4)}
                  type="button"
                >
                  <p>
                    {t('tokenConsumption')}
                  </p>
                  <span>0</span>
                </button>
              </div>
            </div>
          </>

        </div>
        <div className={styles.filterContainer}>
          <div className={styles.containerDropdowm}>
            <div
              ref={dropdownRef}
              className={styles.customDropdownCategory}
              onClick={() => {
                setIsCategoryDropdownOpen(!isCategoryDropdownOpen);
                if (categoryInputRef.current) {
                  categoryInputRef.current.focus();
                }
              }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", flex: 1 }}>
                {(() => {
                  const selectedCategory = categoryOptions.find(opt => opt.value === selectedOption[t('orderByCategory')]);
                  return selectedCategory ? (
                    <>
                      <span style={{ fontSize: "16px" }}>{selectedCategory.icon}</span>
                      <input
                        ref={categoryInputRef}
                        type="text"
                        value={categoryFilterInput}
                        onChange={(e) => setCategoryFilterInput(e.target.value)}
                        placeholder={selectedCategory.label}
                        style={{
                          border: "none",
                          outline: "none",
                          background: "transparent",
                          // fontSize: "inherit",
                          color: "#0A0A0A",
                          // width: "100%",
                          // minWidth: "120px"
                        }}
                        onClick={(e) =>{
                           e.stopPropagation()
                           setIsCategoryDropdownOpen(!isCategoryDropdownOpen)
                          }}
                      />
                    </>
                  ) : (
                    <>
                      <span style={{ fontSize: "16px" }}>📋</span>
                      <input
                        ref={categoryInputRef}
                        type="text"
                        value={categoryFilterInput}
                        onChange={(e) => setCategoryFilterInput(e.target.value)}
                        placeholder={t('allCategories')}
                        style={{
                          border: "none",
                          outline: "none",
                          background: "transparent",
                          // fontSize: "inherit",
                          color: "#0A0A0A",
                          // width: "100%",
                          // minWidth: "120px"
                        }}
                        onClick={(e) =>{
                          e.stopPropagation()
                          setIsCategoryDropdownOpen(!isCategoryDropdownOpen)
                         }}
                      />
                    </>
                  );
                })()}
              </div>
              <span style={{ marginLeft: "auto" }}><FaChevronDown /></span>

              {isCategoryDropdownOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    backgroundColor: "white",
                    border: "1px solid #e0e0e0",
                    borderRadius: "4px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    zIndex: 1000,
                    maxHeight: "300px",
                    overflowY: "auto"
                  }}
                >
                  {filteredCategoryOptions.map((option, index) => (
                    <div
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedOption((prev) => ({
                          ...prev,
                          [t('orderByCategory')]: option.value
                        }));
                        setCategoryFilterInput("");
                        setIsCategoryDropdownOpen(false);
                      }}
                      style={{
                        padding: "10px 12px",
                        cursor: "pointer",
                        borderBottom: index < filteredCategoryOptions.length - 1 ? "1px solid #f0f0f0" : "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px"
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = "#f5f5f5";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = "white";
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ fontSize: "16px" }}>{option.icon}</span>
                        <div className={styles.categoryOption}>
                          <span className={styles.categoryLabel}>{option.label}</span>
                          <span className={styles.categoryCount}>{option.count} {t('automate')}</span>
                        </div>
                      </div>
                      {selectedOption[t('orderByCategory')] === option.value && (
                        <BlackCheckboxIcon style={{ width: "16px", height: "16px", marginLeft: "4px" }} />
                      )}

                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className={styles.containerDropdowm}>
            <div
              ref={typeDropdownRef}
              className={styles.customDropdownCategory}
              onClick={() => setIsTypeDropdownOpen(!isTypeDropdownOpen)}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span>{t(selectedType) || t("all")}</span>
              </span>
              <span style={{ marginLeft: "auto" }}><FaChevronDown /></span>

              {isTypeDropdownOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    backgroundColor: "white",
                    border: "1px solid #e0e0e0",
                    borderRadius: "4px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    zIndex: 1000,
                    maxHeight: "200px",
                    overflowY: "auto"
                  }}
                >
                  {["all", "input", "output"].map((option, index) => (
                    <div
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelected2(option)
                        setSelectedType(option)
                        setSelectedOption((prev) => ({
                          ...prev,
                          [t('orderByType')]: option
                        }));
                        setIsTypeDropdownOpen(false);
                      }}
                      style={{
                        padding: "10px 12px",
                        cursor: "pointer",
                        borderBottom: index < 2 ? "1px solid #f0f0f0" : "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px"
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = "#f5f5f5";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = "white";
                      }}
                    >
                      <span style={{ fontWeight: "500" }}>{t(option)}</span>
                      {selectedType === option && (
                        <BlackCheckboxIcon style={{ width: "16px", height: "16px" }} />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className={styles.containerDropdowm}>
            <CustomDropdown
              options={["1month", "6month", "9month", "1year"]}
              selectedOption={selectedOption[t('date')]}
              height="31px"
              textStyles={{
                display: "flex",

                gap: "5px",
                fontWeight: 500,
                color: "#3d3c42",
                marginLeft: "6px",
                userSelect: "none",
              }}
              setSelectedOption={(selected) =>
                setSelectedOption((prev) => ({
                  ...prev,
                  [t('date')]: selected
                }))
              }
            />
          </div>
        </div>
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
            {isAppleOS && <FilterIcon1InExplore />}
            <div
              style={{ marginLeft: "7px" }}
              className={styles.searchIconsWrappers}
            >
              <img src={k} alt="kIcon" />
            </div>
          </div>
          <div className={styles.rightButtonsContainer} >
            <HelpPopup helpId="2-34">
              <Button
                headerStyle={{
                  backgroundColor: "var(--ed-background)",
                }}
                action={() => {
                  navigate("/admin/workflow/settings/connectedApps")
                }}
              >
                <IconToken />
              </Button>
            </HelpPopup>
            {canCreateWorkflows && (
              <Button
                // action={() => {
                //   typeContent ? (
                //     navigate(`/admin/workflow?id=${uuidv4()}`),
                //     typeContent("workflow", {
                //       labels: [
                //         {
                //           name: "",
                //           conditions: [
                //             {
                //               title: "",
                //               description: "",
                //             },
                //           ],
                //           newCondition: {
                //             title: "",
                //             description: "",
                //           },
                //           filters: [
                //             {
                //               id: Date.now(),
                //               conditionCurrency: {
                //                 title: "",
                //                 description: "",
                //               },
                //               conditionOperator: "CONTAINS",
                //               conditionValue: "",
                //               type: "Condition",
                //             },
                //           ],
                //         },
                //       ],

                //     })) : handleShowContentAutomate("Gmail", {
                //       labels: [
                //         {
                //           name: "",
                //           conditions: [
                //             {
                //               title: "",
                //               description: "",
                //             },
                //           ],
                //           newCondition: {
                //             title: "",
                //             description: "",
                //           },
                //           filters: [
                //             {
                //               id: Date.now(),
                //               conditionCurrency: {
                //                 title: "",
                //                 description: "",
                //               },
                //               conditionOperator: "CONTAINS",
                //               conditionValue: "",
                //               type: "Condition",
                //             },
                //           ],
                //         },
                //       ],
                //     })
                //   setRoleAutomate && setRoleAutomate("workflow")
                //   dispatch(setRoleAutomateSlice("workflow"))
                // }}

                action={() => {
                  navigate(`/admin/workflow?automation=${uuidv4()}`)
                  dispatch(setIsEditingAutomation('setting'))
                }}
              >
                <div className={styles.automationIconContainer}>
                  <AutomateWhiteGrey />
                </div>
                {t("newWorkflow")}
              </Button>
            )}
          </div>
        </div>

        <div className={styles.buttonsContainer} style={{ width: "auto" }}>
          <div id="typeContact" className={`${styles.typeContactFilter}`}
            style={{
              padding: 0,
              width: 'auto'
            }}>

            < >
              <div >

                <button
                  className={`${styles.categoryButton} ${selectedType == 'all' && styles.selected}`}
                  onClick={() => {
                    setSelected2('all')
                    setSelectedType('all')
                  }}
                  type="button"
                >
                  {t('allSingular')}
                  {selectedType == 'all' && <span>{filteredData.length}</span>}
                </button>
              </div>

            </>
            < >
              <div>
                <button
                  className={`${styles.categoryButton} ${selectedType == 'input' && styles.selected}`}
                  onClick={() => {
                    setSelected2('input')
                    setSelectedType('input')
                  }}
                  type="button"
                >
                  {t('input')}
                  {selectedType == 'input' && <span>{filteredData.length}</span>}
                </button>
              </div>
            </>
            < >
              <div>
                <button
                  className={`${styles.categoryButton} ${selectedType == 'output' && styles.selected}`}
                  onClick={() => {
                    setSelected2('output')
                    setSelectedType('output')
                  }}
                  type="button"
                >
                  {t('output')}
                  {selectedType == 'output' && <span>{filteredData.length}</span>}
                </button>
              </div>
            </>
          </div>

        </div>

        {showIniAutomate ||
          (userAutomations?.length <= 0 && searchTerm.length) === 0 ? (
          <div className={styles.iniContainer}>
            <IniAutomate
              setShowIniAutomate={setShowIniAutomate}
              typeContent={typeContent}
              handleShowContentAutomate={handleShowContentAutomate}
              type={type}
            />
          </div>
        ) : (
          <div className={styles.automate_content}>


            <div className={styles.contentContainerScroll}>
              <div className={styles.contentContainer}>
                {!filteredData?.length && (
                  <div className={styles.noAutomations}>
                    <AutomateEmpty
                      width={180}
                      height={180}
                      style={{ padding: "40px" }}
                    />

                    <span style={{ fontWeight: "bold" }}>
                      {t("noAutomationsAvailable")}
                    </span>
                    <div className={styles.noAutomationsTextWrapper}>
                      <span style={{ color: "var(--_6-color)" }}>
                        {t("YourDashboardIsEmpty")}
                      </span>
                      <span style={{ color: "var(--_6-color)" }}>
                        {t("yourFirstWorkflow")}
                      </span>
                    </div>

                    {canCreateWorkflows ? (
                      <div style={{ marginBottom: "5%" }}>
                        <Button action={() => typeContent ? typeContent("Gmail") : handleShowContentAutomate("Gmail")}>
                          {" "}
                          <Automation
                            height="21px"
                            width="21px"
                            style={{ height: "21px", width: "21px" }}
                          />{" "}
                          {t("newAutomate")}
                        </Button>
                      </div>
                    ) : (
                      <p>{t("noWorkflowCreatePermissions")}</p>

                    )}
                  </div>
                )}
                {userAutomations?.length > 0 && (() => {
                  const workflowData = filteredData.filter(item => item.role === 'workflow');
                  const inputData = filteredData.filter(item => item.role === 'input');
                  const outputData = filteredData.filter(item => item.role === 'output');

                  const renderDataGroup = (dataGroup, roleTitle) => {
                    if (dataGroup.length === 0) return null;

                    const sortedData = dataGroup.sort((a, b) => {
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
                      return 0;
                    });

                    return (
                      <div key={roleTitle}>
                        <h3 style={{
                          margin: '20px 0 10px 0',
                          fontSize: '18px',
                          fontWeight: '600',
                          color: '#333'
                        }}>
                          {t(roleTitle)}
                        </h3>
                        {sortedData.map((card, i) => {
                          const filteredAutomation = data.find(
                            (automation) => automation?.type === card?.type
                          );
                          return (
                            <CardAutomate
                              index={i}
                              loadingTime={card.selectedActionFrequency || 0}
                              fullContent={true}
                              type={filteredAutomation?.type}
                              typeContent={typeContent}
                              handleShowContentAutomate={handleShowContentAutomate}
                              key={card.id}
                              name={filteredAutomation?.automateName}
                              nameTitle={card.inputValue}
                              image={filteredAutomation?.image}
                              rol={card?.role || filteredAutomation?.role}
                              automationData={card}
                              isBorders={true}
                              last={i === dataGroup.length - 1}
                              id={card.id}
                              fromWhere={"selectedAutomate"}
                              searchTerm={searchTerm}
                              handleCloseNewClient={handleCloseNewClient}
                              showDeletePopup={showDeletePopup}
                              setShowDeletePopup={setShowDeletePopup}
                              setSelectedAutomateToDelete={
                                setSelectedAutomateToDelete
                              }
                              allowDoubleClick={true}
                              canSetEditingAutomation={true}
                              close={close}
                              setHideAutomate={setHideAutomate}
                              setRoleAutomate={setRoleAutomate}
                              categoryIcon={getCategoryIcon(card.category || card.type)}
                              showCategory={true}
                              customStyles={{
                                border: "none"
                              }}
                            />
                          );
                        })}
                      </div>
                    );
                  };

                  return (
                    <>
                      {renderDataGroup(workflowData, 'workflow')}
                      {renderDataGroup(inputData, 'input')}
                      {renderDataGroup(outputData, 'output')}
                    </>
                  );
                })()}
              </div>
            </div>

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
