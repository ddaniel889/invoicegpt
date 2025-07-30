import React, { useState } from "react";
import styles from "./WorkspaceSection.module.css";
import { useTranslation } from "react-i18next";
import Button from "../../Button/Button";
import InputWithTitle from "../../InputWithTitle/InputWithTitle";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import OptionsSwitchComponent from "../../OptionsSwichComponent/OptionsSwitchComponent";
import { ReactComponent as SearchSVG } from "../../../assets/searchGray.svg";
import InputComponent from "../../InputComponent/InputComponent";

const AvailableRoles = () => {
  const [t] = useTranslation("accountSetting");

  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);

  return (
    <div className={`${styles.workspaceSectionLabel} ${styles.availableRoles}`}>
      <div className={styles.availableRolesHeader}>
        <div className={styles.availableRolesHeaderInfo}>
          <p>{t("availableRoles")}</p>
          <span>{t("selectRolesUsersChoose")}</span>
        </div>
        <div className={styles.availableRolesHeaderBtnContainer}>
          <Button headerStyle={{ borderRadius: "99px" }} type="white">
            {t("newRole")}
          </Button>
          <Button headerStyle={{ borderRadius: "99px" }}>{t("save")}</Button>
        </div>
      </div>
      <div className={styles.createRoleContainer}>
        <InputWithTitle
          bgColor="var(--f4-background)"
          titleColor="var(--_18181b-color)"
          placeholder={t("key")}
          textStyles={{
            display: "flex",
            gap: "5px",
            fontWeight: 500,
            color: "var(--black-color)",

            userSelect: "none",
          }}
          inputHeight="31px"
          title={t("role")}
          // onChange={(e) =>
          //   setWorkspaceData((prev) => ({
          //     ...prev,
          //     key: e.target.value,
          //   }))
          // }
          // value={workspaceData.key}
        />

        <p className={styles.subTitle}>{t("publicRoleAvailable")}</p>

        <div className={styles.advancedOptions}>
          <CustomDropdown
            placeholder={t("category")}
            options={["admin", "admin"]}
            //    selectedOption={workspaceData?.publicRole}
            height="31px"
            textStyles={{
              display: "flex",
              fontWeight: 300,

              userSelect: "none",
            }}
            //    setSelectedOption={(selected) =>
            //      setWorkspaceData((prev) => ({
            //        ...prev,
            //        publicRole: selected,
            //      }))
            //    }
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
            <span>{t("restrictedAccessInfo")}</span>
            <span>{t("fullControlInfo")}</span>
            <span>{t("exclusiveRoleCreatorInfo")}</span>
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
                  //   isChecked={workspaceData.type === "public"} // true si es 'public', false si es 'private'
                  blackBg={true}
                  setIsChecked={(isChecked) => {
                    //   setWorkspaceData((prev) => ({
                    //     ...prev,
                    //     type: isChecked ? "public" : "private", // Convertir booleano a string
                    //   }))
                  }}
                />
              </div>
              <div className={styles.option}>
                <p>{t("modifyDocumentStatuses")}</p>
                <OptionsSwitchComponent
                  border="none"
                  marginLeft="auto"
                  //   isChecked={workspaceData.type === "public"} // true si es 'public', false si es 'private'
                  blackBg={true}
                  setIsChecked={(isChecked) => {
                    //   setWorkspaceData((prev) => ({
                    //     ...prev,
                    //     type: isChecked ? "public" : "private", // Convertir booleano a string
                    //   }))
                  }}
                />
              </div>
            </div>

            <div className={styles.accessSection}>
              <div className={styles.accessSectionTitle}>
                <p>{t("synchronizedDataManagement")}</p>
                <span>Admin</span>
              </div>
              <div className={styles.option}>
                <p>{t("creandAndModify")}</p>
                <OptionsSwitchComponent
                  border="none"
                  marginLeft="auto"
                  //   isChecked={workspaceData.type === "public"} // true si es 'public', false si es 'private'
                  blackBg={true}
                  setIsChecked={(isChecked) => {
                    //   setWorkspaceData((prev) => ({
                    //     ...prev,
                    //     type: isChecked ? "public" : "private", // Convertir booleano a string
                    //   }))
                  }}
                />
              </div>
              <div className={styles.option}>
                <p>{t("delete")}</p>
                <OptionsSwitchComponent
                  border="none"
                  marginLeft="auto"
                  //   isChecked={workspaceData.type === "public"} // true si es 'public', false si es 'private'
                  blackBg={true}
                  setIsChecked={(isChecked) => {
                    //   setWorkspaceData((prev) => ({
                    //     ...prev,
                    //     type: isChecked ? "public" : "private", // Convertir booleano a string
                    //   }))
                  }}
                />
              </div>
            </div>

            <div className={styles.accessSection}>
              <div className={styles.accessSectionTitle}>
                <p>{t("restrictions")}</p>
              </div>
              <div className={styles.option}>
                <div className={styles.blockGlobalSettings}>
                  <p>{t("blockGlobalSettings")}</p>
                  <span>{t("blockAllBasicContacts")}</span>
                </div>
                <OptionsSwitchComponent
                  border="none"
                  marginLeft="auto"
                  //   isChecked={workspaceData.type === "public"} // true si es 'public', false si es 'private'
                  blackBg={true}
                  setIsChecked={(isChecked) => {
                    //   setWorkspaceData((prev) => ({
                    //     ...prev,
                    //     type: isChecked ? "public" : "private", // Convertir booleano a string
                    //   }))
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
                    //   isChecked={workspaceData.type === "public"} // true si es 'public', false si es 'private'
                    blackBg={true}
                    setIsChecked={(isChecked) => {
                      //   setWorkspaceData((prev) => ({
                      //     ...prev,
                      //     type: isChecked ? "public" : "private", // Convertir booleano a string
                      //   }))
                    }}
                  />
                </div>
                <div className={styles.InputComponentContainer}>
                  <InputComponent
                    readOnly={true}
                    // value={configuration?.docsProcessedFolderLocation || ""}
                    value={""}
                    // setValue={(value) => {
                    //   handleConfigurationChange("docsProcessedFolderLocation", value);
                    // }}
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


            <div className={styles.accessSection}>
            
              <div className={`${styles.option} ${styles.restrictThirdPartyBotsOption}`}>
                <div>
                <p>{t("restrictThirdPartyBots")}</p>
                <span>{t('restrictThirdPartyBotsInfo')}</span>
                </div>
                <OptionsSwitchComponent
                  border="none"
                  marginLeft="auto"
                  //   isChecked={workspaceData.type === "public"} // true si es 'public', false si es 'private'
                  blackBg={true}
                  setIsChecked={(isChecked) => {
                    //   setWorkspaceData((prev) => ({
                    //     ...prev,
                    //     type: isChecked ? "public" : "private", // Convertir booleano a string
                    //   }))
                  }}
                />
              </div>
             
            </div>
            <div className={`${styles.accessSection} ${styles.leaveTheWorkspaceSection}`}>
            
              
                <p>{t("leaveTheWorkspace")}</p>
            <Button headerStyle={{borderRadius:"999px"}} type="gray">{t('transferProperty')}</Button>
            <Button headerStyle={{borderRadius:"999px"}} type="discard">{t('leave')}</Button>
             
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default AvailableRoles;
