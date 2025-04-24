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

const AccountSettings = ({ userData, setUserData, initialUserData, token }) => {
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
    console.log(`Setting ${name} to ${newValue}`);
    const updatedData = { ...userData, [name]: newValue };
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
    console.log("saving user data", userDataToSave);
    // dispatch(updateUser({ userId: user.id, toUpdate: userDataToSave }));
    dispatch(updateAccount({ ...userDataToSave }));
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

  console.log(userData);
  const [payMethod,setPaymethod] = useState({})
  console.log(payMethod)

  useEffect(() => {
    setPaymethod(userData.payMethod)
    
  }, [userData])
  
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
          <div className={styles.profileImageContainer}>
            <ProfileImage
              initials={true}
              letters={userData?.nombre.split(" ").map((letter) => letter[0])}
            />
          </div>
        </div>
      )}

      {userData && (
        <div>
          <div className={styles.form}>
            <label>
              <EditableInput
                label={t("fullName")}
                value={userData?.nombre}
                name="nombre"
                onSave={handleChange}
                placeholder={t('name')}
                // oneRow={true}
                customStyles={styles.noPadding}
              />
            </label>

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
                    ? t('add')
                    : !editingPhone
                      ? t("edit")
                      : t('save')}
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
                      name='phone'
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
                    {t('unknown')}
                  </span>
                )}
              </div>
            </label>

            <label  onClick={(e) => {
  if (e.target.tagName !== "INPUT") {
    e.preventDefault(); // Solo cancela si el click NO fue al input
  }
}}>
              <div className={styles.row}>
                <p>{t("payMethods")}</p>
                <div
                  className={styles.button}
                  type="button"
                  onClick={(e) => {
                    setEditingPayMethod((prev) => !prev)
                    if(editingPayMethod) {
                      setUserData((prev) => ({
                        ...prev,
                        payMethod: { ...payMethod },
                      }));
                    }
                  }}
                >
                  {!editingPayMethod ? t("add") : t('save')}
                </div>
              </div>
              <span
                style={{
                  color: "#71717a",
                  marginTop: "10px",
                }}
              >
                {t("unknown")}
              </span>
              {true && (
                <>
                  <div className={styles.payContainer}>
                    <div>
                      <div className={styles.paymentMethod}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          disabled={!editingPayMethod}
                          value="creditCard"
                          checked={payMethod?.paymentMethod === "creditCard"}
                          onChange={() =>
                            setPaymethod((prev) => ({
                              ...prev,
                              paymentMethod: "creditCard",
                            }))
                            
                          }
                        />
                        <div className={styles.paymentContainer}>
                          <div className={styles.paymentImage}>
                            <img src={visa} alt="Visa logo" />
                          </div>
                          <div className={styles.paymentImage}>
                            <img src={mastercard} alt="Mastercard logo" />
                          </div>
                          <div className={styles.paymentImage}>
                            <img
                              src={americanexpress}
                              alt="American Express logo"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className={styles.paymentMethod}>
                      <input
                          type="radio"
                          name="paymentMethod"
                          disabled={!editingPayMethod}
                          value="paypal"
                          checked={payMethod?.paymentMethod === "paypal"}
                          onChange={() =>
                            setPaymethod((prev) => ({
                              ...prev,
                              paymentMethod: "paypal",
                            }))
                            
                          }
                        />
                        <div className={styles.paymentImage}>
                          <img src={paypal} alt="Paypal logo" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className={styles.paymentMethod}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          disabled={!editingPayMethod}
                          value="gPay"
                          checked={payMethod?.paymentMethod === "gPay"}
                          onChange={() =>
                            setPaymethod((prev) => ({
                              ...prev,
                              paymentMethod: "gPay",
                            }))
                          }
                        />
                        <div className={styles.paymentImage}>
                          <img src={gpay} alt="Google pay logo" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className={styles.paymentMethod}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          disabled={!editingPayMethod}
                          value="crypto"
                          checked={payMethod?.paymentMethod === "crypto"}
                          onChange={() =>
                            setPaymethod((prev) => ({
                              ...prev,
                              paymentMethod: "crypto",
                            }))
                          }
                        />
                        <div className={styles.paymentContainer}>
                          <div className={styles.paymentImage}>
                            <img src={metamask} alt="Metamask logo" />
                          </div>
                          <div className={styles.paymentImage}>
                            <img src={coinbase} alt="CoinBase logo" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: "10px" }}>
                    <div className={styles.row}>{t("cardNumber")}</div>
                    <div className={styles.inputContainer}>
                      <input
                        type="text"
                        placeholder="1234 1234 1234 1234"
                        className={styles.input}
                        disabled={!editingPayMethod}
                        name="cardNumber"
                        value={payMethod?.cardNumber}
                        onChange={(e) =>
                          setPaymethod((prev) => ({
                            ...prev,
                            cardNumber: e.target.value,
                          }))
                        }
                      />
                      <img
                        src={creditCard}
                        alt="Credit Card Icon"
                        className={styles.icon}
                      />
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      {t('expirationDate')}
                      <div className={styles.phoneInputs}>
                        <input
                          type="text"
                          name="expirationDate"
                          value={payMethod?.expirationDate}
                          disabled={!editingPayMethod}
                          onChange={(e) =>
                            setPaymethod((prev) => ({
                              ...prev,
                              expirationDate: e.target.value,
                            }))
                      
                          }
                          placeholder="MM/YY"
                          className={styles.numberInput}
                        />
                      </div>
                    </div>
                    <div>
                      {t('securityCode')}
                      <div className={styles.phoneInputs}>
                        <input
                          name="securityCode"
                          type="password"
                          value={payMethod?.securityCode}
                          disabled={!editingPayMethod}
                          onChange={(e) =>
                            setPaymethod((prev) => ({
                              ...prev,
                              securityCode: e.target.value,
                            }))
                         
                          }
                          maxLength={3}
                          placeholder="***"
                          className={styles.numberInput}
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </label>

            <label>
              <div className={styles.label}>
                <div className={styles.row}>
                  <p>{t('billingDetails')}</p>
                  <div className={styles.btnContainer}>
                    <div
                      className={styles.button}
                      type="button"
                      id="addFacturacion"
                      onClick={() => {
                        setIsEditingDetails((prev) => !prev);
                      }}
                    >
                      {isEditingDetails ? t('save') : t('edit')}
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
                            email: "",
                            zipCode: "",
                            country: "",
                          },
                        ]);
                      }}
                    >
                      {t('add')}
                    </div>
                  </div>
                </div>
                <div className={styles.fact}>
                  {facturacionCount == 0
                    ? t('unknow')
                    : [...Array(facturacionCount)].map((_, index) => (
                        <div className={styles.facturacion} key={index}>
                          <div className={styles.factContainer}>
                            <div className={styles.factHeader}>
                              {isEditingDetails && (
                                <input
                                  type="radio"
                                  name="facturacion"
                                  value={`facturacion${index}`}
                                  onChange={() =>
                                    handleChange({
                                      name: "facturacion",
                                      newValue: `facturacion${index}`,
                                    })
                                  }
                                />
                              )}
                              <p>
                                <span>
                                  {" "}
                                  {facturacionInputs[index].email ||
                                    t('emailAddress')}
                                  ,
                                </span>
                                <span>
                                  {" "}
                                  {facturacionInputs[index].zipCode ||
                                    t('zipCode')}
                                  ,
                                </span>
                                <span>
                                  {" "}
                                  {facturacionInputs[index].country ||
                                    t('countryOfResidence')}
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
                                    ? t('save')
                                    : t('edit')}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                </div>
              </div>
            </label>

            <label>
              <EditableInput
                placeholder={t('unknow')}
                label={t('taxNumber')}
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
                placeholder={t('unknow')}
                label={t('corporativeWebsite')}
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
              text={t('corporateLogo')}
              logos={userData?.corporativeLogos}
              selectedLogo={userData?.selectedCorporativeLogo}
              onAddLogo={() => handleAddImageClick("corporativeLogos")}
              // onDeleteLogo={handleDeleteLogo}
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
              text={t('signature')}
              logos={userData?.signatureImages}
              selectedLogo={userData?.selectedSignatureImage}
              onAddLogo={() => handleAddImageClick("signatureImages")}
              // onDeleteLogo={handleDeleteLogo}
              onSelectLogo={(logo) =>
                handleChange({ name: "selectedSignatureImage", newValue: logo })
              }
              fileInputRef={signatureFileInputRef}
              onFileChange={(e) => handleFileChange(e, "signatureImages")}
            />

            <label>
              <div className={styles.row}>
                <p>{t('badge')}</p>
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
                  {editingCurrency ? t('save') : t('edit')}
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
            </label>

            <label>
              <div className={styles.row}>
                <p>{t('language')}</p>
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
                  {editingLanguage ? t('save') : t('edit')}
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
            </label>

            <EditableInput
              label={t('tokenGpt')}
              value={userData?.tokenGPT}
              name="tokenGPT"
              onSave={handleChange}
              placeholder={t('tokenGpt')}
              // oneRow={true}
              customStyles={styles.noPadding}
            />
            {isSaveButtonVisible && (
              <div className={styles.saveButtonContainer}>
                <button
                  onClick={handleSave}
                  className={styles.save}
                  type="submit"
                >
                  {updatingUserLoading ? t('saving') : t("saveChange")}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountSettings;
