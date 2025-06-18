import React, { useEffect, useRef, useState } from "react";
import styles from "./AccountSettings.module.css";
import shield from "../../assets/shield.svg";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { ReactComponent as ArrowGray } from "../../assets/arrowDownGray.svg";
import { ReactComponent as ArrowLeft } from "../../assets/ArrowLeftWhite.svg";
import lock from "../../assets/greenLock.svg";
import SetupPayment from "./StripeComponents/SetupPayment";
import { getNextPaymentDate } from "../../utils/constants";
import { useTranslation } from "react-i18next";
import Button from "../../components/Button/Button";
import EditableInput from "../../components/AccountSettings/EditableInput/EditableInput";
import PayMethod from "../../components/AccountSettings/PayMethod/PayMethod";

const stripePromise = loadStripe(
  "pk_test_51RN35zQ4aaP8AJy7HHcwnhM2EqrDNRyPWIohL4cTCQTV7xdeDcKjkYNrcY1yXZeDdcRaUIyupOujuQCgigStxkXZ001iU32eOG"
);
import { ReactComponent as IconGmail } from "../../assets/gmailwithoutbg.svg";
import { updateAccount, deleteAccount } from "@src/actions/user";
import { getAllUserAutomations } from "@src/actions/automate";
import DynamicTable from "../../components/DynamicTable/DynamicTable";

const AccountSettings = ({
  // id,
  showAccountSettings,
  setShowAccountSettings,
}) => {
  const { t } = useTranslation("userSetting");
  const dispatch = useDispatch();
  const [selectedOption, setSelectedOption] = useState("0,20€ / 20.000");
  const [showStripeModal, setShowStripeModal] = useState(false);
  const [paymentId, setPaymentId] = useState(null);

  const [editFields, setEditFields] = useState({
    companyName: false,
    email: false,
    phoneNumber: false,
    cif: false,
    address: false,
    emergencyContact: false,
    tokenGPT: false,
  });

  const [fieldValues, setFieldValues] = useState({
    email: "",
    phoneNumber: "",
    companyName: "",
    VatId: "",
    address: "",
    emergencyContact: "",
    tokenGPT: "",
  });

  const categoriesTitles = {
    companyName: t("name"),
    email: t("email"),
    phoneNumber: t("phone"),
    VatId: t("vatId"),
    address: t("address"),
    emergencyContact: t("emergencyContact"),
    tokenGPT: t("tokenGpt"),
  };

  const placeholdersValues = {
    companyName: t("placeholderName"),
    email: t("placeholderEmail"),
    phoneNumber: t("placeholderPhone"),
    VatId: t("placeholderVatId"),
    address: t("placeholderAddress"),
    emergencyContact: t("placeholderEmergencyNumer"),
    tokenGPT: t("tokenGpt"),
  };

  const { user } = useSelector((state) => state.user);

  const [tokenEmail, setTokenEmail] = useState(""); // Email (Bandejas)
  const [tokenPassword, setTokenPassword] = useState(""); // Contraseña a la derecha de bandejas
  const [tokenGPT, setTokenGPT] = useState(""); // TOKEN GPT
  const [host, setHost] = useState(""); // HOST
  const [port, setPort] = useState(""); // PORT
  const [tokenUser, setTokenUser] = useState(""); // Usuario (derecha de puerto)
  const [tokenUserPassword, setTokenUserPassword] = useState(""); // Contraseña (derecha de puerto)
  const [firstTag, setFirstTag] = useState(""); // 1er tag
  const [secondTag, setSecondTag] = useState(""); // 2do tag
  const [thirdTag, setThirdTag] = useState(""); // 3er tag
  const [fourthTag, setFourthTag] = useState(""); // 4to tag
  const [isPaymentConfigured, setIsPaymentConfigured] = useState(false); // Metodo de pago configurado

  const formattIdAccount = user?.id.split("_")[2];

  const inputRefs = useRef({});

  const toggleEdit = (field) => {
    setEditFields((prev) => {
      const newState = { ...prev, [field]: !prev[field] };

      if (!prev[field]) {
        setTimeout(() => {
          inputRefs.current[field]?.focus();
        }, 0);
      }

      return newState;
    });
  };
  const handleChange = ({ name, newValue }) => {
    setFieldValues((prev) => ({ ...prev, [name]: newValue }));
  };

  const handleAddAccount = () => {
    const isEmpty = (value) => !value || value.trim() === "";

    const requiredFields = {
      ...fieldValues,
      tokenEmail,
      tokenPassword,
      tokenGPT,
      host,
      port,
      tokenUser,
      tokenUserPassword,
      firstTag,
      selectedOption,
      accountId: formattIdAccount,
      // id: showAccountSettings?.id
      ...(showAccountSettings?.id && { id: showAccountSettings.id }),
    };

    const emailQueries = [firstTag, secondTag, thirdTag, fourthTag].filter(
      (item) => item && item.length > 0
    );

    let finalData = {
      ...requiredFields,
      isPaymentConfigured,
      emailQueries,
    };

    if (paymentId && isPaymentConfigured) {
      finalData.paymentMethodId = paymentId;
    }

    const nextPaymentDate = getNextPaymentDate();
    finalData.nextPaymentDate = nextPaymentDate;

    dispatch(updateAccount({data:finalData}));

    // =================================================
    // const defaultClient = {
    //   companyName: 'Aythen test',
    //   email: 'aythen@info.com',
    //   phoneNumber: '131313',
    //   cif: 'cif test',
    //   address: 'address test',
    //   emergencyContact: 'emergency contact test',
    //   tokenEmail: 'kragoat13@gmail.com',
    //   tokenPassword: 'aumg efdo zpxb pzgv',
    //   tokenGPT:
    //     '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',
    //   host: '46.183.119.66',
    //   port: '21',
    //   tokenUser: 'Aythen',
    //   tokenUserPassword: 'Cloud@24',
    //   emailQueries: ['factura/albaran'],
    //   selectedOption: '0,20€ / 20.000',
    //   isPaymentConfigured: false,
    // };

    alert("Cliente agregado satisfactoriamente!");
  };

  const handleDeleteAccount = async () => {
    const res = await dispatch(
      deleteAccount({
        id: showAccountSettings.id,
      })
    );

    setShowAccountSettings(false);
  };

  const handleTogglePayment = (e) => {
    setIsPaymentConfigured(e.target.checked);
    if (e.target.checked) {
      setShowStripeModal(true);
    }
  };

  const [automations, setAutomations] = useState([]);

  const fnAutomations = async () => {
    const resp = await dispatch(
      getAllUserAutomations({ userId: showAccountSettings.id })
    );
    if (resp.payload) {
      setAutomations(resp.payload);
    }
  };

  useEffect(() => {
    if (showAccountSettings) {
      fnAutomations();

      setFieldValues({
        nombre: showAccountSettings.nombre || "",
        email: showAccountSettings.email || "",
        phoneNumber: showAccountSettings.phoneNumber || "",
        VatId: showAccountSettings.VatId || "",
        address: showAccountSettings.address || "",
        emergencyContact: showAccountSettings.emergencyContact || "",
        tokenGPT: showAccountSettings.tokenGPT || "",
        referralCode: showAccountSettings.referralCode || "",
        payMethod: showAccountSettings.payMethod || "",
      });

      // setTokenEmail(showAccountSettings.tokenEmail || "")
      // setTokenPassword(showAccountSettings.tokenPassword || "")
      // setTokenGPT(showAccountSettings.tokenGPT || "")
      // setHost(showAccountSettings.host || "")
      // setPort(showAccountSettings.port || "")
      // setTokenUser(showAccountSettings.tokenUser || "")
      // setTokenUserPassword(showAccountSettings.tokenUserPassword || "")

      // if (showAccountSettings.emailQueries && showAccountSettings.emailQueries.length > 0) {
      //   setFirstTag(showAccountSettings.emailQueries[0] || "")
      //   setSecondTag(showAccountSettings.emailQueries[1] || "")
      //   setThirdTag(showAccountSettings.emailQueries[2] || "")
      //   setFourthTag(showAccountSettings.emailQueries[3] || "")
      // }
    }
  }, [showAccountSettings]);


  return (
    <div>
      <Elements stripe={stripePromise}>
        <div className={styles.container}>
          {showStripeModal && (
            <SetupPayment
              onClose={() => setShowStripeModal(false)}
              setPaymentId={setPaymentId}
            />
          )}
          <div className={styles.HeaderUserSetting}>
            <div className={styles.headerLeft}>
              <div
                className={styles.arrowGreen}
                onClick={() => setShowAccountSettings(false)}
              >
                <ArrowLeft className={styles.arrowGreenIcon} />
              </div>
              {t("admin")} <ArrowGray className={styles.arrowHeaderGray} />{" "}
              {t("newRegistration")}
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <Button
                type={"white"}
                action={() => setShowAccountSettings(false)}
              >
                {t("cancel")}
              </Button>
              <Button action={handleAddAccount}>
                {showAccountSettings?.id ? t("update") : t("buttonActive")}
                {/* Dar de alta */}
              </Button>
              {showAccountSettings?.id && (
                <Button action={handleDeleteAccount}>{t("delete")}</Button>
              )}
            </div>
          </div>
          <div style={{ display: "flex", gap: "40px", height: "100%" }}>
            {/* Left Side */}
            <div className={styles.leftSection}>
              <div className={styles.c}>
                <div className={styles.faqItem}>
                  <DynamicTable
                      columns={[
                        {
                          label: 'Estado',
                          key: 'label'
                        }
                      ]}
                    data={[{
                      label: 'Estado',
                      value: 'Estado'
                    }]}
                    renderRow={() => {
                      return (
                        <div>
                          <span>Estado</span>
                        </div>
                      )
                    }}
                  />
                  {/* <div className={styles.switchContainer}>
                    <img src={shield} alt="Shield" />
                    <input
                      checked={isPaymentConfigured}
                      onChange={handleTogglePayment}
                      type="checkbox"
                      id="paymentSwitch"
                      className={styles.switch}
                    />
                    <label
                      htmlFor="paymentSwitch"
                      className={styles.switchLabel}
                    ></label>
                    <div className={styles.switchTextContainer}>
                      <span className={styles.switchText}>
                        {t("payConfig")}
                      </span>
                      <div className={styles.button}>{t("addCard")}</div>
                    </div>
                  </div> */}
                  {paymentId && <span>{paymentId}</span>}
                  <p>{t("titleRight1")}</p>
                  <span>{t("subTitle1")}</span>
                </div>
                <div className={styles.faqItem}>
                  <img src={lock} alt="Lock" />
                  <p>{t("titleRight2")}</p>
                  <span>{t("subTitle2")}</span>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className={styles.rightSection}>
              <div className={styles.detailsContainer}>
        
                <div className={styles.detailItem}>
                  <EditableInput
                    label={t("name")}
                    value={fieldValues?.nombre}
                    name="nombre"
                    onSave={handleChange}
                    placeholder={t("placeholderName")}
                    // oneRow={true}
                    customStyles={styles.noPadding}
                  />
                </div>
                <div className={styles.detailItem}>
                  <EditableInput
                    label={t("email")}
                    value={fieldValues?.email}
                    name="email"
                    onSave={handleChange}
                    placeholder={t("placeholderEmail")}
                    // oneRow={true}
                    customStyles={styles.noPadding}
                  />
                </div>
                <PayMethod userData={fieldValues} setUserData={setFieldValues}/>
                <div className={styles.detailItem}>
                  <EditableInput
                    label={t("referralCode")}
                    value={fieldValues?.referralCode}
                    name="referralCode"
                    onSave={handleChange}
                    placeholder={t("placeholderReferralCode")}
                    // oneRow={true}
                    customStyles={styles.noPadding}
                  />
                </div>

                <div className={styles.detailItem}>
                  <EditableInput
                    label={t("phone")}
                    value={fieldValues?.phoneNumber}
                    name="phoneNumber"
                    onSave={handleChange}
                    placeholder={t("placeholderPhone")}
                    // oneRow={true}
                    customStyles={styles.noPadding}
                  />
                </div>

                <div className={styles.detailItem}>
                  <EditableInput
                    label={t("vatId")}
                    value={fieldValues?.VatId}
                    name="VatId"
                    onSave={handleChange}
                    placeholder={t("placeholderVatId")}
                    // oneRow={true}
                    customStyles={styles.noPadding}
                  />
                </div>

                <div className={styles.detailItem}>
                  <EditableInput
                    label={t("address")}
                    value={fieldValues?.address}
                    name="address"
                    onSave={handleChange}
                    placeholder={t("placeholderAddress")}
                    // oneRow={true}
                    customStyles={styles.noPadding}
                  />
                </div>

                <div className={styles.detailItem}>
                  <EditableInput
                    label={t("emergencyContact")}
                    value={fieldValues?.emergencyContact}
                    name="emergencyContact"
                    onSave={handleChange}
                    placeholder={t("placeholderEmergencyNumer")}
                    // oneRow={true}
                    customStyles={styles.noPadding}
                  />
                </div>

                <div className={styles.detailItem}>
                  <EditableInput
                    label={t("tokenGPT")}
                    value={fieldValues?.tokenGPT}
                    name="tokenGPT"
                    onSave={handleChange}
                    placeholder={t("tokenGpt")}
                    // oneRow={true}
                    customStyles={styles.noPadding}
                  />
                </div>
                {/* {Object.keys(fieldValues).map((field) => (
                  <div key={field} className={styles.detailItem}>
                    <div className={styles.rowSpaced}>
                      <span className={styles.detailTitle}>
                        {categoriesTitles[field]}
                      </span>
                      <span
                        className={styles.detailEdit}
                        onClick={() => toggleEdit(field)}
                      >
                        {editFields[field] ? t("save") : t("edit")}
                      </span>
                    </div>
                    <div className={styles.detailContent}>
                      {editFields[field] ? (
                        <input
                          type="text"
                          placeholder={placeholdersValues[field]}
                          className={styles.inputEdit}
                          value={fieldValues[field]}
                          onChange={(e) => handleChange(field, e.target.value)}
                          ref={(el) => (inputRefs.current[field] = el)}
                        />
                      ) : (
                        <span className={styles.fieldSpan}>
                          {fieldValues[field]?.length
                            ? fieldValues[field]
                            : placeholdersValues[field]}
                        </span>
                      )}
                    </div>
                  </div>
                ))} */}
              </div>

              {/* Automations Section */}

              {automations.length > 0 && (
                <div className={styles.automationsContainer}>
                  <h2 className={styles.title}>{t("automations")}</h2>
                  <div className={styles.automationsWrapper}>
                    {automations.map((automation, index) => (
                      <div className={styles.automationItem} key={index}>
                        <div>
                          {automation.type === "Gmail" && <IconGmail />}
                        </div>
                        <div>
                          <b>{automation.inputValue}</b>
                          <p>{automation.type}</p>
                        </div>
                        <button>{t("delete")}</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Elements>
      <div
        className={styles.bgModal}
        onClick={() => setShowAccountSettings(false)}
      ></div>
    </div>
  );
};

export default AccountSettings;
