import React, { useEffect, useRef } from "react";
import styles from "./ParameterGrab.module.css";
import minus from "../../assets/minus.svg";
import { ReactComponent as GrabIcon } from "../../assets/grabIcon.svg";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useTranslation } from "react-i18next";

const ParameterGrab = ({
  article,
  parametersEditing,
  toggleEditing,
  handleDeleteParameter,
}) => {
  const [t] = useTranslation("InfoBill");

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: article.id,
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const inputNameRef= useRef()
  useEffect(() => {
    inputNameRef.current?.focus();
  
  }, [parametersEditing[article.id]])
  
  return (
    <div
      ref={setNodeRef}
      style={style}
      key={article.id}
      className={styles.params}
    >
      <div className={styles.articleTitle}>
        <span>
          <button {...attributes} {...listeners}>
            <GrabIcon className={styles.icon} {...attributes} {...listeners} />
          </button>
          {article.name}
        </span>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor:"pointer"
          }}
        >
          <p onClick={() => {
            toggleEditing(article.id)
            
          }}>
            {!parametersEditing[article.id] ? t('save') : t('edit')}
          </p>
          {!parametersEditing[article.id] && (
            <img
              src={minus}
              alt="Icon"
              className={styles.delete}
              onClick={() => handleDeleteParameter(article.id)}
            />
          )}
        </div>
      </div>
      <div className={styles.parametersInfoContainer}>
        <div className={styles.column}>
          {/* {!parametersEditing[article.id] && <p>{t('parameterName')}</p>} */}
          <input
            ref={inputNameRef}
            type="text"
            placeholder={article.name}
            disabled={parametersEditing[article.id]}
          />
        </div>
        <div className={styles.column}>
          {/* {!parametersEditing[article.id] && <p>{t('parameterValue')}</p>} */}
          <input
            type="text"
            placeholder={article.value}
            disabled={parametersEditing[article.id]}
          />
        </div>
      </div>
    </div>
  );
};

export default ParameterGrab;
