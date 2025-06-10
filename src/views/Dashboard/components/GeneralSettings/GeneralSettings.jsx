import React, { useState, useCallback, useMemo, useEffect } from "react";
import HeaderCard from "../HeaderCard/HeaderCard";
import styles from "./GeneralSettings.module.css";
import { ReactComponent as GeneralIcon } from "../../assets/GeneralSettingIcon.svg";
import { ReactComponent as AccountSettingIcon } from "../../assets/AccountSettingIcon.svg";
import { ReactComponent as TeamSettingIcon } from "../../assets/TeamSettingIcon.svg";
import { ReactComponent as DataControlsSettingIcon } from "../../assets/DataControlsSettingIcon.svg";
import { ReactComponent as ConnectedAppsSettingIcon } from "../../assets/ConnectedAppsSettingIcon.svg";
import { ReactComponent as WorkspaceIcon } from "../../assets/WorkspaceIcon.svg";
import { ReactComponent as SecuritySettingIcon } from "../../assets/SecuritySettingIcon.svg";
import General from "./components/General";
import Team from "./components/Team/Team";
import AccountSettings from "../AccountSettings/AccountSettings";
import DataControls from "./components/DataControls/DataControls";
import ConnectedApps from "./components/ConnectedApps/ConnectedApps";
import Security from "./components/Security/Security";
import Button from "../Button/Button";
import { updateAccount } from "../../../../actions/user";
import { useDispatch, useSelector } from "react-redux";
import i18n from "../../../../i18";
import { useTranslation } from "react-i18next";
import GetPlus from "./components/GetPlus/GetPlus";
import { useLocation, useNavigate } from "react-router-dom";
import { defaultPaymentIntent, deletePaymentIntent } from "../../../../actions/stripe";
import Workspace from "./components/Workspace/Workspace";

// Objeto con los componentes asociados a cada opción

const GeneralSettings = ({
  showSidebar,
  setShowSidebar,
  setDeleteChats,
  setShowColorPicker,
  colors,
  openModalAutomate,
  setSeeBill,
  setTypeDelete,
  setShowTokenModal,
  setShowAddPayMethodPopup,
  currentSetting,
  setEditingCurrency,
  editingCurrency,
  selectedCurrency, setSelectedCurrency,
  userData, setUserData,
  initialUserData, setInitialUserData,
  maxAccount,
  setShowWorkspace,
  showWorkspace,
  setShowInviteToWorkspace
}) => {
  const [t] = useTranslation("accountSetting");
  const dispatch = useDispatch();
  const [selectedOption, setSelectedOption] = useState("general");
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.user);
  // const [userData, setUserData] = useState();
  // const [initialUserData, setInitialUserData] = useState(null);
const [defaultPayMethod,setDefaultPayMethod] = useState(null)
const [deletePayMethods,setDeletePayMethods] = useState([])

  const [selectedLanguage, setSelectedLanguage] = useState(
    user?.language || "Español"
  );
  const [hasChanges, setHasChanges] = useState(false);


  const handleClick = useCallback((id) => {
    let basePath = location.pathname;

    // Elimina cualquier segmento "/settings/loquesea"
    basePath = basePath.replace(/\/settings\/[^\/]+/, '');

    // Quita una posible barra final
    basePath = basePath.replace(/\/$/, '');

    // Construye la nueva ruta
    const newPath = `${basePath}/settings/${id}`;

    navigate(newPath);
  }, [location, navigate]);


  useEffect(() => {
    console.log('seleccionando:',currentSetting)
  setSelectedOption(currentSetting)
  }, [currentSetting])
  
  // useEffect(() => {
  //   if (user) {
  //     const newUserData = {
  //       nombre: user?.nombre || "",
  //       email: user?.email || "",
  //       profileImage: user?.profileImage || "",
  //       password: user?.password || "",
  //       phone: user?.phone || "",
  //       profileImage: user?.profileImage || "",
  //       countryCode: user?.countryCode || "+34",
  //       areaCode: user?.areaCode || "+34",
  //       country: user?.country || "",
  //       payMethod: user?.payMethod || [],
  //       plan: user?.plan || "Free",
  //       userDomain: user?.userDomain || "",
  //       corporativeLogos: user?.corporativeLogos || [],
  //       signatureImages: user?.signatureImages || [],
  //       selectedSignatureImage: user?.selectedSignatureImage || "",
  //       selectedCorporativeLogo: user?.selectedCorporativeLogo || "",
  //       fiscalNumber: user?.fiscalNumber || "",
  //       currency: user?.currency || "EUR",
  //       language: user?.language || "Español",
  //       tokenGPT: user?.tokenGPT || "",
  //       colorPrimary: user?.colorPrimary || colors?.color1,
  //       colorSecundary: user?.colorSecundary || colors?.color2,
  //       billingDetails: user?.billingDetails || "",
  //     };
  //     setUserData(newUserData);
  //     setInitialUserData(newUserData); // Guardamos la copia inicial
  //   }
  // }, [user]);

  useEffect(() => {
    if (userData) {
      setUserData((prevUserData) => ({
        ...prevUserData, // Mantén el resto de los datos previos
        colorPrimary: colors?.color1,
        colorSecundary: colors?.color2,
      }));
    }
  }, [colors]); // Dependiendo de los cambios en colors
  useEffect(() => {
    if (userData && initialUserData) {
      const hasDataChanged = JSON.stringify(userData) !== JSON.stringify(initialUserData);
      setHasChanges(hasDataChanged);
    }
  }, [userData, initialUserData]);

  const settingsOptions = [
    { id: "general", icon: <GeneralIcon />, label: t("general") },
    { id: "account", icon: <AccountSettingIcon />, label: t("account") },
    { id: "team", icon: <TeamSettingIcon />, label: t("team") },
    { id: "getPlus", icon: <TeamSettingIcon />, label: t("getPlus") },
    {
      id: "workspace",
      icon: <WorkspaceIcon />,
      label: t("Workspace"),
    },
    {
      id: "dataControls",
      icon: <DataControlsSettingIcon />,
      label: t("dataControls"),
    },
    {
      id: "connectedApps",
      icon: <ConnectedAppsSettingIcon />,
      label: t("connectedApps"),
    },
    { id: "security", icon: <SecuritySettingIcon />, label: t("security") },
  ];

  const settingsComponents = {
    general: () => (
      <General
        setDeleteChats={setDeleteChats}
        setShowColorPicker={setShowColorPicker}
        colors={colors}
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
    team: () => <Team />,
    getPlus: () => <GetPlus />,
    workspace: () => <Workspace showWorkspace={showWorkspace} setShowWorkspace={setShowWorkspace} setShowInviteToWorkspace={setShowInviteToWorkspace}/>,
    dataControls: () => <DataControls setDeleteChats={setDeleteChats} setTypeDelete={setTypeDelete} setShowSidebar={setShowSidebar}/>,
    connectedApps: () => (
      <ConnectedApps openModalAutomate={openModalAutomate} setShowTokenModal={setShowTokenModal}/>
    ),
    security: () => <Security  />,
  };

  const renderedOptions = useMemo(
    () =>
      settingsOptions.map(({ id, icon, label }) => (
        <li
          key={id}
          onClick={() => id !== "team" && handleClick(id)}
          className={`${selectedOption === id ? styles.selected : ""} ${id === "team" && styles.disabledOption} ${id == 'getPlus' && styles.getPlusOption}`}
        >
          {icon} {label}
        </li>
      )),
    [selectedOption, handleClick, t]
  );

  // Renderizar el componente correspondiente a la opción seleccionada
  const SelectedComponent = selectedOption
    ? settingsComponents[selectedOption]
    : null;

  const handleSave = async () => {
    const userDataToSave = {
      ...userData,
      // paymentMethod: {
      //   method: userData?.payMethod.paymentMethod,
      //     cardNumber: userData?.payMethod.cardNumber,
      //     expirationDate: userData?.payMethod.expirationDate,
      //     securityCode: userData?.payMethod.securityCode,
      // },
      currency: selectedCurrency,
    };
    i18n.changeLanguage(userData?.language);
    localStorage.setItem("language", userData?.language);
    dispatch(updateAccount({ data: userDataToSave }));
    setInitialUserData(userData); // Actualizamos los datos iniciales después de guardar
    setHasChanges(false);

    for (const paymentId of deletePayMethods) {
      await dispatch(deletePaymentIntent({ paymentMethodId: paymentId }));
    }
  
    if (defaultPayMethod) {
      await dispatch(defaultPaymentIntent({ paymentMethodId: defaultPayMethod }));
    }
  };
  return (
    <div className={styles.GeneralSettings}>
      <HeaderCard  title={t("setting")} setState={(value) => {
        setShowSidebar(value)
        const path = location.pathname;

        // Elimina el segmento /settings/loquesea
        const cleanedPath = path.replace(/\/settings\/[^\/]+$/, '');
    
        navigate(cleanedPath);
      }}>
        {currentSetting === 'workspace' ? (
          <Button type="white" headerStyle={{borderRadius:"999px"}} action={() => setShowWorkspace(true)}><WorkspaceIcon/> {t('newWorkspace')}</Button>
        ) : 

          hasChanges && <Button action={handleSave}>{t("save")}</Button>
      }
      </HeaderCard>
      <div className={styles.GeneralSettingsContent}>
        <div className={styles.leftGeneralSetting}>
          <div className={styles.optionsSetting}>
            <ul>{renderedOptions}</ul>
        
          </div>
        </div>
        <div className={styles.rightGeneralSetting}>
          {SelectedComponent ? <SelectedComponent /> : t("selectAnOption")}
        </div>
      </div>
    </div>
  );
};

export default GeneralSettings;
