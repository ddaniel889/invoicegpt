import React, { useState } from "react";
import styles from "./MobileAsidebarNavigation.module.css";

import { ReactComponent as ChatIcon } from "../../../assets/chatBlack.svg";
import { ReactComponent as PanelMobileIcon } from "../../../assets/panelBlack.svg";
import { ReactComponent as FileMobileIcon } from "../../../assets/documentsBlack.svg";
import { ReactComponent as BoxIcon } from "../../../assets/assetsBlack.svg";
import { ReactComponent as DotsNotification } from "../../../assets/dotsNotificationBlack.svg";
import { ReactComponent as ClientIcon } from "../../../assets/contactsBlack.svg";
import { useSelector } from "react-redux";
import GetPlusButton from "../../GetPlusButton/GetPlusButton.jsx";
import { ReactComponent as Plusgreen } from "../../../assets/plusIconGreen2.svg";
import { useTranslation } from "react-i18next";

const MobileAsidebarNavigation = ({
  menuOpen,
  setMenuOpen,
  menuOpenChat,
  setMenuOpenChat,
  fromPath,
  setShowPlusModal,
  setIsOpen,
}) => {
  const { t } = useTranslation("navbarAdmin");

  const [numNotification, setNumNotification] = useState(0);

  const { user } = useSelector((state) => state.user);
  const [clickCount, setClickCount] = useState(0);
  const [clickTimer, setClickTimer] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleProfileClick = () => {
    setClickCount((prev) => prev + 1);

    if (clickTimer) {
      clearTimeout(clickTimer);
    }

    const timer = setTimeout(() => {
      if (clickCount === 0) {
        // Single click
        setShowSidebar(!showSidebar);
      } else {
        // Double click
        // window.location.href = "/admin/home";
        navigate("/admin/home");
      }
      setClickCount(0);
    }, 300); // 300ms window for double click

    setClickTimer(timer);
  };

  return (
    <>
      <div
        className={`${styles.mobileMenuOverlay} ${(menuOpen && styles.activeMenuOverlay) || (menuOpenChat && styles.activeMenuOverlay)} `}
        onClick={() => {
          setMenuOpenChat !== undefined && setMenuOpenChat(false);
          setMenuOpen(false);
        }}
      ></div>
      <div
        className={`${styles.mobileMenu} ${(menuOpen && styles.activeMobileMenu) || (menuOpenChat && styles.activeMobileMenu)}`}
      >
        <ul>
          <li>
            <a
              href="/admin/chat"
              className={`${fromPath == "chat" ? styles.active : ""} ${styles.bigger}`}
            >
              <div className={styles.svgContainer}>
                <ChatIcon />
              </div>
              {t('chat')}
            </a>
          </li>
          <li>
            <a
              href="/admin/panel"
              className={fromPath == "panel" ? styles.active : ""}
            >
              <div className={styles.svgContainer}>
                <PanelMobileIcon />
              </div>
              {t('panel')}
            </a>
          </li>
          {/* <li>
            <a
              href="/admin/documents"
              className={fromPath == "documents" ? styles.active : ""}
            >
              <div className={styles.svgContainer}>
                <FileMobileIcon />
              </div>
              Documentos
            </a>
          </li> */}
          <li>
            <a
              href="/admin/contacts"
              className={`${fromPath == "contacts" ? styles.active : ""} ${styles.bigger}`}
            >
              <div className={styles.svgContainer}>
                <ClientIcon />
              </div>
              {t('contacts')}
            </a>
          </li>{" "}
          <li>
            <a
              href="/admin/assets"
              className={`${fromPath == "assets" ? styles.active : ""} ${styles.bigger}`}
            >
              <div className={styles.svgContainer}>
                <BoxIcon />
              </div>
              {t('assets ')}
            </a>
          </li>{" "}
          <li>
            <a
              href="/admin/notification"
              className={`${styles.number} 
          ${fromPath == "notification" ? styles.active : ""} ${styles.bigger}`}
            >
              <div className={styles.svgContainer}>
                <DotsNotification />
              </div>
              {t('notifications')}
              {numNotification !== 0 && <span>{numNotification}</span>}
            </a>
          </li>
          <li>
            {" "}
            <div
              onClick={handleProfileClick}
              className={styles.profileContainer}
            >
              {user?.profileImage && !imageError ? (
                <img
                  className={styles.profileImage}
                  src={user.profileImage}
                  alt={t('userProfilePicture')}
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className={styles.initials}>
                  {user?.nombre?.split(" ").map((word) => word[0] || "U")}
                </div>
              )}
              <div className={styles.profileText}>
                <p>{user?.nombre || t('noFound')}</p>
                <span>{user?.role || t('noFound')}</span>
              </div>
            </div>
          </li>
          <li>
            {" "}
            <div className={styles.fileExplorerGetPlusContainer}>
              <GetPlusButton
                action={() => {
                  setMenuOpen(false);
                  setShowPlusModal(true);
                }}
              />
              <div
                className={styles.moreGreen}
                onClick={() => {
                  setMenuOpen(false);
                  setIsOpen(true);
                }}
              >
                <Plusgreen />
              </div>
            </div>
          </li>
        </ul>
      </div>
    </>
  );
};

export default MobileAsidebarNavigation;
