import React, { useMemo } from 'react'
import FilterDocs from "../../../../../screens/Automate/Components/FileInput/selectInfoToProcces/filterDocs.json";
import styles from './VariablesDoc.module.css';

const VariablesDoc = ({ stateDoc }) => {
    const { category, item } = stateDoc?.selectedCategoryItem || {};
    
    // Función para extraer los items específicos basándose en category y item
    const extractedItems = useMemo(() => {
        if (!category || !item) return [];
        
        // Buscar la categoría en FilterDocs
        const categoryData = FilterDocs[category];
        if (!categoryData || !categoryData.items) return [];
        
        // Buscar el concepto específico dentro de la categoría
        const conceptData = categoryData.items.find(concept => concept.value === item);
        if (!conceptData || !conceptData.items) return [];
        
        return conceptData.items;
    }, [category, item]);
    
    
    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Variables del Documento</h3>
            {extractedItems.length > 0 ? (
                <div className={styles.itemsList}>
                    {extractedItems.map((item, index) => (
                        <div key={index} className={styles.item}>
                            <div className={styles.itemHeader}>
                                <span className={styles.itemTitle}>{item.title}</span>
                            </div>
                            <p className={styles.itemDescription}>{item.description}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className={styles.emptyState}>
                    No se encontraron variables para la categoría "{category}" y concepto "{item}"
                </div>
            )}
        </div>
    )
}

export default VariablesDoc