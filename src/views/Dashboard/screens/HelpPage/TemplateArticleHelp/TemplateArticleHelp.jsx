import React from "react";
import styles from "./TemplateArticleHelp.module.css";

const TemplateArticleHelp = ({ title, children,description,Icon,setSelectedCategory }) => {
  return (
    <div className={styles.templateArticleHelp}>
        <div className={styles.path}>
            <span onClick={() => setSelectedCategory(null)}>Help Center</span> <p> &gt; {title}</p>
        </div>
      <h3 className={styles.title}><Icon/> {title}</h3>
      <h4 className={styles.description}>{description}</h4>
   
      {children && <div className={styles.additionalContent}>{children}</div>}
    </div>
  );
};

export default TemplateArticleHelp;
