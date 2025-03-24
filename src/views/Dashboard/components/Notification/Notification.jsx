import React from 'react'

import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import { ReactComponent as FolderIcon } from "../../assets/S3/folderMail.svg";
import { ReactComponent as CloseMenu } from "../../assets/closeMenu.svg";

import styles from './Notification.module.css'


const Notification = () => {

    const handleClose = () => {

    }


    return (
        <div className={styles.popUpNotifications}>

            <HeaderCard title={"(1) No leída"} setState={handleClose}>
                <FolderIcon className={styles.folderIcon} />
                <Button type="white" action={handleClose}>
                    <CloseMenu
                        // className={styles.closeMenu}
                    />
                </Button>
                {/* <Button
                    action={() => {
                    
                        handleClose();
                    }}
                >
                    Seleccionar
                </Button> */}
            </HeaderCard>


            {/* <CloseMenu
                className={styles.closeMenu}
            /> */}
            <div className={styles.content}>
                {/* <FolderIcon className={styles.folderIcon} /> */}
                {/* <span>1 Emails no Leídos</span> */}
                <p>
                    Envía facturas y presupuestos por email y podrás saber si han sido
                    leídos.
                </p>
            </div>
        </div>
    )
}


export default Notification