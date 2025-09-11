import styles from './index.module.css'
import { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import { ReactComponent as IconSearch } from './assets/icon-search.svg'
import { getTables } from '../../../../../../../actions/user';
import { useDispatch, useSelector } from 'react-redux';
import { ReactComponent as ContactIconColor } from "../../../../../assets/contactIconColor.svg";
import { ReactComponent as AssetIconColor } from "../../../../../assets/assetIconColor.svg";
import { ReactComponent as DocIconColor } from "../../../../../assets/docIconColor.svg";
import { ReactComponent as TableIconColor } from "../../../../../assets/tableIconColor.svg";
import { ReactComponent as TableIconDefault } from "../../../../../assets/tableIconDefault.svg";
import { ReactComponent as TableIconAdd } from "../../../../../assets/tableIconAddDefault.svg";
import { useTranslation } from 'react-i18next';
import { useVariableTablesSelector } from '../../../../../../../hooks/useVariableTablesSelector';
const ValueView = ({
    onOperatorSelect,
    onClose,
}) => {
    const [t] = useTranslation("AutomatesComponent");
    const dispatch = useDispatch();
    const [showBreadcrumbs, setShowBreadcrumbs] = useState(false);
    const [selectedTable, setSelectedTable] = useState(null);
    const [searchFilter, setSearchFilter] = useState('');
    const hasSelectedVariableRef = useRef(false);
    
    useEffect(() => {
        dispatch(getTables());
    }, [dispatch]);

    // Efecto para detectar cuando se cierra el componente
    useEffect(() => {
        return () => {
            // Solo ejecutar si hay una tabla seleccionada y no se ha seleccionado una variable
            if (selectedTable && !hasSelectedVariableRef.current) {
                const tableData = {
                    type: 'variable',
                    tableName: selectedTable.name || selectedTable.title,
                    table: selectedTable,
                    // icon: typeIcons[selectedTable.type],
                    tableIcon: typeIcons[selectedTable.type],
                    color: selectedTable.color,
                };
                console.log('creandola desde el useEffect')

                if (onOperatorSelect) {
                    onOperatorSelect('variable', tableData);
                }
            }
        };
    }, [selectedTable, onOperatorSelect]);

  
    
  const selectedTableIds = selectedTable?.tableId
  
  const { mainTables, currentVariables } = useVariableTablesSelector(selectedTableIds);
  
  const filteredMainTables = mainTables.filter(table => {
    if (!searchFilter.trim()) return true;
    
    const searchTerm = searchFilter.toLowerCase();
    const tableName = (table.name || table.title || '').toLowerCase();
    const tableDescription = (table.description || '').toLowerCase();
    
    return tableName.includes(searchTerm) || tableDescription.includes(searchTerm);
  });


  const filteredVariables = currentVariables?.filter(variable => {
    if (!searchFilter.trim()) return true;
    
    const searchTerm = searchFilter.toLowerCase();
    const variableName = (variable.name || variable.key || '').toLowerCase();
    const variableDescription = (variable.description || variable.type || '').toLowerCase();
    
    return variableName.includes(searchTerm) || variableDescription.includes(searchTerm);
  }) || [];
  

    const {tables} = useSelector((state) => state.user);

    const filteredTables = tables.filter(table => 
        table.name.toLowerCase().includes(searchFilter.toLowerCase())
    );

  

    const typeIcons = {
        contacts: <ContactIconColor />,
        docs: <DocIconColor />,
        assets: <AssetIconColor />,
        blank: <TableIconColor />,
    };

    const handleTableClick = (table) => {
        if (table === null) {
            setSelectedTable(null);
            setShowBreadcrumbs(false);
        } else {
            setSelectedTable(table);
            setShowBreadcrumbs(true);
        }
    };

    const handleVariableSelect = (variable, table) => {
        hasSelectedVariableRef.current = true;
        console.log('creandola desde el handleVariableSelect')
        const variableData = {
            type: 'variable',
            name: table.name || table.title,
            tableName: table.name || table.title,
            variableName: variable.name || variable.key,
            table: table,
            variable: variable,
            icon: typeIcons[table.type],
            tableIcon: typeIcons[table.type],
            color: table.color,
        };

        if (onOperatorSelect) {
            onOperatorSelect('variable', variableData);
        }
        
        if (onClose) {
            onClose();
        }
    };


    return (
        <div className={styles.container}>
            <div className={styles.search}>
                <div>
                    <IconSearch />
                </div>
                <input 
                    type="text" 
                    placeholder="Buscar..." 
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                />
                <div>/</div>
            </div>


            {showBreadcrumbs && selectedTable && (
                <div className={styles.breadcrumbs}>
                    <div onClick={() => handleTableClick(null)} className={styles.breadcrumbsItem} style={{ cursor: 'pointer' }}>
                        <div className={styles.icon}  style={{ color: selectedTable?.color }}>
                            {typeIcons[selectedTable?.type]}
                        </div>
                        <b>
                            {selectedTable?.name || selectedTable?.title}
                        </b>
                        <div className={styles.arrow}>
                            &gt;
                        </div>
                    </div>
                    <div className={styles.breadcrumbsItem}>
                        <div className={styles.icon}>
                            <TableIconColor />
                        </div>
                        <b>
                            Variables
                        </b>
                    </div>
                </div>
            )}

            {!showBreadcrumbs ? (
                <div className={styles.list}>
                    {filteredMainTables.length > 0 ? (
                        filteredMainTables.map((tableInfo) => {
                            return (
                                <div 
                                    key={tableInfo._id || tableInfo.tableId} 
                                    className={styles.item}
                                    onClick={() => handleTableClick(tableInfo)}
                                    style={{ cursor: 'pointer',}}
                                >
                                    <div className={styles.icon} style={{ color: tableInfo.color }}>
                                        {typeIcons[tableInfo.type]}
                                    </div>
                                    <div className={styles.info}>
                                        <b>
                                            {tableInfo.name || tableInfo.title}
                                        </b>
                                        <p>
                                            {tableInfo.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className={styles.noResults}>
                            <p>No se encontraron tablas que coincidan con la búsqueda</p>
                        </div>
                    )}
                </div>
            ) : (
                <div className={styles.variablesContainer}>
                    {filteredVariables.length > 0 ? (
                        <div className={styles.variablesList}>
                            {filteredVariables.map((variable, index) => (
                                <div 
                                    key={index} 
                                    className={styles.variableItem}
                                    onClick={() => handleVariableSelect(variable, selectedTable)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <div className={styles.variableInfo}>
                                        <b>{variable.name || variable.key}</b>
                                        <p>{variable.description || variable.type || 'Sin descripción'}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className={styles.noVariables}>
                            <p>

                                {searchFilter.trim() 
                                    ? 'No se encontraron variables que coincidan con la búsqueda' 
                                    : 'No hay variables disponibles para esta tabla'
                                }

                            </p>
                        </div>
                    )}
                </div>
            )}

        
        </div>


    )

}

export default ValueView