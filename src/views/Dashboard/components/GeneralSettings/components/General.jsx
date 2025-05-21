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

const General = ({
  setDeleteChats,
  setShowColorPicker,
  selectedCurrency,
  setSelectedCurrency,
  userData,
  setUserData,
  setSeeBill,
  setTypeDelete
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
              setEditingLabel((prev) => ({ ...prev, currency: !prev.currency }))
            }
          >
            {editingLabel.currency ? t('save') : t('edit')}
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
          <p>{t('deleteAllContacts')}</p>
          <Button
            action={() => {
              setDeleteChats(true)
              setTypeDelete('contacts')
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
          <p>{t('deleteAllAssets')}</p>
          <Button
              action={() => {
                setDeleteChats(true)
                setTypeDelete('assets')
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
          <p>{t('deleteAllNotifications')}</p>
          <Button
             action={() => {
              setDeleteChats(true)
              setTypeDelete('notifications')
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
          <p>{t('deleteAll')}</p>
          <Button
             action={() => {
              setDeleteChats(true)
              setTypeDelete('allUserInformation')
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
