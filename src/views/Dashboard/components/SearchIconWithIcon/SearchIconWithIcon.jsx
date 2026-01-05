import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { v4 as uuidv4 } from "uuid";
import React, { forwardRef, memo, useEffect} from "react";
import styles from "./SearchIconWithIcon.module.css";
import {ReactComponent as SearchRed} from "../../assets/searchRed.svg";
import newChatIcon from "../../assets/newChatIcon.svg"
import newChatWithAgent from "../../assets/newChatWithAgent.svg"
import searchMagnify from "../../assets/searchMagnify.svg";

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
        onBlurP,
        selectedAgent,
        father,
        count,
        customShadowContainer,
        readOnly = false,
        slash = false,
        customSearchInputWrapper,
        customInputStyle,
        disabled,
        colorGray = false,
        customColorIconAndSlash
      },
      ref
    ) => {
      const { t } = useTranslation("dashboard");
      const {agentId} = useParams()
      const navigate = useNavigate()
      const location = useLocation();

      useEffect(() => {
  if(!(father === "contacts" || father === "assets" || father === "notifications" || father === "docs")) return;
    if(location.search){
          let path = location.search.slice(1,)
            if(path.includes("&")){
            const searchParams = new URLSearchParams(location.search);
           const valorOriginal = decodeURIComponent(searchParams.get('search') || '');
            if(searchTerm !== valorOriginal && valorOriginal) {
          setTimeout(()=>{
            addFilterPath(valorOriginal)
            setSearchTerm(valorOriginal)
          },50)
        }
            } else {
              if(location.search.split("=")[0] == "?search"){
         const searchParams = new URLSearchParams(location.search);
        const valorOriginal = decodeURIComponent(searchParams.get('search') || '');
        if(searchTerm !== valorOriginal) {
          setTimeout(()=>{
            addFilterPath(valorOriginal)
            setSearchTerm(valorOriginal)
          },50)
        }
      }
            }

    }
  
  },[location.search])

  const addFilterPath = (nuevoFiltro) => {
    const searchParams = new URLSearchParams(location.search);
    searchParams.set('search', nuevoFiltro);

    navigate({
      pathname: location.pathname,
      search: `?${searchParams.toString()}`,
    }, { replace: true }); 
  }

      const onClicNewChat = (e) => {       
        const new_id = uuidv4();
        localStorage.setItem("selectedChatId", "");
       navigate(`/admin/chat/${agentId}/${new_id}`);
      }

      return (
        <div className={`${styles.searchContainer} 
        ${father === "clientNewBill" && styles.clientSearchContainer} 
        ${father === "InvoiceNewBill" && styles.invoiceNewBillSearchContainer}
        ` } style={{ ...stylesComponent }}>
          <div className={`${styles.searchInputWrapper} ${slash && styles.slashInputWrapper} ${colorGray && styles.colorGrayInputWrapper}`} style={customSearchInputWrapper}>
            <div className={styles.searchIcon}>
             {slash ? <SearchRed style={{width: "16px", height: "16px", ...customColorIconAndSlash}}/> : <img src={searchMagnify} alt="searchMagnify" />}
            </div>
            <input
              ref={ref}
              type="text"
              autoComplete="off"
              readOnly={readOnly}
              placeholder={placeholder || t('placeholder')}
              className={`${styles.searchInput}`}
              style={customInputStyle}
              value={searchTerm}
              onChange={!disabled ? (e) => {setSearchTerm(e.target.value)
                if(father === "contacts" || father === "assets" || father === "notifications" || father === "docs") addFilterPath(e.target.value)
              } : undefined}
              onFocus={!disabled ? onFocusP : undefined}
              onBlur={!disabled ? onBlurP : undefined}
            />
              {slash && <div className={styles.slash} style={customColorIconAndSlash} onClick={() => {setSearchTerm(""); ref.current.focus();}}>
                /
              </div>
            }
            {children}
          </div>
          <div className={styles.imageHover}>
          {selectedAgent ?  <img onClick={(e) => { e.stopPropagation();
            onClicNewChat(e)}} className={classNameIconRight} src={newChatWithAgent} alt="newChatIcon" />
            : <>
            <img
            src={iconRight}
            className={classNameIconRight}
            onClick={onClickIconRight}
            />
            {count > 0 && (
                <div className={styles.count}>
                  {count}
                </div>
              )}
            </>
          }
          <div className={styles.shadowContainer} style={customShadowContainer} ></div>
          </div>
        </div>
      );
    }
  )
);

export default SearchIconWithIcon;
