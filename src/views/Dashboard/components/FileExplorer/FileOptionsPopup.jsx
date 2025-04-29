// src/components/Popups/FileOptionsPopup.js
import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import styles from "./FileExplorer.module.css";
import { useTranslation } from "react-i18next";

// 🔹 Componente Base Reutilizable
const PopupBase = ({ onClose, style, options, parentRef }) => {
  const popupRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        popupRef.current &&
        !parentRef?.contains(event.target) &&
        !popupRef.current.contains(event.target)
      ) {
        onClose();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose, parentRef]);

  return ReactDOM.createPortal(
    <div ref={popupRef} className={styles.optionsPopup} style={style}>
      {options.map(({ label, onClick }) => (
        <button
          key={label}
          className={styles.optionItem}
          onClick={() => {
            onClick();
            onClose();
          }}
        >
          {label}
        </button>
      ))}
    </div>,
    document.body
  );
};

// 🔹 Componente para Archivos
export const FileOptionsPopup = ({
  onClose,
  style,
  onDownload,
  onShare,
  onDelete,
  parentRef,
}) => {
  const { t } = useTranslation("PanelTemplate");

  const fileOptions = [
    { label: t('download'), onClick: onDownload },
    { label: t('share'), onClick: onShare },
    { label: t('delete'), onClick: onDelete },
  ];

  return (
    <PopupBase
      onClose={onClose}
      style={style}
      options={fileOptions}
      parentRef={parentRef}
    />
  );
};

// 🔹 Componente para Carpetas
export const FolderOptionsPopup = ({
  onClose,
  style,
  onRename,
  onDelete,
  parentRef,
  onDuplicate
}) => {
  const { t } = useTranslation("PanelTemplate");

  const folderOptions = [
    { label: t('rename'), onClick: onRename },
    { label: t('deleteFolder'), onClick: onDelete },
    { label: t('duplicateFolder'), onClick: onDuplicate },
  ];

  return (
    <PopupBase
      onClose={onClose}
      style={style}
      options={folderOptions}
      parentRef={parentRef}
    />
  );
};
