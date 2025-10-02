import React, { useState, useEffect, useRef } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { ReactComponent as BlackCheckboxIcon } from '../../assets/blackCheckboxIcon.svg';
import { ReactComponent as AdministrationAndLegaldcategoryIcon } from '../../assets/AdministrationAndLegal.svg';
import { ReactComponent as AIAndMachineLearningcategoryIcon } from '../../assets/AIAndMachineLearning.svg';
import { ReactComponent as AnalitycsReportscategoryIcon } from '../../assets/AnalitycsReportsCategoryIcon.svg';
import { ReactComponent as BackupRecoverycategoryIcon } from '../../assets/BackupRecoveryCategoryIcon.svg';
import { ReactComponent as CommunicationcategoryIcon } from '../../assets/CommunicationCategoryIcon.svg';
import { ReactComponent as ContentManagementcategoryIcon } from '../../assets/ContentManagementCategoryIcon.svg';
import { ReactComponent as CRMcategoryIcon } from '../../assets/CRMCategoryIcon.svg';
import { ReactComponent as DataProcessingcategoryIcon } from '../../assets/DataProcessingCategoryIcon.svg';
import { ReactComponent as DevelopmentDevopscategoryIcon } from '../../assets/DevelopmentDevopsCategoryIcon.svg';
import { ReactComponent as EcommercecategoryIcon } from '../../assets/EcommerceCategoryIcon.svg';
import { ReactComponent as ERPcategoryIcon } from '../../assets/ERPCategoryIcon.svg';
import { ReactComponent as FilescategoryIcon } from '../../assets/FilesCategoryIcon.svg';
import { ReactComponent as FintechcategoryIcon } from '../../assets/FintechCategoryIcon.svg';
import { ReactComponent as HumanResourcecategoryIcon } from '../../assets/HumanResourceCategoryIcon.svg';
import { ReactComponent as ImportCategoryIcon } from '../../assets/ImportCategoryIcon.svg';
import { ReactComponent as IntegrationSynccategoryIcon } from '../../assets/IntegrationSyncCategoryIcon.svg';
import { ReactComponent as LogisticscategoryIcon } from '../../assets/LogisticsCategoryIcon.svg';
import { ReactComponent as MarketingcategoryIcon } from '../../assets/MarketingCategoryIcon.svg';
import { ReactComponent as MeetingscategoryIcon } from '../../assets/MeetingsCategoryIcon.svg';
import { ReactComponent as NotificationAlertscategoryIcon } from '../../assets/NotificationAlertsCategoryIcon.svg';
import { ReactComponent as QualityAssurancecategoryIcon } from '../../assets/QualityAssuranceCategoryIcon.svg';
import { ReactComponent as SecurityMonitoringcategoryIcon } from '../../assets/SecurityMonitoringCategoryIcon.svg';
import { ReactComponent as SocialMediacategoryIcon } from '../../assets/SocialMediaCategoryIcon.svg';
import { ReactComponent as SystemMonitoringcategoryIcon } from '../../assets/SystemMonitoringCategoryIcon.svg';
import { ReactComponent as WorkflowApprovalcategoryIcon } from '../../assets/WorkflowApprovalCategoryIcon.svg';
import styles from '../../screens/Automate/automate.module.css';

const CategoryDropdown = ({
  selectedValue = "all",
  onSelect = () => {},
  placeholder = "Seleccionar categoría",
  showCount = true,
  countLabel = "elementos",
  className = "",
  inputClassName = "",
  dropdownClassName = "",
  disabled = false,
  searchable = true,
  maxHeight = "300px",
  zIndex = 1000
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filterInput, setFilterInput] = useState("");
  const [t] = useTranslation("Automate");
  const { userAutomations } = useSelector((state) => state.automate);
  
  // Función para obtener el conteo de categorías
  const getCategoryCount = (category) => {
    if (!userAutomations || userAutomations.length === 0) return 0;
    return userAutomations.filter(automation => {
      const categoryMap = {
        'Import': 'Import',
        'AdministrationAndLegal': 'AdministrationAndLegal',
        'Files': 'Files',
        'Communications': 'Communications',
        'Meetings': 'Meetings',
        'AIAndMachineLearning': 'AIAndMachineLearning',
        'HR': 'HR',
        'Logistics': 'Logistics',
        'Fintech': 'Fintech',
        'Ecommerce': 'Ecommerce',
        'MarketingAndSeo': 'MarketingAndSeo',
        'SecurityMonitoring': 'SecurityMonitoring',
        'AnalyticsAndReports': 'AnalyticsAndReports',
        'SocialNetworks': 'SocialNetworks',
        'DevelopmentAndDevops': 'DevelopmentAndDevops',
        'QualityAssurance': 'QualityAssurance',
        'DataProcessing': 'DataProcessing',
        'BackupRecovery': 'BackupRecovery',
        'notificationsAndAlerts': 'notificationsAndAlerts',
        'integrationAndSync': 'integrationAndSync',
        'contentManagement': 'contentManagement',
        'workflowAndApproval': 'workflowAndApproval',
        'systemMonitoring': 'systemMonitoring',
        'ERP': 'ERP',
        'CRM': 'CRM'
      };
      return automation.category === categoryMap[category];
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
  const [filteredOptions, setFilteredOptions] = useState(categoryOptions);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // Filtrar opciones basado en el input de búsqueda
  useEffect(() => {
    if (filterInput.trim() === "") {
      setFilteredOptions(categoryOptions);
    } else {
      const filtered = categoryOptions.filter(option =>
        option.label.toLowerCase().includes(filterInput.toLowerCase())
      );
      setFilteredOptions(filtered);
    }
  }, [filterInput, categoryOptions]);

  // Manejar clics fuera del dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setFilterInput("");
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleOptionSelect = (option) => {
    onSelect(option);
    setFilterInput("");
    setIsOpen(false);
  };

  const handleDropdownToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
      if (inputRef.current && !isOpen) {
        inputRef.current.focus();
      }
    }
  };

  const selectedOption = categoryOptions.find(opt => opt.value === selectedValue);

  return (
    <div 
      ref={dropdownRef}
      className={`${styles.customDropdownCategory} ${className}`}
      onClick={handleDropdownToggle}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "6px", flex: 1 }}>
        {selectedOption ? (
          <>
            {selectedOption.icon && (
              <span style={{ fontSize: "16px" }}>{selectedOption.icon}</span>
            )}
            <input
              ref={inputRef}
              type="text"
              value={filterInput}
              onChange={(e) => setFilterInput(e.target.value)}
              placeholder={selectedOption.label}
              className={`${styles.categoryInput} ${inputClassName}`}
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(!isOpen);
              }}
              disabled={!searchable || disabled}
            />
          </>
        ) : (
          <>
            <input
              ref={inputRef}
              type="text"
              value={filterInput}
              onChange={(e) => setFilterInput(e.target.value)}
              placeholder={placeholder}
              className={`${styles.categoryInput} ${inputClassName}`}
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(!isOpen);
              }}
              disabled={!searchable || disabled}
            />
          </>
        )}
      </div>
      <span style={{ marginLeft: "auto" }}>
        <FaChevronDown 
          style={{ 
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease'
          }} 
        />
      </span>

      {isOpen && (
        <div
          className={`${styles.dropdownMenu} ${dropdownClassName}`}
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            backgroundColor: "white",
            border: "1px solid #e0e0e0",
            borderRadius: "4px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            zIndex: zIndex,
            maxHeight: maxHeight,
            overflowY: "auto"
          }}
        >
          {filteredOptions.map((option, index) => (
            <div
              key={option.value || index}
              onClick={(e) => {
                e.stopPropagation();
                handleOptionSelect(option);
              }}
              className={styles.dropdownOption}
              style={{
                padding: "10px 12px",
                cursor: disabled ? "not-allowed" : "pointer",
                borderBottom: index < filteredOptions.length - 1 ? "1px solid #f0f0f0" : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "8px",
                opacity: disabled ? 0.6 : 1
              }}
              onMouseEnter={(e) => {
                if (!disabled) {
                  e.target.style.backgroundColor = "#f5f5f5";
                }
              }}
              onMouseLeave={(e) => {
                if (!disabled) {
                  e.target.style.backgroundColor = "white";
                }
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                {option.icon && (
                  <span style={{ fontSize: "16px" }}>{option.icon}</span>
                )}
                <div className={styles.categoryOption}>
                  <span className={styles.categoryLabel}>{option.label}</span>
                  {showCount && option.count !== undefined && (
                    <span className={styles.categoryCount}>
                      {option.count} {countLabel}
                    </span>
                  )}
                </div>
              </div>
              {selectedValue === option.value && (
                <BlackCheckboxIcon 
                  style={{ width: "16px", height: "16px", marginLeft: "4px" }} 
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryDropdown;
