import React, { useState } from "react";
import styles from "./WorkspaceSection.module.css";
import { useTranslation } from "react-i18next";
import Button from "../../Button/Button";
import InputWithTitle from "../../InputWithTitle/InputWithTitle";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import OptionsSwitchComponent from "../../OptionsSwichComponent/OptionsSwitchComponent";
import { ReactComponent as SearchSVG } from "../../../assets/searchGray.svg";
import { ReactComponent as CloseXIcon } from "../../../assets/CloseXIcon.svg";
import InputComponent from "../../InputComponent/InputComponent";

const AvailableRoles = ({ workspaceData, setWorkspaceData }) => {
  const [t] = useTranslation("accountSetting");

  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [role, setRole] = useState(null);

  console.log("rolerolerolerole", role);
  console.log("workspaceDataworkspaceDataworkspaceDataworkspaceData", workspaceData);

  const encodeGroup = (perm1, perm2) => {
    return (perm1 ? 1 : 0) + (perm2 ? 2 : 0);
  };
  const decodeGroup = (value) => {
    return {
      first: Boolean(value & 1),
      second: Boolean(value & 2),
    };
  };
  const general = decodeGroup(role?.generalAccess || 0);
  const dataManagement = decodeGroup(role?.dataManagement || 0);
  const restrictions = decodeGroup(role?.restrictions || 0);
  return (
    <div className={`${styles.workspaceSectionLabel} ${styles.availableRoles}`}>
      <div className={styles.availableRolesHeader}>
        <div className={styles.availableRolesHeaderInfo}>
          <p>{t("availableRoles")}</p>
        </div>
      </div>

      {workspaceData?.roles?.length > 0 && (
        <div className={styles.tagsRole}>
          {workspaceData?.roles.map((role) => (
            <div className={styles.role}>
              {role?.title} <CloseXIcon />
            </div>
          ))}
        </div>
      )}

      <div className={styles.createRoleContainer}>
        <div className={styles.RoleSelector}>
          <div className={styles.role}>
            <input type="checkbox" />
            <div className={styles.roleInfo}>
              <p>{t("admin")}</p>
              <span>{t("adminInfo")}</span>
            </div>
          </div>
          <div className={styles.role}>
            <input type="checkbox" />
            <div className={styles.roleInfo}>
              <p>{t("editor")}</p>
              <span>{t("editorInfo")}</span>
            </div>
          </div>
          <div className={styles.role}>
            <input type="checkbox" />
            <div className={styles.roleInfo}>
              <p>{t("colaborator")}</p>
              <span>{t("colaboratorInfo")}</span>
            </div>
          </div>
        </div>
        <div className={styles.advancedOptions}>
          <InputWithTitle
            bgColor="var(--f4-background)"
            titleColor="var(--_18181b-color)"
            placeholder={t("rolName")}
            textStyles={{
              display: "flex",
              gap: "5px",
              fontWeight: 500,
              color: "var(--black-color)",

              userSelect: "none",
            }}
            inputHeight="31px"
            title=""
            onChange={(e) =>
              setRole((prev) => ({
                ...prev,
                title: e.target.value,
              }))
            }
            value={role?.title || ""}
          />

          <Button
            headerStyle={{ borderRadius: "999px" }}
            type="white"
            action={() => setShowAdvancedOptions((prev) => !prev)}
          >
            {t("advancedOptions")}
          </Button>
        </div>

        {showAdvancedOptions && (
          <div className={styles.advancedOptionsContent}>
            {/* <span>{t("restrictedAccessInfo")}</span>
            <span>{t("fullControlInfo")}</span>
            <span>{t("exclusiveRoleCreatorInfo")}</span> */}
            <div className={styles.accessSection}>
              <div className={styles.accessSectionTitle}>
                <p>{t("generalAccess")}</p>
                <span>Admin</span>
              </div>
              <div className={styles.option}>
                <p>{t("approveOrCancelDocument")}</p>
                <OptionsSwitchComponent
                  border="none"
                  marginLeft="auto"
                  blackBg={true}
                  isChecked={general.first}
                  setIsChecked={(isChecked) => {
                    const updated = encodeGroup(isChecked, general.second);
                    setRole((prev) => ({
                      ...prev,
                      generalAccess: updated,
                    }));
                  }}
                />
              </div>
              <div className={styles.option}>
                <p>{t("modifyDocumentStatuses")}</p>
                <OptionsSwitchComponent
                  border="none"
                  marginLeft="auto"
                  blackBg={true}
                  isChecked={general.second}
                  setIsChecked={(isChecked) => {
                    const updated = encodeGroup(general.first, isChecked);
                    setRole((prev) => ({
                      ...prev,
                      generalAccess: updated,
                    }));
                  }}
                />
              </div>
            </div>

            <div className={styles.accessSection}>
              <div className={styles.accessSectionTitle}>
                <p>{t("synchronizedDataManagement")}</p>
                <span>Editor</span>
              </div>
              <div className={styles.option}>
                <p>{t("creandAndModify")}</p>
                <OptionsSwitchComponent
                  border="none"
                  marginLeft="auto"
                  blackBg={true}
                  isChecked={dataManagement.first}
                  setIsChecked={(isChecked) => {
                    const updated = encodeGroup(
                      isChecked,
                      dataManagement.second
                    );
                    setRole((prev) => ({
                      ...prev,
                      dataManagement: updated,
                    }));
                  }}
                />
              </div>
              <div className={styles.option}>
                <p>{t("delete")}</p>
                <OptionsSwitchComponent
                  border="none"
                  marginLeft="auto"
                  blackBg={true}
                  isChecked={dataManagement.second}
                  setIsChecked={(isChecked) => {
                    const updated = encodeGroup(
                      dataManagement.first,
                      isChecked
                    );
                    setRole((prev) => ({
                      ...prev,
                      dataManagement: updated,
                    }));
                  }}
                />
              </div>
            </div>

            <div className={styles.accessSection}>
              <div className={styles.accessSectionTitle}>
                <p>{t("restrictions")}</p>
                {/* restrictions */}
              </div>
              <div className={styles.option}>
                <div className={styles.blockGlobalSettings}>
                  <p>{t("blockGlobalSettings")}</p>
                  <span>{t("blockAllBasicContacts")}</span>
                </div>
                <OptionsSwitchComponent
                  border="none"
                  marginLeft="auto"
                  blackBg={true}
                  isChecked={restrictions.first}
                  setIsChecked={(isChecked) => {
                    const updated = encodeGroup(isChecked, restrictions.second);
                    setRole((prev) => ({
                      ...prev,
                      restrictions: updated,
                    }));
                  }}
                />
              </div>
              <div
                className={`${styles.option} ${styles.optionsLimitedAccesToFolder}`}
              >
                <div className={styles.limitedAccesToFolder}>
                  <p>{t("limitedAccesToFolder")}</p>
                  <OptionsSwitchComponent
                    border="none"
                    marginLeft="auto"
                    blackBg={true}
                    isChecked={restrictions.second}
                    setIsChecked={(isChecked) => {
                      const updated = encodeGroup(
                        restrictions.first,
                        isChecked
                      );
                      setRole((prev) => ({
                        ...prev,
                        restrictions: updated,
                      }));
                    }}
                  />
                </div>
                <div className={styles.InputComponentContainer}>
                  <InputComponent
                    readOnly={true}
                    value={role?.workspaceLocation || ""}
                    setValue={(value) => {
                      setRole((prev) => ({
                        ...prev,
                        workspaceLocation: value, // Convertir booleano a string
                      }));
                    }}
                    textButton={t("selectLocation")}
                    placeholder={t("home")}
                    icon={<SearchSVG />}
                    // action={() => setShowSelectOutputLocation(true)}
                    fromImport={"fromImport"}
                    whiteSelectLocationBtn={true}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
        <Button
          headerStyle={{
            margin: "10px 0 10px auto",
            borderRadius: "999px",
            marginLeft: "auto",
          }}
          action={() => {
            if (!role?.title) return; // Evita guardar roles vacíos

            // Unir valores codificados en un solo string
            const permissionCode = `${role.generalAccess || 0}${role.dataManagement || 0}${role.restrictions || 0}`;

            // Crear nuevo objeto de rol con permisos combinados
            const updatedRole = {
              ...role,
              permissions: permissionCode, // string combinado
            };

            // Eliminar los campos individuales del nuevo rol
            delete updatedRole.generalAccess;
            delete updatedRole.dataManagement;
            delete updatedRole.restrictions;

            // Guardar rol en workspaceData
            setWorkspaceData((prev) => ({
              ...prev,
              roles: [...(prev.roles || []), updatedRole],
            }));

            // Reset
            setRole(null);
            setShowAdvancedOptions(false);
          }}
        >
          {t("save")}
        </Button>
      </div>
      <div className={styles.accessSection}>
        <div
          className={`${styles.option} ${styles.restrictThirdPartyBotsOption}`}
        >
          <div>
            <p>{t("restrictThirdPartyBots")}</p>
            <span>{t("restrictThirdPartyBotsInfo")}</span>
          </div>
          <OptionsSwitchComponent
            border="none"
            marginLeft="auto"
            blackBg={true}
            isChecked={workspaceData?.restrictThirdPartyBots} // true si es 'public', false si es 'private'
            setIsChecked={(isChecked) => {
              setWorkspaceData((prev) => ({
                ...prev,
                restrictThirdPartyBots: isChecked, // Convertir booleano a string
              }));
            }}
          />
        </div>
      </div>
      <div
        className={`${styles.accessSection} ${styles.leaveTheWorkspaceSection}`}
      >
        <p>{t("leaveTheWorkspace")}</p>
        <Button headerStyle={{ borderRadius: "999px" }} type="gray">
          {t("transferProperty")}
        </Button>
        <Button headerStyle={{ borderRadius: "999px" }} type="discard">
          {t("leave")}
        </Button>
      </div>
    </div>
  );
};

export default AvailableRoles;
