import React, { useState } from "react";
import styles from "./WorkspaceSection.module.css";
import ProfileModalTemplate from "../../ProfileModalTemplate/ProfileModalTemplate";
import EditableInput from "../../AccountSettings/EditableInput/EditableInput";
import ImageEmpty from "../../../assets/ImageEmpty.svg";
import { ReactComponent as TwoPeopleWhite } from "../../../assets/twoPeopleWhite.svg";
import { useTranslation } from "react-i18next";
import Button from "../../Button/Button";
import { useDispatch, useSelector } from "react-redux";
import OptionsSwitchComponent from "../../OptionsSwichComponent/OptionsSwitchComponent";
import { ReactComponent as WorldIcon } from "../../../assets/WorldIcon.svg";
import { ReactComponent as Padlock } from "../../../assets/PadlockOutlineIcon.svg";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import InputWithTitle from "../../InputWithTitle/InputWithTitle";
import Tab from "../../NewAgentComponent/Tab";
import { Pencil } from "lucide-react";
import AvailableRoles from "./AvailableRoles";
const WorkspaceSection = ({ setSelectedOption, newWorkspace,workspaceData, setWorkspaceData }) => {
  const [t] = useTranslation("accountSetting");
  const [editingName, setEditingName] = useState(false);
  const [editingPassword, setEditingPassword] = useState(false);
  const [togglePasswordInput,setTogglePasswordInput] = useState(false)

  const { user } = useSelector((state) => state.user);
  const variables = useSelector((state) => state.variables.variables);

  const handleChangeImage = (key, value) => {
    setWorkspaceData((prev) => ({ ...prev, [key]: value }));
  };

  const handleChange = ({ name, newValue }) => {
    const updatedData = { ...workspaceData, [name]: newValue };
    setWorkspaceData(updatedData);
  };

  console.log('id del usuario',user.id)


  return (
    <div>
      <div
        className={`${styles.workspaceSectionLabel} ${styles.workspaceSectionLabelName}`}
      >
        <ProfileModalTemplate
          image={workspaceData?.image}
          handleContactData={handleChangeImage}
          id={workspaceData?._id}
          sticky={true}
          customStyle={{
            width: "80px",
            height: "80px",
            borderRadius: "10px",
          }}
          camStyles={{
            padding: "2px",
          }}
        />
        {/* {workspaceData?.workspace} */}

    <div className={styles.workspaceDataInfo}>
    <div className={styles.workspaceNameContainer}>
          {!editingName ? (
            <span>{workspaceData?.title || t("workspaceName")}</span>
          ) : (
            <input
              type="text"
              value={workspaceData?.title}
              placeholder={'workspaceName'}
              onChange={(e) =>
                setWorkspaceData((prev) => ({
                  ...prev,
                  title: e.target.value,
                }))
              }
            />
          )}{" "}
          <Pencil onClick={() => setEditingName((prev) => !prev)} />
        </div>
        <span>50 {" "} {t('access')}</span>
    </div>
        {/* <EditableInput
          placeholder={t("unknow")}
          // label={t("workspace")}
          value={workspaceData?.name}
          name="name"
          onSave={handleChange}
          oneRow={true}
          customStyles={styles.noPadding}
        /> */}
      </div>

      <div className={styles.workspaceSectionLabel}>
        <p>{t("access")}</p>
        <div className={styles.accessInfo}>
          <div>
            <p>{user.nombre}</p>

            <div>
              <div className={styles.access}>
                <span className={styles.accessType}>{t("fullAccess")}</span>
                <span className={styles.rol}>Admin</span>
              </div>
            </div>
          </div>

          <img src={user?.profileImage || ImageEmpty} alt="" />
        </div>
      </div>

      {/* <div className={styles.workspaceSectionLabel}>
        <div>
          <p>{t("team")}</p>
          <span className={styles.descSection}>50 {t("access")}</span>
        </div>

        <Button
          type="white"
          headerStyle={{ borderRadius: "999px" }}
          action={() => setSelectedOption(1)}
        >
          {t("manage")}
        </Button>
      </div> */}

      <div className={styles.workspaceSectionLabel}>
        <p>{t("creationDate")}</p>

        <span className={styles.descSection}>
          {new Date().toLocaleString("es-ES", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          })}
        </span>
      </div>
      <div className={styles.workspaceSectionLabel}>
        <p>{t("incorporationDate")}</p>

        <span className={styles.descSection}>
          {new Date().toLocaleString("es-ES", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          })}
        </span>
      </div>
      <div className={styles.communitySection}>
        <div className={styles.headerCommunity}>
          <p className={styles.subTitle}>{t("community")}</p>

          <div className={styles.notificationSoundSelect}>
            {workspaceData?.type == "private" ? (
              <>
                <Padlock
                  className={`${styles.typeIcon} ${workspaceData.type == "private" && styles.selectedTypeicon}`}
                />{" "}
                {t("private")}
              </>
            ) : (
              <>
                <WorldIcon
                  className={`${styles.typeIcon} ${workspaceData.type == "public" && styles.selectedTypeicon}`}
                />
                {t("public")}
              </>
            )}
            {/* {workspaceData?.notificationSound ? <NotificationSoundActive/> : <NotificationSoundDisabled/>} */}
            <OptionsSwitchComponent
              border="none"
              marginLeft="auto"
              isChecked={workspaceData.type === "public"} // true si es 'public', false si es 'private'
              blackBg={true}
              setIsChecked={(isChecked) =>
                setWorkspaceData((prev) => ({
                  ...prev,
                  type: isChecked ? "public" : "private", // Convertir booleano a string
                }))
              }
            />
          </div>
        </div>

        {(workspaceData.type === "private" ||
          workspaceData.type === "public") && (
          <>
            <CustomDropdown
              placeholder={t("category")}
              options={(variables?.data ?? []).map(
                (variable) => variable.title
              )}
              selectedOption={workspaceData?.category}
              height="31px"
              textStyles={{
                display: "flex",
                fontWeight: 300,

                userSelect: "none",
              }}
              setSelectedOption={(selected) =>
                setWorkspaceData((prev) => ({
                  ...prev,
                  category: selected,
                }))
              }
            />
            {/* {workspaceData.type === "private" && ( */}
            {false && (
              <div>
                <div className={styles.activateKeyContainer}>
                  <OptionsSwitchComponent
                    border="none"
                    marginLeft="0"
                    isChecked={workspaceData.activateKey}
                    blackBg={true}
                    setIsChecked={(val) =>
                      setWorkspaceData((prev) => ({
                        ...prev,
                        activateKey: val,
                      }))
                    }
                  />
                  <p>{t("key")}</p>
                  <span>{t("peopleKnowKey")}</span>
                </div>
                {/* {workspaceData.activateKey && ( */}
                {true && (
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
                    title=""
                    onChange={(e) =>
                      setWorkspaceData((prev) => ({
                        ...prev,
                        key: e.target.value,
                      }))
                    }
                    value={workspaceData.key}
                  />
                )}
              </div>
            )}
          </>
        )}
        {workspaceData.type == "public" && (
          <>
            <div className={`${styles.typeContact}`}>
              <Tab
                className={workspaceData.typePay == "free" && styles.selected}
                setLocalAgent={() =>
                  setWorkspaceData((prev) => ({
                    ...prev,
                    typePay: "free",
                  }))
                }
                title={t("free")}
              />

              <Tab
                className={
                  workspaceData.typePay == "singlePayment" && styles.selected
                }
                setLocalAgent={() =>
                  setWorkspaceData((prev) => ({
                    ...prev,
                    typePay: "singlePayment",
                  }))
                }
                title={t("singlePayment")}
              />

              <Tab
                className={
                  workspaceData.typePay == "monthlyPayment" && styles.selected
                }
                setLocalAgent={() =>
                  setWorkspaceData((prev) => ({
                    ...prev,
                    typePay: "monthlyPayment",
                  }))
                }
                title={t("monthlyPayment")}
              />
            </div>
            {workspaceData.typePay != "free" && (
              <div className={styles.customLabel}>
                {/* <Button
                            type="transparent"
                            action={() => setDiscountState(true)}
                            headerStyle={{
                              borderRadius: "3.2px",
                              border: " 1px solid #CED4DA",
                              background: "#FAFAFA",
                              width: "100%",
                              justifyContent: "start",
                            }}
                          >
                            {t("addPricing")}
                          </Button> */}
                <div className={styles.infoCustomLabel}>
                  <InputWithTitle
                    bgColor="var(--f4-background)"
                    titleColor="var(--_18181b-color)"
                    placeholder={t("price")}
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
                      setWorkspaceData((prev) => ({
                        ...prev,
                        price: e.target.value,
                      }))
                    }
                    value={workspaceData.price}
                  />
                  {/* <div className={styles.btnContainer}>
                              <Button
                                type="button"
                                action={() => setRetention((prev) => !prev)}
                              >
                                <Pencil />
                              </Button>
                            </div> */}
                </div>
              </div>
            )}
          </>
        )}
        <p className={styles.subTitle}>{t("publicRoleAvailable")}</p>
<span className={styles.selectWhichRoleUserCanChoose}>{t('selectWhichRoleUserCanChoose')}</span>
        <CustomDropdown
          placeholder={t("category")}
          options={["admin", "admin"]}
          selectedOption={workspaceData?.publicRole}
          height="31px"
          textStyles={{
            display: "flex",
            fontWeight: 300,

            userSelect: "none",
          }}
          setSelectedOption={(selected) =>
            setWorkspaceData((prev) => ({
              ...prev,
              publicRole: selected,
            }))
          }
        />
      </div>

      <div className={styles.workspaceSectionLabel}>
        <div className={styles.password}>
          <p>{t("password")}</p>
          <span>{t("necessaryForModifications")}</span>
        </div>
        <div className={styles.passwordInputContainer}>
        <div>
  <Pencil   onClick={() => setEditingPassword((prev) => !prev)} />

  {!editingPassword ? (
    <span>
      {togglePasswordInput
        ? workspaceData?.password || "*".repeat(workspaceData?.password?.length || 7)
        : "*".repeat(workspaceData?.password?.length || 7)}
    </span>
  ) : (
    <input
      type={togglePasswordInput ? "text" : "password"}
      placeholder="*******"
      value={workspaceData?.password}
      onChange={(e) =>
        setWorkspaceData((prev) => ({
          ...prev,
          password: e.target.value,
        }))
      }
    />
  )}

  <p
    className={styles.see}
    onClick={() => setTogglePasswordInput((prev) => !prev)} 
  
  >
    {t("see")}
  </p>
</div>

        </div>
      </div>

      <div className={styles.workspaceSectionLabel}>
        <p>{t("invite")}</p>
        <Button headerStyle={{ borderRadius: "999px" }}>
          {t("invite")} <TwoPeopleWhite />
        </Button>
      </div>

      <AvailableRoles
        workspaceData={workspaceData}
        setWorkspaceData={setWorkspaceData}
      />

      {/* <div className={styles.workspaceSectionLabel}>
        <div>
          <p>{t("spendingLimit")}</p>
          <span className={styles.descSection}>
            {(workspaceData.spendingLimit || 0).toFixed(2)}€ {t("spent")}
          </span>
        </div>

        <div className={styles.spendingControls}>
          <Button
            headerStyle={{
              width: "30px",
              height: "30px",
              color: "#808080",
              fontWeight: "bold",
              borderRadius: "8px",
            }}
            type="border"
            action={() =>
              setWorkspaceData((prev) => ({
                ...prev,
                spendingLimit: Math.max(0, (prev.spendingLimit || 0) - 1),
              }))
            }
          >
            -
          </Button>

          <div className={styles.inputContainer}>
            <input
              type="number"
              value={workspaceData.spendingLimit || 0}
              onChange={(e) => {
                const value = parseInt(e.target.value, 10);
                setWorkspaceData((prev) => ({
                  ...prev,
                  spendingLimit: isNaN(value) ? 0 : value,
                }));
              }}
              min={0}
            />
            <span className={styles.descSection}>
              {t("accountMaximum")} {user?.maxAccount}
            </span>
          </div>

          <Button
            headerStyle={{
              width: "30px",
              height: "30px",
              color: "#808080",
              fontWeight: "bold",
              borderRadius: "8px",
            }}
            type="border"
            action={() =>
              setWorkspaceData((prev) => ({
                ...prev,
                spendingLimit: (prev.spendingLimit || 0) + 1,
              }))
            }
          >
            +
          </Button>
        </div>
      </div> */}

      {/* <div className={styles.workspaceSectionLabel}>
        <p>{t("deleteWorkshop")}</p>

        <Button type="discard" headerStyle={{ borderRadius: "999px" }}>
          {t("delete")}
        </Button>
      </div> */}
    </div>
  );
};

export default WorkspaceSection;
