import React, { useEffect, useState } from 'react'
import styles from './BillingDetails.module.css'
import { useTranslation } from 'react-i18next';
import DetailsBillInputs from '../../InfoContact/DetailsBillInputs/DetailsBillInputs';
import { v4 as uuidv4 } from 'uuid';

const BillingDetails = ({userData,setUserData}) => {
    const { t } = useTranslation("accountSetting");
  
    const [isEditingDetails, setIsEditingDetails] = useState(false);
    const [facturacionCount, setFacturacionCount] = useState(0);
    const [facturacionInputs, setFacturacionInputs] = useState(userData.billingDetails || []);

    useEffect(() => {
      if (userData?.billingDetails) {
        setFacturacionInputs(userData.billingDetails);
        setFacturacionCount(userData.billingDetails.length);
      }
      console.log('userData.billingDetails.length',userData?.billingDetails)
    }, [userData]);
    
  
    const handleEditToggle = (index) => {
      setFacturacionInputs((prev) =>
        prev.map((input, i) =>
          i === index ? { ...input, editable: !input.editable } : input
        )
      );
    };
  
    const handleInputChange = (index, key, value) => {
      setFacturacionInputs((prev) =>
        prev.map((input, i) => (i === index ? { ...input, [key]: value } : input))
      );
    };
  

    const handleSave = () => {
      setUserData(prev => ({
        ...prev,
        billingDetails: facturacionInputs
      }));
      setIsEditingDetails(false);
    };
  
  return (
    
    <label className={styles.BillingDetailsContainer}>
    <div className={styles.label}>
      <div className={styles.row}>
        <p>{t("billingDetails")}</p>
        <div className={styles.btnContainer}>
          <div
            className={styles.button}
            type="button"
            id="addFacturacion"
            onClick={() => {
              setIsEditingDetails((prev) => !prev);
              if(isEditingDetails) {
                handleSave();
              }
            }}
          >
            {isEditingDetails ? t("save") : t("edit")}
          </div>{" "}
          <div
            className={styles.button}
            type="button"
            id="addFacturacion"
            onClick={() => {
              setFacturacionCount(facturacionCount + 1);
              setFacturacionInputs([
                ...facturacionInputs,
                {
                  _id: uuidv4(),
                  email: "",
                  zipCode: "",
                  country: "",
                },
              ]);
            }}
          >
            {t("add")}
          </div>
        </div>
      </div>
      <div className={styles.fact}>
      {facturacionInputs.length === 0
              ? t("unknow")
              : facturacionInputs.map((_, index) => (
              <div className={styles.facturacion} key={index}>
                <div className={styles.factContainer}>
                  <div className={styles.factHeader}>
                    {isEditingDetails && (
                      <input
                        type="radio"
                        name="facturacion"
                        value={`facturacion${index}`}
                        onChange={() =>
                            handleInputChange(index, 'facturacion', `facturacion${index}`)
                        }
                      />
                    )}
                    <p>
                      <span>
                        {" "}
                        {facturacionInputs[index].email ||
                          t("emailAddress")}
                        ,
                      </span>
                      <span>
                        {" "}
                        {facturacionInputs[index].zipCode ||
                          t("zipCode")}
                        ,
                      </span>
                      <span>
                        {" "}
                        {facturacionInputs[index].country ||
                          t("countryOfResidence")}
                        ,
                      </span>
                    </p>
                  </div>
                  {isEditingDetails && (
                    <>
                      {console.log(facturacionInputs)}
                      {facturacionInputs[index]?.editable && (
                        <DetailsBillInputs
                          compressed={true}
                          email={facturacionInputs[index].email || ""}
                          zipCode={
                            facturacionInputs[index].zipCode || ""
                          }
                          country={
                            facturacionInputs[index].country || ""
                          }
                          handleChange={(key, value) =>
                            handleInputChange(index, key, value)
                          }
                        />
                      )}

                      <div
                        className={styles.facturacionButtonEdit}
                        onClick={() => handleEditToggle(index)}
                      >
                        {facturacionInputs[index]?.editable
                          ? t("save")
                          : t("edit")}
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
      </div>
    </div>
  </label>
  )
}

export default BillingDetails