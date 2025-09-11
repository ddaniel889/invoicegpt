import { useTranslation } from "react-i18next";
import React, { useEffect, useRef, useState } from "react";
import styles from "./NewBIll.module.css";
import { ReactComponent as GrabIcon } from "../../assets/grabIcon.svg";
import EditableInput from "../../screens/Contacts/EditableInput/EditableInput";
import {

  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from '@dnd-kit/utilities';



const SortableItem = ({ parameter,
  index,
  showEyes,
  showButtonAdd,
  setShowEyes,
  setShowButtonAdd,
  setShowEye,
  showEye,
  handleHidden,
  addParameterColumn,
  deleteParameter,
  type, father,
  action, TruncatedText,
  typeIcons,
  isOpen, isHover,
  isGroupDragging = false,
  groupId = null,
  showSubtitlesOnly = false,
  onSubtitleClick = null,
  searchTerm = "",
  parameters = [],
  handleEditParameter = null,
  tableId = null,
  tableData = null,
  addParameter = null,
  setCurrentParameter = null,
  data = null,
  setCurrentLocalParameter = null,
  canEdit,
  canDelete
}) => {
  const {
    attributes,
    listeners,
    setActivatorNodeRef,
    setNodeRef,
    transform,
    transition,

  } = useSortable({ id: parameter.id || parameter._id });

  console.log(parameter)

  const [t] = useTranslation("navbarAdmin");
  const [isEditing, setIsEditing] = useState(false);
  const [parameterName, setParameterName] = useState(parameter.name);
  const [parameterSubName, setParameterSubName] = useState(parameter.subName);
  const [showVariableTooltip, setShowVariableTooltip] = useState(false);
  const firstInputRef = useRef(null);
  useEffect(() => {
    if (isEditing && firstInputRef.current) {
      firstInputRef.current.focus();

    }
  }, [isEditing]);
  const getAdjacentCodeColumns = () => {
    const currentIndex = parameters.findIndex(p => p.id === parameter.id);
    if (currentIndex === -1) return { hasPreviousCode: false, hasNextCode: false };

    const previousColumn = parameters[currentIndex - 1];
    const nextColumn = parameters[currentIndex + 1];

    const isLastElement = currentIndex === parameters.length - 1;

    return {
      hasPreviousCode: previousColumn && previousColumn.hasOwnProperty('code'),
      hasNextCode: (nextColumn && nextColumn.hasOwnProperty('code')) || isLastElement
    };
  };

  const { hasPreviousCode, hasNextCode } = getAdjacentCodeColumns();


  const style = {
    transform: CSS.Transform.toString(transform),
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
  };



  const handleClick = () => {
    if (parameter.code && !showSubtitlesOnly) {
      onSubtitleClick(parameter.code);
    }
  };

  if (searchTerm && !parameter.name.toLowerCase().includes(searchTerm.toLowerCase())) {
    return null;
  }


    return (

      <li
        className={`${type === "popup" && styles.displayList} ${styles.tooltipContainer}`}
        ref={setNodeRef}
        style={style}
        onClick={handleClick}
      >
        <div className={styles.contentParameterItemContainer}>
          <div
            className={`${styles.infoParameterItem} `}
          >
            {true  && (
              <GrabIcon
                ref={(showSubtitlesOnly && parameter.code) ? setActivatorNodeRef : parameter.hasOwnProperty("category") ? setActivatorNodeRef : null}
                {...((showSubtitlesOnly && parameter.code) ? listeners : parameter.hasOwnProperty("category") ? listeners : {})}
                {...((showSubtitlesOnly && parameter.code) ? attributes : parameter.hasOwnProperty("category") ? attributes : {})}
                onClick={!showSubtitlesOnly && parameter.code ? handleClick : undefined}
                style={{
                  cursor: showSubtitlesOnly ? "grab" : "pointer",
                  margin: "0px 10px 0px 2px",
                  outline: "none"
                }}
              />)}
                <div>
                    <div className={styles.textContainer}>
                <EditableInput
                          nameInput={"title"}
                          placeholderInput={t(parameter.title) || t("enterANameAsset")}
                          placeholderSpan={t(parameter.title) || t("name")}
                        //   isEditing={inputsEditing.name}
                          value={t(parameter.title)}
                          showEditButton={true}
                          inputVisible={true}
                        //   onChange={(e) => {
                        //     setParameter({
                        //       ...parameter,
                        //       name: e.target.value,
                        //     });
                        //   }}
                        //   onClick={() =>
                        //     setInputsEditing((prev) => ({
                        //       ...prev,
                        //       name: !prev.name,
                        //     }))
                        //   }
                          newFormat={true}
                        ></EditableInput>

<EditableInput
                          nameInput={"description"}
                          placeholderInput={t(parameter.description) || t("enterANameAsset")}
                          placeholderSpan={t(parameter.description) || t("name")}
                        //   isEditing={inputsEditing.name}
                          value={t(parameter.description)}
                          showEditButton={true}
                          inputVisible={true}
                        //   onChange={(e) => {
                        //     setParameter({
                        //       ...parameter,
                        //       name: e.target.value,
                        //     });
                        //   }}
                        //   onClick={() =>
                        //     setInputsEditing((prev) => ({
                        //       ...prev,
                        //       name: !prev.name,
                        //     }))
                        //   }
                          newFormat={true}
                        ></EditableInput>
                    </div>
                  
                </div>
          </div>

        </div>

      </li>
    );
  


};

export default SortableItem