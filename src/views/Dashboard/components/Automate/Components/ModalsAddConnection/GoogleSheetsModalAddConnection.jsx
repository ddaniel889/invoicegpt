import React, { useEffect, useRef, useState } from "react";
import LabelInputComponent from "../../../LabelInputComponent/LabelInputComponent";
import AddConnectionModal from "../AddConenctionModal/AddConnectionModal";
import { ReactComponent as GoogleSheetsIcon } from "../../../../assets/excel.svg";
import { ReactComponent as GoogleIcon } from "../../../../assets/googleLogo.svg";
import { useTranslation } from "react-i18next";

const GoogleSheetsModalAddConnection = ({ close, addConnection, iconType }) => {
  const [t] = useTranslation('AutomatesComponent')

  const [clientId, setClientId] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.focus();
    }
  }, []);
  return (
    <AddConnectionModal
      headerColor={["#59BA62", "#74EF5F"]}
      close={close}
      type="Google Sheets"
      icon={<GoogleSheetsIcon />}
      IconHeader={iconType}
    >
      <div
        style={{
          display: "grid",
          gap: "24px",
          outline: "none",
        }}
        tabIndex="0"
        onKeyDown={(e) => {
          e.stopPropagation();
          e.preventDefault();
          if (e.key === "Escape") {
            e.preventDefault();
            close();
          }
        }}
        ref={containerRef}
      >
        <LabelInputComponent
          label={t('clientId')}
          placeholder={t('clientId')}
          inputType="text"
          value={clientId}
          setValue={setClientId}
        />

        <LabelInputComponent
          label={t('secretKey')}
          placeholder={t('secretKey')}
          inputType="text"
          value={secretKey}
          setValue={setSecretKey}
        />
        <button
          onClick={() => {
            if (!clientId || !secretKey) {
              alert(t('pleaseCompleteFields'));
              return;
            }
            addConnection({ clientId, secretKey });
            setClientId("");
            setSecretKey("");
            close();
          }}
          style={{
            backgroundColor: "#59BA62",
            color: "white",
            display: "flex",
            justifyContent: "flex-start",
            gap: "24px",
            alignItems: "center",
            borderRadius: "6px",
            border: "none",
            height: 40,
            padding: "8px",
            cursor: "pointer",
            width: "100%",
          }}
        >
          <GoogleSheetsIcon width={25} height={25} />
          <span>{t('addConnection')}</span>
        </button>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 22,
            backgroundColor: "#5D8BE0",
            borderRadius: "6px",
            color: "white",
            width: "100%",
            height: 40,
          }}
        >
          <GoogleIcon
            style={{
              backgroundColor: "white",
              borderRadius: "50%",
              padding: "3px",
            }}
            width={28}
            height={28}
          />
          <p>{t('signinWithGoogle')}</p>
        </div>
      </div>
    </AddConnectionModal>
  );
};

export default GoogleSheetsModalAddConnection;
