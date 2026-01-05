import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import styles from "./InfoActivity.module.css";
import codeIcon from "../../../../assets/codeIcon.svg";
import { ReactComponent as FileIcon } from "../../../../assets/fileIcon.svg";
import { ReactComponent as NewFacturaGPTGreenIcon } from "../../../../assets/newFacturaGPTGreenIcon.svg";
import NotificationComponent from "../../../../components/NotificationComponent/NotificationComponent";

// const activities = [
//   {
//     email: "johndoe@gmail.com",
//     title: "Titulo de la factura 1",
//     date: "25 Dec 2025",
//     time: "00:00 PM",
//     folder: "Q1>Facturas",
//     icon: fileIcon,
//   },
//   {
//     email: "johndoe@gmail.com",
//     title: "Titulo de la factura 2",
//     date: "25 Dec 2025",
//     time: "00:00 PM",
//     folder: "Q1>Facturas",
//     icon: fileIcon,
//   },
//   {
//     email: "johndoe@gmail.com",
//     title: "Titulo de la factura 3",
//     date: "25 Dec 2025",
//     time: "00:00 PM",
//     folder: "Q1>Facturas",
//     icon: codeIcon,
//   },
//   {
//     email: "johndoe@gmail.com",
//     title: "John Doe",
//     date: "25 Dec 2025",
//     time: "00:00 PM",
//     folder: "Q1>Facturas",
//     icon: codeIcon,
//   },
//   {
//     email: "johndoe@gmail.com",
//     title: "Titulo de la factura",
//     date: "25 Dec 2025",
//     time: "00:00 PM",
//     folder: "Q1>Facturas",
//     icon: fileIcon,
//   },
//   {
//     email: "johndoe@gmail.com",
//     title: "Titulo de la factura",
//     date: "25 Dec 2025",
//     time: "00:00 PM",
//     folder: "Q1>Facturas",
//     icon: fileIcon,
//   },
//   {
//     email: "johndoe@gmail.com",
//     title: "Titulo de la factura",
//     date: "25 Dec 2025",
//     time: "00:00 PM",
//     folder: "Q1>Facturas",
//     icon: codeIcon,
//   },
//   {
//     email: "johndoe@gmail.com",
//     title: "Titulo de la factura",
//     date: "25 Dec 2025",
//     time: "00:00 PM",
//     folder: "Q1>Facturas",
//     icon: codeIcon,
//   },

// ];

const InfoActivity = () => {
  const [t] = useTranslation("InfoContact");

  const [expandedNotifications, setExpandedNotifications] = useState({});

  const toggleNotification = (index) => {
    setExpandedNotifications((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className={styles.activityContainer}>
      <div className={styles.notificationActivity}>
        <div className={styles.notificationDot}></div>
        <div className={styles.notificationIconContainer}>
          <NewFacturaGPTGreenIcon />
          <div className={styles.typeNotification}>
            <FileIcon />
          </div>
        </div>
        <p>El sistema ha modificado el estado de </p>
        <span>560d</span>
      </div>
      {/* {activities.map((activity, index) => (
        <NotificationComponent
          handleHeaderClick={() => toggleNotification(index)}
          isActive={expandedNotifications[index]}
          data={activity}
          type="activity"
        />
      ))} */}
    </div>
  );
};

export default InfoActivity;
