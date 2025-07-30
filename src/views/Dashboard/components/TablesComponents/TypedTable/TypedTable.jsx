import { useTranslation } from "react-i18next";
import emptyImage from "../../../assets/ImageEmpty.svg"; 
import DynamicTable from "../../DynamicTable/DynamicTable";
export default function TypedTable ({ table, tableDataMap, contactSelected, dynamicTableRef, contactRenderRow, assetRenderRow, documentRenderRow, selectAllContacts, toggleSelection, setOrderedTable, setWidthColumn, recient}) {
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
    docs: documentRenderRow
  };

  const renderRow = renderRowMap[table.type];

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