import { useTranslation } from 'react-i18next'
import React, { useState, useEffect } from 'react'
import styles from './NewTable.module.css'
import { ReactComponent as PencilEdit } from "../../../assets/pencilEdit.svg";
import Button from '../../Button/Button'
import CustomDropdown from '../../CustomDropdown/CustomDropdown'
import DeleteButton from '../../DeleteButton/DeleteButton'
import { useDispatch, useSelector } from 'react-redux'
import {

  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import SortableItem from '../../NavigationPopups/ContactAssetNavigation/SortableItem'
import { getVariable } from '../../../../../actions/user'
import { setShowModal } from '../../../../../slices/userSlices'
const Columns = ({tableData,setTableData,columnsOptions}) => {
    const {t} = useTranslation("navbarAdmin")
    const dispatch = useDispatch()
    const { tableView } = useSelector(state => state.user)
    const [showAllColumns, setShowAllColumns] = useState(false)
    const [columns, setColumns] = useState([])
    const [showEye, setShowEye] = useState(null)
    const sensors = useSensors(useSensor(PointerSensor));
    console.log('tableView', tableView)
    console.log('columnsOptions', columnsOptions)
    console.log('tableData', tableData)
    console.log('columns', columns)
    // const columnsToShow = showAllColumns 
    //   ? tableData.columns 
    //   : tableData.columns.slice(0, 4)
    
    // const hasMoreColumns = tableData.colu
    
    // mns.length > 4



  useEffect(() => {
     dispatch(getVariable({ type: 'tableView' }))
  }, [])

  useEffect(() => {
    if (tableView?.variables?.length > 0 && tableData?.tableVariables?.length == 0) {
     if (tableData?.type?. key == "assets") setColumns(tableView?.assetVariablesDefault || [])
     else if (tableData?.type?. key == "contacts") setColumns(tableView?.contactVariablesDefault || [])
     else if (tableData?.type?. key == "docs") setColumns(tableView?.docVariablesDefault || [])
    }
  }, [tableData])

  useEffect(() => {
    setTableData({
      ...tableData,
      tableVariables: columns,
    })
  }, [columns])

  const handleHidden = (hidden, column) => {
    const newColumns = columns.map(item => item.id === column.id ? { ...item, hidden } : item)
    setColumns(newColumns)
  }

  const deleteParameter = (id) => {
    const newColumns = columns.filter(item => item.id !== id)
    setColumns(newColumns)
  }

  const handleEditParameter = (column, parameterName) => {
    const newColumns = columns.map(item => item.id === column.id ? { ...item, name: parameterName, category: columns[0].code } : item)
    setColumns(newColumns)
  }

  const addOption = () => {
    dispatch(setShowModal({type: 'createParameter', father: 'newTable'}))
  }


  return (
    <div className={styles.fieldContainer}>
    <p className={styles.fieldLabel}>{t("columns")}</p>
    <CustomDropdown
      options={tableView?.variables.filter(item => item.hasOwnProperty("category")) || []}
      selectedOption={tableData.selectedColumnOption || ""}
      father="globalVariables"
      search={true}
      plusButton={true}
      customStylesOptions={{height: "150px",
       overflowY: "scroll",
       scrollbarWidth: "none"}}
      customStylesAddOption={{top: '185px'}}
      setSelectedOption={(selectedOption) => {
        if(columns.map(item => item.name).includes(selectedOption.name)){
          return
        }
        setColumns([ columns[0],
          {...selectedOption, hidden: false},
          ...columns.slice(1),
        ]);
      }}
      placeholder={t("searchVariable")}
      addOption={addOption}
      currentVariable={columns.map(item => item.name) || []}
    />
    <div className={styles.parametersContainer}>
    <DndContext sensors={sensors} collisionDetection={closestCenter} >
          <SortableContext items={columns?.filter(item => item?.hasOwnProperty("hidden")).map(p => p.id) || []} strategy={verticalListSortingStrategy}>
            <ul>
              {columns?.filter((item) =>
                item?.hasOwnProperty("hidden")
              ).map((column, index) => (
                <SortableItem
                  father="newTable"
                  // tableId={tableData.tableId}
                  parameter={column}
                  parameters={columns?.filter(item => item?.delete == false)}
                  key={column.id}
                  column={column}
                  index={index}
                  // showEyes={showEyes}
                  // setShowEyes={setShowEyes}
                  // showButtonAdd={showButtonAdd}
                  // setShowButtonAdd={setShowButtonAdd}
                  setShowEye={setShowEye}
                  showEye={showEye}
                  handleHidden={handleHidden}
                  // addParameterColumn={addParameterColumn}
                  deleteParameter={deleteParameter}
                  // isGroupDragging={draggingGroupId !== null}
                  // groupId={draggingGroupId}
                  // showSubtitlesOnly={showSubtitlesOnly}
                  // onSubtitleClick={handleSubtitleClick}
                  // searchTerm={searchTerm}
                     handleEditParameter={handleEditParameter}
                  // addParameter={addParameter}
                  // setCurrentParameter={setCurrentParameter}
                  // data={data || infoBill}
                  // setCurrentLocalParameter={setCurrentLocalParameter}
                  // canEdit={canEdit}
                  // canDelete={canDelete}
                  // onDeleteParameterWithCode={handleDeleteParameterWithCode}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
    </div>
    {/* <Button
      type="white"
      headerStyle={{ borderRadius: "999px" }}
      action={() => {
        const nuevaColumna = {
          title: `${t('parameter')} ${tableData.columns.length + 1}` || "",
          key: `${t('parameter')} ${tableData.columns.length + 1}` || "",
          label: `${t('parameter')} ${tableData.columns.length + 1}` || "",
          type: "", 
          selected: false,
        };
        const columnasActuales = Array.isArray(tableData.columns)
          ? tableData.columns
          : [];
        setTableData({
          ...tableData,
          columns: [...columnasActuales, nuevaColumna],
          selectedColumnOption: "", 
        });
      }}
    >
      {t("addColumn")}
    </Button> */}
    {/* {Array.isArray(tableData.columns) && tableData.columns.length > 0 && (
      <div className={styles.columnsContainer}>
        {columnsToShow.map((col, idx) => (
          <div key={idx} className={styles.columnItem}>
          <div>
          <input
              type="checkbox"
              checked={!!col.selected}
              onChange={e => {
                const nuevasColumnas = tableData.columns.map((c, i) =>
                  i === idx ? { ...c, selected: e.target.checked } : c
                );
                setTableData({
                  ...tableData,
                  columns: nuevasColumnas,
                });
              }}
            />
            {col.editing ? (
              <input
                type="text"
                value={col.title}
                autoFocus
                onChange={e => {
                  const nuevasColumnas = tableData.columns.map((c, i) =>
                    i === idx ? { ...c, title: e.target.value, key: e.target.value, label: e.target.value } : c
                  );
                  setTableData({
                    ...tableData,
                    columns: nuevasColumnas,
                  });
                }}
                onBlur={() => {
                  const nuevasColumnas = tableData.columns.map((c, i) =>
                    i === idx ? { ...c, editing: false } : c
                  );
                  setTableData({
                    ...tableData,
                    columns: nuevasColumnas,
                  });
                }}
                onKeyDown={e => {
                  if (e.key === "Enter") {
                    const nuevasColumnas = tableData.columns.map((c, i) =>
                      i === idx ? { ...c, editing: false } : c
                    );
                    setTableData({
                      ...tableData,
                      columns: nuevasColumnas,
                    });
                  }
                }}
                className={styles.fieldInput}
              />
            ) : (
              <>
                <span>{col.title}</span>
                <PencilEdit
                  className={styles.pencilEdit}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    const nuevasColumnas = tableData.columns.map((c, i) =>
                      i === idx ? { ...c, editing: true } : c
                    );
                    setTableData({
                      ...tableData,
                      columns: nuevasColumnas,
                    });
                  }}
                />
              </>
            )}
          </div>
          <DeleteButton type="grey"
          customStyleAssetLine={{width:"20px",height:"20px"}} action={() => {
              const nuevasColumnas = tableData.columns.filter((_, i) => i !== idx);
              setTableData({
                ...tableData,
                columns: nuevasColumnas,
              });
            }}/>
          </div>
        ))}
        
        {hasMoreColumns && (
          <div className={styles.showMoreContainer}>
            <p
              onClick={() => setShowAllColumns(!showAllColumns)}
            >
              {showAllColumns ? t("showLess") : t("showMore")}
            </p>
          </div>
        )}
      </div>
    )} */}
  </div>
  )
}

export default Columns