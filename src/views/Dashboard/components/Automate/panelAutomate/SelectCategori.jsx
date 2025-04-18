import React, { useState } from "react";
import styles from "./SelectCategori.module.css";
import Button from "../../Button/Button";
import HeaderCard from "../../HeaderCard/HeaderCard";
import { ReactComponent as IconDelete } from "../../../assets/RedDeleteTrash.svg";
import { useTranslation } from "react-i18next";

const SelectCategori = ({
  configuration,
  setConfiguration,
  showCategory,
  setShowCategory,
}) => {
  const [t] = useTranslation('AutomatesComponent')
  const [inputCategory, setInputCategory] = useState("");

  if (!showCategory) {
    return null;
  }

  return (
    <div
      className={styles.modalCategory}
      onClick={() => {
        setInputCategory("");
        setShowCategory(false);
      }}
    >
      <div
        className={styles.modalCategoryContent}
        onClick={(e) => e.stopPropagation()}
      >
        <HeaderCard
          title={""}
          setState={() => setShowCategory(false)}
          headerStyle={{ justifyContent: "space-between", width: "100%" }}
        >
          <button
            style={{
              background: "white",
              borderRadius: "7px",
              border: "1px solid #d6d6d6",
              height: "39px",
              padding: "0px 18px",
              color: "#232222",
              fontWeight: "400",
            }}
            onClick={() => {
              setInputCategory("");
              setShowCategory(false);
            }}
          >
            {t('cancel')}
          </button>
          <Button
            action={() => {
              setConfiguration((prev) => {
                if (prev?.categoryConcept) {
                  const newCategoryConcept = [
                    ...prev.categoryConcept,
                    { name: inputCategory },
                  ];
                  return { ...prev, categoryConcept: newCategoryConcept };
                } else {
                  return {
                    ...prev,
                    categoryConcept: [{ name: inputCategory }],
                  };
                }
              });
              setShowCategory(false);
              setInputCategory("");
            }}
          >
            {t('save')}
          </Button>
        </HeaderCard>
        <div className={styles.modalCategoryInput}>
          <label
            style={{ color: "#1e1e20", fontWeight: "600" }}
            htmlFor="category"
          >
            {t('newCategory')}
          </label>
          <input
            type="text"
            id="category"
            placeholder={t('agreementsContractsImageOf')}
            onChange={(e) => setInputCategory(e.target.value)}
            value={inputCategory}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setConfiguration((prev) => {
                  if (prev?.categoryConcept) {
                    const newCategoryConcept = [
                      ...prev.categoryConcept,
                      { name: inputCategory },
                    ];
                    return { ...prev, categoryConcept: newCategoryConcept };
                  } else {
                    return {
                      ...prev,
                      categoryConcept: [{ name: inputCategory }],
                    };
                  }
                });
                setShowCategory(false);
                setInputCategory("");
              }
            }}
          />
        </div>
        <Button
          action={() => {
            setConfiguration((prev) => {
              if (prev?.categoryConcept) {
                const newCategoryConcept = [
                  ...prev.categoryConcept,
                  { name: inputCategory },
                ];
                return { ...prev, categoryConcept: newCategoryConcept };
              } else {
                return {
                  ...prev,
                  categoryConcept: [{ name: inputCategory }],
                };
              }
            });
            setShowCategory(false);
            setInputCategory("");
          }}
          headerStyle={{
            display: "flex",
            justifyContent: "end",
            gap: "10px",
            width: "100%",
            backgroundColor: "transparent",
            color: "#DC3545",
            fontWeight: "600",
            margin: "5px 0px",
            fontSize: "12px",
            padding: "20px 0px 5px 0px",
          }}
        >
          <IconDelete /> {t('deleteConcept')}
        </Button>
      </div>
    </div>
  );
};

export default SelectCategori;
