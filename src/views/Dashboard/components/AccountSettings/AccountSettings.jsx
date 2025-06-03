import React, { useCallback, useEffect, useRef, useState } from "react";
import styles from "./AccountSettings.module.css";
import visa from "../../assets/visaPayment.png";
import mastercard from "../../assets/mastercardPayment.png";
import americanexpress from "../../assets/americanExpressPayment.png";
import paypal from "../../assets/paypalPayment.png";
import gpay from "../../assets/gPayment.png";
import metamask from "../../assets/metamaskPayment.png";
import coinbase from "../../assets/coinbasePayment.png";
import creditCard from "../../assets/creditCardIcon.png";

import { useTranslation } from "react-i18next";
import SeeHistory from "../SeeHistory/SeeHistory";
import { useDispatch, useSelector } from "react-redux";
import EditableInput from "./EditableInput/EditableInput";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import { updateAccount } from "../../../../actions/user";
import { uploadFiles } from "../../../../actions/scaleway";
import { useNavigate } from "react-router-dom";
import LogoSelector from "../LogoSelector/LogoSelector";
import DetailsBillInputs from "../InfoContact/DetailsBillInputs/DetailsBillInputs";
import { resizeImage } from "../../../../utils/resizeImage";
import ProfileImage from "../ProfileImage/ProfileImage";
import DropdownFlags from "../GeneralSettings/components/DropdownFlags/DropdownFlags";
import PayMethod from "./PayMethod/PayMethod";
import BillingDetails from "./BillingDetails/BillingDetails";
import ProfileModalTemplate from "../ProfileModalTemplate/ProfileModalTemplate";
import DetailsBillLabel from "../InfoContact/DetailsBillLabel/DetailsBillLabel";

const AccountSettings = ({ userData, setUserData, initialUserData, token,setShowAddPayMethodPopup,setDefaultPayMethod,setDeletePayMethods }) => {
  const { t } = useTranslation("accountSetting");
  const dispatch = useDispatch();
  const { user, updatingUserLoading } = useSelector((state) => state.user);

  const navigate = useNavigate();
  // const [userData, setUserData] = useState();
  // const [initialUserData, setInitialUserData] = useState(null);
  const [isSaveButtonVisible, setIsSaveButtonVisible] = useState(false);

  const corporativeFileInputRef = useRef(null);
  const signatureFileInputRef = useRef(null);
  const profileFileInputRef = useRef(null);

  const handleAddImageClick = (type) => {
    if (type === "corporativeLogos" && corporativeFileInputRef.current) {
      corporativeFileInputRef.current.click();
    }
    if (type === "signatureImages" && signatureFileInputRef.current) {
      signatureFileInputRef.current.click();
    }
    if (type === "profileImage" && profileFileInputRef.current) {
      profileFileInputRef.current.click();
    }
  };

  const handleFileChange = async (e, type) => {
    console.log("hola");
    const file = e.target.files[0];
    if (!file) return;
    if (file) setIsSaveButtonVisible(true);
    const currentPath =
      type === "corporativeLogos"
        ? "corporativeLogos/"
        : type === "signatureImages"
          ? "signatureImages/"
          : "profileImages/";
    const resizedImage = await resizeImage(file);

    dispatch(uploadFiles({ files: [resizedImage], currentPath }))
      .unwrap()
      .then((uploadResponse) => {
        console.log(`UPLOAD RESPONSE for ${type}`, uploadResponse);
        const uploadedItem = uploadResponse[0];
        const newLocation = uploadedItem?.Location;

        if (type === "profileImage") {
          setUserData({
            ...userData,
            profileImage: newLocation,
          });
          console.log("Uploaded new profile image:", newLocation);
        } else {
          const updatedArray = [...(userData?.[type] || []), newLocation];
          setUserData({
            ...userData,
            [type]: updatedArray,
          });
          console.log(`Uploaded new ${type.slice(0, -1)}:`, newLocation);
        }
      })
      .catch((error) => {
        console.error(`Error uploading new ${type.slice(0, -1)}:`, error);
      });
  };

  const [seeHistory, setSeeHistory] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const [editingCurrency, setEditingCurrency] = useState(false);
  const [editingLanguage, setEditingLanguage] = useState(false);
  const [editingPhone, setEditingPhone] = useState(false);
  const [editingPayMethod, setEditingPayMethod] = useState(false);
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [facturacionCount, setFacturacionCount] = useState(0);
  const [facturacionInputs, setFacturacionInputs] = useState([
    {
      direccion: t("address"),
      poblacion: t("population"),
      provincia: t("province"),
      codigoPostal: t("zipCode"),
      pais: t("country"),
      editable: false,
    },
  ]);
  const [addingPhone, setAddingPhone] = useState(false);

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

  const handleChange = ({ name, newValue }) => {
    const updatedData = { ...userData, [name]: newValue };
    console.log('cambiando',name,newValue)
    setUserData(updatedData);

    // Verificamos si hay diferencias con el estado inicial
    setIsSaveButtonVisible(
      JSON.stringify(updatedData) !== JSON.stringify(initialUserData)
    );
  };

  const handleSave = async () => {
    setIsSaveButtonVisible(false);
    const userDataToSave = {
      ...userData,
      paymentMethod: {
        method: userData?.paymentMethod,
        details: {
          cardNumber: userData?.cardNumber,
          expirationDate: userData?.expirationDate,
          securityCode: userData?.securityCode,
        },
      },
    };
    dispatch(updateAccount({ data:userDataToSave }));
  };

  const changeCountry = useCallback(
    (country) => {
      setUserData((prevUserData) => ({
        ...prevUserData,
        countryCode: country,
      }));
    },
    [setUserData]
  );

  const [payMethod, setPaymethod] = useState({});

  useEffect(() => {
    setPaymethod(userData.payMethod);
  }, [userData]);

  const [areaCode, setAreaCode] = useState(user?.areaCode || "");
  const [country, setCountry] = useState(user?.country || "");
  const [savePaymentInfo, setSavePaymentInfo] = useState(true);
  const [afiliatedCode, setAfiliatedCode] = useState(
    user?.referralCode || localStorage.getItem("referralCode")
  );
  const [showUpdatedSuccessfully, setShowUpdatedSuccessfully] = useState(false);
  const [selectedPaymentOption, setSelectedPaymentOption] = useState(
    user?.payMethod?.paymentMethod || "creditCard"
  );
  const [billingDetails, setBillingDetails] = useState([]);
  const [selectedCurrentPaymentMethond, setSelectedCurrentPaymentMethod] =
    useState(user?.payMethod?.paymentMethod || "gPay");
  const [isClosing, setIsClosing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const [cardNumber, setCardNumber] = useState(
    user?.payMethod?.cardNumber || ""
  );
  const [expirationDate, setExpirationDate] = useState(
    user?.payMethod?.expirationDate || ""
  );
  const [securityCode, setSecurityCode] = useState(
    user?.payMethod?.securityCode || ""
  );
  const [email, setEmail] = useState(
    user?.facturationEmail || user?.email || ""
  );
  const handleSaveUpgrade = async () => {
    const userDataToSave = {
      payMethod: {
        paymentMethod: selectedCurrentPaymentMethond,
        cardNumber: cardNumber,
        expirationDate: expirationDate,
        securityCode: securityCode,
      },
      billingDetails: billingDetails,
    };

    console.log("saving user data 2", userDataToSave);

    dispatch(updateAccount({ data: userDataToSave }));

    // Crea el SetupIntent
    // const response = await dispatch(createSetupIntent());
    // console.log("respuesta al crear", response);
    // const clientSecret = response.payload.clientSecret;
    // console.log("responseSetupIntent", clientSecret);

    // const cardElement = elements.getElement(CardNumberElement);
    // if (!cardElement || !stripe) {
    //   throw new Error("Stripe.js not initialized properly.");
    // }

    // // Confirma el SetupIntent
    // const result = await stripe.confirmCardSetup(clientSecret, {
    //   payment_method: {
    //     card: cardElement,
    //     billing_details: {
    //       name: "Jenny Rosen", // puedes cambiar esto por billingDetails.name si es dinámico
    //     },
    //   },
    // });

    // console.log("Resultado del setup intent:", result);
    // if (result?.setupIntent?.status === "succeeded") {
    //   setMessage("Se valido el metodo de pago correctamente");
    // } else {
    //   setMessage(result?.error?.message);
    // }
  };

  useEffect(() => {
    if (user?.billingDetails) {
      setBillingDetails([...user.billingDetails]);
    }
  }, [user]);

  
  const handleDeleteLogo = (urlToRemove, type) => {
    setUserData((prevData) => {
      if (type === "corporativeLogos") {
        return {
          ...prevData,
          corporativeLogos: prevData.corporativeLogos?.filter(
            (url) => url !== urlToRemove
          ),
        };
      } else if (type === "signatureImages") {
        return {
          ...prevData,
          signatureImages: prevData.signatureImages?.filter(
            (url) => url !== urlToRemove
          ),
        };
      }
      return prevData; // por si el tipo no coincide
    });
  };
  
  return (
    <div className={styles.settingsProfile}>
      {seeHistory && user && (
        <div className={styles.seeHistoryContainer}>
          <SeeHistory
            setSeeHistory={setSeeHistory}
            seeHistory={seeHistory}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
          />
        </div>
      )}
      {userData && (
        <div className={styles.profile}>
          <div >
          <ProfileModalTemplate
            image={userData.profileImage}
            handleContactData={handleChange}
            id={userData._id}
            initials={true}
              letters={userData?.nombre.split(" ").map((letter) => letter[0])}
              customStyle={{
                height:"60px",
                width:"60px"
              }}
              camStyles={{
                padding:"0"
              }}
          />
            {/* <ProfileImage
              initials={true}
              letters={userData?.nombre.split(" ").map((letter) => letter[0])}
            /> */}
          </div>
          <label style={{
            width:"100%"
          }}>
              <EditableInput
                label={t("fullName")}
                value={userData?.nombre}
                name="nombre"
                onSave={handleChange}
                placeholder={t("name")}
                // oneRow={true}
                customStyles={styles.noPadding}
              />
            </label>
        </div>
      )}

      {userData && (
        <div>
          <div className={styles.form}>
       

            <label className={styles.label}>
              <div className={styles.row}>
                <p>{t("phone")}</p>
                <div
                  className={styles.button}
                  onClick={() => {
                    setAddingPhone(true);
                    setEditingPhone((prev) => !prev);
                  }}
                >
                  {!addingPhone
                    ? t("add")
                    : !editingPhone
                      ? t("edit")
                      : t("save")}
                </div>
              </div>

              <div className={styles.phoneContainer}>
                {addingPhone ? (
                  <>
                    {/* <CustomDropdown
                      editable={editingPhone}
                      setSelectedOption={(option) =>
                        handleChange({ name: "countryCode", newValue: option })
                      }
                      editing={editingPhone}
                      hasObject={true}
                      options={countryFlags}
                      selectedOption={
                        userData?.countryCode ? (
                          <>
                            {getFlagComponent(userData.countryCode)}
                            {userData.countryCode}
                          </>
                        ) : null
                      }
                    /> */}
                    <DropdownFlags
                      selectedCountry={userData?.countryCode}
                      setSelectedCountry={changeCountry}
                      editing={editingPhone}
                      type="country"
                    />
                    <input
                      type="text"
                      placeholder="000 000 000"
                      className={styles.numberInput}
                      name="phone"
                      value={userData?.phone || ""}
                      disabled={!editingPhone}
                      onChange={(e) =>
                        handleChange({
                          name: "phone",
                          newValue: e.target.value,
                        })
                      }
                    />
                  </>
                ) : (
                  <span
                    style={{
                      color: "#71717a",
                      marginTop: "10px",
                    }}
                  >
                    {t("unknown")}
                  </span>
                )}
              </div>
            </label>

      <PayMethod userData={userData} setUserData={setUserData} setShowAddPayMethodPopup={setShowAddPayMethodPopup} setDeletePayMethods={setDeletePayMethods} setDefaultPayMethod={setDefaultPayMethod}/>
      <DetailsBillLabel
            user={userData}
            billingDetails={billingDetails}
            setBillingDetails={setBillingDetails}
            handleSave={handleSaveUpgrade}
          />
{/* <BillingDetails userData={userData} setUserData={setUserData}/> */}
            <label>
              <EditableInput
                placeholder={t("unknow")}
                label={t("taxNumber")}
                initialValue={user?.fiscalNumber || ""}
                value={userData?.fiscalNumber}
                name="fiscalNumber"
                onSave={handleChange}
                // oneRow={true}
                customStyles={styles.noPadding}
              />
            </label>

            <label>
              <EditableInput
                placeholder={t("unknow")}
                label={t("corporativeWebsite")}
                initialValue={user?.userDomain || ""}
                value={userData?.userDomain}
                name="userDomain"
                onSave={handleChange}
                // oneRow={true}
                customStyles={styles.noPadding}
              />
            </label>
            <LogoSelector
              buttonDown={false}
              text={t("corporateLogo")}
              logos={userData?.corporativeLogos}
              selectedLogo={userData?.selectedCorporativeLogo}
              onAddLogo={() => handleAddImageClick("corporativeLogos")}
              onDeleteLogo={(url) => handleDeleteLogo(url,'corporativeLogos')}
              onSelectLogo={(logo) =>
                handleChange({
                  name: "selectedCorporativeLogo",
                  newValue: logo,
                })
              }
              fileInputRef={corporativeFileInputRef}
              onFileChange={(e) => handleFileChange(e, "corporativeLogos")}
            />

            <LogoSelector
              buttonDown={false}
              text={t("signature")}
              logos={userData?.signatureImages}
              selectedLogo={userData?.selectedSignatureImage}
              onAddLogo={() => handleAddImageClick("signatureImages")}
              onDeleteLogo={(url) => handleDeleteLogo(url,'signatureImages')}
              onSelectLogo={(logo) =>
                handleChange({ name: "selectedSignatureImage", newValue: logo })
              }
              fileInputRef={signatureFileInputRef}
              onFileChange={(e) => handleFileChange(e, "signatureImages")}
            />

            {/* <label>
              <div className={styles.row}>
                <p>{t("badge")}</p>
                <div
                  className={styles.editButton}
                  onClick={() => {
                    console.log("clicking on edit button...");
                    if (editingCurrency) {
                      setEditingCurrency(false);
                    } else {
                      setEditingCurrency(true);
                    }
                  }}
                  type="button"
                  style={{ cursor: "pointer", userSelect: "none" }}
                >
                  {editingCurrency ? t("save") : t("edit")}
                </div>
              </div>
              <CustomDropdown
                editable={editingCurrency}
                editing={editingCurrency}
                options={["EUR", "USD"]}
                customStyles={styles.noPadding}
                selectedOption={userData?.currency}
                setSelectedOption={(option) =>
                  handleChange({ name: "currency", newValue: option })
                }
              />
            </label> */}

            {/* <label>
              <div className={styles.row}>
                <p>{t("language")}</p>
                <div
                  className={styles.editButton}
                  onClick={() => {
                    if (editingLanguage) {
                      setEditingLanguage(false);
                    } else {
                      setEditingLanguage(true);
                    }
                  }}
                  type="button"
                  style={{ cursor: "pointer", userSelect: "none" }}
                >
                  {editingLanguage ? t("save") : t("edit")}
                </div>
              </div>
              <CustomDropdown
                editable={editingLanguage}
                editing={editingLanguage}
                options={["es", "en"]}
                customStyles={styles.noPadding}
                selectedOption={userData?.language}
                setSelectedOption={(option) =>
                  handleChange({ name: "language", newValue: option })
                }
              />
            </label> */}

            <EditableInput
              label={t("tokenGpt")}
              value={userData?.tokenGPT}
              name="tokenGPT"
              onSave={handleChange}
              placeholder={t("tokenGpt")}
              // oneRow={true}
              customStyles={styles.noPadding}
            />
            {/* {isSaveButtonVisible && (
              <div className={styles.saveButtonContainer}>
                <button
                  onClick={handleSave}
                  className={styles.save}
                  type="submit"
                >
                  {updatingUserLoading ? t('saving') : t("saveChange")}
                </button>
              </div>
            )} */}
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountSettings;
