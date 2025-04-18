import { ReactComponent as IconStar } from "./assets/star.svg";
import { ReactComponent as IconArrowConnect } from "./assets/arrow_connect.svg";
import { ReactComponent as GrayCheck } from "./assets/grayCheck.svg";
import { ReactComponent as IconArrow } from "./assets/arrow.svg";
import { ReactComponent as IconDrive } from "./assets/icon_drive.svg";
import { ReactComponent as IconDropbox } from "./assets/icon_dropbox.svg";
import { ReactComponent as IconGmail } from "./assets/icon_gmail.svg";
import { ReactComponent as IconLock } from "./assets/icon_lock.svg";
import { ReactComponent as IconOneDrive } from "./assets/icon_onedrive.svg";
import { ReactComponent as IconOutlook } from "./assets/icon_outlook.svg";
import { ReactComponent as IconSharePoint } from "./assets/icon_sharepoint.svg";
import { ReactComponent as IconSuccess } from "./assets/success.svg";

import styles from "./IniAutomate.module.css";
import Button from "../../Button/Button";
import { useTranslation } from "react-i18next";

const PanelIniAutomate = ({ typeContent }) => {
  const [t] = useTranslation("Automate");

  const automates = [
    {
      icon: <IconGmail />,
      name: t('uploadYourGmailDocuments'),
      description:
        t('connectAndUploadAttachments'),
      available: true,
      button: true,
      key: "Gmail",
    },
    {
      icon: <IconOutlook />,
      name: t('uploadYourOutlookDocuments'),
      description: t('syncYourEmails'),
      available: false,
      button: true,
      key: "Outlook",
    },
    {
      icon: <IconDrive />,
      name: t('uploadYourGoogleDriveDocuments'),
      description: t('accessYourCloud'),
      available: false,
      button: true,
      key: "Gmail",
    },
    {
      icon: <IconSharePoint />,
      name: t('uploadYourSharepointDocuments'),
      description: t('importAndOrganize'),
      available: false,
      button: true,
      key: "Gmail",
    },
    {
      icon: <IconOneDrive />,
      name: t('uploadYourOneDriveDocuments'),
      description: t('connectAndManageDocuments'),
      available: false,
      button: true,
      key: "Gmail",
    },
    {
      icon: <IconDropbox />,
      name: t('uploadYourDropboxDocuments'),
      description: t('syncAndFilterInvoices'),
      available: false,
      button: true,
      key: "Gmail",
    },
  ];

  return (
    <div className={styles.container}>
      <ul className={styles.automates}>
        {automates.map((automate, index) => (
          <li
            className={automate.available ? styles.available : styles.disabled}
            key={index}
          >
            <div className={styles.top}>
              <div className={styles.header}>
                <div className={styles.icon}>{automate.icon}</div>
                <div className={styles.info}>
                  <b>{automate.name}</b>
                  <p>{automate.description}</p>
                </div>
              </div>
            </div>
            <div className={styles.bottom}>
              <div className={styles.buttons}>
                <Button
                  action={() => {
                    typeContent("Gmail");
                  }}
                  headerStyle={{borderRadius:"999px"}}
                >
                  {t('connect')}
                  <IconArrowConnect />
                </Button>
                {/* <button
                  className={styles.button_connect}
                  onClick={() => typeContent("Gmail")}
                >
                  Conectar
                  <IconArrowConnect />
                </button> */}
                <Button type="white"
                  headerStyle={{borderRadius:"999px"}}
                  >
                   {t('added')} <GrayCheck />
                </Button>
                {/* <button
                  className={`${styles.button_connect} ${styles.button_added}`}
                >
                  Añadido <GrayCheck />
                </button> */}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PanelIniAutomate;
