import React, { useEffect, useRef, useState } from "react";
import styles from "./CustomNotify.module.css";
import CustomAutomationsWrapper from "../../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import { ReactComponent as CheckVector } from "../../../../../assets/CheckVector.svg";
import { ReactComponent as GrayChevron } from "../../../../../assets/grayChevron.svg";
import { ReactComponent as MailBox } from "../../../../../assets/MailBox.svg";
import SelectCurrencyPopup from "../../../../SelectCurrencyPopup/SelectCurrencyPopup";
import OptionsSwitchComponent from "../../../../OptionsSwichComponent/OptionsSwitchComponent";
import InputComponent from "../../../../InputComponent/InputComponent";
import CheckboxWithText from "../../../../CheckboxWithText/CheckboxWithText";
import CustomDropdown from "../../../../CustomDropdown/CustomDropdown";
import { data } from "../../../utils/automatesJson";
import MiniWordDocs from "../MiniWordDocs/MiniWordDocs";

const CustomNotify = ({
  configuration,
  handleConfigurationChange,
  icon,
  action,
  emailConnections = [],
  selectedEmailConnection = "ejemplo@email.com",
  setSelectedEmailConnection = () => {},
  placeholder = "Añade una cuenta de correo",
  headerStyle = {},
}) => {
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [symbolSelected, setSymbolSelected] = useState("$");
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const [optionSwitch, setOptionSwitch] = useState(false);
  const [inputFor, setInputFor] = useState("");
  const [inputTo, setInputTo] = useState("");
  const [inputMessage, setInputMessate] = useState("");
  const [forToMessage, setForToMessage] = useState({
    for: [],
    to: "",
    message: "",
  });
  const [mailBox, setMailBox] = useState({
    box1: false,
    box2: false,
  });
  const [showContent, setShowContent] = useState({
    info1: false,
    info2: false,
    info3: false,
    info4: false,
    info5: false,
    info6: false,
    info7: false,
    info8: false,
    info9: false,
  });

  const handleSetShowContent = (infoNumber) => {
    console.log("entro en handleSetShowContent ==>", infoNumber);
    setShowContent((prev) => ({ ...prev, [infoNumber]: !prev[infoNumber] }));
    handleConfigurationChange("showContentCustomNotify", {
      ...showContent,
      [infoNumber]: !showContent[infoNumber],
    });
  };

  useEffect(() => {
    if (
      configuration?.showContentCustomNotify &&
      JSON.stringify(configuration?.showContentCustomNotify) !==
        JSON.stringify(showContent)
    ) {
      setShowContent(configuration?.showContentCustomNotify);
    }
  }, [configuration?.showContentCustomNotify]);

  useEffect(() => {
    if (
      configuration?.mailBox &&
      JSON.stringify(configuration?.mailBox) !== JSON.stringify(mailBox)
    ) {
      setMailBox(configuration?.mailBox);
    }
  }, [configuration?.mailBox]);

  return (
    <div>
      <CustomAutomationsWrapper
        Icon={<CheckVector />}
        showContent={showContent.info1}
      >
        <div
          className={styles.infoContainerWrapper}
          // onClick={() => handleSetShowContent("info1")}
        >
          <GrayChevron />
          <div className={styles.infoContainer}>
            <div>Notificar tras el procesamiento de datos.</div>
            <span>Configura donde quieres recibir la notificación.</span>
          </div>
          <OptionsSwitchComponent
            border={"none"}
            marginLeft={"auto"}
            isChecked={showContent.info1}
            setIsChecked={(value) => {
              // setOptionSwitch(value);
              console.log("handleSetShowContent ==>", value);

              handleSetShowContent("info1");
              // setOptionSwitch(value);
            }}
          />
        </div>
        <div
          className={`${styles.contentContainer} ${showContent.info1 ? styles.active : styles.disabled}`}
        >
          <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
            <CheckboxWithText
              state={mailBox.box1}
              setState={(newState) => {
                setMailBox((prev) => {
                  handleConfigurationChange("mailBox", {
                    ...prev,
                    box1: newState,
                  });
                  return { ...prev, box1: newState };
                });
              }}
            />
            <CheckboxWithText
              state={mailBox.box2}
              setState={(newState) => {
                setMailBox((prev) => {
                  handleConfigurationChange("mailBox", {
                    ...prev,
                    box2: newState,
                  });
                  return { ...prev, box2: newState };
                });
              }}
            />
            <div
              style={{
                border: "1px solid #F4F4F4",
                height: "45px",
                minWidth: "45px",
                borderRadius: "50px",
                justifyContent: "center",
                display: "flex",
                alignItems: "center",
              }}
            >
              <MailBox />
            </div>
            <span
              style={{ color: "#222222", fontSize: "14px", marginLeft: "10px" }}
            >
              Email
            </span>
            <div
              style={{ display: "flex", width: "100%", justifyContent: "end" }}
            >
              <button
                style={{
                  borderRadius: "999px",
                  height: "45px",
                  border: "1px solid #00000026",
                  backgroundColor: "transparent",
                  padding: "0px 14px",
                  font: "Inter",
                  fontWeight: "400px",
                }}
              >
                Neva Conexión
              </button>
            </div>
          </div>
          <div className={styles.headerMail}>
            <div className={styles.iconContainer}>
              <img src={data[0].image} alt="gmail" style={{ width: "26px" }} />
            </div>
            <CustomDropdown
              options={emailConnections}
              isEmail={true}
              height="27px"
              borderRadius="0px 8px 8px 0px"
              placeholder={placeholder}
              selectedOption={selectedEmailConnection}
              setSelectedOption={setSelectedEmailConnection}
              emailsDropdown={true}
            />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              margin: "10px 0px",
              gap: "10px",
            }}
          >
            <div
              style={{
                backgroundColor: "#F4F4F4",
                display: "flex",
                // height: "31px",
                alignItems: "center",
                padding: "0px 16px",
                maxWidth: "400px",
                flexWrap: "wrap",
                maxHeight: "90px",
                borderRadius: "4px",
              }}
            >
              <label
                style={{
                  display: "flex",
                  widt: "auto",
                  alignItems: "center",
                  margin: "0px",
                }}
              >
                Para:{" "}
                {forToMessage.for.length
                  ? forToMessage.for.join(", ")
                  : "[email]"}
                ,
              </label>
              <input
                type="text"
                placeholder="..."
                style={{
                  background: "transparent",
                  border: "0px",
                  padding: "0px 8px",
                  outline: "0px",
                  width: "auto",
                  height: "31px",
                }}
                onChange={(e) => setInputFor(e.target.value)}
                value={inputFor}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    // Process the Enter key event here
                    // For example, you might want to submit a form or update state in a specific way
                    // Call your submission function here
                    setForToMessage((prev) => {
                      const pre = [...prev.for];
                      pre.push(inputFor);
                      return {
                        ...prev,
                        for: pre,
                      };
                    });
                    setInputFor("");
                  }
                }}
              />
            </div>
            <div
              style={{
                backgroundColor: "#F4F4F4",
                display: "flex",
                height: "31px",
                alignItems: "center",
                padding: "0px 16px",
                maxWidth: "400px",
                // flexWrap: "wrap",
                borderRadius: "4px",
              }}
            >
              <label
                style={{
                  display: "flex",
                  widt: "auto",
                  alignItems: "center",
                  margin: "0px",
                }}
              >
                Asunto:
              </label>
              <input
                type="text"
                placeholder="[document_title]"
                style={{
                  background: "transparent",
                  border: "0px",
                  padding: "0px 8px",
                  outline: "0px",
                  width: "100%",
                  height: "31px",
                }}
                onChange={(e) =>
                  setForToMessage((prev) => ({ ...prev, to: e.target.value }))
                }
                value={forToMessage.to}
              />
            </div>
          </div>
          <MiniWordDocs
            configuration={configuration}
            handleConfigurationChange={handleConfigurationChange}
            message={forToMessage.message}
            setMessage={setForToMessage}
          />
        </div>
      </CustomAutomationsWrapper>
      {showSelectCurrencyPopup && (
        <SelectCurrencyPopup
          setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
          setSelectedCurrency={setSelectedCurrency}
          selectedCurrency={selectedCurrency}
          symbolSelected={symbolSelected}
          setSymbolSelected={setSymbolSelected}
          // configuration={configuration}
          // handleConfigurationChange={handleConfigurationChange}
        />
      )}
    </div>
  );
};

export default CustomNotify;
