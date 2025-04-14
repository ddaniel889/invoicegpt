import React from 'react'

import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import { ReactComponent as FolderIcon } from "../../assets/S3/folderMail.svg";
import { ReactComponent as CloseMenu } from "../../assets/closeMenu.svg";

import styles from './Notification.module.css'
import { useTranslation } from 'react-i18next';


const Notification = () => {
    const { t } = useTranslation("navbarAdmin");

    const handleClose = () => {

    }


    return (
        <div className={styles.popUpNotifications}>

            <HeaderCard title={`(1) ${t('unread')}`} setState={handleClose}>
                <FolderIcon className={styles.folderIcon} />
                <Button type="white" action={handleClose}>
                    <CloseMenu
                        // className={styles.closeMenu}
                    />
                </Button>
             
            </HeaderCard>


         
            <div className={styles.content}>
              
                <p>
                   {t('sendInvoices')}
                </p>
            </div>
        </div>
    )
}


export default Notification