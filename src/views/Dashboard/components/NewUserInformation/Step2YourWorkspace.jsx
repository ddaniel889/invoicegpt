import React from "react";
import styles from "./NewUserInformation.module.css";
import ProfileModalTemplate from "../ProfileModalTemplate/ProfileModalTemplate";
import { useTranslation } from "react-i18next";
import Button from "../Button/Button";
import {ReactComponent as WorkspaceIcon} from '../../assets/WorkspaceIcon.svg'
const Step2YourWorkspace = () => {
  const { t } = useTranslation("navbarAdmin");
  return (
    <div className={styles.Step2YourWorkspaceContainer}>
      <ProfileModalTemplate
        //    image={user?.profileImage}
        //    handleContactData={({ name, newValue }) => {
        //      // Actualizar la imagen de perfil usando el sistema existente
        //      if (name === 'profileImage' && user) {
        //        dispatch(updateAccount({
        //          data: {
        //            id: user.id || user._id,
        //            profileImage: newValue
        //          }
        //        }))
        //      }
        //    }}
        //    id={user?._id}
        //    letters={user?.nombre?.split(' ').map(word => word[0] || 'U').slice(0, 2)}
        type="popup"
        sticky={true}
        customStyle={{
          height: "auto",
          width: "40%",
          aspectRatio: "1/1",
          borderRadius: "10px",
        }}
        camStyles={{
          padding: "0",
        }}
      />
      <h3>{t("whatsTheNameTeamCompany")}</h3>
      <p>{t("giveYourWorkspacesAName")}</p>

      <div className={styles.step1Form}>
        <div>
          <p>{t("workspaceName")}</p>
          <input type="text" placeholder={"Workspace 1"} />
        </div>

        <div>
          <p>{t("rol")}</p>
          <input type="text" placeholder={"Product Manager"} />
        <span className={styles.howLikeIdentifyYou}>{t("howLikeIdentifyYou")}</span>
        </div>
      </div>
      <Button type="white" headerStyle={{ borderRadius: "999px" }}>
        {t("manageWorkspace")} <WorkspaceIcon/>
      </Button>
    </div>
  );
};

export default Step2YourWorkspace;
