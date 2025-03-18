import React, { useState } from "react";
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

const General = () => {
  const [showColorPicker, setShowColorPicker] = useState(null); // Guarda cuál color picker está abierto
  const [showSelectCurrency, setShowSelectCurrency] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState("EUR");
  const [seeHistory, setSeeHistory] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [deleteChats, setDeleteChats] = useState(false);
  const [colors, setColors] = useState({
    color1: "#000000", // Color para el primer div
    color2: "#10A37F", // Color para el segundo div
  });

  const [presetColors, setPresetColors] = useState([]);

  // Función para actualizar el color específico
  const handleSetColor = (key, newColor) => {
    setColors((prevColors) => ({
      ...prevColors,
      [key]: newColor,
    }));
  };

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
  const [selectedCountry, setSelectedCountry] = useState(null);
  const close = () => {
    setDeleteChats(false);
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
        <div className={styles.row}>
          <p>Color</p>
          <div className={styles.colors}>
            <div
              className={styles.color}
              onClick={() => setShowColorPicker("color1")}
              style={{ background: colors.color1 }}
            ></div>
            <div
              className={styles.color}
              onClick={() => setShowColorPicker("color2")}
              style={{ background: colors.color2 }}
            ></div>
          </div>
        </div>
        {showColorPicker && (
          <ColorPicker
            setShowColorPicker={() => setShowColorPicker(null)}
            color={colors[showColorPicker]} // Color según el estado activo
            setColor={(newColor) => handleSetColor(showColorPicker, newColor)} // Actualiza el color correcto
            presetColors={presetColors}
            setPresetColors={setPresetColors}
          />
        )}
      </div>

      <div className={styles.labelGeneral}>
        <div className={styles.row}>
          <p>Language</p>
          <DropdownFlags
            selectedCountry={selectedCountry}
            setSelectedCountry={setSelectedCountry}
          />
        </div>
      </div>
      <div className={styles.labelGeneral}>
        <div className={styles.row}>
          <p>Divisa</p>
          <div
            className={styles.currencyDropdown}
            onClick={() => setShowSelectCurrency(true)}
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

      {deleteChats && (
        <ModalBlackBgTemplate close={close}>
          <HeaderCard
            title={"¿Quieres borrar todos tus chats?"}
            setState={setDeleteChats}
          >
            <Button type="white" action={() => setDeleteChats(false)}>
              Descartar
            </Button>
            <Button type="discard">
              Eliminar chats <WhiteLock />
            </Button>
          </HeaderCard>
          <div className={styles.deleteChatsContainer}>
            <p>
              Si eliminas tus chats se perderán todos los conversaciones
              guardadas
            </p>
            <div className={styles.password}>
              <span>Introduce tu contraseña</span>
              <div>
                <input type="password" placeholder="****" />
                <span>Debes introducir tu contraseña</span>
              </div>
            </div>
          </div>
        </ModalBlackBgTemplate>
      )}
      {seeHistory && (
        <SeeHistory
          setSeeHistory={setSeeHistory}
          seeHistory={seeHistory}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
        />
      )}
    </div>
  );
};

export default General;
