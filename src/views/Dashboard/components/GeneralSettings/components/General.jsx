import React, { useCallback, useEffect, useState } from "react";
import styles from "./General.module.css";
import Button from "../../Button/Button";
import { ReactComponent as BlackCircleChecked } from "../../../assets/blackCircleChecked.svg";
import DropdownFlags from "./DropdownFlags/DropdownFlags";
import SeeHistory from "../../SeeHistory/SeeHistory";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import CorporativeModalText from "../../CorporativeModalText/CorporativeModalText";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import { setColorCustom, setTheme } from "../../../../../slices/themeSlices";
import { useDispatch, useSelector } from "react-redux";
import { use } from "i18next";
import { color } from "d3";

const General = ({
  setDeleteChats,
  setShowColorPicker,
  selectedCurrency,
  userData,
  setUserData,
  setSeeBill,
  setTypeDelete,
  setEditingCurrency,
  editingCurrency,
  maxAccount
}) => {
  // Guarda cuál color picker está abierto
  const [showSelectCurrency, setShowSelectCurrency] = useState(false);
  const { t } = useTranslation("accountSetting");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [seeHistory, setSeeHistory] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [colorActive, setColorActive] = useState(2);
  const [editingMaxAccount,setEditingMaxAccount] = useState(0)
  const {theme,colorCustom} = useSelector((state) => state.theme);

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
        language: country,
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
  const [logout, setLogout] = useState(false);
  const [date, setDate] = useState("AAAA-MM-DD")
  const [hour, setHour] = useState("AM-PM/24HS")

  console.log("esto es userData", userData?.colorPrimary);
  console.log('esto es colorCustom', colorCustom);
  console.log('esto es theme', theme);

  useEffect(() => {
    if(colorCustom && colorCustom !== userData?.colorPrimary) {
      setUserData((prevUserData) => ({
        ...prevUserData, colorPrimary: colorCustom
      }));
    }
  }, []);


   const hexToRgba = (hexa, alpha = 0.4) => {
    let hex = hexa
    if(hex){
      if(hex.slice(0,4) === 'rgba') {
     const partes = hex
    .replace('rgba(', '')    // quita "rgba("
    .replace(')', '')        // quita ")"
    .split(',')              // separa por comas
    .map(p => p.trim());     // limpia espacios
  // Reemplaza el último valor por el nuevo alpha
  partes[3] = alpha;

   const parts = hexa
    .replace(/^rgba?\(|\s+|\)$/g, '') // Quita "rgba(", espacios y ")"
    .split(',')
    .map(p => parseFloat(p));

  const [r, g, b, a = 1] = parts;

  const toHex = (val) => {
    const hex = Math.round(val).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  const alph = Math.round(a * 255);

  dispatch(setColorCustom(`#${toHex(r)}${toHex(g)}${toHex(b)}${toHex(alph)}`))
  dispatch(setTheme('custom'))

  return `rgba(${partes.join(', ')})`;
      }
        
  const [r, g, b] = hex && hex.replace('#', '').match(/.{1,2}/g).map(h => parseInt(h, 16));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }

  useEffect(() => {
    if (logout) {
      localStorage.clear();
      navigate("/login");
    }
  }, [logout]);

  const handleLogOut = () => {
    // const isConfirm = confirm(t("confirmLogout"));
    setShowCorporativeModal(true);
    setCorporativeTitle(t('logout'));
    setCorporativeMessage(t('areYouSureLogout'));
  };

  const [tempMaxAccount,setTempMaxAccount] = useState(0)

  useEffect(() => {
    
  setTempMaxAccount(maxAccount)
  
  }, [maxAccount])
  
  return (
    <div className={styles.generalContainer}>
      <div className={styles.labelGeneral}>
        <div className={styles.row}>
          <p>{t("lastBilling")}</p>
          <Button
            type="button"
            action={() => {
              setSeeHistory(true);
            }}
          >
            {t("viewHistorial")}
          </Button>
        </div>
        <div className={styles.row}>
          <p>
            {t('plan')} <strong>Pro</strong>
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
            {editingLabel.color ? t('save') : t('edit')}
          </Button>
        </div>
        <div className={styles.row}>
          <p>{t('color')}</p>
          <div className={styles.colors}>
            <div
              className={styles.color}
              onClick={() => {
                if (editingLabel.color) {
                  console.log("color1");
                  dispatch(setTheme('custom'))
                  setShowColorPicker("color1");
                }
              }}
              style={{
                background: userData?.colorPrimary,
                cursor: editingLabel.color && "pointer",
                boxShadow: theme == 'custom' ? `0 0 0 4px ${hexToRgba(userData?.colorPrimary, 0.4)}` : 'none',
               transition: 'box-shadow 0.3s ease',
              }}
            ></div>
            <div
              className={styles.color}
              onClick={() => {
                if (editingLabel.color) {
                 dispatch(setTheme('light'))
                }
              }}
              style={{
                background: userData?.colorSecundary,
                cursor: editingLabel.color && "pointer",
                boxShadow: theme == 'light' ? `0 0 0 4px ${hexToRgba(userData?.colorSecundary, 0.4)}` : 'none',
               transition: 'box-shadow 0.3s ease',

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
            {editingLabel.language ? t('save') : t('edit')}
          </Button>
        </div>
        <div className={styles.row}>
          <p>{t('language')}</p>
          <DropdownFlags
            selectedCountry={userData?.language}
            setSelectedCountry={changeCountry}
            editing={editingLabel.language}
            type="language"
          />
        </div>
      </div>
       <div className={styles.labelGeneral} style={{border:"none"}}>
        <div className={styles.row}>
          
          <p>{t('date')}</p>
          <div>
          <CustomDropdown
        generalStyleFilterSort={{fontSize: "14px",
         color: "black",
         fontWeight: "400",background:"transparent"}}
        generalDropdownHeader={{color: "black", fontSize:"15px", fontWeight: "400", marginLeft:"29px"}}  
        height="25px"
        options={["AAAA-MM-DD", "DD-MM-AAAA", "MM-DD-AAAA"]}
        selectedOption={date}
        setSelectedOption={(option) => setDate(option)}
        father={"general"}/>
          </div>
        </div>
      </div>

       <div className={styles.labelGeneral}>
        <div className={styles.row}>
          <p>{t('hour')}</p>
    <div>
          <CustomDropdown
        generalStyleFilterSort={{fontSize: "14px",
         color: "black",
         fontWeight: "400",background:"transparent"}}
        generalDropdownHeader={{color: "black", fontSize:"15px", fontWeight: "400", marginLeft:"29px"}}  
        height="25px"
        options={["24 hs", "12 hs AM/PM"]}
        selectedOption={hour}
        setSelectedOption={(option) => setHour(option)}
        father={"general"}/>
          </div>        
        </div>
      </div>
      <div className={styles.labelGeneral}>
        <div className={`${styles.row} ${styles.editButton}`}>
          <Button
            type="button"
              action={() =>
            {
              console.log('editingCurrencyeditingCurrencyeditingCurrency',editingCurrency)
              setEditingCurrency((prev) => !prev)
            }
            }
          >
            {editingCurrency ? t('save') : t('edit')}
          </Button>
        </div>
        <div className={styles.row}>
          <p>{t('badge')}</p>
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
        <div className={`${styles.row} ${styles.editButton}`}>
          <Button
            type="button"
              action={() =>{
              setEditingMaxAccount((prev) => !prev)
              if(editingMaxAccount) {
                console.log('guardando maximo de la cuenta')
                setUserData((prev) => ({
                  ...prev,
                  maxAccount:tempMaxAccount
                }))
              }
            }
            }
          >
            {editingMaxAccount ? t('save') : t('edit')}
          </Button>
        </div>
        <div className={styles.row}>
          <p>{t('maxAccount')}</p>
          <div
            className={`${editingLabel.currency && styles.currencyDropdown}`}
            
          >
            {!editingMaxAccount ? <span>{tempMaxAccount}</span> : <input
  value={tempMaxAccount}
  type="number"
  min={0}
  max={10000}
  onChange={(e) => {
    const value = Number(e.target.value);
    if (value >= 0 && value <= 10000) {
      setTempMaxAccount(value);
    }
  }}
/>

            }
            
          </div>
        </div>
      </div>


      <div className={styles.labelGeneral}>
        <div className={styles.row}>
          <p>{t('deleteAllChats')}</p>
          <Button
                action={() => {
                  setDeleteChats(true)
                  setTypeDelete('chatsAgents')
                }}
            type="discard"
            headerStyle={{
              background: "#DC3545",
              borderRadius: " 9999px",
            }}
          >
            {t('deleteAll')}
          </Button>
        </div>
      </div>
      <div className={styles.labelGeneral}>
        <div className={styles.row}>
          <p>{t('logoutOnThisDevice')}</p>
          <Button
            type="white"
            headerStyle={{
              borderRadius: " 9999px",
            }}
            action={handleLogOut}
          >
            {t('logout')}
          </Button>
        </div>
      </div>

 
      {/* {showSelectCurrency && (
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
      )} */}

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
