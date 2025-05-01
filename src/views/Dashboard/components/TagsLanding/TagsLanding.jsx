import React from "react";
import styles from "./TagsLanding.module.css";
import { ReactComponent as Arrow } from "../../assets/grayArrow.svg";
import { useTranslation } from "react-i18next";

import sandClockIcon from "../../assets/sandClockIcon.svg";
import checkedIconGreen from "../../assets/checkedIconGreen.svg";
import trafficLightIcon from "../../assets/trafficLightIcon.svg";
import ManagePartner from "../../assets/managePartner.svg";
import MedalIcon from "../../assets/medalIcon.svg";
import RingIcon from "../../assets/ringIcon.svg";
import PencilPaperIcon from "../../assets/pencilPaperIcon.svg";
import StadisticsIcon from "../../assets/stadisticsIcon.svg";
import MoneyIcon from "../../assets/moneyIcon.svg";
import PaperClipsIcon from "../../assets/paperClipsIcon.svg";
import RocketIcon from "../../assets/rocketIcon.svg";

const TagsLanding = () => {
  const { t } = useTranslation("Landing");

  const tags1 = [
    { icon: sandClockIcon, text: t("saveTime") },
    { icon: checkedIconGreen, text: t("realTimeData") },
    { icon: trafficLightIcon, text: t("reduceErrors") },
    { icon: ManagePartner, text: t("manageContacts") },
  ];
  
  const tags2 = [
    { icon: MedalIcon, text: t("manageAssets") },
    { icon: RingIcon, text: t("receiveNotifications") },
    { icon: PencilPaperIcon, text: t("issueInvoices") },
    { icon: StadisticsIcon, text: t("analyzeData") },
  ];
  
  const tags3 = [
    { icon: MoneyIcon, text: t("automatePayments") },
    { icon: PaperClipsIcon, text: t("connectThirdParties") },
    { icon: RocketIcon, text: t("chatWithFacturaGPT") },
  ];

  const renderTags = (tags) =>
    tags.map((tag, index) => (
      <div key={index} className={styles.tag}>
        <img src={tag.icon} alt="" />
        {tag.text} <Arrow />
      </div>
    ));

  return (
    <div className={styles.TagsLandingContainer}>
      <div className={styles.tagLanding}>{renderTags(tags1)}</div>
      <div className={styles.tagLanding}>{renderTags(tags2)}</div>
      <div className={styles.tagLanding}>{renderTags(tags3)}</div>
    </div>
  );
};

export default TagsLanding;
