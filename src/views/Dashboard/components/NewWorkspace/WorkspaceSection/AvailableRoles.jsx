import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import styles from "./WorkspaceSection.module.css";
import { ReactComponent as CloseXIcon } from "../../../assets/CloseXIcon.svg";
import { ReactComponent as SearchSVG } from "../../../assets/searchGray.svg";
import Button from "../../Button/Button";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import InputComponent from "../../InputComponent/InputComponent";
import InputWithTitle from "../../InputWithTitle/InputWithTitle";
import OptionsSwitchComponent from "../../OptionsSwichComponent/OptionsSwitchComponent";

const ROLE_PRESETS = {
  admin: {
    inviteUsers: true,
    approveDocuments: true,
    manageAutomations: 7,
    manageTables: 7,
    manageBots: 7,
    manageConversations: 7, 
    restrictions: false,
  },
  editor: {
    inviteUsers: false,
    approveDocuments: false,
    manageAutomations: 3,
    manageTables: 3,
    manageBots: 3,
    manageConversations: 3,
    restrictions: false,
  },
  colaborator: {
    inviteUsers: false,
    approveDocuments: false,
    manageAutomations: 1,
    manageTables: 1,
    manageBots: 1,
    manageConversations: 1,
    restrictions: false,
  },
};

const generatePermissionCode = (permissions) => {
  const permissionValues = {
    ver: 1,
    editar: 2,
    borrar: 4
  };
  
  return permissions.reduce((total, permission) => total + permissionValues[permission], 0);
};

const getPermissionValue = (permission) => {
  const permissionValues = {
    ver: 1,
    editar: 2,
    borrar: 4
  };
  return permissionValues[permission] || 0;
};

const hasPermission = (currentValue, permission) => {
  const permissionValue = getPermissionValue(permission);
  return (currentValue & permissionValue) === permissionValue;
};

const togglePermission = (currentValue, permission) => {
  const permissionValue = getPermissionValue(permission);
  
  if (hasPermission(currentValue, permission)) {
    return currentValue - permissionValue;
  } else {
    let newValue = currentValue;
    
    if (permission === "borrar") {
      newValue = newValue | getPermissionValue("borrar") | getPermissionValue("editar") | getPermissionValue("ver");
    } else if (permission === "editar") {
      newValue = newValue | getPermissionValue("editar") | getPermissionValue("ver");
    } else if (permission === "ver") {
      newValue = newValue | getPermissionValue("ver");
    }
    
    return newValue;
  }
};

const AvailableRoles = ({
  workspaceData,
  setWorkspaceData,
  InviteToWorkspace,
  userToInvite,
  setUserToInvite,
  uploadRoleInvite = false,
  updateWorkspaces
}) => {
  const [t] = useTranslation("accountSetting");
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [showNewRole, setShowNewRole] = useState(false);
  const [role, setRole] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  console.log(workspaceData,"workspaceData")
  const clearTypeIfPreset = () => {
    setRole((prev) => {
      // if (!prev) return prev;
      if (prev.type && prev.type !== "custom") {
        return { ...prev,title: t("custom"), type: t("custom") }; 
      }
      return prev;
    });
  };

  const handleSelectType = (type) => {
    const preset = ROLE_PRESETS[type];
    setRole({
      type,
      title: type,
      ...preset,
    });
  };

  const handlePermissionChange = (permission, value) => {
    clearTypeIfPreset();
    setRole((prev) => ({
      ...prev,
      [permission]: value,
    }));
  };

  const handlePermissionToggle = (permission, action) => {
    clearTypeIfPreset();
    setRole((prev) => {
      const currentValue = prev?.[permission] || 0;
      const newValue = togglePermission(currentValue, action);
      
      return {
        ...prev,
        [permission]: newValue,
      };
    });
  };

  const isPermissionSelected = (permission, action) => {
    const currentValue = role?.[permission] || 0;
    return hasPermission(currentValue, action);
  };

  const handleShowNewRole = () => {
    setShowNewRole((prev) => {
      const newValue = !prev;
      if (newValue && !role) {
        setRole({
          type: null,
          title: "",
          inviteUsers: false,
          approveDocuments: false,
          manageAutomations: 0,
          manageTables: 0,
          manageBots: 0,
          manageConversations: 0,
          restrictions: false,
        });
      }
      return newValue;
    });
  };


  return (
    <div className={`${styles.workspaceSectionLabel} ${styles.availableRoles}`}>
      <div className={styles.availableRolesHeader}>
      
        <div className={styles.availableRolesHeaderInfo}>
          <p>{t("availableRoles")}</p>
          <div className={styles.buttonsContainer}>
            {InviteToWorkspace && (
              <CustomDropdown
                placeholder={t("category")}
                options={(workspaceData?.roles ?? []).map((role) => role.title)}
                selectedOption={userToInvite?.role?.title || ""}
                height="31px"
                textStyles={{
                  display: "flex",
                  fontWeight: 300,

                  userSelect: "none",
                }}
                setSelectedOption={(selectedTitle) => {
                  const fullRole = (workspaceData?.roles || []).find(
                    (r) => r.title === selectedTitle
                  );
                  if (!fullRole) return; 
                  setUserToInvite((prev) => ({
                    ...prev,
                    role: fullRole,
                  }));
                }}
              />
            )}
            <Button
              type="white"
              headerStyle={{ borderRadius: "999px" }}
              action={handleShowNewRole}
            >
              {t("newRole")}
            </Button>
            <Button
              headerStyle={{
                margin: "10px 0 10px auto",
                borderRadius: "999px",
                marginLeft: "auto",
              }}
              action={() => {
                if (!role?.title) {
                  setErrorMessage({
                    message: t("roleNeedName"),
                    type: "title",
                  });
                  return;
                }

                if (!role) {
                  setErrorMessage({
                    message: "Error: Rol no inicializado",
                    type: "title",
                  });
                  return;
                }

                setErrorMessage(null);

                const permissionCode = `${role.manageAutomations || 0}${role.manageTables || 0}${role.manageBots || 0}${role.manageConversations || 0}`;
                
                const updatedRole = {
                  ...role,
                  permissions: permissionCode,
                  inviteUsers: role.inviteUsers,
                  approveDocuments: role.approveDocuments,
                };
                
                delete updatedRole.manageAutomations;
                delete updatedRole.manageTables;
                delete updatedRole.manageBots;
                delete updatedRole.manageConversations;
                delete updatedRole.restrictions;  

                setWorkspaceData((prev) => ({
                  ...prev,
                  roles: [...(prev.roles || []), updatedRole],
                }));

                setRole(null);
                setShowAdvancedOptions(false);
                if(uploadRoleInvite){
                  updateWorkspaces()
                }
              }}
            >
              {t("save")}
            </Button>
          </div>
        </div>
      </div>
      {errorMessage?.type == "title" && (
        <div className={styles.errorMessage}>{errorMessage.message}</div>
      )}
      {workspaceData?.roles?.length > 0 && (
        <div className={styles.tagsRole}>
          {workspaceData?.roles.map((role, idx) => (
            <div className={styles.role}>
              {role?.title}{" "}
              <CloseXIcon
                onClick={() =>
                  setWorkspaceData((prev) => ({
                    ...prev,
                    roles: (prev.roles || []).filter((_, i) => i !== idx),
                  }))
                }
                style={{ cursor: "pointer" }}
              />
            </div>
          ))}
        </div>
      )}
      {showNewRole && (
        <>
          <div className={styles.createRoleContainer}>
            <div className={styles.RoleSelector}>
              {["admin", "editor", "colaborator"].map((rt) => (
                <div key={rt} className={styles.role}>
                  <input
                    type="radio"
                    name="roleType"
                    checked={role?.type === rt}
                    onChange={() => {
                      handleSelectType(rt)
                    }}
                    id={`role-${rt}`}
                  />
                  <div className={styles.roleInfo}>
                    <label htmlFor={`role-${rt}`}>
                      <p>{t(`roles.${rt}`)}</p>
                      <span>{t(`roles.${rt}Info`)}</span>
                    </label>
                  </div>
                </div>
              ))}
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
                  {
                    clearTypeIfPreset();
                    setRole((prev) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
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
                <div className={styles.accessSection}>
                  <div className={styles.accessSectionTitle}>
                    <p>{t("privileges")}</p>
                  </div>

                  <div className={styles.option}>
                    <p>{t("inviteUsersToWorkspace")}</p>
                    <OptionsSwitchComponent
                      marginLeft="auto"
                      blackBg={true}
                      isChecked={Boolean(role?.inviteUsers)}
                      setIsChecked={(isChecked) => {
                        handlePermissionChange("inviteUsers", isChecked);
                      }}
                    />
                  </div>

                  <div className={styles.option}>
                    <p>{t("approveOrCancelDocument")}</p>
                    <OptionsSwitchComponent
                      marginLeft="auto"
                      blackBg={true}
                      isChecked={Boolean(role?.approveDocuments)}
                      setIsChecked={(isChecked) => {
                        handlePermissionChange("approveDocuments", isChecked);
                      }}
                    />
                  </div>

                  <div className={styles.option}>
                    <p>{t("manageAutomations")}</p>
                    <div className={styles.checkboxContainer}>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isPermissionSelected("manageAutomations", "ver")}
                          onChange={() => handlePermissionToggle("manageAutomations", "ver")}
                        />
                        <span>{t("see")}</span>
                      </label>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isPermissionSelected("manageAutomations", "editar")}
                          onChange={() => handlePermissionToggle("manageAutomations", "editar")}
                        />
                        <span>{t("edit")}</span>
                      </label>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isPermissionSelected("manageAutomations", "borrar")}
                          onChange={() => handlePermissionToggle("manageAutomations", "borrar")}
                        />
                        <span>{t("delete")}</span>
                      </label>
                    </div>
                  </div>

                  <div className={styles.option}>
                    <p>{t("manageTables")}</p>
                    <div className={styles.checkboxContainer}>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isPermissionSelected("manageTables", "ver")}
                          onChange={() => handlePermissionToggle("manageTables", "ver")}
                        />
                        <span>{t("see")}</span>
                      </label>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isPermissionSelected("manageTables", "editar")}
                          onChange={() => handlePermissionToggle("manageTables", "editar")}
                        />
                        <span>{t("edit")}</span>
                      </label>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isPermissionSelected("manageTables", "borrar")}
                          onChange={() => handlePermissionToggle("manageTables", "borrar")}
                        />
                        <span>{t("delete")}</span>
                      </label>
                    </div>
                  </div>

                  <div className={styles.option}>
                    <p>{t("manageBots")}</p>
                    <div className={styles.checkboxContainer}>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isPermissionSelected("manageBots", "ver")}
                          onChange={() => handlePermissionToggle("manageBots", "ver")}
                        />
                        <span>{t("see")}</span>
                      </label>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isPermissionSelected("manageBots", "editar")}
                          onChange={() => handlePermissionToggle("manageBots", "editar")}
                        />
                        <span>{t("edit")}</span>
                      </label>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isPermissionSelected("manageBots", "borrar")}
                          onChange={() => handlePermissionToggle("manageBots", "borrar")}
                        />
                        <span>{t("delete")}</span>
                      </label>
                    </div>
                  </div>

                  <div className={styles.option}>
                    <p>{t("manageConversations")}</p>
                    <div className={styles.checkboxContainer}>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isPermissionSelected("manageConversations", "ver")}
                          onChange={() => handlePermissionToggle("manageConversations", "ver")}
                        />
                        <span>{t("see")}</span>
                      </label>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isPermissionSelected("manageConversations", "editar")}
                          onChange={() => handlePermissionToggle("manageConversations", "editar")}
                        />
                        <span>{t("edit")}</span>
                      </label>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isPermissionSelected("manageConversations", "borrar")}
                          onChange={() => handlePermissionToggle("manageConversations", "borrar")}
                        />
                        <span>{t("delete")}</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className={styles.accessSection}>
                  <div className={styles.accessSectionTitle}>
                    <p>{t("restrictions")}</p>
                  </div>
                  <div
                    className={`${styles.option} ${styles.optionsLimitedAccesToFolder}`}
                  >
                    <div className={styles.limitedAccesToFolder}>
                      <p>{t("limitedAccesToFolder")}</p>
                      <OptionsSwitchComponent
                        marginLeft="auto"
                        blackBg={true}
                        isChecked={Boolean(role?.restrictions)}
                        setIsChecked={(isChecked) => {
                          handlePermissionChange("restrictions", isChecked);
                        }}
                      />
                    </div>
                    <div className={styles.InputComponentContainer}>
                      <InputComponent
                        readOnly={true}
                        value={role?.workspaceLocation || ""}
                        setValue={(value) => {
                          clearTypeIfPreset();
                          setRole((prev) => ({
                            ...prev,
                            workspaceLocation: value,
                          }));
                        }}
                        textButton={t("selectLocation")}
                        placeholder={t("home")}
                        icon={<SearchSVG />}
                        fromImport={"fromImport"}
                        whiteSelectLocationBtn={true}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AvailableRoles;
