import React, { useCallback, useEffect, useState } from "react";
import styles from "./General.module.css";
import Button from "../../Button/Button";
import ColorPicker from "../../ColorPicker/ColorPicker";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import { countryFlags } from "../../../../../utils/flags";
import { ReactComponent as BlackCircleChecked } from "../../../assets/blackCircleChecked.svg";
import { ReactComponent as WhiteLock } from "../../../assets/WhiteLock.svg";
import DropdownFlags from "./DropdownFlags/DropdownFlags";
import SelectCurrencyPopup from "../../SelectCurrencyPopup/SelectCurrencyPopup";
import ModalBlackBgTemplate from "../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../../HeaderCard/HeaderCard";
import SeeHistory from "../../SeeHistory/SeeHistory";
import { updateAccount } from "../../../../../actions/user";
import { useTranslation } from "react-i18next";
import i18n from "../../../../../i18";

import { useNavigate } from "react-router-dom";
import CorporativeModalText from "../../CorporativeModalText/CorporativeModalText";

const General = ({
  setDeleteChats,
  setShowColorPicker,
  colors,
  selectedCurrency,
  setSelectedCurrency,
  userData,
  setUserData,
  setSeeBill,
}) => {
  // Guarda cuál color picker está abierto
  const [showSelectCurrency, setShowSelectCurrency] = useState(false);
  const { t } = useTranslation("accountSetting");
  const navigate = useNavigate();
  const [seeHistory, setSeeHistory] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const currenciesOptions = [
    { name: "United States Dollar", code: "USD", symbol: "US$" },
    { name: "Euro", code: "EUR", symbol: "€" },
    { name: "British Pound", code: "GBP", symbol: "£" },
    { name: "Australian Dollar", code: "AUD", symbol: "A$" },
    { name: "Canadian Dollar", code: "CAD", symbol: "CA$" },
    { name: "Israeli Shekel", code: "ILS", symbol: "₪" },
    { name: "Brazilian Real", code: "BRL", symbol: "R$" },
    { name: "Hong Kong Dollar", code: "HKD", symbol: "HK$" },
    { name: "Swedish Krona", code: "SEK", symbol: "SEK" },
    { name: "New Zealand Dollar", code: "NZD", symbol: "NZ$" },
    { name: "Singapore Dollar", code: "SGD", symbol: "SGD" },
    { name: "Swiss Franc", code: "CHF", symbol: "CHF" },
    { name: "South African Rand", code: "ZAR", symbol: "ZAR" },
    { name: "Chinese Renminbi Yuan", code: "CNY", symbol: "CN¥" },
    { name: "Indian Rupee", code: "INR", symbol: "₹" },
    { name: "Malaysian Ringgit", code: "MYR", symbol: "MYR" },
    { name: "Mexican Peso", code: "MXN", symbol: "MX$" },
    { name: "Pakistani Rupee", code: "PKR", symbol: "PKR" },
    { name: "Philippine Peso", code: "PHP", symbol: "₱" },
    { name: "New Taiwan Dollar", code: "TWD", symbol: "NT$" },
    { name: "Thai Baht", code: "THB", symbol: "THB" },
    { name: "Turkish New Lira", code: "TRY", symbol: "TRY" },
    { name: "United Arab Emirates Dirham", code: "AED", symbol: "AED" },
  ];

 
  const changeCountry = useCallback(
    (country) => {
      setUserData((prevUserData) => ({
        ...prevUserData,
        selectedCountry: country,
      }));

    },
    [setUserData]
  );

  console.log(userData);
  const [editingLabel, setEditingLabel] = useState({
    color: false,
    language: false,
    currency: false,
  });
  // const logout = () => {
  
  // };

  const [showCorporativeModal, setShowCorporativeModal] = useState(false);
  const [corporativeTitle, setCorporativeTitle] = useState("");
  const [corporativeMessage, setCorporativeMessage] = useState("");
  const [logout, setLogout] = useState(false)

  useEffect(() => {
    
  if(logout){
    
    localStorage.clear();
    navigate("/login");
  }
    
  }, [logout])
  
  const handleLogOut = () => {
    // const isConfirm = confirm(t("confirmLogout"));
    setShowCorporativeModal(true);
    setCorporativeTitle("Cerrar Sesion");
    setCorporativeMessage("Estas seguro que quieres cerrar sesion?");


    // if (isConfirm) {
    //   // localStorage.removeItem("user");
    //   logout();
    // }
  };
  return (
    <div className={styles.generalContainer}>
      <div className={styles.labelGeneral}>
        <div className={styles.row}>
          <p>Última facturación</p>
          <Button
            type="button"
            action={() => {
              setSeeHistory(true);
            }}
          >
            Ver Historial
          </Button>
        </div>
        <div className={styles.row}>
          <p>
            Plan <strong>Pro</strong>
          </p>
          <p>1 Agosto 2025</p>
        </div>
      </div>

      <div className={styles.labelGeneral}>
        <div className={`${styles.row} ${styles.editButton}`}>
          <Button
            type="button"
            action={() =>
              setEditingLabel((prev) => ({ ...prev, color: !prev.color }))
            }
          >
            {editingLabel.color ? "Guardar" : "Editar"}
          </Button>
        </div>
        <div className={styles.row}>
          <p>Color</p>
          <div className={styles.colors}>
            <div
              className={styles.color}
              onClick={() => {
                if (editingLabel.color) {
                  setShowColorPicker("color1");
                }
              }}
              style={{
                background: userData?.colorPrimary,
                cursor: editingLabel.color && "pointer",
              }}
            ></div>
            <div
              className={styles.color}
              onClick={() => {
                if (editingLabel.color) {
                  setShowColorPicker("color2");
                }
              }}
              style={{
                background: userData?.colorSecundary,
                cursor: editingLabel.color && "pointer",
              }}
            ></div>
          </div>
        </div>
      </div>

      <div className={styles.labelGeneral}>
        <div className={`${styles.row} ${styles.editButton}`}>
          <Button
            type="button"
            action={() =>
              setEditingLabel((prev) => ({ ...prev, language: !prev.language }))
            }
          >
            {editingLabel.language ? "Guardar" : "Editar"}
          </Button>
        </div>
        <div className={styles.row}>
          <p>Language</p>
          <DropdownFlags
            selectedCountry={userData?.selectedCountry}
            setSelectedCountry={changeCountry}
            editing={editingLabel.language}
            type="language"
          />
        </div>
      </div>
      <div className={styles.labelGeneral}>
        <div className={`${styles.row} ${styles.editButton}`}>
          <Button
            type="button"
            action={() =>
              setEditingLabel((prev) => ({ ...prev, currency: !prev.currency }))
            }
          >
            {editingLabel.currency ? "Guardar" : "Editar"}
          </Button>
        </div>
        <div className={styles.row}>
          <p>Divisa</p>
          <div
            className={`${editingLabel.currency && styles.currencyDropdown}`}
            onClick={() => {
              if (editingLabel.currency) {
                setShowSelectCurrency(true);
              }
            }}
          >
            {selectedCurrency}
          </div>
        </div>
      </div>
      <div className={styles.labelGeneral}>
        <div className={styles.row}>
          <p>Delete all chats</p>
          <Button
            action={() => setDeleteChats(true)}
            type="discard"
            headerStyle={{
              background: "#DC3545",
              borderRadius: " 9999px",
            }}
          >
            Delete all
          </Button>
        </div>
      </div>
      <div className={styles.labelGeneral}>
        <div className={styles.row}>
          <p>Log out on this device</p>
          <Button
            type="white"
            headerStyle={{
              borderRadius: " 9999px",
            }}
            action={handleLogOut}
          >
            Log out
          </Button>
        </div>
      </div>
      {showSelectCurrency && (
        <>
          <div
            className={styles.bg}
            onClick={() => setShowSelectCurrency(false)}
          ></div>
          <div className={styles.newCurrencyPopup}>
            {currenciesOptions.map((currency, subIndex) => {
              const subOption = `${currency.name} (${currency.code}) - ${currency.symbol}`;
              return (
                <div
                  key={subIndex}
                  className={styles.dropdownOption}
                  onClick={() => setSelectedCurrency(currency.code)}
                >
                  {subOption}
                  {selectedCurrency === currency.code && <BlackCircleChecked />}
                </div>
              );
            })}
          </div>
        </>
      )}

      {showCorporativeModal && (
        <CorporativeModalText
          title={corporativeTitle}
          message={corporativeMessage}
          setState={setShowCorporativeModal}
          action={true}
          setAction={setLogout}
        />
      )}
      {seeHistory && (
        <SeeHistory
          setSeeHistory={setSeeHistory}
          seeHistory={seeHistory}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
          setSeeBill={setSeeBill}
        />
      )}
    </div>
  );
};

export default General;
