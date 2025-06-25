
import React from "react";
import styles from "./CompatibleProgramsSection.module.css";
import { ReactComponent as ExcelCircle } from "../../assets/excelCircle.svg";
import { ReactComponent as DriveCircle } from "../../assets/driveCircle.svg";
import { ReactComponent as GmailCircle } from "../../assets/gmailCircle.svg";
import { ReactComponent as OneDriveCircle } from "../../assets/oneDriveCircle.svg";
import { ReactComponent as OutlookCircle } from "../../assets/outlookCircle.svg";
import { ReactComponent as SharePointCircle } from "../../assets/sharePointCircle.svg";
import { ReactComponent as WhatsappCircle } from "../../assets/whatsappCircle.svg";
import { ReactComponent as StripeCircle } from "../../assets/stripeCircle.svg";
import { ReactComponent as PaypalCircle } from "../../assets/paypalCircle.svg";
import { ReactComponent as A3Circle } from "../../assets/a3Circle.svg";
import { ReactComponent as OdooCircle } from "../../assets/odooCircle.svg";
import { ReactComponent as EsPublicoCircle } from "../../assets/esPublicoCircle.svg";
import { ReactComponent as HoldedCircle } from "../../assets/holdedCircle.svg";
import { ReactComponent as DropBoxCircle } from "../../assets/dropboxCircle.svg";
import { ReactComponent as HubSpotCircle } from "../../assets/hubSpotCircle.svg";
import { ReactComponent as AgenciaTributariaCircle } from "../../assets/agenciaTributariaCircle.svg";

const CompatibleProgramsSection = () => {
  return (
    <div className={styles.compatibleProgramsSection}>
      <ExcelCircle className={styles.icon} />
      <DriveCircle className={styles.icon} />
      <GmailCircle className={styles.icon} />
      <OneDriveCircle className={styles.icon} />
      <OutlookCircle className={styles.icon} />
      <SharePointCircle className={styles.icon} />
      <WhatsappCircle className={styles.icon} />
      <StripeCircle className={styles.icon} />
      <PaypalCircle className={styles.icon} />
      <A3Circle className={styles.icon} />
      <OdooCircle className={styles.icon} />
      <EsPublicoCircle className={styles.icon} />
      <HoldedCircle className={styles.icon} />
      <DropBoxCircle className={styles.icon} />
      <HubSpotCircle className={styles.icon} />
      <AgenciaTributariaCircle className={styles.icon} />
    </div>
  );
};

export default CompatibleProgramsSection;
