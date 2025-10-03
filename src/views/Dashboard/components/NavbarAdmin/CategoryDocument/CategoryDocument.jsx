import React, { useRef, useState } from "react";
import styles from "./CategoryDocument.module.css";
import FilterDocs from "../../../screens/Automate/Components/FileInput/selectInfoToProcces/filterDocs.json";
import { useTranslation } from "react-i18next";
import SearchIconWithIcon from "../../SearchIconWithIcon/SearchIconWithIcon";
import KIcon from "../../../assets/KIcon.svg";
import { setShowModal } from "../../../../../slices/userSlices";
import {
  setSelectedCategoryItem,
  clearSelectedCategoryItem,
} from "../../../../../slices/docsSlices";
import { useDispatch, useSelector } from "react-redux";

const CategoryDocument = ({ onClose, customStyle }) => {
  const [t] = useTranslation("navbarAdmin");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const ref = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");
  const searchInputRef = useRef(null);

  const dispatch = useDispatch();
  const handleClickOutside = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSearchTerm(""); // Limpiar búsqueda al cambiar de categoría

    // Guardar la categoría seleccionada en Redux
    dispatch(
      setSelectedCategoryItem({
        category: category,
        item: null,
      })
    );
  };

  const handleBackClick = () => {
    setSelectedCategory(null);
    setSearchTerm(""); // Limpiar búsqueda al volver

    // Limpiar la selección en Redux
    dispatch(clearSelectedCategoryItem());
  };

  // Función para filtrar categorías
  const getFilteredCategories = () => {
    if (!searchTerm) return Object.entries(FilterDocs);

    return Object.entries(FilterDocs).filter(([key, value]) =>
      value.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  // Función para filtrar elementos de una categoría
  const getFilteredItems = () => {
    if (!selectedCategory || !FilterDocs[selectedCategory]?.items) return [];
    if (!searchTerm) return FilterDocs[selectedCategory].items;

    return FilterDocs[selectedCategory].items.filter((item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return (
    <div style={customStyle} ref={ref} className={styles.fabContainer}>
      <div className={styles.overlay} onClick={handleClickOutside}>
        <div className={`${styles.menuContainer} ${styles.menuOpen}`}>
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
          {!selectedCategory ? (
            // Vista de categorías
            <>
              {getFilteredCategories().length > 0 ? (
                <>
                  {getFilteredCategories().map(([key, value]) => (
                    <button
                      key={key}
                      className={`${styles.menuItem} `}
                      onClick={() => handleCategoryClick(key)}
                    >
                      <span className={styles.menuIcon}>{value.icon}</span>
                      <span className={styles.menuText}>{value.title}</span>
                    </button>
                  ))}
                  <div
                    className={styles.noCategories}
                    onClick={() => dispatch(setShowModal("location"))}
                  >
                    Sin Categorías
                  </div>
                </>
              ) : (
                <div className={styles.noResults}>
                  <span>
                    No se encontraron categorías que coincidan con "{searchTerm}
                    "
                  </span>
                </div>
              )}
            </>
          ) : (
            // Vista de elementos de la categoría seleccionada
            <>
              <button className={styles.menuItem} onClick={handleBackClick}>
                <span className={styles.menuIcon}>←</span>
                <span className={styles.menuText}>Volver</span>
              </button>
              {getFilteredItems().length > 0 ? (
                getFilteredItems().map((item, index) => (
                  <button
                    key={index}
                    className={styles.menuItem}
                    onClick={() => {
                      // Guardar el item seleccionado en Redux
                      dispatch(
                        setSelectedCategoryItem({
                          category: selectedCategory,
                          item: item.value,
                        })
                      );

                      dispatch(setShowModal("location"));
                    }}
                  >
                    <span className={styles.menuIcon}>{item.icon}</span>
                    <span className={styles.menuText}>{item.title}</span>
                  </button>
                ))
              ) : (
                <div className={styles.noResults}>
                  <span>
                    No se encontraron elementos que coincidan con "{searchTerm}"
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryDocument;
