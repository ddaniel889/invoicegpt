import React, { useState } from 'react'
import styles from './Category.module.css';

const Category = ({id,category, icon, subcategories, selectedCategory, updateCategory, name}) => {
    console.log(id);
    
    const handleCategoryUpdate = (selected) => {
        updateCategory(selected);
    }
    const [ToggleValidate, setToggleValidate] = useState('');
  return (
    <div>
        <button  className={`${ToggleValidate || selectedCategory == id ? `${styles.button} ${styles.activeButton}` : styles.button}`} onClick={() => {
        setToggleValidate((prev) => !prev);
        handleCategoryUpdate(id);
      }}>
        {icon } {category}
      </button>
       <div
            className={`${ToggleValidate  ? styles.visible : styles.hidden} ${styles.subCategoryContainer}`}>
            <div className={styles.subCategoryItem}>
                {subcategories.map((subcategory, index) => (
                <button title={subcategory} key={id} className={styles.subCategory}>
                    <p key={index} className={styles.subCategoryText}>
                        {subcategory}
                    </p>
                </button>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Category