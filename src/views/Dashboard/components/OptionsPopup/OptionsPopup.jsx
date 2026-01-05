import React, { useEffect, useRef } from "react";
import styles from "./OptionsPopup.module.css";
import { ReactComponent as DraftIcon } from "../../assets/draffIcon.svg";
import { ReactComponent as PencilEdit } from "../../assets/pencilEdit.svg";
import { ReactComponent as TalkWithIASidebar } from "../../assets/talkWithIASidebar.svg";
import { ReactComponent as IconDocument } from "../PanelTemplate/HomeExplorer/assets/icon-document.svg";
import { ReactComponent as NewTagsIcon } from '../TablesComponents/TablesContainer/firstPartHeader/assets/headerTableIcon1.svg';

const OptionsPopup = ({ options, close, style, father }) => {
  const popupRef = useRef(null);

  console.log('options', options)


  const optionsIcons = {
    talkToAI: <TalkWithIASidebar />,
    seeDocumentAssociated: <IconDocument />,
    addTag: <NewTagsIcon />,
    edit: <PencilEdit />,
    draft: DraftIcon,
  }

  useEffect(() => {
    if (popupRef.current) {
      const rect = popupRef.current.getBoundingClientRect();
      const overflowBottom = rect.bottom > window.innerHeight;

      if (overflowBottom) {
        popupRef.current.style.top = `${parseInt(style.top) - rect.height}px`;
      }
    }
  }, [style]);

  return (
    <>
      <div
        className={styles.bg}
        onClick={(e) => {
          e.stopPropagation();
          close(null);
        }}
      ></div>
      <div ref={popupRef} className={styles.OptionsPopupContainer} style={style}>
        {options.map((option, index) => (
          <div
            style={{color: father === "popup" && index === options.length - 1 ? "#E7000B" : father === "popup" ? "#000" : "" }}
            key={index}
            onClick={option.onClick}
            className={`${option.askAi && styles.askAi}
             ${option.key === "highlighted" && styles.highlighted} 
             ${father === "popup" && styles.popupOptions}
             ${option.key === "seeDocumentAssociated" && styles.seeDocumentAssociated}
             ${option.key === "addTag" && styles.addTag}
             ${option.key === "delete" && styles.delete}
             ${option.key === "talkToAI" && styles.talkToAI}
             `}
          >
           {father === "popup" &&  [option.icon]} {option.label}
          </div>
        ))}
      </div>
    </>
  );
};

export default OptionsPopup;
