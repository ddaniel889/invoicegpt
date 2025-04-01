import React from "react";
import styles from "./TemplateArticleHelp.module.css";
import { useTranslation } from "react-i18next";

const TemplateArticleHelp = ({ title, children,description,Icon,setSelectedCategory }) => {
  const { t } = useTranslation("helpPage");
  return (
    <div className={styles.templateArticleHelp}>
        <div className={styles.path}>
            <span onClick={() => setSelectedCategory(null)}>{t("helpCenter")}</span> <p> &gt; {title}</p>
        </div>
      <h3 className={styles.title}><Icon/> {title}</h3>
      <h4 className={styles.description}>{description}</h4>
   
      {children && <div className={styles.additionalContent}>{children}</div>}
    </div>
  );
};

export default TemplateArticleHelp;
