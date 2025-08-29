import React, { useState, useEffect } from "react";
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
}) => {
  const navigate = useNavigate();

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

  useEffect(() => {
    setActiveSubcategory(SelectSubcategories[selectedCategory]);
  }, [selectedCategory]);

  const setSelectedSubCategory = (id) => {
    onSelectSubCategory(id);
    setActiveSubcategory(id);
  };

  return (
    <div className={styles.subcategoriesContainer}>
      <span className={styles.title}>
        {icon} {selectedCategoryName}
      </span>
      <div className={styles.subcategoriesList}>
        {subcategories.map((sub) => (
          <button
            key={sub.id} 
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
  );
};

export default SubcategoriesList;