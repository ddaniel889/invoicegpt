import React from "react";
import styles from "./InviteToWorkspace.module.css";
import ModalBlackBgTemplate from "../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../../HeaderCard/HeaderCard";
import Button from "../../Button/Button";
import { ReactComponent as TwoPeopleGreen } from "../../../assets/TwoPeopleGreen.svg";
import { ReactComponent as StarIcon } from "../../../assets/RoundedStar.svg";
import { useTranslation } from "react-i18next";
import EditableInput from "../../AccountSettings/EditableInput/EditableInput";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import AvailableRoles from "../WorkspaceSection/AvailableRoles";
import { useDispatch } from "react-redux";
import { inviteMembersToWorkspaceAction } from "../../../../../actions/workspaces";
const InviteToWorkspace = ({
  setShowInviteToWorkspace,
  userToInvite,
  setUserToInvite,
  setShowMergePlan,
  workspaceData,
  setWorkspaceData,
}) => {
  const [t] = useTranslation("accountSetting");
const dispatch = useDispatch()
  const close = () => {
    setShowInviteToWorkspace(false);
    setUserToInvite(null)
  };

  const handleChange = ({ name, newValue }) => {
    const updatedData = { ...userToInvite, [name]: newValue };
    setUserToInvite(updatedData);
  };

  const inviteMembersToWorkspace = async () => {
const res = await dispatch(inviteMembersToWorkspaceAction({emails:userToInvite?.userEmail, workspaceId:workspaceData._id, role:userToInvite?.role }))
console.log('respuesta de invitar miembros',res)
  }

  return (
    <ModalBlackBgTemplate
      close={close}
      customStyle={{
        maxWidth: "700px",
        width: "100vw",
        height: "80vh",
        minHeight: "80vh",
      }}
    >
      <HeaderCard
        title={`${t("inviteTo")} `}
        setState={close}
        titleStyle={{ fontSize: " clamp(9px, 1.5vw, 18px)" }}
      >
        <Button type="white">{t("cancel")}</Button>
        <Button type="green" action={inviteMembersToWorkspace}>
          {t("invite")}
        </Button>
      </HeaderCard>
      <div className={styles.InviteToWorkspaceContent}>
        <div className={styles.workspaceSectionLabel}>
          <div className={styles.mergPlanContainer}>
            <div>
              <div className={styles.emailContainer}>
                <p>{t("email")}</p>
                <span>{t("emailsSeparatedByComma")}</span>
              </div>
              <div className={styles.inputContainer}>
                <TwoPeopleGreen />
                <input
                  type="text"
                  placeholder="example@gmail.com"
                  value={userToInvite?.userEmail}
                  onChange={(e) =>
                    handleChange({
                      name: "userEmail",
                      newValue: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.workspaceSectionLabel}>
          <p>{t("invitationEmail")}</p>

          <Button headerStyle={{ borderRadius: "999px" }} type="white">
            {t("see")}
          </Button>
        </div>

        <AvailableRoles
          workspaceData={workspaceData}
          setWorkspaceData={setWorkspaceData}
          setUserToInvite={setUserToInvite}
          userToInvite={userToInvite}
          InviteToWorkspace={true}
        />
      </div>
    </ModalBlackBgTemplate>
  );
};

export default InviteToWorkspace;
