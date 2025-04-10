import React from "react";

import styles from './AttachmentNotification.module.css'

import fileIcon from "../../../../assets/fileIcon.svg";


const AttachmentNotification = () => {

  const attachments = [
    {
      name: "nombre del archvio.zcl",
      time: "hace 15 minutos",
      imported: false
    },
    {
      name: "nombre del archvio.zcl",
      time: "hace 15 minutos",
      imported: false
    },
    
    
  ] 


  return (
    <>
      {attachments.map(() => {
        return (
          <div className={styles.attachment}>
            <div className={styles.icon}>
              <img src={fileIcon} alt="fileIcon" />
            </div>
            <div className={styles.content}>
              <div>
                <b>
                  nombre del archvio.zcl
                </b>
                {true ? (
                <button>
                  Importar
                </button>
                ) : (
                  <span>
                    Ya importado
                  </span>
                )}
              </div>
              <span>
                hace 15 minutos
              </span>
            </div>
            <button className={styles.delete}>
              -
            </button>
          </div>
        )
      })}
    </>
  )
}

export default AttachmentNotification;
