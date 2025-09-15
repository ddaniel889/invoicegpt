
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState, useRef,  } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './index.module.css'
import { ReactComponent as AssetIconColor } from "../../../../../assets/assetIconColor.svg";
import { ReactComponent as ContactIconColor } from "../../../../../assets/contactIconColor.svg";
import { ReactComponent as DocIconColor } from "../../../../../assets/docIconColor.svg";
import { ReactComponent as IconSearch } from './assets/icon-search.svg'
import { ReactComponent as TableIconColor } from "../../../../../assets/tableIconColor.svg";
import { getTables } from '../../../../../../../actions/user';
import { useVariableTablesSelector } from '../../../../../../../hooks/useVariableTablesSelector';

import { ReactComponent as AmountIcon } from "../../../../../assets/AmountIcon.svg";
import { ReactComponent as AssessmentIcon } from "../../../../../assets/AssessmentIcon.svg";
import { ReactComponent as AssetIcon } from "../../../../../assets/AssetIcon.svg";
import { ReactComponent as BlackCircleChecked } from "../../../../../assets/blackCircleChecked.svg";
import { ReactComponent as CategoryIcon } from "../../../../../assets/CategoryIcon.svg";
import { ReactComponent as CharacterParamIcon } from "../../../../../assets/CharacterParamIcon.svg";
import { ReactComponent as ChecklistIcon } from "../../../../../assets/ChecklistIcon.svg";
import { ReactComponent as ChronometerIcon } from "../../../../../assets/ChronometerIcon.svg";
import { ReactComponent as ContactIcon } from "../../../../../assets/ContactIcon.svg";
import { ReactComponent as ContactIdentification } from "../../../../../assets/contactIdentificationIcon.svg";
import { ReactComponent as DateIcon } from "../../../../../assets/DateIcon.svg";
import { ReactComponent as DateParamIcon } from "../../../../../assets/DateParamIcon.svg";
import { ReactComponent as DateRangesIcon } from "../../../../../assets/DateRangesIcon.svg";
import { ReactComponent as DiscountIcon } from "../../../../../assets/DiscountIcon.svg";
import { ReactComponent as EmailIcon } from "../../../../../assets/EmailIconNew.svg";
import { ReactComponent as FilesMediaIcon } from "../../../../../assets/FilesMediaIcon.svg";
import { ReactComponent as FormulaIcon } from "../../../../../assets/FormulaIcon.svg";
import { ReactComponent as LanguageIcon } from "../../../../../assets/LanguageIcon.svg";
import { ReactComponent as listIcon } from "../../../../../assets/ListIconNew.svg";
import { ReactComponent as LocationIcon } from "../../../../../assets/LocationIcon.svg";
import { ReactComponent as LocationParamIcon } from "../../../../../assets/LocationParamIcon.svg";
import { ReactComponent as NumberIcon } from "../../../../../assets/NumberIcon.svg";
import { ReactComponent as PencilEditIcon } from "../../../../../assets/pencilEdit.svg";
import { ReactComponent as PercentageIcon } from "../../../../../assets/PercentageIcon.svg";
import { ReactComponent as PhoneIcon } from "../../../../../assets/phoneIcon.svg";
import { ReactComponent as StatusIcon } from "../../../../../assets/StatusIcon.svg";
import { ReactComponent as TagIcon } from "../../../../../assets/TagIconNew.svg";
import { ReactComponent as TextBoxIcon } from "../../../../../assets/TextBoxIcon.svg";
import { ReactComponent as TextBoxParamIcon } from "../../../../../assets/TextBoxParamIcon.svg";
import { ReactComponent as UnitMeasureParamIcon } from "../../../../../assets/UnitMeasureParamIcon.svg";
import { ReactComponent as UnitOfMeasurementIcon } from "../../../../../assets/UnitOfMeasurementIcon.svg";
import { ReactComponent as UrlIcon } from "../../../../../assets/UrlIcon.svg";
import { ReactComponent as VoiceRecorderIcon } from "../../../../../assets/VoiceRecorderIcon.svg";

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

    useEffect(() => {
        return () => {
            if (selectedTable && !hasSelectedVariableRef.current) {
                console.log('creandola desde el useEffect', selectedTable)
                const tableData = {
                    type: 'variable',
                    tableName: selectedTable.name || selectedTable.title,
                    table: selectedTable,

                    tableType: selectedTable.type,
                    variableType: selectedTable.type,
                    // icon: typeIcons[selectedTable.type],

                    tableIcon: typeIcons[selectedTable.type],
                    color: selectedTable.color,
                };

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

    const typeVariable = {
        textBox: <TextBoxIcon />,
        number: <NumberIcon />,
        unitOfMeasurement: <UnitOfMeasurementIcon />,
        amount: <AmountIcon />,
        percentage: <PercentageIcon />,
        email: <EmailIcon />,
        url: <UrlIcon />,
        phone: <PhoneIcon />,
        date: <DateIcon />,
        hour: <DateIcon />,
        dateAndHour: <DateIcon />,
        chronometer: <ChronometerIcon />,
        richTextEditor: <ChronometerIcon />,
        tag: <TagIcon />,
        html: <TagIcon />,
        array: <TagIcon />,
        object: <TagIcon />,
        filesMedia: <FilesMediaIcon />,
        voiceRecorder: <VoiceRecorderIcon />,
        checklist: <ChecklistIcon />,
        json: <ChecklistIcon />,
        xml: <ChecklistIcon />,
        currency: <ChecklistIcon />,
        uuid: <ChecklistIcon />,
        qr: <ChecklistIcon />,
        barCode: <ChecklistIcon />,
        digitalSignature: <ChecklistIcon />,
        coordinates: <ChecklistIcon />,
        location: <LocationIcon />,
        colorList: <ContactIdentification />,
        status: <StatusIcon />,
        contact: <ContactIcon />,
        asset: <AssetIcon />,
        language: <LanguageIcon />,
        audio: <LanguageIcon />,
        formula: <FormulaIcon />,
        assessment: <AssessmentIcon />,
      };
      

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
        console.log('creandola desde el handleVariableSelect', variable)
        const variableData = {
            type: 'variable',
            name: table.name || table.title,
            tableName: table.name || table.title,
            variableName: variable.name || variable.key,
            table: table,
            variable: variable,
            tableType: table.type,
            variableType: variable.type,
            // icon: typeIcons[table.type],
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

    const inputRef = useRef(null);

    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, []);
  
    return (
        <div className={styles.container}>
            <div className={styles.search}>
                <div>
                    <IconSearch />
                </div>
                <input 
                    ref={inputRef}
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
                        {/* <div className={styles.arrow}>
                            &gt;
                        </div> */}
                    </div>
                    {/* <div className={styles.breadcrumbsItem}>
                        <div className={styles.icon}>
                            <TableIconColor />
                        </div>
                        <b>
                            Variables
                        </b>
                    </div> */}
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
                                        <div className={styles.variableIcon}>
                                            {typeVariable[variable.type]}
                                        </div>
                                      <div>
                                      <b>{variable.name || variable.key}</b>
                                      <p>{variable.description || variable.type || 'Sin descripción'}</p>
                                      </div>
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