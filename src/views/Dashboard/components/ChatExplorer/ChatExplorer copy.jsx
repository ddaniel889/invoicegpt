import styles from './ChatExplorer.module.css';
import { ChatIcon, PanelMobileIcon, FileMobileIcon, ClientIcon, BoxIcon, DotsNotification } from '../../../assets/icons/icons';

import { GetPlusButton } from '../../../assets/icons/icons';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setMenuOpen } from '../../../redux/slices/menuSlice';
import { setMenuOpenChat } from '../../../redux/slices/menuSlice';
import { setSwiped } from '../../../redux/slices/swipedSlice';
import { setSelectedPdf } from '../../../redux/slices/selectedPdfSlice';
import { setFileNameS3 } from '../../../redux/slices/fileNameS3Slice';
import { setSelectedFileS3 } from '../../../redux/slices/selectedFileS3Slice';
import { setSelectedCurrency } from '../../../redux/slices/selectedCurrencySlice';
import { setSymbolSelected } from '../../../redux/slices/symbolSelectedSlice';
import { setSelectedLocationNew } from '../../../redux/slices/selectedLocationNewSlice';

import { useEffect } from 'react';

import { useMediaQuery } from '../../../hooks/useMediaQuery';

import { useLocation } from 'react-router-dom';



const ChatExplorer = ({
    menuOpen,
    fromPath,
    t,
    user,
    numNotification,
    handleProfileClick,
}) => {
    return (
        <div
            className={`${styles.mobileMenu} ${(menuOpen && styles.activeMobileMenu) || (menuOpen && styles.activeMobileMenu)}`}
        >
            <ul>
                <li>
                    <a
                        className={fromPath == "chat" ? styles.active : ""}
                    >
                        <ChatIcon />
                        {t('chat')}
                    </a>
                </li>
                <li>
                    <a
                        href="/admin/panel"
                        className={fromPath == "panel" ? styles.active : ""}
                    >
                        <PanelMobileIcon />
                        {t('panel')}
                    </a>
                </li>
                <li>
                    <a
                        href="/admin/documents"
                        className={fromPath == "documents" ? styles.active : ""}
                    >
                        <FileMobileIcon />
                        {t('documents')}
                    </a>
                </li>
                <li>
                    <a
                        href="/admin/contacts"
                        className={fromPath == "contacts" ? styles.active : ""}
                    >
                        <ClientIcon />
                        {t('contacts')}
                    </a>
                </li>{" "}
                <li>
                    <a
                        href="/admin/products"
                        className={fromPath == "products" ? styles.active : ""}
                    >
                        <BoxIcon />
                        {t('assets')}
                    </a>
                </li>{" "}
                <li>
                    <a
                        href="/admin/notification"
                        className={`${styles.number} 
                ${fromPath == "notification" ? styles.active : ""}`}
                    >
                        <DotsNotification />
                        {t('notification')}
                        {numNotification !== 0 && <span>{numNotification}</span>}
                    </a>
                </li>
                <li>
                    {" "}
                    <div
                        onClick={handleProfileClick}
                        className={styles.profileContainer}
                    >
                        {user?.profileImage ? (
                            <img
                                className={styles.profileImage}
                                src={user?.profileImage}
                                alt=""
                            />
                        ) : (
                            <div className={styles.initials}>
                                {user?.nombre
                                    ?.split(" ")
                                    .map((letter) => letter?.[0] || "U")}
                            </div>
                        )}{" "}
                        <div className={styles.profileText}>
                            <p>{user?.nombre || t('noFound')}</p>
                            <span>{user?.role || t('noFound')}</span>
                        </div>
                    </div>
                </li>
                <li>
                    {" "}
                    <GetPlusButton />
                </li>
            </ul>
        </div>
    )
};

export default ChatExplorer;