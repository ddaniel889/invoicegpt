import styles from './index.module.css'
import { useEffect, useState } from 'react';
import { ReactComponent as IconSearch } from './assets/icon-search.svg'
import { getTables } from '../../../../../../../actions/user';
import { useDispatch, useSelector } from 'react-redux';
import { ReactComponent as ContactIconColor } from "../../../../../assets/contactIconColor.svg";
import { ReactComponent as AssetIconColor } from "../../../../../assets/assetIconColor.svg";
import { ReactComponent as DocIconColor } from "../../../../../assets/docIconColor.svg";
import { ReactComponent as TableIconColor } from "../../../../../assets/tableIconColor.svg";
import { ReactComponent as TableIconDefault } from "../../../../../assets/tableIconDefault.svg";
import { ReactComponent as TableIconAdd } from "../../../../../assets/tableIconAddDefault.svg";
const ValueView = () => {
    const dispatch = useDispatch();
    const [showBreadcrumbs, setShowBreadcrumbs] = useState(false);
    const [selectedTable, setSelectedTable] = useState(null);
    const [searchFilter, setSearchFilter] = useState('');
    
    useEffect(() => {
        dispatch(getTables());
    }, [dispatch]);

    const {tables} = useSelector((state) => state.user);
    console.log('tables', tables)

    // Filtrar las tablas basándose en el texto de búsqueda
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
        setSelectedTable(table);
        setShowBreadcrumbs(true);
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
                  <div onClick={() => handleTableClick(null)} className={styles.breadcrumbsItem}>
                  <div className={styles.icon}>
                        {typeIcons[selectedTable.type]}
                    </div>
                    <b>
                        {selectedTable.name}
                    </b>
                    <div className={styles.arrow}>
                        &gt;
                    </div>
                  </div>
                    <div className={styles.icon}>
                        <TableIconColor />
                    </div>
                    <b>
                        Variables
                    </b>
                </div>
            )}

            <div className={styles.list}>
                {filteredTables.map((item) => (
                    <div 
                        key={item.id || item.name} 
                        className={styles.item}
                        onClick={() => handleTableClick(item)}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className={styles.icon}>
                            {typeIcons[item.type]}
                        </div>
                        <div className={styles.info}>
                            <b>
                                {item.name}
                            </b>
                            <p>
                                {item.description}
                                {/* {item.variables.length} variables */}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

        
        </div>


    )

}

export default ValueView