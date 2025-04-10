import React from "react";
import closeMenu from "../../assets/closeMenu.svg";
import styles from "./HeaderCard.module.css";
import { ReactComponent as Arrow } from "../../assets/ArrowLeftWhite.svg";
import Button from "../Button/Button";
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
        <Button
          action={(e) => {
            e.stopPropagation();
            setState(false);
            setTimeout(() => {
              setIsModalAutomate && setIsModalAutomate(true);
            }, 300);
          }}
          headerStyle={{ padding: "8px 12px" }}
        >
          <Arrow />
        </Button>

        <h3 style={titleStyle}>{title}</h3>
      </div>
      <div className={styles.rightSide}>{children}</div>
    </header>
  );
};

export default HeaderCard;
