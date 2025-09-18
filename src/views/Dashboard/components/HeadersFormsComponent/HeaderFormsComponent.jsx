import React from "react";
import { useSelector, shallowEqual } from "react-redux";
import { useTranslation } from "react-i18next";

import styles from "./HeaderFormsComponent.module.css";

import { ReactComponent as IconAuth } from "../../assets/icon-auth.svg";
import { ReactComponent as IconChat } from "../../assets/icon-chat.svg";
import { ReactComponent as IconSetting } from "../../assets/icon-settings.svg";
import { ReactComponent as OutlookIcon } from "../../assets/outlook.svg";

import CustomDropdown from "../CustomDropdown/CustomDropdown";

const HeaderFormsComponent = ({
  icon,
  action,
  emailConnections = [],
  selectedEmailConnection,
  setSelectedEmailConnection = () => { },
  placeholder,
  headerStyle = {},
  emailConnectionsId = [],
  handleConfigurationChange,
  CustomDropdownOptionStyles,
  type,
  setIsOpenAutomate,
  isOpenAutomate,
  setToggleChatSettings,
  toggleChatSettings,
  roleAutomate
}) => {
  const { t } = useTranslation('Preview')
  const { workspaces, selectedWorkspaceId } = useSelector(
    (state) => ({
      workspaces: state.workspace.workspaces,
      selectedWorkspaceId: state.workspace.selectedWorkspaceId,
    }),
    shallowEqual
  );

  return (
    <div className={styles.header} style={headerStyle}>
      {roleAutomate !== 'workflow' && (
        <div className={styles.headerMail}>
          {/* <div className={styles.iconContainer}>{icon}</div> */}
          <div className={styles.iconContainer}>
            {/* <img
              src={icon}
              alt="icon"
            /> */}
            <OutlookIcon/>
            {/* {icon} */}
          </div>
          <CustomDropdown
            options={emailConnections}
            isEmail={true}
            height="27px"
            borderRadius="0px 8px 8px 0px"
            placeholder={placeholder || t('addAnEmailAccount')}
            selectedOption={selectedEmailConnection}
            setSelectedOption={setSelectedEmailConnection}
            emailsDropdown={true}
            emailConnectionsId={emailConnectionsId}
            fromHeader={true}
            handleConfigurationChange={handleConfigurationChange}
            customStylesOptions={CustomDropdownOptionStyles}
            type={type}
          />
        </div>
      )}
      <div className={styles.addConnection} >
        <div>
          <button
            onClick={() => setToggleChatSettings('setting')}
            className={toggleChatSettings === 'setting' ? styles.active : ''}
          >
            <IconSetting />
            <p>setting</p>
          </button>
          <button
            onClick={() => setToggleChatSettings('chat')}
            className={toggleChatSettings === 'chat' ? styles.active : ''}
          >
            <IconChat />
            <p>chat</p>
          </button>

        </div>
        {(type !== 'facturagpt' && roleAutomate !== 'workflow') && (
          <div>
            {type !== "XML" ? (
              <button className={styles.iconAuth} onClick={() => type !== "XML" && action()}>
                <IconAuth />
              </button>
            ) : ""}
          </div>
        )}
      </div>

    </div>
  );
};

export default HeaderFormsComponent;
