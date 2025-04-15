import React from "react";
import styles from "./DetailsBillInputs.module.css";
import { useTranslation } from "react-i18next";

const DetailsBillInputs = ({
  direccion,
  poblacion,
  provincia,
  codigoPostal,
  pais,
  email,
  zipCode,
  country,
  handleChange,
  defaultInput,
  compressed = false,
}) => {
  const [t] = useTranslation("InfoContact");

  return (
    <div className={styles.DetailsBillInputs}>
      {!compressed && (
        <>
          {direccion !== undefined && (
            <div className={styles.row}>
              {t("address")}
              <input
                type="text"
                value={direccion}
                placeholder={t("address")}
                onChange={(e) => handleChange("direccion", e.target.value)}
              />
            </div>
          )}

          <div className={styles.containerColumn}>
            <div>
              {poblacion !== undefined && (
                <div>
                  {t("population")}
                  <input
                    type="text"
                    value={poblacion}
                    placeholder={t("population")}
                    onChange={(e) => handleChange("poblacion", e.target.value)}
                  />
                </div>
              )}

              {provincia !== undefined && (
                <div>
                  {t("province")}
                  <input
                    type="text"
                    value={provincia}
                    placeholder={t("province")}
                    onChange={(e) => handleChange("provincia", e.target.value)}
                  />
                </div>
              )}
            </div>

            <div>
              {" "}
              {codigoPostal !== undefined && (
                <div>
                  {t("zipCode")}
                  <input
                    type="text"
                    value={codigoPostal}
                    placeholder={t("zipCode")}
                    onChange={(e) =>
                      handleChange("codigoPostal", e.target.value)
                    }
                  />
                </div>
              )}
              {pais !== undefined && (
                <div>
                  {t("country")}
                  <input
                    type="text"
                    value={pais}
                    placeholder={t("country")}
                    onChange={(e) => handleChange("pais", e.target.value)}
                  />
                </div>
              )}
            </div>
          </div>
          <div className={styles.defaultAddress}>
            <input
              type="checkbox"
              value={defaultInput}
              checked={defaultInput}
              onChange={(e) => handleChange("default", e.target.checked)}
            />
            <span>{t('defaultAddress')}</span>
          </div>
        </>
      )}

      {compressed && (
        <>
          {email !== undefined && (
            <div className={styles.row}>
              {/* Email Adress */}
              <input
                type="text"
                value={email}
                placeholder={t('emailAddress')}
                onChange={(e) => handleChange("email", e.target.value)}
              />
            </div>
          )}

          {zipCode !== undefined && (
            <div className={styles.row}>
              {/* ZipCode / Postcode */}
              <input
                type="text"
                value={zipCode}
                placeholder={t('zipCode')}
                onChange={(e) => handleChange("zipCode", e.target.value)}
              />
            </div>
          )}

          {country !== undefined && (
            <div className={styles.row}>
              {t('CountryResidence')}
              <input
                type="text"
                value={country}
                placeholder={t('country')}
                onChange={(e) => handleChange("country", e.target.value)}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default DetailsBillInputs;
