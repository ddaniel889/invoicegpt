import { useTranslation } from "react-i18next";
import emptyImage from "../../../assets/ImageEmpty.svg"; 
import DynamicTable from "../../DynamicTable/DynamicTable";
import TableSkeleton from "./TableSkeleton";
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
  onSkeletonFormulaApply = null
}) {
  const { t } = useTranslation(["Contacts", "Assets"]);
  
  // Common props for all DynamicTable instances
  const commonProps = {
    columns: table.headers,
    ref: dynamicTableRef,
    data: tableDataMap[table._id] || [],
    selectedIds: contactSelected?.[table._id],
    onSelectAll: selectAllContacts,
    onSelect: toggleSelection,
    setOrderedTable: setOrderedTable,
    fatherOrder: `${table._id}`,
    orderedColumnsInitial: table.headers,
    setWidthColumn: setWidthColumn,
    fatherWidth: `${table._id}`,
    tables: true,
    recient: recient,
    tableId: table._id,
    tableType: table.type
  };

  // Render row functions by table type
  const renderRowMap = {
    contacts: contactRenderRow,
    assets: assetRenderRow,
    docs: documentRenderRow,
    skeleton: true // Indicador para mostrar skeleton
  };

  const renderRow = renderRowMap[table.type];

  // Si renderRow es true y el tipo es skeleton, mostrar el skeleton
  // if (renderRow && table.type === 'skeleton') {
  if (!renderRow) {
    const config = skeletonConfig || mixedTablesSkeletonConfig;
    return (
      <TableSkeleton
        skeletonConfig={config}
        onCellClick={onSkeletonCellClick}
        onFormulaApply={onSkeletonFormulaApply}
        isAnimating={true}
      />
    );
  }

  return renderRow ? (
    <DynamicTable
      {...commonProps}
      renderRow={renderRow}
    />
  ) : (
    <div>
      <img src={emptyImage} alt="Sin datos" />
      <p>{t("noDataAvailable")}</p>
    </div>
  );
};