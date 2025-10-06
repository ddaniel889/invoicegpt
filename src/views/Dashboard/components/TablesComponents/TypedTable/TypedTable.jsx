import { useState, useRef, useCallback, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import emptyImage from "../../../assets/ImageEmpty.svg"; 
import DynamicTable from "../../DynamicTable/DynamicTable";
import ExcelDropZone from "./ExcelDropZone";
import ExcelProcessor from "./ExcelProcessor";
import TableSkeleton from "./TableSkeleton2";
import { basicSkeletonConfig, advancedSkeletonConfig, financialSkeletonConfig, modernSkeletonConfig, mixedTablesSkeletonConfig } from "./skeletonConfigs";
import { extractFormulaData, processFormula, mergeFormulaResults } from "../../../../../actions/formulas";
import { useDispatch, useSelector } from "react-redux";
import { getTableDataById ,getTableDataFiltered} from "../../../../../actions/user";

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
  onExcelDataImported = null,
  setShowCreateParameterFromPopup,
  setCurrentTableId,
  setInitialParameterType,
  setCurrentParameter,
  options,
  id,
  tableDataMain,
  searchResult
}) {
  const tableidMap = table.tableId ? table.tableId : table._id
  const { t } = useTranslation(["Contacts", "Assets"]);
  const location  = useLocation();
  const { tableDataMapWithoutMain,globalSearch } = useSelector((state) => state.user);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessingExcel, setIsProcessingExcel] = useState(false);
  const [excelFile, setExcelFile] = useState(null);
  const [excelData, setExcelData] = useState(null);
  const [formulaResults, setFormulaResults] = useState(null);
  const [processedData, setProcessedData] = useState(null);
  const [newData, setNewData] = useState([]);
  const dragCounterRef = useRef(0);
  const dropZoneRef = useRef(null);
  const [tableHeaders, setTableHeaders] = useState([]);
const dispatch = useDispatch();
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

  useEffect(() => {
    // if(tableDataMapWithoutMain?.[table.tableId]?.length  !== newData?.length) {
      if(globalSearch && globalSearch.length > 0 && id === table.tableId) return
      setNewData(tableDataMapWithoutMain[table.tableId])
  // }
  }, [tableDataMapWithoutMain])

  useEffect(() => {

    if(globalSearch && globalSearch.length > 0 && id === table.tableId) {

      const fn = async () => {
        const res = await dispatch(getTableDataFiltered({ tableId: table?.tableId, search: globalSearch, father: "navbarAdmin" }))
      // const res = await dispatch(getTableDataById({ tableId: table?.tableId, rowId: table?._id, search: globalSearch }))
        setNewData(res.payload.data)
      }
      fn()
    } else {
      dispatch(getTableDataFiltered({ tableId: table?.tableId }))
      setNewData(tableDataMapWithoutMain[table.tableId])
    }
  }, [globalSearch])

  // Función para procesar las fórmulas
  const processFormulas = useCallback(async () => {
    try {
      // Extraer datos de fórmulas de las columnas
      const formulaData = extractFormulaData(table.headers, newData)
      
      // Solo procesar si hay fórmulas
      if (formulaData.length > 0) {
        console.log('🔍 Procesando fórmulas para tabla:', table.tableId);
        console.log('Fórmulas encontradas:', formulaData);
        
        const results = await dispatch(processFormula({formulaData: formulaData}));
        setFormulaResults(results.payload);
        
        // Emparejar resultados con datos originales
        console.log('results', results)
        console.log('newData', newData)
        const mergedData = mergeFormulaResults(newData, results?.payload);
        setProcessedData(mergedData);
        
        console.log('✅ Fórmulas procesadas exitosamente:', results);
        console.log('📊 Datos emparejados:', mergedData);
      } else {
        console.log('ℹ️ No se encontraron columnas de tipo "formula" en esta tabla');
        setProcessedData(newData);
      }
    } catch (error) {
      console.error('❌ Error procesando fórmulas:', error);
      setProcessedData(newData);
    }
  }, [table.headers, newData, table.tableId, dispatch]);

  // Ejecutar procesamiento de fórmulas cuando cambien los datos o las columnas
  useEffect(() => {
    if (table.headers && newData && newData.length > 0) {
      processFormulas();
    }
  }, []);

  useEffect(() => {
    setNewData(tableDataMapWithoutMain[table.tableId])
    setTableHeaders(table.headers)
  }, [table])

  useEffect(() => {
    if(searchResult && searchResult.tableId === table.tableId) {
      setNewData(searchResult.data || [])
    }
  }, [searchResult])


  
  const commonProps = {
    columns: tableHeaders || table.headers,
    ref: dynamicTableRef,
    data: processedData || newData  || [],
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
    tableType: table.type,
    formulaResults: formulaResults // Agregar resultados de fórmulas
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
  return renderRow && tableDataMap[tableidMap] && commonProps.data?.length > 0 ? (
    <DynamicTable father={"tables"}
      {...commonProps}
      renderRow={renderRow}
      feedBackIsOpen={feedBackIsOpen}
      setShowCreateParameterFromPopup={setShowCreateParameterFromPopup}
      setCurrentTableId={setCurrentTableId}
      setInitialParameterType={setInitialParameterType}
      setCurrentParameter={setCurrentParameter}
      options={options}
    />
  ) : (
    <div 
      ref={dropZoneRef}
      className={styles.tableContainer}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      style={{ position: 'relative', height: '100%' }}
    >
      <div className={styles.defaultMessage}> 
        <span style={{fontWeight:"500"}}>{t("NoItemsAssociatedWithThisTableWereFound")}</span>
        <span>{t("AllYouritemsRelatedToThisTableWillBeListedHere")}</span>
      </div>

      <ExcelDropZone
        isVisible={isDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        isProcessing={isProcessingExcel}
        t={t}
      />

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