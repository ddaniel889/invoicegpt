import React from "react";

import styles from "./AttachmentNotification.module.css";

import fileIcon from "../../../../assets/fileIcon.svg";

const parseDateToMonth = (date) => {
  const now = new Date(date);
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const year = now.getFullYear();
  return `${month}/${day}/${year}`;
}

const AttachmentNotification = ({ attachments }) => {

  return (
    <>
      {attachments.map((attachment) => {
        return (
          <div className={styles.attachment}>
            <div className={styles.icon}>
              <img src={fileIcon} alt="fileIcon" />
            </div>
            <div className={styles.content}>
              <div>
                <b> {attachment.name}</b>
                {true ? <button>Importar</button> : <span>Ya importado</span>}
              </div>
              <span>{parseDateToMonth(attachment.date)}</span>
            </div>
            <button className={styles.delete}>-</button>
          </div>
        );
      })}
    </>
  );
};

export default AttachmentNotification;
