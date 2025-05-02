import React, { useEffect, useRef, useState } from "react";
import styles from "./LeyAntifraudeModalAddConnection.module.css";
import { ReactComponent as GrayIconLock } from "../../../../assets/GrayIconLock.svg";
import { ReactComponent as EyePassword } from "../../../../assets/eyePassword.svg";
import { ReactComponent as EyePasswordSlash } from "../../../../assets/eyePasswordSlash.svg";
import { useDispatch, useSelector } from "react-redux";
import { ReactComponent as IconHeader } from "../../../../assets/agenciaTributariaCircle.svg";

import HeaderCard from "../../../HeaderCard/HeaderCard";
import { useTranslation } from "react-i18next";

const LeyAntifraudeModalAddConnection = ({ close }) => {
  const dispatch = useDispatch();
  const [t] = useTranslation("AutomatesComponent");
  const [email, setEmail] = useState("");
  const [appPassword, setAppPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorPopup, setErrorPopup] = useState(""); // New state for error messages
  const userId = useSelector((state) => state.user.user.id);

  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.focus();
    }
  }, []);

  return (
    <div
      className={styles.container}
      ref={containerRef}
      tabIndex="0"
      onKeyDown={(e) => {
        e.stopPropagation();
        e.preventDefault();
        if (e.key === "Escape") {
          close();
        }
      }}
    >
      <div className={styles.subContainer}>
        <div onClick={(e) => e.stopPropagation()} className={styles.content}>
          <HeaderCard
            title={"Configuración Ley Antifraude"}
            setState={close}
            headerStyle={{ padding: "15px 0px" }}
            titleStyle={{ fontSize: "14px", fontWeight: "550" }}
            buttonHeaderStyle={{ padding: "4px 6px" }}
          >
            <div className={styles.buttonContainer}>
              <button
                className={styles.cancelButton}
                onClick={() => close(false)}
              >
                {t("cancel")}
              </button>
              <button
                className={styles.buttonUpdate}
                onClick={() => close(false)}
              >
                Actualizar
              </button>
            </div>
          </HeaderCard>
          <div className={styles.children_content}>
            <label htmlFor="textarea" className={styles.labelTextarea}>
              Explica porqué tu empresa está exenta
            </label>
            <div className={styles.textareaContainer}>
              <textarea
                id="textarea"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Comentario"
                className={styles.textarea}
              ></textarea>
            </div>
          </div>
          {/* <div className={styles.footer}>
            <GrayIconLock />
            <span>{t("facturaGptConnectsSecurely")}</span>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default LeyAntifraudeModalAddConnection;
