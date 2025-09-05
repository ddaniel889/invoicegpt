import { useTranslation } from "react-i18next";
import { useState, useRef, useCallback } from "react";
import emptyImage from "../../../assets/ImageEmpty.svg"; 
import DynamicTable from "../../DynamicTable/DynamicTable";
import TableSkeleton from "./TableSkeleton2";
import ExcelDropZone from "./ExcelDropZone";
import ExcelProcessor from "./ExcelProcessor";
import { basicSkeletonConfig, advancedSkeletonConfig, financialSkeletonConfig, modernSkeletonConfig, mixedTablesSkeletonConfig } from "./skeletonConfigs";
export default function TypedTable ({ 
  table, 
  tableDataMap, 
  contactSelected, 
  dynamicTableRef, 
  contactRenderRow, 
  assetRenderRow, 
  documentRenderRow, 
  selectAllContacts, 
  toggleSelection, 
  setOrderedTable, 
  setWidthColumn, 
  recient,
  skeletonConfig = null,
  onSkeletonCellClick = null,
  onSkeletonFormulaApply = null,
  styles,
  tablesFiltered,
  index,
  feedBackIsOpen,
  onExcelDataImported = null
}) {
  const { t } = useTranslation(["Contacts", "Assets"]);
  
  // Estados para drag and drop de Excel
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessingExcel, setIsProcessingExcel] = useState(false);
  const [excelFile, setExcelFile] = useState(null);
  const [excelData, setExcelData] = useState(null);
  const dragCounterRef = useRef(0);
  const dropZoneRef = useRef(null);


  // Manejadores de drag and drop
  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounterRef.current++;
    
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      const item = e.dataTransfer.items[0];
      if (item.kind === 'file' && item.type.includes('sheet')) {
        setIsDragOver(true);
      }
    }
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounterRef.current--;
    
    if (dragCounterRef.current === 0) {
      setIsDragOver(false);
    }
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounterRef.current = 0;
    setIsDragOver(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      const fileExtension = file.name.split('.').pop().toLowerCase();
      
      if (fileExtension === 'xlsx' || fileExtension === 'xls' || fileExtension === 'ods') {
        setExcelFile(file);
        setIsProcessingExcel(true);
      }
    }
  }, []);

  const handleExcelDataProcessed = useCallback((data) => {
    setExcelData(data);
    setIsProcessingExcel(false);
    onExcelDataImported && onExcelDataImported(data, table.tableId);
  }, [onExcelDataImported, table.tableId]);

  const handleExcelError = useCallback((error) => {
    console.error('Excel processing error:', error);
    setIsProcessingExcel(false);
    setExcelFile(null);
  }, []);

  const handleExcelCancel = useCallback(() => {
    setIsProcessingExcel(false);
    setExcelFile(null);
    setExcelData(null);
  }, []);

  let newData = tableDataMap[table.tableId]
  newData = newData.filter(tab => !(tab?.hasOwnProperty("main")) );

  
  const commonProps = {
    columns: table.headers,
    ref: dynamicTableRef,
    data: [...newData] || [],
    selectedIds: contactSelected?.[table?.tableId],
    onSelectAll: selectAllContacts,
    onSelect: toggleSelection,
    setOrderedTable: setOrderedTable,
    fatherOrder: `${table.tableId}`,
    orderedColumnsInitial: table.headers,
    setWidthColumn: setWidthColumn,
    fatherWidth: `${table.tableId}`,
    tables: true,
    recient: recient,
    tableId: table.tableId,
    tableType: table.type
  };

  const renderRowMap = {
    contacts: contactRenderRow,
    assets: assetRenderRow,
    docs: documentRenderRow,
    blank: assetRenderRow,
    skeleton: true
  };

  const renderRow = renderRowMap[table.type];


  const config = skeletonConfig || mixedTablesSkeletonConfig;
  if (!renderRow) {
    return (
      <div className={styles.defaultMessage}> <span style={{fontWeight:"500"}}>{t("NoItemsAssociatedWithThisTableWereFound")}</span>
      <span>{t("AllYouritemsRelatedToThisTableWillBeListedHere")}</span>
       </div>
    );
  }

  return renderRow && tableDataMap[table.tableId] && newData.length > 0 ? (
    <DynamicTable father={"tables"}
      {...commonProps}
      renderRow={renderRow}
      feedBackIsOpen={feedBackIsOpen}
    />
  ) : (
    <div 
      ref={dropZoneRef}
      className={styles.tableContainer}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      style={{ position: 'relative' }}
    >
      <div className={styles.defaultMessage}> 
        <span style={{fontWeight:"500"}}>{t("NoItemsAssociatedWithThisTableWereFound")}</span>
        <span>{t("AllYouritemsRelatedToThisTableWillBeListedHere")}</span>
      </div>

      {/* Excel Drop Zone */}
      <ExcelDropZone
        isVisible={isDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        isProcessing={isProcessingExcel}
        t={t}
      />

      {/* Excel Processor */}
      {excelFile && (
        <ExcelProcessor
          file={excelFile}
          onDataProcessed={handleExcelDataProcessed}
          onError={handleExcelError}
          onCancel={handleExcelCancel}
          tableHeaders={table.headers}
          t={t}
          tableId={table.tableId}
        />
      )}
    </div>
  );
};