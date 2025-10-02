import { useDispatch, useSelector } from 'react-redux'
import React, { useEffect, useRef, useState } from 'react'
import styles from './headerThirdPart.module.css'
import Button from '../../../Button/Button'
import FiltersDropdownContainer from '../../../FiltersDropdownContainer/FiltersDropdownContainer'
import PaginationTables from '../../../PaginationTables/PaginationTables'
import SearchIconWithIcon from '../../../SearchIconWithIcon/SearchIconWithIcon'
import { getTableDataFiltered } from '../../../../../../actions/user'

export default function HeaderThirdPart({options, table,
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
    readOnly = false,
    feedBackIsOpen = false,
    scrollTargetRef = null
}) {
    const dispatch = useDispatch();
    const {totalDataTables} = useSelector((state) => state.user);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedOption, setSelectedOption] = useState({});
    const [limit, setLimit] = useState(20);
    const [page, setPage] = useState(0);
    const searchInputRef = useRef(null);
    const [totalData, setTotalData] = useState(0);

  const getScrollableAncestor = (element) => {
    if (!element) return null;
    let node = element.parentElement;
    while (node && node !== document.body && node !== document.documentElement) {
      const style = window.getComputedStyle(node);
      const overflowY = style.overflowY;
      const canScrollY = (overflowY === 'auto' || overflowY === 'scroll');
      const hasScrollY = node.scrollHeight > node.clientHeight;
      if (canScrollY && hasScrollY) return node;
      node = node.parentElement;
    }
    return null;
  };

    const getTableWithFilter = async (tableId) => {
     const response = await dispatch(
          getTableDataFiltered({
            tableId,
            search: searchTerm,
            limit,
            skip: page * limit,
            sortAlpha: selectedOption["Orden Alfabético"],
            statusFilter: selectedOption.Estado,
            sortDate: selectedOption.dateFilter,
            sortQuantity: selectedOption.Generado,
            dateOrder: selectedOption.dateOrder,
          })
        );

        setTotalData(response?.payload?.total -1 || 0)
      };

    useEffect(() => {  
        const fn = async () => {
        getTableWithFilter(table.tableId);
        };
          fn(table);
      }, [limit, page, searchTerm, selectedOption]);

      useEffect(() => {
        page !== 0 && setPage(0)
      }, [limit])

      useEffect(() => {
        if(totalDataTables.find(item => item.tableId === table.tableId)?.total -1 !== totalData) {
          setTotalData(totalDataTables.find(item => item.tableId === table.tableId)?.total -1 || 0)
          setPage(0)
        }
      }, [ totalDataTables])

      
  return (
    <div className={styles.headerThirdPartContainer}>
         <SearchIconWithIcon 
          ref={searchInputRef}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm} 
          father={"tables"}
          readOnly={readOnly}
          >
<>
        <Button
          headerStyle={{
            all: "unset",
            background: "var(--f0-border)",
            color: "var(--_6-color)",
            padding: "1.5px 4.5px",
            borderRadius: "4px",
            fontWeight: 300,
            cursor: "pointer",
            fontSize: "12px",
            marginRight: "4px",
          }}
          type="white"
          action={() => {
            // if (scrollTargetRef && scrollTargetRef.current) {
            //   // Espera un frame por si los filtros cambian alturas
            //   requestAnimationFrame(() => {
            //     const provided = scrollTargetRef.current;
          
            //     // 1) Si el ref ya es el contenedor que scrollea, úsalo directamente
            //     if (provided.scrollHeight > provided.clientHeight) {
            //       provided.scrollTo({ top: 0, behavior: 'smooth' });
            //       return;
            //     }
          
            //     // 2) Si no scrollea, busca el ancestro scrollable más cercano
            //     const getScrollableAncestor = (el) => {
            //       let node = el.parentElement;
            //       while (node && node !== document.body && node !== document.documentElement) {
            //         const style = window.getComputedStyle(node);
            //         if ((style.overflowY === 'auto' || style.overflowY === 'scroll') && node.scrollHeight > node.clientHeight) {
            //           return node;
            //         }
            //         node = node.parentElement;
            //       }
            //       return null;
            //     };
          
            //     const target = provided.parentElement || provided; // wrapper de la tabla
            //     const scroller = getScrollableAncestor(target);
          
            //     if (scroller) {
            //       const scrollerRect = scroller.getBoundingClientRect();
            //       const targetRect = target.getBoundingClientRect();
            //       scroller.scrollTo({ top: targetRect.top - scrollerRect.top + scroller.scrollTop, behavior: 'smooth' });
            //     } else {
            //       const top = target.getBoundingClientRect().top + (document.scrollingElement?.scrollTop || window.pageYOffset);
            //       window.scrollTo({ top, behavior: 'smooth' });
            //     }
            //   });
            // }
            searchInputRef.current && searchInputRef.current.focus();
          }}
        >
          K
        </Button>

        {/* <FiltersDropdownContainer
          setSelectedFilters={setSelectedOption}
          selectedFilters={selectedOption}
          options={options}
          father={"tables"}
          customDropdownContainer={{position: feedBackIsOpen && "initial"}}
          /> */}
      </>
        </SearchIconWithIcon>

       {(totalData > 20 ) && <PaginationTables
        totalData={totalData||  0}
        limit={limit}
        page={page}
        setPage={setPage}
        setLimit={setLimit}
        father={"tables"} />
        }
        </div>
  )
}