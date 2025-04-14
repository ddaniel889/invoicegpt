import React, { useState, useCallback, useMemo, useEffect } from "react";
import HeaderCard from "../HeaderCard/HeaderCard";
import styles from "./GeneralSettings.module.css";
import { ReactComponent as GeneralIcon } from "../../assets/GeneralSettingIcon.svg";
import { ReactComponent as AccountSettingIcon } from "../../assets/AccountSettingIcon.svg";
import { ReactComponent as TeamSettingIcon } from "../../assets/TeamSettingIcon.svg";
import { ReactComponent as DataControlsSettingIcon } from "../../assets/DataControlsSettingIcon.svg";
import { ReactComponent as ConnectedAppsSettingIcon } from "../../assets/ConnectedAppsSettingIcon.svg";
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

const settingsOptions = [
  { id: "general", icon: <GeneralIcon />, label: "General" },
  { id: "account", icon: <AccountSettingIcon />, label: "Cuenta" },
  { id: "team", icon: <TeamSettingIcon />, label: "Equipo" },
  {
    id: "data-controls",
    icon: <DataControlsSettingIcon />,
    label: "Data controls",
  },
  {
    id: "connected-apps",
    icon: <ConnectedAppsSettingIcon />,
    label: "Connected apps",
  },
  { id: "security", icon: <SecuritySettingIcon />, label: "Security" },
];

// Objeto con los componentes asociados a cada opción

const GeneralSettings = ({
  showSidebar,
  setShowSidebar,
  setDeleteChats,
  setShowColorPicker,
  colors,
  openModalAutomate,
  setSeeBill,
}) => {
  const dispatch = useDispatch();
  const [selectedOption, setSelectedOption] = useState("general");
  const { user, updatingUserLoading } = useSelector((state) => state.user);
  const [userData, setUserData] = useState();
  const [initialUserData, setInitialUserData] = useState(null);

  console.log(user);
  const [selectedCurrency, setSelectedCurrency] = useState(
    user?.currency || "EUR"
  );
  const [selectedLanguage, setSelectedLanguage] = useState(
    user?.language || "Español"
  );
  const [token, setToken] = useState(user?.tokenGPT || "hola");
  const handleClick = useCallback((id) => {
    setSelectedOption(id);
  }, []);

  useEffect(() => {
    if (user) {
      const newUserData = {
        nombre: user?.nombre || "",
        email: user?.email || "",
        password: user?.password || "",
        phone: user?.phone || "",
        profileImage: user?.profileImage || "",
        countryCode: user?.countryCode || "+34",
        areaCode: user?.areaCode || "+34",
        country: user?.country || "",
        expirationDate: user?.paymentMethod?.details?.expirationDate || "",
        facturationEmail: user?.facturationEmail || user?.email || "",
        zipCode: user?.paymentMethod?.details?.zipCode || "",
        cardNumber: user?.paymentMethod?.details?.cardNumber || "",
        paymentMethod: user?.paymentMethod?.method || "",
        securityCode: user?.paymentMethod?.details?.securityCode || "",
        plan: user?.plan || "Free",
        userDomain: user?.userDomain || "",
        corporativeLogos: user?.corporativeLogos || [],
        signatureImages: user?.signatureImages || [],
        selectedSignatureImage: user?.selectedSignatureImage || "",
        selectedCorporativeLogo: user?.selectedCorporativeLogo || "",
        fiscalNumber: user?.fiscalNumber || "",
        currency: user?.currency || "EUR",
        language: user?.language || "es",
        tokenGPT: user?.tokenGPT || "TokenGPT",
        colorPrimary: user?.colorPrimary || colors?.color1,
        colorSecundary: user?.colorSecundary || colors?.color2,
        selectedCountry: user?.selectedCountry || "",
      };
      // console.log("setting user to ", newUserData);
      setUserData(newUserData);
      setInitialUserData(newUserData); // Guardamos la copia inicial
    }
  }, [user]);

  useEffect(() => {
    if (userData) {
      setUserData((prevUserData) => ({
        ...prevUserData, // Mantén el resto de los datos previos
        colorPrimary: colors?.color1,
        colorSecundary: colors?.color2,
      }));
    }
  }, [colors]); // Dependiendo de los cambios en colors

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
      />
    ),
    account: () => (
      <AccountSettings
        setUserData={setUserData}
        userData={userData}
        initialUserData={initialUserData}
      />
    ),
    team: () => <Team />,
    "data-controls": () => <DataControls />,
    "connected-apps": () => (
      <ConnectedApps openModalAutomate={openModalAutomate} />
    ),
    security: () => <Security />,
  };

  const renderedOptions = useMemo(
    () =>
      settingsOptions.map(({ id, icon, label }) => (
        <li
          key={id}
          onClick={() => label != "Equipo" && handleClick(id)}
          className={`${selectedOption === id ? styles.selected : ""} ${label == "Equipo" && styles.disabledOption}`}
        >
          {icon} {label}
        </li>
      )),
    [selectedOption, handleClick]
  );

  // Renderizar el componente correspondiente a la opción seleccionada
  const SelectedComponent = selectedOption
    ? settingsComponents[selectedOption]
    : null;

  const handleSave = async () => {
    const userDataToSave = {
      ...userData,
      paymentMethod: {
        method: userData?.paymentMethod,
        details: {
          cardNumber: userData?.cardNumber,
          expirationDate: userData?.expirationDate,
          securityCode: userData?.securityCode,
        },
      },
      currency: selectedCurrency,
    };
      i18n.changeLanguage(userData?.selectedCountry);
      localStorage.setItem('language', userData?.selectedCountry);
    console.log("saving user data", userDataToSave);
    // dispatch(updateUser({ userId: user.id, toUpdate: userDataToSave }));
    dispatch(updateAccount({ ...userDataToSave }));
  };
  return (
    <div className={styles.GeneralSettings}>
      <HeaderCard title={"Settings"} setState={setShowSidebar}>
        <Button action={handleSave}>Guardar</Button>
      </HeaderCard>

      <div className={styles.GeneralSettingsContent}>
        <div className={styles.leftGeneralSetting}>
          <div className={styles.optionsSetting}>
            <ul>{renderedOptions}</ul>
          </div>
        </div>
        <div className={styles.rightGeneralSetting}>
          {SelectedComponent ? <SelectedComponent /> : "Seleccione una opción"}
        </div>
      </div>
    </div>
  );
};

export default GeneralSettings;
