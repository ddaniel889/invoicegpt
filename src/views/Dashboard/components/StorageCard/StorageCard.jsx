
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect} from "react";
import styles from "./StorageCard.module.css";

import Logo from "../../assets/logo.svg"; 

import {
  getResumeAccount
} from "../../../../actions/user";
import { useTranslation } from "react-i18next";

export default function StorageCard() {
  const { t } = useTranslation("PanelTemplate");
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [usedGB, setUsedGB] = useState(0)

  const totalGB = 100;
  const [percentageUsed, setPercentageUsed] = useState(0)

  useEffect(() => {
    const fetchUsage = async () => {
      const response = await dispatch(getResumeAccount({ userId: user?.id }))
      if (response.payload?.success) {
        const usageGB = parseFloat(response.payload.resume?.s3_usage_gb || 0)
        setUsedGB(usageGB)
        setPercentageUsed((usageGB / totalGB) * 100)
      }
    }

    if (user) fetchUsage()
  }, [user, dispatch, getResumeAccount])

    return (
      <div className={styles.storageCard}>
        <header className={styles.storageHeader}>
          <img
            src={Logo}
            alt="Facturagpt Logo"
            className={styles.storageIcon}
          />
          <h2 className={styles.storageTitle}>{t("adminStorageTitle")}</h2>
        </header>
        <progress
          className={styles.storageProgress}
          value={percentageUsed}
          max="100"
        />
        <p className={styles.storageUsageText}>
          {usedGB} GB {t("usagePrefix")} {totalGB} TB {t("usageSuffix")}
        </p>
    </div>
    )
  }

