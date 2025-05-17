import React, { useEffect, useRef, useState } from "react";
import apiBackend from "@src/apiBackend.js";

import styles from "./NewAsset.module.css";
import PayMethod from "../PayMethod/PayMethod";
import ModalTemplate from "../ModalTemplate/ModalTemplate";
import EditableInput from "../../screens/Contacts/EditableInput/EditableInput";
import ProfileModalTemplate from "../ProfileModalTemplate/ProfileModalTemplate";
import { ParametersLabel } from "../ParametersLabel/ParametersLabel";
import Button from "../Button/Button";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import SelectTag from "./SelectTag/SelectTag";
import NewTag from "../NewTag/NewTag";
import AddTemplate from "./AddTemplate/AddTemplate";
import { getOneContact } from "../../../../actions/contacts";
import { useDispatch, useSelector } from "react-redux";
import ContactsPopup from "../ContactsPopup/ContactsPopup";
import AddTax from "../AddTax/AddTax";
import AddDiscount from "../AddDiscount/AddDiscount";
import DynamicTable from "../../components/DynamicTable/DynamicTable";
import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  createAsset,
  deleteAssets,
  getAllAssets,
  updateAsset,
  getAsset,
} from "../../../../actions/assets";
import useCloseOnEsc from "../../../../utils/useClose";
import { getAllDocsByContact } from "../../../../actions/docs";
import { useTranslation } from "react-i18next";
import { setFatherNewAsset } from "../../../../slices/assetsSlices";

import VariableModal from "../VariableModal/VariableModal";

import { useNavigate, useParams } from "react-router-dom";
import AddLocation from "../AddLocation/AddLocation";
import SkeletonScreen from "../SkeletonScreen/SkeletonScreen";

const ButtonLabelCommponentWithButton = ({
  textHeader,
  buttonText,
  inputValue,
  setInputValue,
  typeInput = "text",
  stylesButton,
  fieldName,
}) => {
  const { t } = useTranslation("Assets");
  const [addedLabel, setAddedLabel] = useState(false);
  const [editing, setEditing] = useState(false);
  return (
    <LabelCommponent
      textHeader={textHeader}
      buttonText={buttonText}
      editing={editing}
      setEditing={setEditing}
    >
      {addedLabel ? (
        <div className={styles.edit}>
          <div className={styles.inputContainer}>
            {typeInput == "number" ? (
              <input
                type="number"
                disabled={!editing}
                value={inputValue}
                onChange={(e) => {
                  const newValue = Number(e.target.value);
                  if (newValue >= 0 && newValue <= 100) {
                    setInputValue(fieldName, newValue);
                  }
                }}
                min={0}
                max={100}
              />
            ) : (
              <input
                type="text"
                disabled={!editing}
                value={inputValue}
                onChange={(e) => {
                  setInputValue(fieldName, e.target.value);
                }}
              />
            )}
          </div>
          <div
            className={styles.button}
            onClick={() => setEditing((prev) => !prev)}
          >
            {editing ? t("save") : t("edit")}
          </div>
        </div>
      ) : (
        <Button
          type="white"
          headerStyle={{
            textAlign: "start",
            fontsize: "13px",
            padding: "6px",
            ...stylesButton,
          }}
          action={() => setAddedLabel(true)}
        >
          {buttonText}
        </Button>
      )}
    </LabelCommponent>
  );
};
// const ButtonLabelCommponentWithoutButton = ({
//   textHeader,
//   buttonText,
//   placeholder,
//   children,
// }) => {
//   return (
//     <LabelCommponent textHeader={textHeader} buttonText={buttonText}>
//       {children}
//     </LabelCommponent>
//   );
// };
const LabelCommponent = ({ textHeader, children }) => {
  return (
    <div className={styles.ButtonLabelCommponent}>
      <div>
        {" "}
        <p>{textHeader}</p>{" "}
      </div>

      {children}
    </div>
  );
};

const CheckedInput = ({
  text,
  title,
  type,
  inputPlaceholder,
  setShowNewContact,
  showNewContact,
  setValueState,
  fieldName,
  value,
  valueChecked,
  valueCheckedName
}) => {
  const { t } = useTranslation("Assets");
  const [isChecked, setIsChecked] = useState(valueChecked);
  const [inputValue, setInputValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const contactsRef = useRef(null);

  useEffect(() => {
    setIsChecked(valueChecked)
  
    
  }, [valueChecked])
  

  console.log(showNewContact);
  const handleContactClick = (contact) => {
    console.log('seleccionando contacto: ', contact)
    setSelectedContact(contact);
    setValueState(fieldName, contact?.contactName);
    // setInputValue(contact.name);
    setIsFocused(false); // Cierra el dropdown después de seleccionar
  };

  // Manejar clics fuera del contenedor de contactos
  const handleBlur = (event) => {
    setTimeout(() => {
      if (
        contactsRef.current &&
        !contactsRef.current.contains(event.relatedTarget)
      ) {
        setIsFocused(false);
      }
    }, 100);
  };
  return (
    <div className={styles.CheckedInput}>
      {title && <p>{title}</p>}
      <div>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={() => {
            setValueState(valueCheckedName, !valueChecked)
            setIsChecked((prev) => !prev)
          }}
        />
        <span>{text}</span>
      </div>

      {/* Solo se muestra el input si el checkbox está marcado */}
      {isChecked && (
        <input
          type="text"
          placeholder={inputPlaceholder || t("enterAValue")}
          onFocus={() => setIsFocused(true)}
          onBlur={handleBlur}
          value={value}
          onChange={(e) => setValueState(fieldName, e.target.value)}
        />
      )}
      {/* Mostrar "hola" si type es "supplier", el input está enfocado y tiene un valor */}
      {type === "supplier" && isFocused && value && (
        <ContactsPopup
          ref={contactsRef}
          handleContactClick={handleContactClick}
          setShowNewContact={setShowNewContact}
          type="contact"
          inputValue={value}
        />
      )}
    </div>
  );
};

const NewProduct = ({
  setShowNewAsset, // no es pasadas por assets
  showNewProduct, // no es pasado por assets
  setShowNewClient, // este pasa en una nueva creación
  // setShowAddTags, // pase de mano a select tag y nav tag
  // setSelectedTags, // pase de mano a select tag y nav tag
  // selectedTags, // pase de mano a select tag y nav tag
  creatingBill, // este pasa en una nueva creación
  setShowNewContact, // lo usa en checked input y pasa mano con contacts popup
  showNewContact, // lo usa en checked input
  // showAddTags, // variable condicional para mostrar newtag
  // limit,// trae los limites del paginado de assets, y no se puede modificar, con lo que condiciona limite de docs asociados al asset, no le encuentro logica
  fn, // esta funcion llama a get all assets y set la variable assets y todos, sirve cuando se crea un nuevo activo
  setNewAsset,
}) => {
  const [showVariableModal, setShowVariableModal] = useState(false);

  const { t } = useTranslation("Assets");
  const { assetId } = useParams();
  const navigate = useNavigate();
  const [isAnimating, setIsAnimating] = useState(false);
  const [isAnimatingModal, setIsAnimatingModal] = useState(false);
  const { asset, fatherNewAsset } = useSelector((state) => state.assets);

  const [assetState, setAssetState] = useState();

  const [showAddTags, setShowAddTags] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);

  console.log("esto es father new asset", fatherNewAsset);

  const [userData, setUserData] = useState({
    category: t("selectAnOption"),
    parameters: [],
    tags: [],
    selectedTags: [],
    suppliesData: [],
    alternateData: [],
  });

  const [image, setImage] = useState({});

  const tableHeaders = [
    { label: t("date"), key: "date" },
    { label: t("discount"), key: "discount" },
    { label: t("number"), key: "number" },
    { label: t("total"), key: "total" },
  ];

  console.log("asset", asset);

  useEffect(() => {
    userData.selectedTags && userData.selectedTags.length > 0
      ? setUserData({ ...userData, selectedTags: [...selectedTags] })
      : setUserData({ ...userData, selectedTags: [...selectedTags] });
  }, [selectedTags]);

  useEffect(() => {
    if (!asset && assetId) {
      const fn = async () => {
        const response = await dispatch(getAsset({ assetId }));
        console.log("esta es la respuesta del get asset", response);

        setUserData(response.payload.data);
        response.payload.data &&
          response.payload.data.selectedTags &&
          setSelectedTags([...response.payload.data.selectedTags]);
      };
      setAssetState(true);
      fn();
    } else if (asset) setAssetState(true);
  }, []);

  useEffect(() => {
    if (asset && Object.keys(asset).length > 0) {
      setUserData(asset);
    }
    asset && asset.selectedTags && setSelectedTags([...asset.selectedTags]);
  }, [asset]); // Se ejecuta cuando `asset` cambia

  console.log("esto es user data", userData);

  const [editingIndices, setEditingIndices] = useState([]);

  const [inputsEditing, setInputsEditing] = useState({
    name: false,
    description: false,
    unitPrice: false,
    sku: false,
    baseImport: false,
    retailPrice: false,
    parameters: false,
    image: false,
  });

  useEffect(() => {
    const handleEditAll = (value) => {
      setInputsEditing((prevState) => {
        const updatedState = {};
        Object.keys(prevState).forEach((key) => {
          if (Array.isArray(prevState[key])) {
            updatedState[key] = prevState[key];
          } else {
            updatedState[key] = value;
          }
        });
        console.log("Nuevo estado:", updatedState);
        return updatedState;
      });
    };

    handleEditAll(creatingBill);
  }, [creatingBill]);

  console.log("editando asset", asset);

  const handleCloseNewClient = () => {
    setIsAnimating(true);
    console.log("esto es fatherNewAsset de new asset", fatherNewAsset);
    setNewAsset && setNewAsset(false);
    setTimeout(() => {
      setShowNewClient && setShowNewClient(false);
      // setShowNewAsset && setShowNewAsset(false);
      fatherNewAsset === "home"
        ? navigate(`/admin/home`)
        : fatherNewAsset === "assets"
          ? navigate(`/admin/assets`)
          : fatherNewAsset === "panel"
            ? navigate(`/admin/panel`)
            : navigate(`/admin/assets`);
      dispatch(setFatherNewAsset(""));
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      console.log("esto es fatherNewAsset de new asset", fatherNewAsset);
      if (event.key === "Escape") {
        setIsAnimating(true);
        setNewAsset && setNewAsset(false);
        setTimeout(() => {
          setShowNewClient && setShowNewClient(false);

          // setShowNewAsset && setShowNewAsset(false);

          setIsAnimating(false);
          fatherNewAsset === "home"
            ? navigate(`/admin/home`)
            : fatherNewAsset === "assets"
              ? navigate(`/admin/assets`)
              : fatherNewAsset === "panel"
                ? navigate(`/admin/panel`)
                : navigate(`/admin/assets`);
          dispatch(setFatherNewAsset(""));
          // navigate(`/admin/assets`);
        }, 250);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const dispatch = useDispatch();
  const handleGetOneClient = async (clientId) => {
    console.log("CLIENTIDDD", clientId);

    try {
      const response = await dispatch(
        getOneContact({ userId: user?.id, clientId })
      ).unwrap();
      console.log("Cliente obtenido:", response);
      navigate(`/admin/clients/${clientId}`);
    } catch (error) {
      console.error("Error al obtener el cliente:", error);
    }
  };
  const [taxState, setTaxState] = useState(false);
  const [discountState, setDiscountState] = useState(false);
  const [locationState, setLocationState] = useState(false);
  const [type, setType] = useState(t("selectAnOption"));
  const [location, setLocation] = useState(null);

  const [editingTax, setEditingTax] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState(false);
  const [editingLocation, setEditingLocation] = useState(false);

  const handleTaxQuantityChange = (newTaxQuantity) => {
    setUserData((prev) => ({ ...prev, taxQuantity: newTaxQuantity }));
  };
  const handleDiscountQuantityChange = (newDiscountQuantity) => {
    console.log("esto es newDiscountQuantity en newasset", newDiscountQuantity);
    setUserData((prev) => ({ ...prev, DiscountQuantity: newDiscountQuantity }));
  };
  const handleCheckedInputs = (field, value) => {
    setUserData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAssetData = (key, value) => {
    setImage({ [key]: value });
    setUserData((prev) => ({ ...prev, [key]: value }));
  };

  const handleCreateAsset = async () => {
    console.log(userData);

    let action;
    if (asset && Object.keys(asset).length > 0) {
      console.log("editando");
      action = updateAsset({
        id: userData?._id,
        assetData: userData,
      });
    } else {
      console.log("crean");
      action = createAsset({
        assetData: userData,
      });
    }

    try {
      await dispatch(action).unwrap();
      fn(); // Se ejecuta solo después de que se complete updateAsset o createAsset
    } catch (error) {
      console.error("Error en la operación del asset:", error);
    }

    handleCloseNewClient();
  };
  const handleDelete = async () => {
    try {
      await dispatch(deleteAssets({ clientSelected: userData._id })).unwrap(); // Espera a que la acción se complete
      fn(); // Se ejecuta solo después de que deleteAssets termine correctamente
      handleCloseNewClient();
    } catch (error) {
      console.error("Error eliminando assets:", error);
    }
  };
  const [mockDocs, setMockDocs] = useState([
    // {
    //   date: "10/01/2025",
    //   discount: 6.98,
    //   number: 5045814512,
    //   total: 40.23,
    //   _id: "f1ds65f1sd5fsd98f1s6d5f1sgd5s51"
    // }
  ]);

  useCloseOnEsc(handleCloseNewClient);
  const searchDocsByAsset = async () => {
    const response = await dispatch(
      getAllDocsByContact({
        contactId: asset?.contactId,
        search: "",
        limit: 10,
        skip: 0,
      })
    );
    console.log("Resposnse", response);

    if (response.payload) {
      setMockDocs(response.payload.docs);
    }
  };
  useEffect(() => {
    searchDocsByAsset();
  }, [asset]);
  console.log("docs de un asset:", mockDocs);

  const renderRow = (row, index) => (
    <tr key={index} className={styles.optionsTr}>
      <td>{row.date}</td>
      <td>{row.discount}</td>
      <td>{row.number}</td>
      <td>{row.total}</td>
    </tr>
  );

  useEffect(() => {
    
    setType(userData?.type)
  }, [userData?.type])
  
console.log('userDatauserDatauserDatauserData',userData)
  return (
    <div className={styles.overlay}>
      <div className={styles.bg} onClick={() => handleCloseNewClient()}></div>
      <div className={styles.newProductContainer}>
        <ModalTemplate
          text={type}
          typeTextHeader={
            asset && Object.keys(asset).length > 0 ? t("edit") : t("new")
          }
          reverseMobile={true}
          onClick={() => handleCloseNewClient()}
          isAnimating={isAnimating}
          newContact={!assetState}
          handleGetOneClient={handleGetOneClient}
          actionSave={handleCreateAsset}
          handleDelete={handleDelete}
          assets={true}
          profileImageCenter={true}
        >
          <div
            className={`${styles.newClientContainer} ${isAnimating ? styles.scaleDown : styles.scaleUp}`}
          >
            <form className={styles.formNewProduct}>
              <div
                className={`
                    ${styles.typeClient}
                 
                      `}
              >
                <button
                  className={type == t("other") && styles.selected}
                  onClick={() => {
                    setUserData((prev) => ({ ...prev, type: t("other") }));
                    setType(t("other"));
                  }}
                  type="button"
                >
                  {t("other")}
                </button>

                <button
                  className={type == t("service") && styles.selected}
                  onClick={() => {
                    setUserData((prev) => ({
                      ...prev,
                      type: t("service"),
                    }));
                    setType(t("service"));
                  }}
                  type="button"
                >
                  {t("service")}
                </button>
                <button
                  className={type == t("product") && styles.selected}
                  onClick={() => {
                    setUserData((prev) => ({
                      ...prev,
                      type: t("product"),
                    }));
                    setType(t("product"));
                  }}
                  type="button"
                >
                  {t("product")}
                </button>
              </div>
              <div className={styles.label}>
                {" "}
                <div>
                  <EditableInput
                    label={t("name")}
                    nameInput={"name"}
                    placeholderInput={userData?.name || t("enterAName")}
                    isEditing={inputsEditing.name}
                    value={userData?.name}
                    onChange={(e) => {
                      setUserData({
                        ...userData,
                        name: e.target.value,
                      });
                    }}
                    onClick={() =>
                      setInputsEditing((prev) => ({
                        ...prev,
                        name: !prev.name,
                      }))
                    }
                  ></EditableInput>
                  <div className={styles.categoryConcept}>
                    <div className={styles.categoryContainer}>
                      <p>
                        <strong>{t("category")}</strong>
                      </p>
                      <div
                        className={styles.selectCategory}
                        onClick={() => setShowVariableModal((prev) => !prev)}
                      >
                        { userData?.selectedVariables?.[0]?.title ?userData?.selectedVariables?.[0]?.title :t("selectAnOption")}
                      </div>
                    </div>

                    <div className={styles.categoryContainer}>
                      <p>
                        <strong>{t("type")}</strong>
                      </p>
                      <CustomDropdown
                        options={
                          type == t("product")
                            ? [
                                t("buys"),
                                t("sale"),
                                t("inventory"),
                                t("production"),
                                t("domesticConsumption"),
                              ]
                            : type == t("service")
                              ? [
                                  t("recurringServices"),
                                  t("uniqueServices"),
                                  t("workHours"),
                                  t("projects"),
                                  t("consulting"),
                                ]
                              : [
                                  t("buys"),
                                  t("sale"),
                                  t("inventory"),
                                  t("production"),
                                  t("domesticConsumption"),
                                  t("recurringServices"),
                                  t("uniqueServices"),
                                  t("workHours"),
                                  t("projects"),
                                  t("consulting"),
                                ]
                        }
                        selectedOption={userData?.category}
                        setSelectedOption={(selected) =>
                          setUserData({
                            ...userData,
                            concept: selected,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.label}>
                <EditableInput
                  label={t("description")}
                  nameInput={"descripcion"}
                  placeholderInput={t("specifiesCharacteristicsArticle")}
                  type="textarea"
                  isEditing={inputsEditing.description}
                  value={userData?.description}
                  onChange={(e) => {
                    setUserData({
                      ...userData,
                      description: e.target.value,
                    });
                  }}
                  onClick={() =>
                    setInputsEditing((prev) => ({
                      ...prev,
                      description: !prev.description,
                    }))
                  }
                />
              </div>
              <div className={styles.label}>
                <div className={styles.baseImportContainer}>
                  <EditableInput
                    label={t("baseImport")}
                    nameInput={"baseImport"}
                    placeholderInput={"0.0"}
                    isEditing={inputsEditing.baseImport}
                    rigthText={t("retailPriceWithoutVat")}
                    value={userData?.baseImport}
                    type="number"
                    onChange={(e) => {
                      setUserData({
                        ...userData,
                        baseImport: e.target.value,
                      });
                    }}
                    onClick={() =>
                      setInputsEditing((prev) => ({
                        ...prev,
                        baseImport: !prev.baseImport,
                      }))
                    }
                  />
                  <div className={styles.customLabel}>
                    <p>{t("tax")}</p>
                    <Button
                      type="transparent"
                      action={() => setTaxState(true)}
                      headerStyle={{
                        borderRadius: "3.2px",
                        border: " 1px solid #CED4DA",
                        background: "#FAFAFA",
                        width: "100%",
                        justifyContent: "start",
                      }}
                    >
                      {t("addTax")}
                    </Button>
                    <div className={styles.infoCustomLabel}>
                      <input
                        type="number"
                        value={userData?.taxQuantity}
                        onChange={(e) => {
                          if (e.target.value >= 0 && e.target.value <= 100) {
                            setUserData({
                              ...userData,
                              taxQuantity: e.target.value,
                            });
                          }
                        }}
                        min={0}
                        max={100}
                        disabled={!editingTax}
                      />
                      %
                      <div className={styles.btnContainer}>
                        <Button
                          type="button"
                          action={() => setEditingTax((prev) => !prev)}
                        >
                          {editingTax ? t("save") : t("edit")}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.infoContact}>
                <div className={styles.label}>
                  <div className={styles.row}>
                    <CheckedInput
                      title={t("defaultProvider")}
                      text={t("checkIfYourAreOwner")}
                      inputPlaceholder={t("searchAndSelectSuppliers")}
                      type={"supplier"}
                      value={userData?.provider_default}
                      valueChecked={userData?.provider_default_checked}
                      setShowNewContact={setShowNewContact}
                      showNewContact={showNewContact}
                      setValueState={handleCheckedInputs}
                      fieldName="provider_default"
                      valueCheckedName={'provider_default_checked'}
                    />
                    <CheckedInput
                      title={t("productionCost")}
                      text={t("checkIfWantAddAcquisitionCost")}
                      setValueState={handleCheckedInputs}
                      fieldName="cost_production"
                      value={userData?.cost_production}
                      valueChecked={userData?.cost_production_checked}
                      valueCheckedName={'cost_production_checked'}
                    />
                  </div>
                </div>
                <div className={styles.label}>
                  {" "}
                  <div className={styles.row}>
                    <CheckedInput
                      title={t("recommendedRetailPrice")}
                      text={t("checkIfYouwWantAddRecommendedPrice")}
                      setValueState={handleCheckedInputs}
                      fieldName="retail_price"
                      value={userData?.retail_price}
                      valueChecked={userData?.retail_price_checked}
                      valueCheckedName={'retail_price_checked'}
                    />
                    <CheckedInput
                      title={t("supplement")}
                      text={t("checkIfYouWantAddSurchage")}
                      setValueState={handleCheckedInputs}
                      fieldName="supplement"
                      value={userData?.supplement}
                      valueChecked={userData?.supplement_checked}
                      valueCheckedName={'supplement_checked'}
                    />
                  </div>
                </div>
                <div className={styles.label}>
                  {" "}
                  <div className={styles.row}>
                    <EditableInput
                      label={t("#Code")}
                      nameInput={"code"}
                      placeholderInput={"#"}
                      isEditing={inputsEditing.code}
                      value={userData?.code}
                      onChange={(e) => {
                        setUserData({
                          ...userData,
                          code: e.target.value,
                        });
                      }}
                      onClick={() =>
                        setInputsEditing((prev) => ({
                          ...prev,
                          code: !prev.code,
                        }))
                      }
                    />

                    <div className={styles.customLabel}>
                      <p>{t("storeOrWarehouse")}</p>
                      <Button
                        type="transparent"
                        action={() => setLocationState(true)}
                        headerStyle={{
                          borderRadius: "3.2px",
                          border: " 1px solid #CED4DA",
                          background: "#FAFAFA",
                          width: "100%",
                          justifyContent: "start",
                        }}
                      >
                        {t("addLocation")}
                      </Button>
                      <div className={styles.infoCustomLabel}>
                        <input
                          type="text"
                          value={userData?.name_store}
                          onChange={(e) => {
                            setUserData({
                              ...userData,
                              name_store: e.target.value,
                            });
                          }}
                          disabled={!editingLocation}
                        />
                        <div className={styles.btnContainer}>
                          <Button
                            type="button"
                            action={() => setEditingLocation((prev) => !prev)}
                          >
                            {editingLocation ? t("save") : t("edit")}
                          </Button>
                        </div>
                      </div>
                    </div>
                    {/* <ButtonLabelCommponentWithButton
                      textHeader={t("storeOrWarehouse")}
                      buttonText={t("addLocation")}
                      placeholder={"Almacén"}
                      inputValue={userData.name_store}
                      setInputValue={handleCheckedInputs}
                      fieldName="name_store"
                    /> */}
                  </div>
                </div>
                <div className={styles.label}>
                  {" "}
                  <ParametersLabel
                    parameters={userData?.parameters}
                    setContactDataInputs={setUserData}
                    editingIndices={editingIndices}
                    setEditingIndices={setEditingIndices}
                    addUnit={true}
                    isCategory={true}
                  />
                </div>
                <div className={styles.label}>
                  {" "}
                  <div className={styles.productsCategory}>
                    <div className={styles.customLabel}>
                      <p>{t("discount")}</p>
                      <Button
                        type="transparent"
                        action={() => setDiscountState(true)}
                        headerStyle={{
                          borderRadius: "3.2px",
                          border: " 1px solid #CED4DA",
                          background: "#FAFAFA",
                          width: "100%",
                          justifyContent: "start",
                        }}
                      >
                        {t("addDiscount")}
                      </Button>
                      <div className={styles.infoCustomLabel}>
                        <input
                          type="number"
                          value={
                            userData?.DiscountQuantity
                              ? userData?.DiscountQuantity.quantity
                              : ""
                          }
                          onChange={(e) => {
                            if (e.target.value >= 0 && e.target.value <= 100) {
                              setUserData({
                                ...userData,
                                DiscountQuantity: {
                                  title: "emty",
                                  type: "discount",
                                  quantity: e.target.value,
                                },
                              });
                            }
                          }}
                          min={0}
                          max={100}
                          disabled={!editingDiscount}
                        />
                        %
                        <div className={styles.btnContainer}>
                          <Button
                            type="button"
                            action={() => setEditingDiscount((prev) => !prev)}
                          >
                            {editingDiscount ? t("save") : t("edit")}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.label}>
                  <SelectTag
                    setShowNewTagModal={setShowAddTags}
                    setSelectedTags={setSelectedTags}
                    selectedTags={selectedTags}
                    setTags={userData}
                    tags={
                      // asset && asset.tags && asset.tags.length > 0? asset.tags :
                      userData?.tags
                    }
                    setShowAddTags={setShowAddTags}
                  />
                </div>
                <div className={`${styles.label} ${styles.docsContainer}`}>
                  {mockDocs?.length === 0 || !mockDocs ? (
                     <SkeletonScreen
                     labelText={t("noDocumentsFound")}
                     helperText={t("allTransactionsListedHere")}
                     showInput={true}
                     enableLabelClick={false}/>
                  ) : (
                    <DynamicTable
                      columns={tableHeaders}
                      // data={docByClient?.doc?.totalData?.assetList || assets}
                      data={mockDocs}
                      renderRow={renderRow}
                      // selectedIds={clientSelected}
                      // onSelectAll={selectAllClients}
                      // onSelect={toggleSelection}
                    />
                    // <>
                    //   <h3>{t("docsContainingThisProduct")}</h3>
                    //   {mockDocs?.map((doc) => (
                    //     <div key={doc._id}>
                    //       <p>
                    //         <strong>{t("date")}</strong> {doc.date}
                    //       </p>
                    //       <p>
                    //         <strong>{t("Discount")}</strong> {doc.discount}
                    //       </p>
                    //       <p>
                    //         <strong>{t("number")}</strong> {doc.number}
                    //       </p>
                    //       <p>
                    //         <strong>{t("total")}</strong> {doc.total}
                    //       </p>
                    //       <p>
                    //         <strong>{t("ID")}</strong> {doc._id}
                    //       </p>
                    //     </div>
                    //   ))}
                    // </>
                  )}
                </div>
              </div>
            </form>
          </div>
          <ProfileModalTemplate
            image={userData?.image}
            handleAssetData={handleAssetData}
            sticky={true}
          />
        </ModalTemplate>
      </div>
      {taxState && (
        <AddTax
          setShowTaxModal={setTaxState}
          showTaxModal={taxState}
          isAnimating={isAnimatingModal}
          setIsAnimating={setIsAnimatingModal}
          setTaxQuantity={handleTaxQuantityChange}
        />
      )}
      {locationState && (
        <AddLocation
          setShowLocationModal={setLocationState}
          showLocationModal={locationState}
          isAnimating={isAnimatingModal}
          setIsAnimating={setIsAnimatingModal}
          setLocation={setUserData}
        />
      )}

      {showAddTags && (
        <NewTag
          setShowNewTagModal={setShowAddTags}
          setSelectedTags={setSelectedTags}
          selectedTags={selectedTags}
          setTags={setUserData}
          tags={userData.tags}
        />
      )}
      {discountState && (
        <AddDiscount
          setShowDiscountModal={setDiscountState}
          isAnimating={isAnimatingModal}
          setIsAnimating={setIsAnimatingModal}
          setDiscountQuantity={handleDiscountQuantityChange}
          fatherSelectedDiscount={userData.DiscountQuantity}
        />
      )}
      {showVariableModal && (
        <VariableModal
          VariableModal={showVariableModal}
          setShowVariableModal={setShowVariableModal}
          type={"category"}
          uniqueVariable={true}
          setConfiguration={setUserData}
          configuration={userData}
        />
      )}
    </div>
  );
};

export default NewProduct;
