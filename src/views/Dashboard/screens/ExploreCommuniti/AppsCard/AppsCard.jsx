import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import React from "react";
import styles from "../CardExplore/CardExplore.module.css";
import { ReactComponent as StarMarketplace } from "../../../assets/starMarketplace.svg";
import { setShowModal } from "../../../../../slices/userSlices";

const AppsCard = ({ app }) => {
  const [t] = useTranslation("ChatView");
  const dispatch = useDispatch();
  return (
    <div
      className={styles.appsCard}
      onClick={() => {
        dispatch(
          setShowModal({
            modal: "infoExploreCommunity",
            type: "app",
            selectedOptionCommunity: app,
          })
        );
      }}
    >
      <div className={styles.appsCardImage}>
        {app?.image ? (
          <img src={app?.image} alt="ImageEmpty" />
        ) : (
          <div className={styles.imageDefault}></div>
        )}
      </div>
      <div className={styles.appsCardContent}>
        <div className={styles.appsInfo}>
          <p className={styles.appsCardTitle}>{app?.name || t("appName")}</p>
          <span>{app?.description || t("appDescription")}</span>
          <div className={styles.textContainer}>
            <span className={styles.colorGrey}>
              {t(`${t("usedBy")} 99 ${t("users")}`)}
            </span>
            <StarMarketplace />
            <span>4.5</span>
          </div>
        </div>

        <div className={styles.appTryApp}>
          <span>{app?.category || t("category")}</span>
          <div className={styles.appTryAppContainer}>
            <span className={styles.tryApp}>{t("tryApp")}</span>
            <span className={styles.priceApp}>{t("price")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppsCard;
