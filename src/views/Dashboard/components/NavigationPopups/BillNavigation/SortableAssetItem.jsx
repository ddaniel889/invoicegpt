// SortableAssetItem.jsx
import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ReactComponent as GrabIcon } from "../../../assets/grabIcon.svg";
import styles from './BillNavigation.module.css';
import { useTranslation } from "react-i18next";

const SortableAssetItem = ({ asset, index }) => {
    const { t } = useTranslation("navbarAdmin");
  const {
    attributes,
    listeners,
    setActivatorNodeRef,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: asset.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={styles.assetItem}
    >
      <div className={styles.infoParameterItem}>
        <GrabIcon
          ref={setActivatorNodeRef}
          {...listeners}
          {...attributes}
          style={{ cursor: "grab", margin: "0 10px", outline: "none" }}
        />
        {asset.name || t('assetName')}
      </div>
    </li>
  );
};

export default SortableAssetItem;
