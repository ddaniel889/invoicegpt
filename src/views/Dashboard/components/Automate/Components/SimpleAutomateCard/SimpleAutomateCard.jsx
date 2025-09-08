import React, { useState, useEffect } from "react";
import styles from "./SimpleAutomateCard.module.css";
import OptionsSwitchComponent from "../../../OptionsSwichComponent/OptionsSwitchComponent";
import { formatAgoDate } from "../../../../../../utils/agoDateUtil";
import { useTranslation } from "react-i18next";
import DeleteButton from "../../../DeleteButton/DeleteButton";

const SimpleAutomateCard = ({
  name,
  description,
  image,
  inputValue,
  customStyles = {},
  automateData,
  automateId,
  isActive,
  onToggleActive,
  showSwitch = false,
  onDelete,
  showDeleteButton = false,
}) => {
  const [isChecked, setIsChecked] = useState(isActive);
  const {t} = useTranslation();

  useEffect(() => {
    setIsChecked(isActive);
  }, [isActive]);

  const handleSwitchToggle = (checked) => {
    setIsChecked(checked);
    if (onToggleActive) {
      onToggleActive(automateId, checked);
    }
  };



  return (
    <div className={styles.simpleCard} style={customStyles}>
      <div className={styles.cardContentContainer}>
        <div className={styles.cardContent}>
          <div className={styles.iconContainer}>
            <img
              className={styles.icon}
              src={image}
              alt={`Icono de ${name}`}
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </div>
          <div className={styles.textContainer}>
            <h4 className={styles.name}>{inputValue || name}</h4>
            {description && <p className={styles.description}>{description}</p>}
          </div>
        </div>

        {showSwitch && (
          <div className={styles.switchContainer}>
            {/* <OptionsSwitchComponent
              blackBg={true}
              isChecked={isChecked}
              setIsChecked={handleSwitchToggle}
            /> */}
            {showDeleteButton && (
              <DeleteButton 
                action={() => {
                  if (onDelete) {
                    onDelete(automateId);
                  }
                }}
              />
            )}
          </div>
        )}
      </div>

      <div className={styles.cardFooter}>
        <div>
          <span>2890 ejecuciones</span>
          <span>98.3% éxito</span>
        </div>
        <div className={styles.cardFooterInfo}>
          <span>Gonzalo Torres</span>
          <p> {formatAgoDate({dateString: automateData.createdAt,t})}</p>
        </div>
      </div>
    </div>
  );
};

export default SimpleAutomateCard;
