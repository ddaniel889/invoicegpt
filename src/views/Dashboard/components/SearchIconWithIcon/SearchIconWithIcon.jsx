import React, { forwardRef, memo } from "react";
import styles from "./SearchIconWithIcon.module.css";
import searchMagnify from "../../assets/searchMagnify.svg";
import { useTranslation } from "react-i18next";

const SearchIconWithIcon = memo(
  forwardRef(
    (
      {
        children,
        searchTerm,
        setSearchTerm,
        iconRight,
        classNameIconRight,
        onClickIconRight,
        placeholder,
        stylesComponent = {},
        onFocusP,
        onBlurP
      },
      ref
    ) => {
      const { t } = useTranslation("dashboard");

      return (
        <div className={styles.searchContainer} style={{ ...stylesComponent }}>
          <div className={styles.searchInputWrapper}>
            <div className={styles.searchIcon}>
              <img src={searchMagnify} alt="searchMagnify" />
            </div>
            <input
              ref={ref}
              type="text"
              placeholder={placeholder || t('placeholder')}
              className={styles.searchInput}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={onFocusP}
              onBlur={onBlurP}
            />

            {children}
          </div>
          <img
            src={iconRight}
            className={classNameIconRight}
            onClick={onClickIconRight}
          />
        </div>
      );
    }
  )
);

export default SearchIconWithIcon;
