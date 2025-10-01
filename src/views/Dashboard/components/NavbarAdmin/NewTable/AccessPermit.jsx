import { shallowEqual } from "react-redux";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import styles from "./NewTable.module.css";
import { ReactComponent as Copy } from "../../../assets/icon-copy.svg";
import { ReactComponent as GreenCopyIcon } from "../../../assets/greenCopyIcon.svg";
import OptionsSwitchComponent from "../../OptionsSwichComponent/OptionsSwitchComponent";

const AccessPermit = ({ tableData, setTableData }) => {
  const { t } = useTranslation("navbarAdmin");

  const { workspaces, selectedWorkspaceId } = useSelector(
    (state) => ({
      workspaces: state.workspace.workspaces,
      selectedWorkspaceId: state.workspace.selectedWorkspaceId,
    }),
    shallowEqual
  );

  const currentWorkspace = workspaces?.find(ws => ws._id === selectedWorkspaceId);
  const [showAlert, setShowAlert] = useState(false);
  const handleCopyInviteLink = async () => {
    if (!selectedWorkspaceId) {
      console.warn("No hay workspace seleccionado para copiar el enlace.");
      return;
    }

    const baseUrl = window.location.origin;
    const acceptUrl = `${baseUrl}/admin/home/accept-invite/${selectedWorkspaceId}/settings/workspace`;

    try {
      await navigator.clipboard.writeText(acceptUrl);
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 2000);
    } catch (err) {
      console.error("Error al copiar el enlace:", err);
      const textArea = document.createElement("textarea");
      textArea.value = acceptUrl;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
      } catch (fallbackErr) {
        console.error("Fallback copy también falló:", fallbackErr);
      }
      document.body.removeChild(textArea);
    }
  };
  return (
    <div className={`${styles.fieldContainer} ${styles.AccessPermitContainer}`}>
      <div className={styles.accessPermitHeader}>
        <div>
          <p className={styles.fieldLabel}>{t("tableName")}</p>
          <div className={styles.AccessPermitType}>
            {tableData?.AccessPermitType == "private" ? (
              <>{t("private")}</>
            ) : (
              <>{t("public")}</>
            )}
            <OptionsSwitchComponent
              marginLeft="auto"
              isChecked={tableData.AccessPermitType === "public"}
              blackBg={true}
              setIsChecked={(isChecked) =>
                setTableData((prev) => ({
                  ...prev,
                  AccessPermitType: isChecked ? "public" : "private",
                }))
              }
            />
          </div>
        </div>
      </div>

      <div className={styles.projectLinkContainer}>
        <div className={styles.projectLinkLeft}>
          <div className={styles.projectLinkIconContainer}>
            <GreenCopyIcon />
          </div>
          <div className={styles.projectLinkText}>
            <p>{t("projectLink")}</p>
            <div className={styles.workspaceSelectorStatic}>
              {t("AnyoneWithAccessTo")}{" "}
              <strong>{currentWorkspace?.title || t("workspaceName")}</strong>
            </div>
          </div>
        </div>
          <div 
            className={styles.copyButton} 
            onClick={handleCopyInviteLink}
            style={{ cursor: 'pointer', position:"relative"}}
          >
            <Copy /> <p>{t("copy")}</p>
          {showAlert && (
            <div className={styles.copyAlert} style={{ position: 'absolute', top: '27px', right: '32px' }}>
              {t("copied")}
            </div>
          )}
          </div>
      </div>
    </div>
  );
};

export default AccessPermit;