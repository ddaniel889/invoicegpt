// SubcategoriesList.js

import React, { useState, useEffect, useRef } from "react";
import styles from "./SubcategoriesList.module.css";
import { useNavigate } from "react-router-dom";

const SubcategoriesList = ({
  subcategories,
  onSelectSubCategory,
  selectedCategoryName,
  icon,
  setSelectedCategory,
  selectedCategory,
  handleScrollTo,
  activeSubcategoryFromScroll,
}) => {
  const navigate = useNavigate();

  // Referencias a cada botón
  const itemRefs = useRef({});

  const SelectSubcategories = {
    firstSteeps: "whatIsFacturaGPT",
    yourAccount: "controlPanel",
    tables: "accessPermissions",
    automatize: "what_are_automations",
    agents: "what_are_agents",
    docs: "what_is_documents_section",
    activity: "What_is_system_activity",
    comunity: "what_is_community",
    security: "account_security",
    subscription: "manage_from_settings_subscription",
  };

  const [activeSubcategory, setActiveSubcategory] = useState(
    SelectSubcategories[selectedCategory] || ""
  );

  // Actualiza cuando viene del scroll
  useEffect(() => {
    if (activeSubcategoryFromScroll) {
      setActiveSubcategory(activeSubcategoryFromScroll);
    }
  }, [activeSubcategoryFromScroll]);

  // Actualiza cuando cambia la categoría principal
  useEffect(() => {
    setActiveSubcategory(SelectSubcategories[selectedCategory] || "");
  }, [selectedCategory]);

  const setSelectedSubCategory = (id) => {
    onSelectSubCategory(id);
    setActiveSubcategory(id);
  };

  // Calcula la posición del indicador según el ítem activo
  const activeIndex = subcategories.findIndex((sub) => sub.id === activeSubcategory);
  const isActiveValid = activeIndex !== -1;

  // Ref del contenedor para calcular posiciones relativas
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isActiveValid || !containerRef.current) return;

    const activeElement = itemRefs.current[activeSubcategory];
    if (!activeElement) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const elementRect = activeElement.getBoundingClientRect();

    const top = elementRect.top - containerRect.top + elementRect.height / 2;

    const indicator = document.querySelector(`.${styles.indicator}`);
    if (indicator) {
      indicator.style.top = `${top}px`;
    }
  }, [activeSubcategory, subcategories, isActiveValid]);

  return (
    <div className={styles.subcategoriesContainer}>
      <span className={styles.title}>
        {icon} {selectedCategoryName}
      </span>

      {/* Contenedor con barra lateral y lista */}
      <div className={styles.trackContainer} ref={containerRef}>
        {/* Barra vertical fija (guía) */}
        <div className={styles.track}>
          {/* Indicador que se mueve */}
          <div className={styles.indicator} />
        </div>

        {/* Lista de subcategorías */}
        <div className={styles.subcategoriesList}>
          {subcategories.map((sub) => (
            <button
              key={sub.id}
              ref={(el) => (itemRefs.current[sub.id] = el)} // Asignamos ref
              onClick={() => {
                navigate(`/help/${selectedCategory}`);
                setSelectedCategory(selectedCategory);
                setSelectedSubCategory(sub.id);
                handleScrollTo(sub.id);
              }}
              className={`${styles.subcategoryItem} ${
                activeSubcategory === sub.id ? styles.active : ""
              }`}
            >
              {sub.icon && <span>{sub.icon}</span>}
              <span>{sub.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubcategoriesList;