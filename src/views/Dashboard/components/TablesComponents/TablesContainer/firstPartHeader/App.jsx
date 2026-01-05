import styles from './App.module.css';
import DatabaseTableCard from './components/DatabaseTableCard';

export default function App({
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
  setShowAddRelationModal,
  setShowCreateParameterFromPopup,
  setCurrentTableId,
  setInitialParameterType,
  rowCount,
  userName,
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
  const handleEdit = () => {
    console.log('Editar tabla');
  };

  const handleAddRelation = () => {
    setShowCreateParameterFromPopup(true)
    setCurrentTableId(table.tableId)
    setInitialParameterType("formula")
  };

  const handleAddRecord = () => {
    console.log('Añadir registro');
  };

  const handleMoreOptions = () => {
    console.log('Más opciones');
  };

  const handleRemoveTag = (index) => {
    console.log('Remover etiqueta:', index);
  };

  const handleAddTag = () => {
    console.log('Añadir nueva etiqueta');
  };

  return (
    <div className={styles.container}>
        <DatabaseTableCard
          tableName="Nombre de la Tabla"
          category="Público"
          isPrivate={true}
          storageSize="1 GB"
          authorName={userName}
          timeAgo="Hace un año"
          onEdit={handleEdit}
          onAddRelation={handleAddRelation}
          onAddRecord={handleAddRecord}
          onMoreOptions={handleMoreOptions}
          onRemoveTag={handleRemoveTag}
          onAddTag={handleAddTag}
          table={table}
          processTableSelection={processTableSelection}
          processTableSelectionProps={processTableSelectionProps}
          dispatch={dispatch}
          activeSelectIndex={activeSelectIndex}
          setActiveSelectIndex={setActiveSelectIndex}
          index={index}
          deleteTableAndUpdateView={deleteTableAndUpdateView}
          deleteTableAndUpdateViewProps={deleteTableAndUpdateViewProps}
          selectRef={selectRef}
          t={t}
          setShowDeleteTableModal={setShowDeleteTableModal}
          setEditTable={setEditTable}
          rowCount={rowCount}
          selectedTags={selectedTags}
          setSelectedTags={setSelectedTags}
          tags={tags}
          setTags={setTags}
          setShowAddTags={setShowAddTags}
          tagsChanges={tagsChanges}
          setTagsChanges={setTagsChanges}
          setWaitingForTags={setWaitingForTags}
          setFeedBackIsOpen={setFeedBackIsOpen}
          typeIcons={typeIcons}
          talkToAi={talkToAi}
          setShowSelectAgent={setShowSelectAgent}
          talkToAIAssetInfo={talkToAIAssetInfo}
          setTalkToAIAssetInfo={setTalkToAIAssetInfo}
        />
    </div>
  );
}