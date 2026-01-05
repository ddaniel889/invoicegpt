import React, { useMemo, useRef, useState } from 'react'
import {FilterDocsJs} from "../../../../../screens/Automate/Components/FileInput/selectInfoToProcces/FilterDocsJs";
import styles from './VariablesDoc.module.css';
import SortableItem from '../../../../../components/NavigationPopups/ContactAssetNavigation/SortableItem';
import SearchIconWithIcon from '../../../../../components/SearchIconWithIcon/SearchIconWithIcon';
import KIcon from '../../../../../assets/KIcon.svg';

const VariablesDoc = ({ stateDoc }) => {
    const { category, item } = stateDoc?.selectedCategoryItem || {};
    const [searchTerm, setSearchTerm] = useState('');
    const searchInputRef = useRef(null);
    // Función para extraer los items específicos basándose en category y item
    const extractedItems = useMemo(() => {
        if (!category || !item) return [];
        
        // Buscar la categoría en FilterDocs
        const categoryData = FilterDocsJs[category];
        if (!categoryData || !categoryData.items) return [];
        
        // Buscar el concepto específico dentro de la categoría
        const conceptData = categoryData.items.find(concept => concept.value === item);
        if (!conceptData || !conceptData.items) return [];
        
        return conceptData.items;
    }, [category, item]);
    
    console.log('extractedItems', extractedItems)
    return (
        <div className={styles.container}>
            {/* <h3 className={styles.title}>Variables del Documento</h3> */}
            <SearchIconWithIcon
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                ref={searchInputRef}
              >
                <>
                  <div
                    style={{ marginLeft: "5px" }}
                    className={styles.searchIconsWrappers}
                  >
                    <img src={KIcon} alt="kIcon" />
                  </div>
                
                </>
              </SearchIconWithIcon>
            {extractedItems.length > 0 ? (
                <div className={styles.itemsList}>
                  <ul>
                  {extractedItems.map((item, index) => (
                          <SortableItem
                          key={item.id}
                          parameter={item}
                          index={index}
                          data={stateDoc}
                          setCurrentLocalParameter={() => {}}
                          canEdit={false}
                          canDelete={false}
                          onDeleteParameterWithCode={() => {}}
                          setShowEyes={() => {}}
                          setShowButtonAdd={() => {}}
                        />
                    ))}
                  </ul>
                </div>
            ) : (
                <div className={styles.emptyState}>No se encontraron variables para la categoría "{category}" y concepto "{item}"</div>
            )}
        </div>
    )
}

export default VariablesDoc