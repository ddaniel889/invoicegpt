import React, { forwardRef, memo } from "react";
import styles from "./SearchIconWithIcon.module.css";
import searchMagnify from "../../assets/searchMagnify.svg";
import newChatIcon from "../../assets/newChatIcon.svg"
import newChatWithAgent from "../../assets/newChatWithAgent.svg"
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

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
        handleSendMessage,
        setNewChat
      },
      ref
    ) => {
      const { t } = useTranslation("dashboard");
      const {agentId} = useParams()
      
      const navigate = useNavigate()


      const onClicNewChat = (e) => {       
        //const handleSendMessage = async (text = false, agent, agentId, file) => {
          setNewChat(true)
        handleSendMessage("","", selectedAgent.name,agentId,"",true )
        // const new_id = uuidv4();
        // localStorage.setItem("selectedChatId", "");
      // navigate(`/admin/chat/${agentId}/${new_id}`);
      }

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
          <div className={styles.imageHover}>
          {selectedAgent ?  <img onClick={(e) => { e.stopPropagation();
            onClicNewChat(e)}} className={classNameIconRight} src={newChatWithAgent} alt="newChatIcon" />
            : <img
            src={iconRight}
            className={classNameIconRight}
            onClick={onClickIconRight}
            />
          }
          <div className={styles.shadowContainer} ></div>
          </div>
        </div>
      );
    }
  )
);

export default SearchIconWithIcon;
