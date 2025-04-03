import React from "react";
import closeMenu from "../../assets/closeMenu.svg";
import styles from "./HeaderCard.module.css";
import { ReactComponent as Arrow } from "../../assets/ArrowLeftWhite.svg";
const HeaderCard = ({
  title,
  children,
  setState,
  headerStyle = {},
  titleStyle = {},
  setIsModalAutomate,
}) => {
  return (
    <header className={styles.newTagHeader} style={headerStyle}>
      <div className={styles.leftSide}>
        <button
          type="button"
          className={styles.iconContainer}
          onClick={(e) => {
            e.stopPropagation();
            setState(false);
            setTimeout(() => {
              setIsModalAutomate && setIsModalAutomate(true);
            }, 300);
          }}
        >
          <Arrow />
        </button>
        <h3 style={titleStyle}>{title}</h3>
      </div>
      <div className={styles.rightSide}>{children}</div>
    </header>
  );
};

export default HeaderCard;
