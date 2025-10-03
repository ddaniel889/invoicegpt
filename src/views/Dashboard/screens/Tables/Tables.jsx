import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { shallowEqual, useSelector } from "react-redux";
import styles from "./Tables.module.css";
import { TableStatsComponent } from "../../components/TablesComponents/TableStatsComponent/TableStatsComponent";
import CreateParameterPopup from "../../components/CreateParameterPopup/CreateParameterPopup";
import DeleteChatAgents from "../../components/DeleteChatAgents/DeleteChatAgents";
import DontHavePermissions from "../../components/DontHavePermissions/DontHavePermissions";
import NewAsset from "../../components/NewAsset/NewAsset";
import NewBIll from "../../components/NewBIll/NewBIll";
import NewContact from "../../components/NewContact/NewContact";
import SelectAgentModal from "../ChatView/SelectAgentModal/SelectAgentModal";
import TablesContainer from "../../components/TablesComponents/TablesContainer/TablesContainer";
import { usePermissions } from "../../../../utils/usePermissions";
import useTables from "../../../../hooks/useTables";
import {ReactComponent as FacturaGPT} from "../../assets/facturaGPTBlackIcon.svg";
import BeforeApprovingPopup from "../../components/BeforeApprovingPopup/BeforeApprovingPopup.jsx";
import ModalStatesDoc from "../../components/modalStatesDoc/ModalStatesDoc.jsx";
import NewTag from "../../components/NewTag/NewTag.jsx";
import SendEmailModal from "../../components/SendEmailModal/SendEmailModal.jsx";

import {
  setCurrentTableNew,
} from "../../../../slices/userSlices";
import { getTableDataMain, getVariable } from "../../../../actions/user";




const Tables = () => {
  const { id } = useParams();

  const {
    options,
    headersTable,
    headersByType,
    typeIcons,

    fetchTableData,
    getAllTables,
    toggleEditTable,
    handleTableTypedUpdate,
    processTableSelection,
    deleteTableAndUpdateView,
    createData,
    recient,
    handleSaveName,
    selectAllContacts,
    selectContact,
    handleActions,
    contactRenderRow,
    assetRenderRow,
    documentRenderRow,
    toggleSelection,
    setOrderedTable,
    setWidthColumn,
    handleClick,
    handleDoubleClick,
    saveParameter,
    getTableWithFilter,
    handleChangeColor,
    fnTableView,
    searchTerm,
    setSearchTerm,
    limit,
    setLimit,
    page,
    setPage,
    selectedOption,
    setSelectedOption,
    selectedRowIndex,
    setSelectedRowIndex,
    contactSelected,
    colorSelectedOptions,
    editedTableName,
    setEditedTableName,
    editingTableId,
    setEditingTableId,
    activeTable,
    setActiveTable,
    dynamicTableRef,
    activeSelectIndex,
    setActiveSelectIndex,
    showNewContact,
    setShowNewContact,
    newAsset,
    setShowNewAsset,
    showAddTags,
    setShowAddTags,
    selectedTags,
    setSelectedTags,
    tags,
    setTags,
    showNewBill,
    setShowNewBill,
    currentTableId,
    setCurrentTableId,
    currentTableType,
    setCurrentTableType,
    showPopupNewContact,
    setShowPopupNewContact,
    showPopup,
    setShowPopup,
    showPopupNewAsset,
    setShowPopupNewAsset,
    showPopupNewTransaction,
    setShowPopupNewTransaction,
    docSelected,
    setDocSelected,
    location,
    searchInputRef,
    isChecked,
    setIsChecked,
    isChecked2,
    setIsChecked2,
    createNewTable,
    stats,
    setStats,
    selectedAgent,
    setSelectedAgent,
    showCreateParameterFromPopup,
    setShowCreateParameterFromPopup,
    showSelectAgent,
    setShowSelectAgent,
    optionsDropdown,
    tableSelectedColor,
    setTableSelectedColor,
    selectRef,
    longPressTriggeredRef,
    timerRef,
    inputRefs,
    tables,
    tableDataMap,
    tablesSidebar,
    totalPaginationTables,
    currentTableNew,
    navigate,
    t,
    dispatch,
    tableView,
    allTransactionsInfo,
    setAllTransactionsInfo,
    allAssetsInfo,
    setAllAssetsInfo,
    selectedIds,
    setSelectedIds,
    contactFn,
    talkToAIAssetInfo,
    setTalkToAIAssetInfo,
    talkToAi,
    setState,
    handleTableAccessPermitTypeUpdate,
    handleUpdateTable,
    createAssetVariables,
    deleteParameterDB,
    showDeleteTableModalParameter,
    setShowDeleteTableModalParameter,
    currentParameter,
    setCurrentParameter,
    updateParameter,
    reloadVariable,
    setReloadVariable,
    createTypeOfAssetVariables,
    typeOfAsset,
    feedBackIsOpen,
    setFeedBackIsOpen,
    isLoadingTables,
    showBeforeApproveDocumentInTable,
    setShowBeforeApproveDocumentInTable,
    showHistoryStatesNewBill,
    setShowHistoryStatesNewBill,
    showSecurityModal,
    setShowSecurityModal,
    disabledInfoBillInTable,
    setDisabledInfoBillInTable,
    handleFinalState,
    handleSetDefaultState,
    handleEditCutomDropdownOptionState,
    handleAddState,
    handleDeleteState,
    tableHeaders,
    renderRowHistoryStatesNewBill,
    icons,
    optionsName,
    setSelectedOptionState,
    selectedOptionState,
    stateOptions,
    selectedColor,
    setSelectedColor,
    infoBillInTable,
    setInfoBillInTable,
    showAddTagsInTable,
    setShowAddTagsInTable,
    selectedTagsInTable,
    setSelectedTagsInTable,
    tagsInTable,
    setTagsInTable,
    showSendEmailModalInTable,
    setShowSendEmailModalInTable,
    isAnimating,
    setIsAnimating,
    showSelectAgentInTable,
    setShowSelectAgentInTable,
    selectedAgentInTable,
    setSelectedAgentInTable,
    talkToAIAssetInfoInTable,
    setTalkToAIAssetInfoInTable,
    showDeleteBillInTable,
    setShowDeleteBillInTable,
    handleDeleteBillInTable,
    tableDataMain,
  } = useTables({ id, styles });

  const { currentUserWorkspaceInfo } = useSelector((state) => ({currentUserWorkspaceInfo: state.workspace.currentUserWorkspaceInfo,}),shallowEqual);


  const { workspaceSelected } = useSelector((state) => state.workspace);
  const { user } = useSelector((state) => state.user);

  useEffect(() => {
    if (tableView === undefined || tableView.length === 0) {
      const fn = async () => {
     const response = await dispatch(getVariable({ type: 'tableView' }))
      if (response?.payload?.data === undefined || response?.payload?.data?.length === 0) {
        createAssetVariables()
      }
      }
      fn()
    }
  }, [])

  useEffect(() => {
    if (tableDataMain === undefined || tableDataMain.length === 0) {
   dispatch(getTableDataMain())
    }
  }, [])

  useEffect(() => {
    if (typeOfAsset?.length == 0 || !(typeOfAsset)) createTypeOfAssetVariables()
  }, [typeOfAsset])


  useEffect(() => {
    getAllTables();
  }, [id, workspaceSelected]);

  const { canCreateTables, canDeleteTables } = usePermissions();


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setActiveSelectIndex(null);
        setFeedBackIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!selectedRowIndex) return;

    const onWheel = (e) => {
      setSelectedRowIndex(null);

      if (dynamicTableRef.current) {
        dynamicTableRef.current.scrollBy({
          top: e.deltaY,
          behavior: "auto",
        });
      }
    };

    document.addEventListener("wheel", onWheel, {
      passive: true,
      capture: true,
    });
    return () =>
      document.removeEventListener("wheel", onWheel, {
        capture: true,
      });
  }, [selectedRowIndex]);

  // Este useEffect se removió porque el SelectAgentModal ya maneja la navegación
  // useEffect(() => {
  //   if (selectedAgent?._id) {
  //     navigate(`/admin/chat/${selectedAgent._id}`, {
  //       state: {
  //         rowId:
  //           "Necesito más información sobre el asset @" + talkToAIAssetInfo._id,
  //         selectedAgentState: selectedAgent,
  //       },
  //     });
  //   }
  // }, [selectedAgent._id]);

  useEffect(() => {
    return () => {
      dispatch(setCurrentTableNew([]));
    };
  }, []);

  useEffect(() => {
    if (!tableView || tableView.length === 0) fnTableView();
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);


  const [tablesFiltered, setTablesFiltered] = useState(tables);
  const [initialParameterType, setInitialParameterType] = useState(null);
  const tablesContainerRef = useRef(null);
  useEffect(() => {
    setTablesFiltered(tables);
  }, [tables]);

  const { shouldShowTables } = usePermissions();
const hasTableAccess = currentUserWorkspaceInfo?.tableAccess?.includes(id);

if (!hasTableAccess && !shouldShowTables) {
  return (
    <DontHavePermissions 
      text={t("noTablesPermissions")} 
      description={t("contactAdminForAccess")} 
    />
  );
}

  return (
    <div
      className={`${styles.mainContainer} ${showPopupNewTransaction ? styles.sectionTableMoreBill : showPopup ? styles.sectionTableMore : ""}`}
    >
      <div className={`${styles.tablesContainer}`} id="tablesContainer" ref={tablesContainerRef}>
        {!id && (
          <div className={styles.headerInfoAccount} >
            <TableStatsComponent
              stats={stats}
              styles={styles}
              typeIcons={typeIcons}
              tables={tables}
              setTablesFiltered={setTablesFiltered}
              createNewTable={createNewTable}
            />
          </div>
        )}



        <div className={styles.tablesContent}>
          {isLoadingTables && (
            <div className={styles.loadingMessage}>
                    <FacturaGPT />
                <div className={styles.hiddenMobile}>
                Factura
                <strong> GPT</strong>
                </div>
            </div>
          )}
          {tables.length == 0 && !isLoadingTables && <div className={styles.defaultMessage}> <span style={{ fontWeight: "500" }}>{t("NoItemsAssociatedWithThisTableWereFound")}</span>
            <span>{t("AllYouritemsRelatedToThisTableWillBeListedHere")}</span>
          </div>}
          {!isLoadingTables && <TablesContainer
            tablesFiltered={tablesFiltered}
            tables={tables}
            styles={styles}
            dispatch={dispatch}
            optionsDropdown={optionsDropdown}
            optionSelected={colorSelectedOptions}
            handleChangeColor={handleChangeColor}
            tableSelectedColor={tableSelectedColor}
            setTableSelectedColor={setTableSelectedColor}
            inputRefs={inputRefs}
            handleTableAccessPermitTypeUpdate={handleTableAccessPermitTypeUpdate}
            handleUpdateTable={handleUpdateTable}
            toggleEditTable={toggleEditTable}
            id={id}
            toggleEditTableProps={{
              editingTableId,
              setEditingTableId,
              handleSaveName,
              setEditedTableName,
              inputRefs
            }}



            handleTableTypedUpdate={handleTableTypedUpdate}
            handleTableTypedUpdateProps={{
              headersByType,
              headersTable,
              getAllTables
            }}

            processTableSelection={processTableSelection}
            processTableSelectionProps={{
              setShowPopupNewContact,
              setShowPopup,
              setActiveTable,
              setShowNewContact,
              setShowNewAsset,
              setShowNewBill,
              createData
            }}


            deleteTableAndUpdateView={deleteTableAndUpdateView}
            deleteTableAndUpdateViewProps={{
              tableView,
              setActiveSelectIndex,
              id,
              navigate
            }}


            isChecked2={isChecked2}
            isChecked={isChecked}
            setIsChecked={setIsChecked}
            setIsChecked2={setIsChecked2}
            activeSelectIndex={activeSelectIndex}
            setActiveSelectIndex={setActiveSelectIndex}
            setActiveTable={setActiveTable}
            typeIcons={typeIcons}
            handleSaveName={handleSaveName}
            editedTableName={editedTableName}
            setEditedTableName={setEditedTableName}
            setWidthColumn={setWidthColumn}
            setOrderedTable={setOrderedTable}
            selectRef={selectRef}
            t={t}

            typedTableProps={{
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
            }}
            options={options}
            getTableWithFilter={getTableWithFilter}
            setShowCreateParameterFromPopup={setShowCreateParameterFromPopup}
            setCurrentTableId={setCurrentTableId}
            setInitialParameterType={setInitialParameterType}
            tableDataMap={tableDataMap}
            tablesSidebar={tablesSidebar}
            feedBackIsOpen={feedBackIsOpen}
            setFeedBackIsOpen={setFeedBackIsOpen}
            tableDataMain={tableDataMain}
            tablesContainerRef={tablesContainerRef}
            setCurrentParameter={setCurrentParameter}
            talkToAi={talkToAi}
            setShowSelectAgent={setShowSelectAgent}
            talkToAIAssetInfo={talkToAIAssetInfo}
            setTalkToAIAssetInfo={setTalkToAIAssetInfo}
          />}


        </div>


        {showNewContact && (
          <>
            <NewContact
              setShowNewContact={setShowNewContact}
              newContactProp={true}
              isGlobalTables={true}
              createData={createData}
              tableType={activeTable.type}
              tableId={activeTable.tableId}
              headers={activeTable.headers}
              canCreateTables={canCreateTables}
              canDeleteTables={canDeleteTables}
            />
          </>
        )}
        {newAsset && (
          <NewAsset
            setShowNewClient={setShowNewAsset}
            setShowAddTags={setShowAddTags}
            setSelectedTags={setSelectedTags}
            selectedTags={selectedTags}
            setTags={setTags}
            tags={tags}
            creatingBill={false}
            setShowNewAsset={setShowNewAsset}
            setShowNewContact={setShowNewContact}
            showNewContact={showNewContact}
            showAddTags={showAddTags}
            isGlobalTables={true}
            createData={createData}
            tableType={activeTable.type}
            tableId={activeTable.tableId}
            headers={activeTable.headers}
            fn={() => { }}
            canCreateTables={canCreateTables}
            canDeleteTables={canDeleteTables}
          />
        )}
        {showNewBill && (
          <NewBIll
            setShowNewBill={setShowNewBill}
            getDocuments={() => { }}
            isGlobalTables={true}
            createData={createData}
            tableType={activeTable.type}
            tableId={activeTable.tableId}
            headers={activeTable.headers}
            canCreateTables={canCreateTables}
            canDeleteTables={canDeleteTables}
          />
        )}

      </div>

      <div style={{ position: "relative", }}>
        <div
          className={`${styles.popupContainer} ${showPopupNewContact ? styles.popupContainerVisible : ""}`}
          style={{ height: "100vh", width: "300px" }}
        >
          <NewContact
            type="popup"
            typeContainer="popup"
            customStyleOverlay={{ width: "100%", height: "100%" }}
            customStyleNewContactContainer={{
              position: "relative",
              height: "100%",
            }}
            customStylePopupNewContaier={{
              flexDirection: "column",
              alignItems: "center",
            }}
            customStyleContactinfo={{
              flexDirection: "column",
              alignItems: "center",
            }}
            customStyleColumnRightContactInfo={{ alignItems: "center" }}
            customStyleModalTemplate={{ height: "100%" }}
            customStyleModalTemplateHeader={{ padding: "2px 5px 0px" }}
            customStyleLeftSide={{
              maxWidth: "96%",
              height: "min-content",
              width: "96%",
              padding: "0px 10px",
            }}
            customStyleContentContainer={{
              padding: "0px",
              height: "99%",
              marginTop: "-15px",
              pointerEvents: "none",
            }}
            customStyleButtonContainer={{ width: "100%" }}
            customStyleButtonHeader={{ width: "100%", margin: "10px" }}
            customStyleColumnDirection={{ flexDirection: "column" }}
            customStyleNavigationPopupsContainer={{
              overflow: "visible",
              height: "100%",
            }}
            customStyleSectionContact={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "start",
              alignItems: "start",
            }}
            fnContact={contactFn}
            setShowNewContact={(boolean) => {
              setShowPopup(boolean);
              setShowPopupNewContact(boolean);
            }}
            setShowPopupNewContact={(boolean) => {
              setShowPopup(boolean);
              setShowPopupNewContact(boolean);
            }}
            setShowCreateParameterFromPopup={setShowCreateParameterFromPopup}
            tableId={currentTableId}
            tableType={currentTableType}
            canCreateTables={canCreateTables}
            canDeleteTables={canDeleteTables}
            setCurrentParameter={setCurrentParameter}
            reloadVariable={reloadVariable}
            setReloadVariable={setReloadVariable}
          />
        </div>

        <div
          className={`${styles.popupContainer} ${showPopupNewAsset ? styles.popupContainerVisible : ""}`}
          style={{ height: "100vh", width: "300px" }}
        >
          <NewAsset
            typeContainer="popup"
            customStyleOverlay={{ width: "100%", height: "100%" }}
            customStyleNewContactContainer={{
              position: "relative",
              height: "100%",
              width: "100%",
            }}
            customStylePopupNewContaier={{
              flexDirection: "column",
              alignItems: "center",
            }}
            customStyleContactinfo={{
              flexDirection: "column",
              alignItems: "center",
            }}
            customStyleColumnRightContactInfo={{ alignItems: "center" }}
            customStyleModalTemplate={{ height: "100%" }}
            customStyleModalTemplateHeader={{ padding: "2px 5px 0px", width: "291px", marginLeft: "1px" }}
            customStyleLeftSide={{ maxWidth: "96%", height: "min-content" }}
            customStyleContentContainer={{
              padding: "0px",
              height: "99%",
              marginTop: "-15px",
              pointerEvents: "none",
            }}
            customStyleButtonContainer={{ width: "100%" }}
            customStyleButtonHeader={{ width: "100%", margin: "10px" }}
            customStyleColumnDirection={{ flexDirection: "column" }}
            customStyleNavigationPopupsContainer={{
              overflow: "visible",
              height: "100%",
            }}
            customStyleFormNewProduct={{ overflow: "unset", marginLeft: "0px" }}
            customStyleSectionContact={{ padding: "10px" }}
            setShowNewClient={(boolean) => {
              setShowPopup(boolean);
              setShowPopupNewAsset(boolean);
            }}
            setShowPopupNewAsset={(boolean) => {
              setShowPopup(boolean);
              setShowPopupNewAsset(boolean);
            }}
            setShowCreateParameterFromPopup={setShowCreateParameterFromPopup}
            setShowDeleteTableModalParameterPopup={setShowDeleteTableModalParameter}
            tableId={currentTableId}
            tableType={currentTableType}
            showPopupNewAsset={showPopupNewAsset}
            setCurrentParameter={setCurrentParameter}
            reloadVariable={reloadVariable}
            setReloadVariable={setReloadVariable}
            canCreateTables={canCreateTables}
            canDeleteTables={canDeleteTables}
            setShowSelectAgentInTable={setShowSelectAgentInTable}
            setTalkToAIAssetInfoInTable={setTalkToAIAssetInfoInTable}
          />
        </div>
        <div
          className={`${styles.popupContainer} ${showPopupNewTransaction ? styles.popupContainerVisible : ""}`}
          style={{ height: "100vh", width: "300px" }}
        >
          <NewBIll
            typeContainer="popup"
            customStyleOverlay={{ width: "100%", height: "100%" }}
            customStyleNewContactContainer={{
              position: "relative",
              height: "100%",
            }}
            customStylePopupNewContaier={{
              flexDirection: "column",
              alignItems: "center",
            }}
            customStyleContactinfo={{
              flexDirection: "column",
              alignItems: "center",
            }}
            customStyleModalTemplate={{ height: "100%" }}
            customStyleModalTemplateHeader={{ padding: "15px 33px 15px 20px" }}
            customStyleLeftSide={{
              width: "100%",
              height: "auto",
              display: "flex",
              justifyContent: "center",
              maxWidth: "86%",
            }}
            customStyleContentContainer={{ padding: "0px", height: "90%" }}
            customStyleColumnRightContactInfo={{ padding: "0px" }}
            customStyleButtonContainer={{ width: "100%" }}
            customStyleButtonHeader={{ width: "100%", margin: "10px" }}
            customStyleColumnDirection={{ flexDirection: "column" }}
            customStyleNavigationPopupsContainer={{
              overflow: "visible",
              height: "100%",
            }}
            fatherDoc={docSelected}
            setShowNewBill={(boolean) => {
              setShowPopup(boolean);
              setShowPopupNewTransaction(boolean);
            }}
            tableId={currentTableId}
            tableType={currentTableType}
            canCreateTables={canCreateTables}
            canDeleteTables={canDeleteTables}
            setShowBeforeApproveDocumentInTable={setShowBeforeApproveDocumentInTable}
            setInfoBillInTable={setInfoBillInTable}
            currentDocument={docSelected}
            disabledInfoBillInTable={disabledInfoBillInTable}
            setShowAddTagsInTable={setShowAddTagsInTable}
            setSelectedTagsInTable={setSelectedTagsInTable}
            setShowSendEmailModalInTable={setShowSendEmailModalInTable}
            setShowSelectAgentInTable={setShowSelectAgentInTable}
            setTalkToAIAssetInfoInTable={setTalkToAIAssetInfoInTable}
            setShowDeleteBillInTable={setShowDeleteBillInTable}
            setShowCreateParameterFromPopup={setShowCreateParameterFromPopup}
            setCurrentParameter={setCurrentParameter}
            reloadVariable={reloadVariable}
            setReloadVariable={setReloadVariable}
            setShowDeleteTableModalParameterPopup={setShowDeleteTableModalParameter}
          />
        </div>
      </div>


      {showCreateParameterFromPopup && (
        <CreateParameterPopup
          saveParameter={saveParameter}
          updateParameter={updateParameter}
          setShowCreateParameter={() => {
            setShowCreateParameterFromPopup(false)
            setInitialParameterType(null)
          }}
          setState={setState}
          tableId={currentTableId}
          initialParameterType={initialParameterType}
          setInitialParameterType={setInitialParameterType}
          currentParameter={currentParameter}
          setCurrentParameter={setCurrentParameter}
        />
      )}

      {showDeleteTableModalParameter && (
        <DeleteChatAgents
          user={user}
          variant={'confirm'}
          type={'parameterGlobal'}
          parametersGlobals={tableView?.variables || []}
          deleteParameterDB={deleteParameterDB}
          showDeleteTableModal={showDeleteTableModalParameter}
          setShowDeleteTableModal={setShowDeleteTableModalParameter}
          closeModal={() => setShowDeleteTableModalParameter(null)}
        />
      )}

      {showSelectAgent && (
        <SelectAgentModal
          setState={setShowSelectAgent}
          setSelectedAgent={setSelectedAgent}
          close={() => setShowSelectAgent(false)}
          finalTranscript={talkToAIAssetInfo ? 
            (talkToAIAssetInfo._id && talkToAIAssetInfo.name ? 
              `Necesito más información sobre la tabla ${talkToAIAssetInfo._id}` : 
              `Necesito más información sobre el registro ${talkToAIAssetInfo._id}`) : 
            ""}
        />
      )}

{showBeforeApproveDocumentInTable && (
          <BeforeApprovingPopup
            handleFinalState={handleFinalState}
            user={user}
            disabled={disabledInfoBillInTable}
            stateOptions={stateOptions}
            setSelectedOptionState={setSelectedOptionState}
            selectedOptionState={selectedOptionState}
            setBeforeApproveDocument={setShowBeforeApproveDocumentInTable}
            icons={[]}
            father={'newBillInTable'}
            selectedOption={selectedOptionState}
            selectedColor={selectedColor}
            handleSetDefaultState={handleSetDefaultState}
            handleEditCutomDropdownOptionState={handleEditCutomDropdownOptionState}
            handleAddState={handleAddState}
            handleDeleteState={handleDeleteState}
            stateArrayOptions={infoBillInTable?.stateArray}
            setShowHistoryStatesNewBill={setShowHistoryStatesNewBill}
            state={infoBillInTable?.state}
          />
        )}

        {showHistoryStatesNewBill && (
          <ModalStatesDoc
            disabled={disabledInfoBillInTable}
            tableHeaders={tableHeaders}
            statesStripe={infoBillInTable?.historyStateArray || []}
            renderRow={renderRowHistoryStatesNewBill}
            icons={icons}
            setShowStatesStripes={setShowHistoryStatesNewBill}
            optionsName={optionsName}
            setShowSecurityModal={setShowSecurityModal}
            father={'newBillInTable'}
          />
        )}
        {showSecurityModal && (
          <DeleteChatAgents
            user={user}
            variant={'confirm'}
            type={showSecurityModal}
            showDeleteTableModal={showSecurityModal}
            setShowDeleteTableModal={setShowSecurityModal}
            handleFinalState={handleFinalState}
            father={'newBillInTable'}

          />
        )}

            {showAddTagsInTable && ( 
          <NewTag
            setShowNewTagModal={setShowAddTagsInTable}
            setSelectedTags={setSelectedTagsInTable}
            selectedTags={selectedTagsInTable}
            setTags={setTagsInTable}
            tags={tagsInTable}
            customStyleNewTagContainer={{ width: "50vw" }}
          />
        )}

        {showSendEmailModalInTable && (
        <SendEmailModal
          setMailModal={setShowSendEmailModalInTable}
          mailModal={showSendEmailModalInTable}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
          addressee={showSendEmailModalInTable}
        />
      )}

        {showSelectAgentInTable && (
        <SelectAgentModal
          setState={setShowSelectAgentInTable}
          setSelectedAgent={setSelectedAgentInTable}
        />
      )}

          {showDeleteBillInTable &&
          <DeleteChatAgents
            user={user}
            setDeleteChats={setShowDeleteBillInTable}
            handleDeleteCategory={handleDeleteBillInTable}
            deleteCategory={showDeleteBillInTable}
            setShowDeleteTableModal={setShowDeleteBillInTable}
            type={'bill'}
            variant={'simple'}
          />}

          
    </div>
  );
};

export default Tables;




