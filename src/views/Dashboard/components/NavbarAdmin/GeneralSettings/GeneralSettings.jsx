import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import React, { useState, useCallback, useMemo, useEffect, useRef } from "react";
import styles from "./GeneralSettings.module.css";
import { ReactComponent as AccountSettingIcon } from "../../../assets/AccountSettingIcon.svg";
import { ReactComponent as ConnectedAppsSettingIcon } from "../../../assets/ConnectedAppsSettingIcon.svg";
import { ReactComponent as DataControlsSettingIcon } from "../../../assets/DataControlsSettingIcon.svg";
import { ReactComponent as GeneralIcon } from "../../../assets/GeneralSettingIcon.svg";
import { ReactComponent as NotificationIcon } from "../../../assets/notificationIcon.svg";
import { ReactComponent as SecuritySettingIcon } from "../../../assets/SecuritySettingIcon.svg";
import { ReactComponent as SpeechIcon } from "../../../assets/speechIcon.svg";
import { ReactComponent as SubscriptionIcon } from "../../../assets/subscriptionIcon.svg";
import { ReactComponent as TeamIcon } from "../../../assets/TeamIcon.svg";
import { ReactComponent as WorkspaceIcon } from "../../../assets/WorkspaceIcon.svg";
import AccountSettings from "../../AccountSettings/AccountSettings";
import Button from "../../Button/Button";
import ConnectedApps from "./components/ConnectedApps/ConnectedApps";
import DataControls from "./components/DataControls/DataControls";
import Device from "./components/Device/Device.jsx";
import DeviceHeader from "./components/Device/DeviceHeader.jsx";
import General from "./components/General";
import GetPlus from "./components/GetPlus/GetPlus";
import HeaderCard from "../../HeaderCard/HeaderCard";
import HelpPopup from "../../HelpPopup/HelpPopup";
import Security from "./components/Security/Security";
import Speech from "./components/Speech/Speech"
import Team from "./components/Team/Team";
import Workspace from "./components/Workspace/Workspace";
import WorkspaceSection from "../../NewWorkspace/WorkspaceSection/WorkspaceSection.jsx";
import { defaultPaymentIntent, deletePaymentIntent } from "../../../../../actions/stripe";
import i18n from "../../../../../i18";

import { 
  createWorkspacesAction, 
  getSelectedWorkspace, 
  getWorkspacesByIdAction, 
  updateWorkspaceAction 
} from "../../../../../actions/workspaces";

import { updateAccount } from "../../../../../actions/user";

import { getAuths } from "../../../../../actions/automate";
import isoType from "../../../../../assets/LogoFacturagpt/isotype.png"; 

const GeneralSettings = ({
  setShowSidebar,
  setDeleteChats,
  openModalAutomate,
  setSeeBill,
  setTypeDelete,
  setShowTokenModal,
  setShowAddPayMethodPopup,
  currentSetting,
  setEditingCurrency,
  editingCurrency,
  selectedCurrency,
  setSelectedCurrency,
  userData,
  setUserData,
  initialUserData,
  setInitialUserData,
  maxAccount,
  setShowWorkspace,
  showWorkspace,
  setShowInviteToWorkspace,
  configuration,
  setConfiguration,
  setNewWorkspace,
  newWorkspace,
  workspaceData,
  setWorkspaceData,
  secondaryColor,
  presetColors,
  setPresetColors,
  showInviteToWorkspace,
     setUserToInvite,
    userToInvite,
    setShowMergePlan,
}) => {
  console.log(workspaceData,'workspaceDataaa')
  const [t] = useTranslation("accountSetting");
  const dispatch = useDispatch();
  const [selectedOption, setSelectedOption] = useState("general");
  const navigate = useNavigate();
  const location = useLocation();
  const { user, billingStatus } = useSelector((state) => state.user);
  const [defaultPayMethod, setDefaultPayMethod] = useState(null)
  const [deletePayMethods, setDeletePayMethods] = useState([])
  const [errorMessage, setErrorMessage] = useState(null)

  const [selectedLanguage, setSelectedLanguage] = useState(
    user?.language || "Español"
  );

  const [hasChanges, setHasChanges] = useState(false);


  const handleClick = useCallback((id) => {
    let basePath = location.pathname;

    basePath = basePath.replace(/\/settings\/[^\/]+/, '');

    basePath = basePath.replace(/\/$/, '');

    const newPath = `${basePath}/settings/${id}`;

    console.log(newPath);
    navigate(newPath);
    setSelectedOption(id);
  // }, [location, navigate]);
  }, [location]);

  useEffect(() => {
    dispatch(getAuths({ id: user?.id?.split("_").pop() }))
  }, [])


  useEffect(() => {
    setSelectedOption(currentSetting)
  }, [currentSetting])
  useEffect(() => {
    if (userData && initialUserData) {
      const hasDataChanged = JSON.stringify(userData) !== JSON.stringify(initialUserData);
      setHasChanges(hasDataChanged);
    }
  }, [userData, initialUserData]);

  const settingsOptions = [
    {
      id: "general",
      icon: <GeneralIcon />,
      label: t("general")
    },
    {
      id: "account",
      icon: <AccountSettingIcon />,
      label: t("account")
    },
    {
      id: "devices",
      icon: <NotificationIcon />,
      label: t("devices"),
      helpId: '2-11'
    },
    {
      id: "speech",
      icon: <SpeechIcon />,
      label: t("speech"),
    },
    {
      id: "getPlus",
      icon: <SubscriptionIcon className={styles.themed} />,
      label: t("getPlus"),
      helpId: '2-10'

    },
    {
      id: "workspace",
      icon: <WorkspaceIcon className={styles.noFill} />,
      label: t("Workspace"),
    },
    {
      id: "team",
      icon: <TeamIcon />,
      label: t("team"),
    },

    {
      id: "dataControls",
      icon: <DataControlsSettingIcon />,
      label: t("dataControls"),
      helpId: '2-12'
    },
    {
      id: "connectedApps",
      icon: <ConnectedAppsSettingIcon />,
      label: t("connectedApps"),
    },
    {
      id: "security",
      icon: <SecuritySettingIcon />,
      label: t("security")
    },
  ];



  const settingsComponents = {
    general: () => (
      <General
        setDeleteChats={setDeleteChats}
        userData={userData}
        setUserData={setUserData}
        setSelectedCurrency={setSelectedCurrency}
        selectedCurrency={selectedCurrency}
        setSeeBill={setSeeBill}
        setSelectedLanguage={setSelectedLanguage}
        setTypeDelete={setTypeDelete}
        setEditingCurrency={setEditingCurrency}
        editingCurrency={editingCurrency}
        maxAccount={maxAccount}
        configuration={configuration}
        setConfiguration={setConfiguration}
        secondaryColor={secondaryColor}
        presetColors={presetColors}
        setPresetColors={setPresetColors}
      />
    ),
    account: () => (
      <AccountSettings
        setUserData={setUserData}
        userData={userData}
        initialUserData={initialUserData}
        setShowAddPayMethodPopup={setShowAddPayMethodPopup}
        setDeletePayMethods={setDeletePayMethods}
        setDefaultPayMethod={setDefaultPayMethod}
      />
    ),
    speech: () => (<Speech userData={userData} setUserData={setUserData} />),
    getPlus: () => (<GetPlus />),
    dataControls: () => (<DataControls setDeleteChats={setDeleteChats} setTypeDelete={setTypeDelete} setShowSidebar={setShowSidebar} />),
    connectedApps: () => (<ConnectedApps openModalAutomate={openModalAutomate} setShowTokenModal={setShowTokenModal} />),
    security: () => (<Security />),
  };

  const renderedOptions = useMemo(
    () =>
      settingsOptions.map(({ id, icon, label, helpId }) => (
        <li
          key={id}
          onClick={() => handleClick(id)}
          className={`${selectedOption === id ? styles.selected : ""}  ${id == 'getPlus' && styles.getPlusOption}`}
        >
          {helpId ? (
            <HelpPopup helpId={helpId}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div className={styles.icon}>
                  {icon}
                </div>
                {label}
              </div>
            </HelpPopup>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div className={styles.icon}>
                {icon}
              </div>
              {label}
            </div>
          )}
        </li>
      )),
    [selectedOption, handleClick, t]
  );


  const SelectedComponent = selectedOption
    ? settingsComponents[selectedOption]
    : null;


  const handleSave = async () => {
    const userDataToSave = {
      ...userData,

      currency: selectedCurrency,
    };
    i18n.changeLanguage(userData?.language);
    localStorage.setItem("language", userData?.language);
    dispatch(updateAccount({ data: userDataToSave }));
    setInitialUserData(userData);
    setHasChanges(false);

    for (const paymentId of deletePayMethods) {
      await dispatch(deletePaymentIntent({ paymentMethodId: paymentId }));
    }

    if (defaultPayMethod) {
      await dispatch(defaultPaymentIntent({ paymentMethodId: defaultPayMethod }));
    }
  };
  const close = () => {
    handleClick('workspace');
    setWorkspaceData({
      type: "private",
      typePay: "free",
    })
  };


  const createWorkspaces = async () => {
    const res = await dispatch(
      createWorkspacesAction({ workspace: workspaceData, createdBy: user.id, owner: user })
    );
    if (res?.meta?.requestStatus == "fulfilled") {
      close();
      dispatch(getWorkspacesByIdAction({ userId: user.id }));
    }
  };

  const workspaceDataRef = useRef(workspaceData);
    useEffect(() => {
      workspaceDataRef.current = workspaceData;
      updateWorkspaces(true);
    }, [workspaceData?.roles]);

  const updateWorkspaces = async (inviteToRoleWorkspace = false) => {
    const currentWorkspaceData = workspaceDataRef.current;

    let workspaceToSend;
    if (inviteToRoleWorkspace) {
      workspaceToSend = { ...currentWorkspaceData };
    } else {
      const { currentMember, ...rest } = workspaceData;
      workspaceToSend = rest;
    }

    const res = await dispatch(
      updateWorkspaceAction({
        workspace: workspaceToSend,
        workspaceId: currentWorkspaceData._id,
      })
    );

    if (res?.meta?.requestStatus === "fulfilled" && !inviteToRoleWorkspace) {
      close();
      dispatch(getWorkspacesByIdAction({ userId: user.id }));
      dispatch(getSelectedWorkspace());
    }
  };

  const handleCreateUpdateWorkspaces = () => {
    if (!workspaceData.title) {
      setErrorMessage({
        message: t('workspaceNeedName'),
        type: "title"
      })
      return
    }

    if (newWorkspace) {
      createWorkspaces()
    } else {
      updateWorkspaces()
    }
  };

console.log(currentSetting,'currentSetting')
  return (
    <div className={styles.GeneralSettings}>
      <HeaderCard title={t("setting")} setState={(value) => {
        setShowSidebar(value)
        const path = location.pathname;

        const cleanedPath = path.replace(/\/settings\/[^\/]+$/, '');

        navigate(cleanedPath);
      }}>
        {selectedOption === 'workspace' ? (
          billingStatus !== 'failed' && (
            <Button type="white" headerStyle={{ borderRadius: "999px" }} action={() => {
              setNewWorkspace(true)
              handleClick('newWorkspace')
            }}><WorkspaceIcon /> {t('newWorkspace')}</Button>
          )
        ) : selectedOption == 'newWorkspace' ? (
          <Button type="green" action={handleCreateUpdateWorkspaces}>
            {newWorkspace ? t("save") : t('update')}
          </Button>

        ) :

          hasChanges && <Button action={handleSave}>{t("save")}</Button>
        }

        {
          selectedOption === "devices" && <DeviceHeader />
        }

      </HeaderCard>
      <div className={styles.GeneralSettingsContent}>
        <div className={styles.leftGeneralSetting}>
          <div className={styles.optionsSetting}>
            <ul>{renderedOptions}</ul>
          </div>
        </div>
        <div className={styles.rightGeneralSetting}>
          {selectedOption === "newWorkspace" ? (
            <WorkspaceSection
              newWorkspace={newWorkspace}
              setWorkspaceData={setWorkspaceData}
              workspaceData={workspaceData}
              setShowInviteToWorkspace={setShowInviteToWorkspace}
              errorMessage={errorMessage}
              setSelectedOption={setSelectedOption}
            />
          ) : selectedOption === "workspace" ? (
            <Workspace updateWorkspaces={updateWorkspaces} workspaceData={workspaceData} setShowMergePlan={setShowMergePlan} userToInvite={userToInvite} setUserToInvite={setUserToInvite} showInviteToWorkspace={showInviteToWorkspace} showWorkspace={showWorkspace} setShowWorkspace={setShowWorkspace} setNewWorkspace={setNewWorkspace} setShowInviteToWorkspace={setShowInviteToWorkspace} setWorkspaceData={setWorkspaceData} />
          ) : selectedOption === "team" ? (
            <Team />
          ) : SelectedComponent ? (
            <SelectedComponent />
          ) : selectedOption === "devices" ? (
            <Device />
          ) : (


            <div className={styles.logoContainer}>
              <img
                src={isoType}
                alt="Facturagpt isotype"
                className={styles.logoImage}
              />
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default GeneralSettings;
