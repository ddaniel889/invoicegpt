import { useState, useEffect } from 'react';
import styles from './DatabaseTableCard.module.css';
import { ReactComponent as AddContentIcon } from '../assets/addContentIcon.svg';
import { ReactComponent as AddFilterIcon } from '../../../../../assets/addFilterIcon.svg';
import { ReactComponent as HeaderTableIcon1 } from '../assets/headerTableIcon1.svg';
import { ReactComponent as ManyCoinIcon } from '../assets/manyCoinIcon.svg';
import { ReactComponent as TableLockClose } from '../../../../../assets/tableLockClose.svg';
import { ReactComponent as TableLockOpen } from '../../../../../assets/tableLockOpen.svg';
import CustomDropdown from '../../../../CustomDropdown/CustomDropdown';
import HelpPopup from "../../../../HelpPopup/HelpPopup";
import { createTableData, refreshTableInfo, exportTable, updateTableData, getTableDataMain, getTableDataFiltered } from '../../../../../../../actions/user';
import { formatAgoDate } from '../../../../../../../utils/agoDateUtil';
import { usePermissions } from '../../../../../../../utils/usePermissions';
import useExcelFile from "../../../../../../../hooks/useExcelFile";
import { ReactComponent as AdministrationAndLegaldcategoryIcon } from '../../../../../assets/AdministrationAndLegal.svg';
import { ReactComponent as AIAndMachineLearningcategoryIcon } from '../../../../../assets/AIAndMachineLearning.svg';
import { ReactComponent as AnalitycsReportscategoryIcon } from '../../../../../assets/AnalitycsReportsCategoryIcon.svg';
import { ReactComponent as BackupRecoverycategoryIcon } from '../../../../../assets/BackupRecoveryCategoryIcon.svg';
import { ReactComponent as CommunicationcategoryIcon } from '../../../../../assets/CommunicationCategoryIcon.svg';
import { ReactComponent as ContentManagementcategoryIcon } from '../../../../../assets/ContentManagementCategoryIcon.svg';
import { ReactComponent as CRMcategoryIcon } from '../../../../../assets/CRMCategoryIcon.svg';
import { ReactComponent as DataProcessingcategoryIcon } from '../../../../../assets/DataProcessingCategoryIcon.svg';
import { ReactComponent as DevelopmentDevopscategoryIcon } from '../../../../../assets/DevelopmentDevopsCategoryIcon.svg';
import { ReactComponent as EcommercecategoryIcon } from '../../../../../assets/EcommerceCategoryIcon.svg';
import { ReactComponent as ERPcategoryIcon } from '../../../../../assets/ERPCategoryIcon.svg';
import { ReactComponent as FilescategoryIcon } from '../../../../../assets/FilesCategoryIcon.svg';
import { ReactComponent as FintechcategoryIcon } from '../../../../../assets/FintechCategoryIcon.svg';
import { ReactComponent as HumanResourcecategoryIcon } from '../../../../../assets/HumanResourceCategoryIcon.svg';
import { ReactComponent as ImportCategoryIcon } from '../../../../../assets/ImportCategoryIcon.svg';
import { ReactComponent as IntegrationSynccategoryIcon } from '../../../../../assets/IntegrationSyncCategoryIcon.svg';
import { ReactComponent as LogisticscategoryIcon } from '../../../../../assets/LogisticsCategoryIcon.svg';
import { ReactComponent as MarketingcategoryIcon } from '../../../../../assets/MarketingCategoryIcon.svg';
import { ReactComponent as MeetingscategoryIcon } from '../../../../../assets/MeetingsCategoryIcon.svg';
import { ReactComponent as NotificationAlertscategoryIcon } from '../../../../../assets/NotificationAlertsCategoryIcon.svg';
import { ReactComponent as QualityAssurancecategoryIcon } from '../../../../../assets/QualityAssuranceCategoryIcon.svg';
import { ReactComponent as SecurityMonitoringcategoryIcon } from '../../../../../assets/SecurityMonitoringCategoryIcon.svg';
import { ReactComponent as SocialMediacategoryIcon } from '../../../../../assets/SocialMediaCategoryIcon.svg';
import { ReactComponent as SystemMonitoringcategoryIcon } from '../../../../../assets/SystemMonitoringCategoryIcon.svg';
import { ReactComponent as WorkflowApprovalcategoryIcon } from '../../../../../assets/WorkflowApprovalCategoryIcon.svg';
import { ReactComponent as IconCommunity } from "../../../../../assets/iconCommunity.svg";
import { useSelector } from 'react-redux';

export default function DatabaseTableCard({
  tableName = "Nombre de la Tabla",
  category = "Público",
  isPrivate = true,
  storageSize = "1 GB",
  authorName = "Aythen",
  timeAgo = "Hace un año",
  onEdit,
  onAddRelation,
  onAddRecord,
  onMoreOptions,
  onRemoveTag,
  onAddTag,
  table,
  processTableSelection,
  processTableSelectionProps,
  dispatch,
  activeSelectIndex,
  setActiveSelectIndex,
  index,
  deleteTableAndUpdateView,
  deleteTableAndUpdateViewProps,
  selectRef,
  t,
  setShowDeleteTableModal,
  setEditTable,
  rowCount,
  selectedTags,
  setSelectedTags,
  tags = [],
  setTags,
  setShowAddTags,
  tagsChanges,
  setTagsChanges,
  setWaitingForTags,
  setFeedBackIsOpen,
  typeIcons,
  talkToAi,
  setShowSelectAgent,
  talkToAIAssetInfo,
  setTalkToAIAssetInfo,
}) {
  const [currentTags, setCurrentTags] = useState(table?.tagsSection?.length > 0 ? table.tagsSection.map(tag => tag.name) : tags);

  const { canCreateTables, permissionsUserInWorkspace, canDeleteTables } = usePermissions();
  const { handleExcelFile } = useExcelFile();
// console.log('table', table)

  const [selectedOption, setSelectedOption] = useState(null);
  const [optionsDropdown, setOptionsDropdown] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [selectedOptionOperator, setSelectedOptionOperator] = useState(null);
  const [showFilterLine, setShowFilterLine] = useState(false);
  const {user} = useSelector((state) => state.user);
   const { workspaceSelected } = useSelector((state) => state.workspace)     
    const currentMember = workspaceSelected?.members?.find(
        (member) => member._id === user.id
    );

    const tableAccessIds = (currentMember?.tableAccess || [])
    const hasAccess = Array.isArray(tableAccessIds) && 
          tableAccessIds.some(accessItem => accessItem.tableId === table.tableId);


    console.log(hasAccess,"hasAccess.length")
    const columnsOptions = (() => {
    const seenTypes = new Set();
    const uniqueByType = table.headers.filter(header => {
      if (header.type === "blank") return false;
      if (seenTypes.has(header.type)) return false;
      seenTypes.add(header.type);
      return true;
    });
    return uniqueByType.map(header => ({ name: header.title, type: header.type }));
  })();

  const categoryIcons = {
    'AdministrationAndLegal': <AdministrationAndLegaldcategoryIcon />,
    'AIAndMachineLearning': <AIAndMachineLearningcategoryIcon />,
    'AnalyticsAndReports': <AnalitycsReportscategoryIcon />,
    'BackupRecovery': <BackupRecoverycategoryIcon />,
    'Communications': <CommunicationcategoryIcon />,
    'contentManagement': <ContentManagementcategoryIcon />,
    'CRM': <CRMcategoryIcon />,
    'DataProcessing': <DataProcessingcategoryIcon />,
    'DevelopmentAndDevops': <DevelopmentDevopscategoryIcon />,
    'Ecommerce': <EcommercecategoryIcon />,
    'ERP': <ERPcategoryIcon />,
    'Files': <FilescategoryIcon />,
    'Fintech': <FintechcategoryIcon />,
    'HR': <HumanResourcecategoryIcon />,
    'Import': <ImportCategoryIcon />,
    'integrationAndSync': <IntegrationSynccategoryIcon />,
    'Logistics': <LogisticscategoryIcon />,
    'MarketingAndSeo': <MarketingcategoryIcon />,
    'Meetings': <MeetingscategoryIcon />,
    'notificationsAndAlerts': <NotificationAlertscategoryIcon />,
    'QualityAssurance': <QualityAssurancecategoryIcon />,
    'SecurityMonitoring': <SecurityMonitoringcategoryIcon />,
    'SocialNetworks': <SocialMediacategoryIcon />,
    'systemMonitoring': <SystemMonitoringcategoryIcon />,
    'workflowAndApproval': <WorkflowApprovalcategoryIcon />,
  }

  const OperatorsOptions = [
    {
      title: t("isEqualTo"),
      description: t("isEqualToValue"),
      icon: "EqualIcon"
    },
    {
      title: t("differentFrom"),
      description: t("differentFromValue"),
      icon: "DifferentToIcon"
    },
    {
      title: t("contains"),
      description: t("containsValue"),
      icon: "ContainIcon"
    },
    {
      title: t("notContains"),
      description: t("notContainsValue"),
      icon: "NotContainIcon"
    },
    {
      title: t("greaterThan"),
      description: t("greaterThanValue"),
      icon: "GreaterThanIcon"
    },
    {
      title: t("lessThan"),
      description: t("lessThanValue"),
      icon: "LessThanIcon"
    },
    {
      title: t("greaterThanOrEqualTo"),
      description: t("greaterThanOrEqualToValue"),
      icon: "GreaterEqualIcon"
    },
    {
      title: t("lessThanOrEqualTo"),
      description: t("lessThanOrEqualToValue"),
      icon: "LessEqualIcon"
    },
    {
      title: t("isTrue"),
      description: t("isTrueValue"),
      icon: "IsTrueIcon"
    },
    {
      title: t("isFalse"),
      description: t("isFalseValue"),
      icon: "IsFalseIcon"
    },
    {
      title: t("isNull"),
      description: t("isNullValue"),
      icon: "IsNullIcon"
    },
    {
      title: t("isNotNull"),
      description: t("isNotNullValue"),
      icon: "IsNotNullIcon"
    }
  ];

  const addContent = async () => {
    await dispatch(
      createTableData({ tableId: table.tableId, data: { tablesSelected: [{
        "name": table.name,
        "id": table.tableId,
        "type": table.type,
        "privacity": table.accessPermitType
      },] } })
    ); await dispatch(refreshTableInfo({ tableId: table.tableId }))

    await dispatch(getTableDataMain())
    await dispatch(getTableDataFiltered({ tableId: table.tableId }))
  }

  const cleanInputs = () => {
    setInputValue("");
    setSelectedOption(null);
    setSelectedOptionOperator(null);
  }

  useEffect(() => {
    if (tagsChanges !== null && tagsChanges === index) {
      const fn = async () => {
        await dispatch(updateTableData({
          tableId: table.tableId, data: {
            tags: tags.length > 0 ? tags : table.tags, selectedTags: selectedTags.length > 0 ? selectedTags : [],
            _id: table._id
          }
        }))
        await dispatch(getTableDataMain())
        setTagsChanges(false)
      }
      fn()
    }
  }, [tagsChanges]);

  const handleRemoveTag = async (index) => {

    const newSelectedTags = table.selectedTags.filter((_, i) => i !== index);

    await dispatch(updateTableData({
      tableId: table.tableId, data: {
        selectedTags: newSelectedTags.length > 0 ? newSelectedTags : [],
        _id: table._id
      }
    }))
    await dispatch(getTableDataMain())


  };


  const handleExportTable = () => {
    dispatch(exportTable(table))
    console.log('exportando', table)
  }

  const handleImportClick = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx,.xls,.csv,.ods';
    input.onchange = async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const data = await handleExcelFile(file);

        let headersArray = [];
        if (data && data.length > 0) {
          const firstObject = data[0];
          const properties = Object.keys(firstObject);
          headersArray = properties.map(prop => ({
            title: prop,
            key: prop,
            label: prop,
            type: "textBox",
            selected: false,
            editing: false
          }));

        }



        const allPromise = Promise.all(data.map(async (item, index) => {
          const stringItem = Object.fromEntries(
            Object.entries(item).map(([key, value]) => [
              key,
              value !== null && value !== undefined ? String(value) : ''
            ])
          );

          const shouldUpdateHeaders = index === 0 ? "update" : false;

          return await dispatch(
            createTableData({
              tableId: table.tableId,
              headers: headersArray,
              data: stringItem,
              type: "blank",
              changeHeaders: shouldUpdateHeaders
            })
          );
        }));

        await allPromise;

        dispatch(refreshTableInfo({ tableId: table.tableId }));
        await dispatch(getTableDataMain())

      } catch (err) {
        console.error('Error processing Excel:', err);
      } finally {
        setFeedBackIsOpen(false);
        setActiveSelectIndex(null);
      }
    };
    input.click();
  }

  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        <div className={styles.mainContent}>
          <div className={styles.flexContainer}>
            <div className={styles.flexContainerHeader}>
              <div className={styles.iconContainer} style={{ backgroundColor: table.color }}>
                {typeIcons[table.type]}
              <div className={styles.categoryIcon}>
              {categoryIcons[table.category]}
                  {(hasAccess || table?.tableShared) && (
                    <div className={styles.absoluteIcon}> 
                        <IconCommunity height="17" width="18px" fill="white"/>
                    </div>
                    )}
              </div>
              </div>

              <div className={styles.infoSection}>
                <div className={styles.tableName}>
                  {table?.name?.trim() === "" ? (
                    <div className={styles.tableNamePlaceholder}>
                      No tiene nombre
                    </div>
                  ) : (
                    <div className={styles.tableNameText}>
                      <p>{table?.name || tableName}</p>
                    </div>
                  )}
                </div>

                <div className={styles.categorySection}>
                  <div className={styles.categoryLabel}>
                    <p>{t(table.type)}</p>
                  </div>
                  <div className={styles.storageSection}>
                    <div className={styles.storageText}>
                      <p style={{ margin: '0px' }}>{table?.tableWeight || '0 B'}</p>
                    </div>
                    <div className={styles.storageText}>
                      <p style={{ margin: '0px' }}>{`${t("variables")} (${table.headers.length} ${table.headers.length > 1 ? t("columns") : t("column")})`}</p>
                    </div>
                    <div className={styles.storageText}>
                      <p style={{ margin: '0px' }}>{`${t("records")} (${rowCount - 1} ${rowCount - 1 > 1 ? t("rows") : t("row")})`}</p>
                    </div>
                    <div className={styles.storageText}>
                      <p style={{ margin: '0px' }}>{`${t("relations")} (${table?.headers?.filter(header => header.type === "formula").length || 0})`}</p>
                    </div>
                  </div>


                </div>


              </div>
            </div>

            <div className={styles.actionSection}>
              <div className={styles.topActions}>
                <div className={styles.authorSection}>
                  <div className={styles.authorInfo}>
                    <div className={styles.privateSection}>
                      <div className={styles.lockIcon}>
                        {table.accessPermitType === "private" ?

                          <TableLockClose />
                          :
                          <TableLockOpen />
                        }
                      </div>
                    </div>
                    <div className={styles.authorName}>
                      <p>{authorName}</p>
                    </div>
                    <div className={styles.starIcon}>
                      <svg fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                        <path
                          d="M6 1.5L6.7151 4.15591C6.80235 4.48 6.846 4.64205 6.9321 4.77453C7.0083 4.89175 7.10825 4.99168 7.2255 5.0679C7.35795 5.154 7.52 5.19765 7.8441 5.2849L10.5 6L7.8441 6.7151C7.52 6.80235 7.35795 6.846 7.2255 6.9321C7.10825 7.0083 7.0083 7.10825 6.9321 7.2255C6.846 7.35795 6.80235 7.52 6.7151 7.8441L6 10.5L5.2849 7.8441C5.19765 7.52 5.154 7.35795 5.0679 7.2255C4.99168 7.10825 4.89175 7.0083 4.77453 6.9321C4.64205 6.846 4.48 6.80235 4.15591 6.7151L1.5 6L4.15591 5.2849C4.48 5.19765 4.64205 5.154 4.77453 5.0679C4.89175 4.99168 4.99168 4.89175 5.0679 4.77453C5.154 4.64205 5.19765 4.48 5.2849 4.15591L6 1.5Z"
                          fill="currentColor"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className={styles.timeInfo}>
                    <p>{table.createdAt ? formatAgoDate({ dateString: table.createdAt, t }) : t("just_now")}</p>
                  </div>
                </div>
                {canCreateTables && (
                  <HelpPopup helpId="2-37">
                    <button className={styles.actionButton} onClick={() => { if (canCreateTables) { setEditTable(index) } }}>
                      <div className={styles.actionButtonBorder} />
                      <div className={styles.editIcon}>
                        <svg fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
                          <path d="M9.62217 1.08333C9.3208 1.08238 9.02224 1.14131 8.74384 1.25671C8.46544 1.3721 8.21274 1.54166 8.00042 1.75554L1.70896 8.04646C1.62826 8.12729 1.57517 8.23156 1.55729 8.34438L1.08983 11.29C1.07636 11.3745 1.0831 11.461 1.1095 11.5424C1.1359 11.6238 1.18121 11.6978 1.24173 11.7583C1.30224 11.8188 1.37623 11.8641 1.45763 11.8905C1.53903 11.9169 1.62553 11.9236 1.71004 11.9102L4.65833 11.4427C4.77115 11.4248 4.87542 11.3717 4.95625 11.291L11.2445 4.99958C11.5653 4.6785 11.7836 4.26949 11.8719 3.82428C11.9603 3.37908 11.9145 2.91768 11.7406 2.49846C11.5666 2.07923 11.2723 1.72102 10.8947 1.46912C10.5171 1.21723 10.0733 1.08297 9.61946 1.08333H9.62217ZM4.31167 10.4L2.275 10.725L2.6 8.68996L7.14458 4.14483L8.85733 5.85758L4.31167 10.4ZM10.4785 4.23367L9.62271 5.09167L7.90833 3.37729L8.76471 2.52146C8.99536 2.3013 9.30196 2.17845 9.62081 2.17845C9.93967 2.17845 10.2463 2.3013 10.4769 2.52146C10.5894 2.63384 10.6787 2.7673 10.7396 2.91419C10.8004 3.06109 10.8318 3.21855 10.8318 3.37756C10.8318 3.53658 10.8004 3.69404 10.7396 3.84093C10.6787 3.98783 10.5894 4.12128 10.4769 4.23367H10.4785Z" fill="black" />
                        </svg>
                      </div>
                    </button>
                  </HelpPopup>
                )}


                <button onClick={() => { setActiveSelectIndex(index === activeSelectIndex ? null : index), setFeedBackIsOpen(true) }} className={styles.moreOptionsButton} >
                  <div className={styles.actionButtonBorder} />
                  <div className={styles.moreOptionsIcon}>
                    <svg fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                      <path
                        d="M7 7.58333C7.32217 7.58333 7.58333 7.32217 7.58333 7C7.58333 6.67783 7.32217 6.41667 7 6.41667C6.67783 6.41667 6.41667 6.67783 6.41667 7C6.41667 7.32217 6.67783 7.58333 7 7.58333Z"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.16667"
                        fill="none"
                      />
                      <path
                        d="M11.0833 7.58333C11.4055 7.58333 11.6667 7.32217 11.6667 7C11.6667 6.67783 11.4055 6.41667 11.0833 6.41667C10.7612 6.41667 10.5 6.67783 10.5 7C10.5 7.32217 10.7612 7.58333 11.0833 7.58333Z"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.16667"
                        fill="none"
                      />
                      <path
                        d="M2.91667 7.58333C3.23883 7.58333 3.5 7.32217 3.5 7C3.5 6.67783 3.23883 6.41667 2.91667 6.41667C2.5945 6.41667 2.33333 6.67783 2.33333 7C2.33333 7.32217 2.5945 7.58333 2.91667 7.58333Z"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.16667"
                        fill="none"
                      />
                    </svg>
                  </div>
                </button>

                {activeSelectIndex === index && (
                  <div className={styles.selectContainer} ref={selectRef}>
                    {canDeleteTables && (
                      <div
                        onClick={() => {
                          if (canDeleteTables) { setShowDeleteTableModal(index), setFeedBackIsOpen(false) }
                        }}>
                        {t("delete")}
                      </div>
                    )}
                    <div
                      onClick={() => {
                        setFeedBackIsOpen(false)
                        handleExportTable()
                      }
                      }>
                      {t("export")}
                    </div>
                    <div
                      onClick={() => {
                        handleImportClick()

                      }
                      }>
                      {t("import")}
                    </div>
                    <div
                      onClick={() => {
                        talkToAi(table._id);
                        setTalkToAIAssetInfo(table);
                        setShowSelectAgent(true);
                      }
                      }>
                      {t("talkToAI")}
                    </div>
                  </div>
                )}
              </div>


            </div>
          </div>
        </div>
        <div className={styles.flexContainer}>
          <div className={styles.leftSide}>
            <button 
            onClick={() => {
              setShowFilterLine(!showFilterLine);
            }} 
            className={`${styles.addTagButton} ${showFilterLine && styles.addTagButtonActive}`}
            
            >
              {t("addFilter")} <AddFilterIcon />
            </button>
            <div className={styles.row} style={{ justifyContent: 'end', gap: '10px' }}>
              <div className={styles.tagsSection}>
                <button onClick={() => {
                  setShowAddTags(index);
                  setWaitingForTags(true)
                }} className={styles.addTagButton}>
                  {t("addTag")} <HeaderTableIcon1 />
                </button>

                <div className={styles.tagsSection}>
                  {table?.selectedTags?.map((tag, index) => (
                    <div key={index} className={styles.tag} style={{ backgroundColor: tag.color + '50' }}>
                      <div className={styles.tagText}>
                        <p style={{ color: tag.color }}>{tag.name}</p>
                      </div>
                      <button style={{ backgroundColor: "transparent" }}
                        className={styles.tagCloseButton}
                        onClick={() => handleRemoveTag(index)}
                      >
                        <div className={styles.tagCloseText}>
                          <p style={{ color: tag.color }}>×</p>
                        </div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className={styles.rightSide}>
            <button 
            onClick={() => addContent()} 
            className={styles.addTagButton} 
            style={{ marginRight: '10px' }}
            data-tooltip="Añadir"
            >
              <AddContentIcon />
            </button>

            {canCreateTables && (
              <HelpPopup helpId="2-26">
                <button className={styles.addRelationButton} onClick={onAddRelation}>
                  <div className={styles.actionButtonBorder} />
                  <div className={styles.addRelationIcon}>
                    <svg fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                      <path
                        d="M5.25 9.91667H4.08333C3.30979 9.91667 2.56792 9.60938 2.02094 9.0624C1.47396 8.51541 1.16667 7.77355 1.16667 7C1.16667 6.22645 1.47396 5.48459 2.02094 4.93761C2.56792 4.39062 3.30979 4.08333 4.08333 4.08333H5.25"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.16667"
                        fill="none"
                      />
                      <path
                        d="M8.75 4.08333H9.91667C10.6902 4.08333 11.4321 4.39062 11.9791 4.93761C12.526 5.48459 12.8333 6.22645 12.8333 7C12.8333 7.77355 12.526 8.51541 11.9791 9.0624C11.4321 9.60938 10.6902 9.91667 9.91667 9.91667H8.75"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.16667"
                        fill="none"
                      />
                      <path
                        d="M4.66667 7H9.33333"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.16667"
                        fill="none"
                      />
                    </svg>
                  </div>
                  <div className={styles.addRelationText}>
                    <p>Añadir relación</p>
                  </div>
                </button>
              </HelpPopup>

            )}
            {canCreateTables && (
              <button onClick={() => processTableSelection(
                table,
                dispatch,
                processTableSelectionProps.setShowPopupNewContact,
                processTableSelectionProps.setShowPopup,
                processTableSelectionProps.setActiveTable,
                processTableSelectionProps.setShowNewContact,
                processTableSelectionProps.setShowNewAsset,
                processTableSelectionProps.setShowNewBill,
                processTableSelectionProps.createData)
              } className={styles.addRecordButton} >
                <div className={styles.addRecordIcon}>
                  <svg fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                    <path
                      d="M2.91667 7H11.0833"
                      stroke="white"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.16667"
                      fill="none"
                    />
                    <path
                      d="M7 2.91667V11.0833"
                      stroke="white"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.16667"
                      fill="none"
                    />
                  </svg>
                </div>
                <div className={styles.addRecordText}>
                  <p> {`${t("new")} ${table.type !== "blank" ? t(table.type) : t("element")} `}</p>
                </div>
              </button>
            )}
          </div>
        </div>
        <div className={`${styles.expandableContainer} ${showFilterLine ? styles.show : ''}`}>
          <CustomDropdown
            height="25px"
            options={columnsOptions}
            selectedOption={selectedOption}
            setSelectedOption={(options) => {
              setSelectedOption(options)
            }}
            father={"columns"}
            placeholder={"Seleccionar columna"}        
            generalStyleFilterSort={{
              background: "#f3f3f5",
              minWidth: "200px",
              width: "200px",
              maxWidth: "200px",
              color: "var(--black)",
            }}
            customStylesOptions={{
              background: "white",
              height: "150px",
              overflowY: "scroll",
              scrollbarWidth: "none",
            }}
            arrowSizeCustom={12}
            setFeedBackIsOpen={setFeedBackIsOpen}
            customSelectedOption={{
              fontSize: "13px",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
            customdropdownContainerStyles={{
              width: "200px",
              flex: "none",
            }}
            stateStripe={false} />

          <CustomDropdown
            height="25px"
            options={OperatorsOptions}
            selectedOption={selectedOptionOperator}
            customSelectedOption={{
              fontSize: "13px",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
            setSelectedOption={(options) => {
              setSelectedOptionOperator(options)
            }}
            father={"operators"}
            placeholder={t("advancedFilter")}
            generalStyleFilterSort={{
              background: "#f3f3f5",
              minWidth: "200px",
              width: "200px",
              maxWidth: "200px",
              color: "var(--black)",
            }}
            customStylesOptions={{
              background: "white",
              height: "150px",
              overflowY: "scroll",
              scrollbarWidth: "none",
            }}
            customdropdownContainerStyles={{
              width: "200px",
              flex: "none",
            }}
            arrowSizeCustom={12}
            setFeedBackIsOpen={setFeedBackIsOpen}
            stateStripe={false} />

          <input value={inputValue} type="text" placeholder="  # Valor" onChange={(e) => setInputValue(e.target.value)} className={styles.inputValue} />


          {inputValue && selectedOption && selectedOptionOperator && (
            <div className={styles.inputValueContainer}>
              <p> {`${t("selectedVariable")} ${t(selectedOption.type)} ${t("filterSelected")} ${selectedOptionOperator.title} ${t("valueSelected")} ${inputValue}`}</p>
              <button onClick={() => cleanInputs()} className={styles.closeButton}> x </button>
            </div>
          )}


        </div>
      </div>
    </div>
  );
}