import React, { useState } from "react";
import styles from "./SelectTag.module.css";
import { ReactComponent as SelectTagOutlineBlack } from "../../../assets/selectTagOutlineBlack.svg";
import Button from "../../Button/Button";
import NewTag from "../../NewTag/NewTag";
import DeleteButton from "../../DeleteButton/DeleteButton";
import { useTranslation } from "react-i18next";
const SelectTag = ({
  selectedTags,
  tags,
  setShowAddTags,
  setTags,
  setSelectedTags,
}) => {
  const { t } = useTranslation("Assets");
  const handleDeleteTag = (id) => {
    
    setSelectedTags((prevSelected) =>
      prevSelected.filter((tagId) => tagId !== id)
  ); 
};


  return (
    <div>
      <header className={styles.headerContainerSelectTag}>
        <p>{t('tags')}</p>
        <Button type="white" action={() => setShowAddTags(true)}>
          <SelectTagOutlineBlack />
          {t('addTag')}
        </Button>
      </header>
      {selectedTags?.length > 0 && (
        <div className={styles.selectedTagsContainer}>
          {tags
            .filter((tag) => selectedTags.includes(tag.id))
            .map((tag) => (
              <div className={styles.tagContainer}>
                <div
                  key={tag.id}
                  className={styles.selectedTag}
                  style={{
                    color: tag.color.includes("FFFF00") ? "black" : "white",
                    background: tag.color.includes("gradient")
                      ? tag.color
                      : undefined,
                    backgroundColor: tag.color.includes("gradient")
                      ? undefined
                      : tag.color,
                  }}
                >
                  {tag.name}
                </div>
                <DeleteButton action={() => handleDeleteTag(tag.id)} />
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default SelectTag;
