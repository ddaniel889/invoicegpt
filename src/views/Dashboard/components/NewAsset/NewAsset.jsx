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
import { ReactComponent as GreenMailIcon } from "../../assets/greenMailIcon.svg";
import { ReactComponent as GreenWebIcon } from "../../assets/greenWebIcon.svg";
import { ReactComponent as GreenPhoneIcon } from "../../assets/greenPhoneIcon.svg";
import { ReactComponent as GrayTagIcon } from "../../assets/grayTagIcon.svg";
import { ReactComponent as GreenCopyIcon } from "../../assets/greenCopyIcon.svg";
import { ReactComponent as FileIcon } from "../../assets/fileIcon.svg";
import { ReactComponent as Pencil } from "../../assets/pencilEdit.svg";
import {ReactComponent as Lupa} from "../../assets/searchGray.svg"
import ImageEmpty from "../../assets/ImageEmpty.svg";
import { ReactComponent as BlackCheckboxIcon } from "../../assets/blackCheckboxIcon.svg";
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
import { getAllDocsByContact, getOneDocsById } from "../../../../actions/docs";
import { useTranslation } from "react-i18next";
import { setFatherNewAsset } from "../../../../slices/assetsSlices";

import VariableModal from "../VariableModal/VariableModal";

import { useNavigate, useParams } from "react-router-dom";
import AddLocation from "../AddLocation/AddLocation";
import SkeletonScreen from "../SkeletonScreen/SkeletonScreen";
import NavigationPopups from "../NavigationPopups/NavigationPopups";
import DeleteButton from "../DeleteButton/DeleteButton";
import CreateParameterPopup from "../CreateParameterPopup/CreateParameterPopup";
import { createVariable, getVariable } from "../../../../actions/user";
import DeleteChatAgents from "../DeleteChatAgents/DeleteChatAgents";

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
  valueCheckedName,
}) => {
  const { t } = useTranslation("Assets");
  const [isChecked, setIsChecked] = useState(valueChecked);
  const [inputValue, setInputValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const contactsRef = useRef(null);

  useEffect(() => {
    setIsChecked(valueChecked);
  }, [valueChecked]);

  const handleContactClick = (contact) => {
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
            setValueState(valueCheckedName, !valueChecked);
            setIsChecked((prev) => !prev);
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
  typeContainer,
  customStyleOverlay,
  customStyleNewContactContainer,
  customStylePopupNewContaier,
  customStyleContactinfo,
  customStyleColumnRightContactInfo,
  customStyleModalTemplateHeader,
  customStyleLeftSide,
  customStyleContentContainer,
  customStyleButtonContainer,
  customStyleButtonHeader,
  customStyleColumnDirection,
  customStyleModalTemplate,
  customStyleNavigationPopupsContainer
}) => {
  const [showVariableModal, setShowVariableModal] = useState(false);
  const [showCreateParameter, setShowCreateParameter] = useState(false)
  const { t } = useTranslation("Assets");
  const { assetId } = useParams();
  const navigate = useNavigate();
  const [isAnimating, setIsAnimating] = useState(false);
  const [isAnimatingModal, setIsAnimatingModal] = useState(false);
  const { asset, fatherNewAsset, idFatherNewAsset } = useSelector((state) => state.assets);
  const {category,user} = useSelector(state => state.user)
  const [billingDetails, setBillingDetails] = useState([]);
  const [assetState, setAssetState] = useState();
  const [typeLocation,setTypeLocation] = useState(null)
  const [locationParameter,setLocationParameter] = useState(null)
  const [showAddTags, setShowAddTags] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);

  const [showInput, setShowInput] = useState(false);
  const inputRef = useRef(null);
  const [inputValue, setInputValue] = useState("")
  const [inputValueAssetPopup, setInputValueAssetPopup] = useState("")
  const [inputValueAssetPopup2, setInputValueAssetPopup2] = useState("")
  const [focused, setFocused] = useState(false)
  const [focused2, setFocused2] = useState(false)
   const contactsRef = useRef(null);
   const contactsRef2 = useRef(null);
    const [deleteCategory, setDeleteCategory] = useState(false)



   const handleAssetInsumoClick = (asset) => {
                            setUserData((prev) => ({
                          ...prev,
                          insumo: [
                            ...(Array.isArray(prev.insumo) ? prev.insumo : []),
                            {
                              id: asset._id,
                              img: asset.image,
                              name: asset.name,
                              description: asset.description,
                              unitPrice: asset.baseImport || 0,
                              sku: 0,
                              tax: asset.taxQuantity || 0,
                            },
                          ],
                        }));

   }
   const handleAssetSubstituteClick = (asset) => {
                            setUserData((prev) => ({
                          ...prev,
                          substitute: [
                            ...(Array.isArray(prev.substitute) ? prev.substitute : []),
                            {
                              id: asset._id,
                              img: asset.image,
                              name: asset.name,
                              description: asset.description,
                              unitPrice: asset.baseImport || 0,
                              sku: 0,
                              tax: asset.taxQuantity || 0,
                            },
                          ],
                        }));

   }

     // Manejar clics fuera del contenedor de contactos
  const handleBlur = (event) => {
    setTimeout(() => {
      if (
        contactsRef.current &&
        !contactsRef.current.contains(event.relatedTarget)
      ) {
        setFocused(false);
      }
    }, 100);
  };
    const handleBlur2 = (event) => {
    setTimeout(() => {
      if (
        contactsRef2.current &&
        !contactsRef2.current.contains(event.relatedTarget)
      ) {
        setFocused2(false);
      }
    }, 100);
  };

  useEffect(() => {
    if (showInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showInput]);

  const [userData, setUserData] = useState({
    category: t("selectAnOption"),
    parameters: [],
    tags: [],
    selectedtags: [],
    suppliesData: [],
    alternateData: [],
    insumo: [],
    substitute: [],
  });

  const [image, setImage] = useState({});

  const tableHeaders = [
    { label: t("nameOrDescription"), key: "name" },
    { label: t("unitPrice"), key: "unitPrice" },
    { label: 'SKU', key: "sku" },
    { label: t("tax"), key: "tax" },
    { label: t(""), key: "" },
  ];
  const tableHeadersDoc = [
    { label: t("IdTransaction"), key: "IdTransaction" },
    { label: t("total"), key: "total" },
    { label: t('date'), key: "date" },
  ];


  // useEffect(() => {
  //   userData.selectedTags && userData.selectedTags.length > 0
  //     ? setUserData({ ...userData, selectedTags: [...selectedTags] })
  //     : setUserData({ ...userData, selectedTags: [...selectedTags] });
  // }, [selectedTags]);

  useEffect(() => {
    if (!asset && assetId) {
      const fn = async () => {
        const response = await dispatch(getAsset({ id:assetId }));
  const responseDoc = await dispatch(
    getAllDocsByContact({
      contactId: response?.payload?.data?.contactId,
      search: "",
      limit: 10,
      skip: 0,
    })
  );
  if (responseDoc.payload) {
    // setStateDoc(responseDoc.payload.doc);
    // setStateAsset(responseDoc.payload.assets || []);
    // setStateContact(responseDoc.payload.contact);
  }




        setUserData(response.payload.data);
        setUserData((prev) => ({
          ...prev,
          docs:responseDoc.payload.docs
        }))
        response.payload.data &&
          response.payload.data.selectedTags &&
          setSelectedTags([...response.payload.data.selectedTags]);
      };
      setAssetState(true);
      fn();
    } else if (asset) {

      setAssetState(true)
    };
  }, []);

  useEffect(() => {
    if (asset && Object.keys(asset).length > 0) {
   const fn = async () => {
    setUserData(asset);

    const responseDoc = await dispatch(
      getAllDocsByContact({
        contactId: asset?.contactId,
        search: "",
        limit: 10,
        skip: 0,
      })
    );
    setUserData((prev) => ({
      ...prev,
      docs:responseDoc.payload.docs
    }))
   }
fn()
    }

    asset && asset.tags && setTags([...asset.tags]);
    asset && asset.selectedtags && setSelectedTags([...asset.selectedtags]);
  }, [asset]); // Se ejecuta cuando `asset` cambia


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

        return updatedState;
      });
    };

    handleEditAll(creatingBill);
  }, [creatingBill]);


  const handleCloseNewClient = () => {
    setIsAnimating(true);
    setNewAsset && setNewAsset(false);
    setTimeout(() => {
      setShowNewClient && setShowNewClient(false);
      // setShowNewAsset && setShowNewAsset(false);
      fatherNewAsset === "home"
        ? navigate(`/admin/home`)
        : fatherNewAsset === "assets"
          ? navigate(`/admin/assets`)
          : fatherNewAsset === "panel"
            ? setNewAsset && setNewAsset(false)
            : fatherNewAsset === "panelWithAsset"
              ? navigate(`/admin/panel/${idFatherNewAsset}`)
              : fatherNewAsset === "chat"
                ? navigate(`/admin/chat`)
                : fatherNewAsset === "chatId"
                  ? navigate(`/admin/chat/${idFatherNewAsset.agentId}/${idFatherNewAsset.chatId}`)
                  : fatherNewAsset === "agentId"
                    ? navigate(`/admin/chat/${idFatherNewAsset}`)
                    : setShowNewAsset ? setShowNewAsset(false)
                    : navigate(`/admin/assets`)
      dispatch(setFatherNewAsset(""));
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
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
            ? setNewAsset && setNewAsset(false)
             : fatherNewAsset === "panelWithAsset"
            ? navigate(`/admin/panel/${idFatherNewAsset}`)
              : fatherNewAsset === "chat"
                ? navigate(`/admin/chat`)
                : fatherNewAsset === "chatId"
                  ? navigate(`/admin/chat/${idFatherNewAsset.agentId}/${idFatherNewAsset.chatId}`)
                  : fatherNewAsset === "agentId"
                    ? navigate(`/admin/chat/${idFatherNewAsset}`)
                : setShowNewAsset ? setShowNewAsset(false)
                : navigate(`/admin/assets`)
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

    try {
      const response = await dispatch(
        getOneContact({ userId: user?.id, clientId })
      ).unwrap();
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
  const [retention, setRetention] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState(false);
  const [editingLocation, setEditingLocation] = useState(false);

  const handleTaxQuantityChange = (newTaxQuantity) => {
    setUserData((prev) => ({ ...prev, taxQuantity: newTaxQuantity }));
  };
  const handleDiscountQuantityChange = (newDiscountQuantity) => {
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

    let action;
    if (asset && Object.keys(asset).length > 0) {
      action = updateAsset({
        id: userData?._id,
        assetData: userData,
      });
    } else {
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

    if (response.payload) {
      setMockDocs(response.payload.docs);
    }
  };
  useEffect(() => {
    searchDocsByAsset();
  }, [asset]);

  const [selectedInsumo,setSelectedInsumo] = useState('')
  const [selectedSubtitute,setSelectedSubtitute] = useState('')


  const handleDeleteInsumo = (id) => {
    setUserData((prev) => ({
      ...prev,
      insumo: prev.insumo.filter((insumo) => insumo.id !== id),
    }));
  };

  const handleChangeInsumo = (id, field, value) => {
    setUserData((prev) => ({
      ...prev,
      insumo: prev.insumo.map((insumo) =>
        insumo.id === id ? { ...insumo, [field]: value } : insumo
      ),
    }));
  };
  const handleDeleteSubstitute = (id) => {
    setUserData((prev) => ({
      ...prev,
      substitute: prev.substitute.filter((substitute) => substitute.id !== id),
    }));
  };

  const handleChangeSubstitute = (id, field, value) => {
    setUserData((prev) => ({
      ...prev,
      substitute: prev.substitute.map((substitute) =>
        substitute.id === id ? { ...substitute, [field]: value } : substitute
      ),
    }));
  };

  const renderRowInsumo = (row, index) => {
    const isEditing = selectedInsumo === row.id;



    return (
      <tr key={row.id} className={styles.insumoRow}>
        <td style={{ minWidth: "70px", width: "70px", maxWidth: "70px" }}>
          <div className={styles.infoInsumo}>
            <img src={row.img || ImageEmpty} alt="" />
            <div>
              {isEditing ? (
                <>
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) => handleChangeInsumo(row.id, "name", e.target.value)}
                    placeholder={t("article")}
                  />
                  <input
                    type="text"
                    value={row.description}
                    onChange={(e) => handleChangeInsumo(row.id, "description", e.target.value)}
                    placeholder={t("description")}
                  />
                </>
              ) : (
                <>
                  <p>{row.name || t("article")}</p>
                  <span>{row.description || t("description")}</span>
                </>
              )}
            </div>
          </div>
        </td>

        <td>
          {isEditing ? (
            <input
              type="number"
              value={row.unitPrice}
              onChange={(e) => handleChangeInsumo(row.id, "unitPrice", e.target.value)}
            />
          ) : (
            row.unitPrice
          )}
        </td>

        <td>
          {isEditing ? (
            <input
              type="text"
              value={row.sku}
              onChange={(e) => handleChangeInsumo(row.id, "sku", e.target.value)}
            />
          ) : (
            row.sku
          )}
        </td>

        <td>
          {isEditing ? (
            <input
              type="number"
              value={row.tax}
              onChange={(e) => handleChangeInsumo(row.id, "tax", e.target.value)}
            />
          ) : (
            `${row.tax}%`
          )}
        </td>

        <td style={{ width: "30px", minWidth: "30px", maxWidth: "30px" }}>
          <div className={styles.btnInsumoinfo}>
            <div className={styles.editBtn}>
              <Button
                type="button"
                action={() =>
                  setSelectedInsumo((prev) => (prev === row.id ? "" : row.id))
                }
              >
                <Pencil />
              </Button>
            </div>
            <DeleteButton action={() => handleDeleteInsumo(row.id)} />
          </div>
        </td>
      </tr>
    );
  };
  const renderRowSubstitute = (row, index) => {
    const isEditing = selectedSubtitute === row.id;

    return (
      <tr key={row.id} className={styles.insumoRow}>
        <td style={{ minWidth: "70px", width: "70px", maxWidth: "70px" }}>
          <div className={styles.infoInsumo}>
            <img src={row.img || ImageEmpty} alt="" />
            <div>
              {isEditing ? (
                <>
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) => handleChangeSubstitute(row.id, "name", e.target.value)}
                    placeholder={t("article")}
                  />
                  <input
                    type="text"
                    value={row.description}
                    onChange={(e) => handleChange(row.id, "description", e.target.value)}
                    placeholder={t("description")}
                  />
                </>
              ) : (
                <>
                  <p>{row.name || t("article")}</p>
                  <span>{row.description || t("description")}</span>
                </>
              )}
            </div>
          </div>
        </td>

        <td>
          {isEditing ? (
            <input
              type="number"
              value={row.unitPrice}
              onChange={(e) => handleChangeSubstitute(row.id, "unitPrice", e.target.value)}
            />
          ) : (
            row.unitPrice
          )}
        </td>

        <td>
          {isEditing ? (
            <input
              type="text"
              value={row.sku}
              onChange={(e) => handleChangeSubstitute(row.id, "sku", e.target.value)}
            />
          ) : (
            row.sku
          )}
        </td>

        <td>
          {isEditing ? (
            <input
              type="number"
              value={row.tax}
              onChange={(e) => handleChangeSubstitute(row.id, "tax", e.target.value)}
            />
          ) : (
            `${row.tax}%`
          )}
        </td>

        <td style={{ width: "30px", minWidth: "30px", maxWidth: "30px" }}>
          <div className={styles.btnInsumoinfo}>
            <div className={styles.editBtn}>
              <Button
                type="button"
                action={() =>
                  setSelectedSubtitute((prev) => (prev === row.id ? "" : row.id))
                }
              >
                <Pencil />
              </Button>
            </div>
            <DeleteButton action={() => handleDeleteSubstitute(row.id)} />
          </div>
        </td>
      </tr>
    );
  };
  const renderRowDoc = (row, index) => {
    const isEditing = selectedSubtitute === row.id;

    return (
      <tr key={row.id} className={styles.insumoRow}>
        <td style={{ minWidth: "70px", width: "70px", maxWidth: "70px" }}>
          <div className={styles.infoInsumo}>
            <img src={row.img || ImageEmpty} alt="" />
            <div>
              {isEditing ? (
                <>
                  <input
                    type="text"
                    value={row._id}
                    // onChange={(e) => handleChangeSubstitute(row.id, "name", e.target.value)}
                    placeholder={t("article")}
                  />
                  {/* <input
                    type="text"
                    value={row.description}
                    onChange={(e) => handleChange(row.id, "description", e.target.value)}
                    placeholder={t("description")}
                  /> */}
                </>
              ) : (
                <>
                  <p>{row._id || t("article")}</p>
                  {/* <span>{row.description || t("description")}</span> */}
                </>
              )}
            </div>
          </div>
        </td>

        <td>
            {row.total}
        </td>
        <td>
            {row.date}
        </td>


        {/* <td style={{ width: "30px", minWidth: "30px", maxWidth: "30px" }}>
          <div className={styles.btnInsumoinfo}>
            <div className={styles.editBtn}>
              <Button
                type="button"
                action={() =>
                  setSelectedSubtitute((prev) => (prev === row.id ? "" : row.id))
                }
              >
                <Pencil />
              </Button>
            </div>
            <DeleteButton action={() => handleDeleteSubstitute(row.id)} />
          </div>
        </td> */}
      </tr>
    );
  };

  useEffect(() => {
    setType(userData?.type);
  }, [userData?.type]);


  useEffect(() => {
    setUserData((prev) => ({
      ...prev,
      selectedtags: selectedTags,
      tags: tags,
    }));
  }, [selectedTags, tags]);
  const dynamicTableRef = useRef(null);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);

  useEffect(() => {
    if (!selectedRowIndex) return;

    const onWheel = (e) => {
      // 1) Cerramos el menú
      setSelectedRowIndex(null);

      // 2) Scroll manual usando el mismo deltaY
      if (dynamicTableRef.current) {
        dynamicTableRef.current.scrollBy({
          top: e.deltaY,
          behavior: "auto",
        });
      }
    };

    // Captura para atrapar el wheel antes que el navegador
    document.addEventListener("wheel", onWheel, {
      passive: true,
      capture: true,
    });
    return () =>
      document.removeEventListener("wheel", onWheel, {
        capture: true,
      });
  }, [selectedRowIndex]);

  const [copyClipboard,setCopyclipboard] = useState(false)
  const [editingFileTitle,setEditingFileTitle] = useState(false)
  const inputTitleFile = useRef(null)


  useEffect(() => {
    if (editingFileTitle && inputTitleFile.current) {
      inputTitleFile.current.focus();
    }
  }, [editingFileTitle]);


  const handleBtnsActions = (type) => {
    if (!userData) return;

    const { companyPhoneNumber, webSite, companyEmail } = userData;
    switch (type) {
      case 'clipboard':
        navigator.clipboard.writeText(window.location.href)
          .then(() => console.log('URL copiada al portapapeles'))
          .catch((err) => console.error('Error al copiar al portapapeles:', err));
          setCopyclipboard(true)
          setTimeout(() => {
            setCopyclipboard(false)
          }, 5000);
        break;

      case 'callPhoneNumber':
        if (companyPhoneNumber?.length > 0) {
          const { code, number } = companyPhoneNumber[0];
          window.location.href = `tel:${code}${number}`;
        }
        break;

      case 'website':
        if (webSite) {
          const formattedWebsite = webSite.startsWith('http://') || webSite.startsWith('https://')
            ? webSite
            : `https://${webSite}`;
          window.open(formattedWebsite, '_blank');
        }
        break;

      case 'email':
        if (companyEmail) {
          window.location.href = `mailto:${companyEmail}`;
        }
        break;

        case "inputFileTitle":
          setEditingFileTitle((prev) => !prev)
        break;
      default:
        console.warn('Tipo de acción no reconocido:', type);
    }
  };


 const [localCategory, setLocalCategory] = useState(false)

      const fnCategoryFind = async () => {
        const {payload} = await dispatch(getVariable({type:'category'}))
        if(payload?.data[0]?.assets?.length > 0){}
        else{
          dispatch(
            createVariable({
              variableData: {
                title: "category",
                type: "category",
                assets: [
                  "other",
                  "service",
                  "product",
                ],
              },
            })
          );
        }
      }
    useEffect(() => {
      if(!localCategory) {
        fnCategoryFind()
       setLocalCategory(true)
      }
    },[])


    const handleCategory = () => {
      const fn = async () => {
       let {payload} = await dispatch(getVariable({type:'category'}))
       if(payload?.data[0]?.assets?.length > 0){
        if(payload?.data[0]?.assets?.find(cat => cat == inputValue)){
        let newCategory = payload?.data[0]?.assets?.filter(cat => cat != inputValue)
        await dispatch(createVariable({variableData:{title:"category", type:"category", assets:newCategory}}))
        } else{
        await dispatch(createVariable({variableData:{title:"category", type:"category", assets:[...category.assets, inputValue ]}}))
      }
      await dispatch(getVariable({type:'category'}))
        }
       }


      fn()
      setInputValue(null)
      setShowInput(false);
      }


      const handleDeleteCategory = (category) => {
        const fn = async () => {
         let {payload} = await dispatch(getVariable({type:'category'}))
          if(payload?.data[0]?.assets?.length > 0){
          let newCategory = payload?.data[0]?.assets?.filter(cat => cat != category)
          await dispatch(createVariable({variableData:{title:"category", type:"category", assets:newCategory}}))
          }
        await dispatch(getVariable({type:'category'}))
         }
        fn()
        }


  return (
    <div className={typeContainer !== "popup" && styles.overlay} style={customStyleOverlay}>
      <div className={typeContainer !== "popup" && styles.bg} onClick={() => {typeContainer !== "popup" && handleCloseNewClient()}}></div>
      <div className={typeContainer !== "popup" && styles.newProductContainer} style={ customStyleNewContactContainer}>
        <ModalTemplate
          text={t("asset")}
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
          // profileImageCenter={true}
           type={typeContainer}
           father={"asset"}
          customStyleModalTemplateHeader={customStyleModalTemplateHeader}
          customStyleContentContainer={customStyleContentContainer}
          customStyleButtonContainer={customStyleButtonContainer}
          customStyleButtonHeader={customStyleButtonHeader}
          customStyleModalTemplate={customStyleModalTemplate}
        >
          <div className={styles.popupNewContaier} style={customStylePopupNewContaier}>
            <div className={styles.leftSide} style={customStyleLeftSide}>
              <NavigationPopups
                type={"asset"}
                setParameters={setUserData}
                parameters={userData?.parameters}
                handleDelete={handleDelete}
                text={t("asset")}
                showCreateParameter={showCreateParameter}
                setShowCreateParameter={setShowCreateParameter}
                newContact={setShowNewAsset}
                data={userData}
                setImage={handleAssetData}
                handleBtnsActions={handleBtnsActions}
                setShowAddTags={setShowAddTags}
                showAddTags={showAddTags}
                copyClipboard={copyClipboard}
                setSelectedTags={setSelectedTags}
                setTypeLocation={setTypeLocation}
                setLocationState={setLocationState}
                typeContainer={typeContainer}
                customStyleNavigationPopupsContainer={customStyleNavigationPopupsContainer}
                father={'asset'}
              />
            </div>
           {/* {typeContainer !== "popup" &&  */}
            <div style={{pointerEvents: "auto"}}
              className={`${styles.newClientContainer} ${isAnimating ? styles.scaleDown : styles.scaleUp}`}
            >
              <form className={styles.formNewProduct} id="scrollContainer">
                <div className={styles.contactinfo} style={customStyleContactinfo}>
                  {/* <ProfileModalTemplate
                    image={userData?.image}
                    handleContactData={handleAssetData}
                    id={userData?._id}
                    sticky={true}
                    customStyle={{
                      width: "150px",
                      height: "150px",
                    }}
                  /> */}

                  <div className={styles.columnRightContactInfo} style={customStyleColumnRightContactInfo}>
                    <div className={styles.btnContactInfoContainer}>
                      <div className={styles.fileInfo}>
                        <input
                          type="text"
                          placeholder={t("fileTitle")}
                          value={userData?.fileTitle}
                          disabled={!editingFileTitle}
                          ref={inputTitleFile}
                          onBlur={() => handleBtnsActions("inputFileTitle")}
                          onChange={(e) => {
                            setUserData((prev) => ({
                              ...prev,
                              fileTitle: e.target.value,
                            }));
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault(); // evita un submit accidental si está dentro de un form
                              handleBtnsActions("inputFileTitle");
                              // setContactData((prev) => ({
                              //   ...prev,
                              //   fileTitle: e.target.value,
                              // }));
                            }
                          }}
                        />
                        <FileIcon />
                      </div>

                      {/* <Button
                        type="border"
                        action={() => handleBtnsActions("inputFileTitle")}
                      >
                        <FileIcon
                          className={editingFileTitle && styles.activeBtn}
                        />
                      </Button>

                      <Button
                        type="border"
                        action={() => handleBtnsActions("clipboard")}
                      >
                        <GreenCopyIcon
                          className={copyClipboard && styles.activeBtn}
                        />
                      </Button>
                      <Button
                        type="border"
                        action={() => {
                          // handleBtnsActions('clipboard')
                          setShowAddTags(true);
                        }}
                      >
                        <GrayTagIcon
                          className={showAddTags && styles.activeBtn}
                        />
                      </Button> */}
                    </div>
                    {/* <div className={styles.tagsContainer}>
                      {userData?.selectedTags?.map((tag) => (
                        <div className={styles.tag}>
                          <span
                            style={{
                              background: tag.color,
                            }}
                          >
                            {tag.name}
                          </span>
                          <DeleteButton
                            action={() =>
                              setSelectedTags((prevSelected) =>
                                prevSelected.filter(
                                  (tags) => tags.id !== tag.id
                                )
                              )
                            }
                          />
                        </div>
                      ))}
                    </div> */}

                    <div className={`${styles.typeClient}`}>
                      {category?.assets ? (
                        category?.assets?.map((cat, index) => (
                          <React.Fragment key={cat}>
                            <button
                              className={ `${styles.categoryButton} ${type == cat && styles.selected}`}
                              onClick={() => {
                                setUserData((prev) => ({
                                  ...prev,
                                  type: cat,
                                }));
                                setType(cat);
                                if (cat === "other") {
                                  setShowInput(true); // mostrar input cuando se hace click en "other"
                                } else {
                                  setShowInput(false); // ocultar si se elige otra
                                }
                              }}
                              type="button"
                              // disabled={!inputsEditing.name}
                            >
                              {t(cat)}

                              {cat !== "other" &&
                                cat !== "service" &&
                                cat !== "product" && (
                                  <div className={styles.deleteButtonContainer}>
                                    <DeleteButton
                                      action={(e) => {
                                        e.stopPropagation();
                                        setDeleteCategory(cat)
                                        // handleDeleteCategory(cat);
                                      }}
                                    />
                                  </div>
                                )}
                            </button>

                            {index === 0 && showInput && (
                              <input
                                value={inputValue}
                                ref={inputRef}
                                type="text"
                                onChange={(event) =>
                                  setInputValue(event.target.value)
                                }
                                placeholder="Nueva categoria"
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    handleCategory();
                                  }
                                }}
                                style={{
                                  marginLeft: "8px",
                                  background: "white",
                                  width: "fit-content",
                                  outline: "none",
                                  border: "none",
                                }}
                              />
                            )}
                          </React.Fragment>
                        ))
                      ) : (
                        <>
                          <button
                            className={type == t("other") && styles.selected}
                            onClick={() => {
                              setUserData((prev) => ({
                                ...prev,
                                type: t("other"),
                              }));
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
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className={styles.sectionContact}>
                  <h3 id="assetIdentification">{t("assetIdentification")}</h3>
                  <div className={styles.infoLabelIdentification}>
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
                          newFormat={true}
                        ></EditableInput>
                        {/* <div className={styles.categoryConcept}>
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
                  </div> */}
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
                        newFormat={true}
                      />
                    </div>

                    <div className={styles.label}>
                      <EditableInput
                        label={"# ID"}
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
                        newFormat={true}
                      />
                    </div>

                    {/* <div className={styles.label}>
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
                                if (
                                  e.target.value >= 0 &&
                                  e.target.value <= 100
                                ) {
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
                */}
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
                            valueCheckedName={"provider_default_checked"}
                          />

                          <div className={styles.customLabel}>
                            <p>{t("storeOrWarehouse")}</p>
                            <Button
                              type="transparent"
                              action={() => {
                                setTypeLocation('location')
                                setLocationState(true)
                              }}
                              headerStyle={{
                                borderRadius: "3.2px",
                                border: " 1px solid var(--ced4da-border)",
                                background: "var(--fa-background)",
                                width: "100%",
                                justifyContent: "start",
                              }}
                            >
                              {t("addLocation")}
                            </Button>
                            <div className={styles.infoCustomLabel}>
                            {!editingLocation ? (
                              <span>
                                {typeof userData?.name_store === "object"
                                  ? userData?.name_store?.email
                                  : userData?.name_store || t("nameStore")}
                              </span>
                            ) : (
                              <input
                                type="text"
                                value={
                                  typeof userData?.name_store === "object"
                                    ? userData.name_store.email
                                    : userData.name_store
                                }
                                placeholder={t("nameStore")}
                                onChange={(e) => {
                                  setUserData({
                                    ...userData,
                                    name_store: e.target.value, // ← aquí convertimos el objeto a string directamente
                                  });
                                }}
                                disabled={!editingLocation}
                              />
                            )}

                              <div className={styles.btnContainer}>
                                <Button
                                  type="button"
                                  action={() =>
                                    setEditingLocation((prev) => !prev)
                                  }
                                >
                                  {/* {editingLocation ? t("save") : t("edit")} */}
                                  <Pencil />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.sectionContact}>
                  <h3 id="financialInformation">{t("financialInformation")}</h3>
                  <div className={styles.infoLabelIdentification}>
                    <div className={styles.row}>
                      <EditableInput
                        label={t("type")}
                        nameInput={"type"}
                        placeholderInput={t("purchaseSale")}
                        type="dropdown"
                        isEditing={inputsEditing.typeFinancialInformation}
                        value={userData?.typeFinancialInformation}
                        onChange={(option) => {
                          setUserData({
                            ...userData,
                            typeFinancialInformation: option,
                          });
                        }}
                        onClick={() =>
                          setInputsEditing((prev) => ({
                            ...prev,
                            typeFinancialInformation:
                              !prev.typeFinancialInformation,
                          }))
                        }
                        optionsDropdown={[t("purchase"), t("sale")]}
                        newFormat={true}
                      />

                      <EditableInput
                        label={t("typeOfExpense")}
                        nameInput={"typeOfExpense"}
                        placeholderInput={t("sale")}
                        type="dropdown"
                        isEditing={inputsEditing.typeOfExpense}
                        value={userData?.typeOfExpense}
                        onChange={(option) => {
                          setUserData({
                            ...userData,
                            typeOfExpense: option,
                          });
                        }}
                        onClick={() =>
                          setInputsEditing((prev) => ({
                            ...prev,
                            typeOfExpense: !prev.typeOfExpense,
                          }))
                        }
                        optionsDropdown={[t("purchase"), t("sale")]}
                        newFormat={true}
                      />
                    </div>

                    <div className={styles.row}>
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
                        newFormat={true}
                      />
                      <div className={styles.taxRetentionContainer}>
                        <div className={styles.customLabel}>
                          <p>{t("tax")}</p>
                          <Button
                            type="transparent"
                            action={() => setTaxState(true)}
                            headerStyle={{
                              borderRadius: "3.2px",
                              border: " 1px solid var(--ced4da-border)",
                              background: "var(--fa-background)",
                              width: "100%",
                              justifyContent: "start",
                            }}
                          >
                            {t("addTax")}
                          </Button>
                          <div className={styles.infoCustomLabel}>
                            {!editingTax ? (
                              <span>{userData?.taxQuantity}%</span>
                            ) : (
                              <input
                                type="number"
                                value={userData?.taxQuantity}
                                onChange={(e) => {
                                  if (
                                    e.target.value >= 0 &&
                                    e.target.value <= 100
                                  ) {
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
                            )}

                            <div className={styles.btnContainer}>
                              <Button
                                type="button"
                                action={() => setEditingTax((prev) => !prev)}
                              >
                                {/* {editingTax ? t("save") : t("edit")} */}
                                <Pencil />
                              </Button>
                            </div>
                          </div>
                        </div>

                        <div className={styles.customLabel}>
                          <p>{t("retention")}</p>
                          <Button
                            type="transparent"
                            action={() => setDiscountState(true)}
                            headerStyle={{
                              borderRadius: "3.2px",
                              border: " 1px solid var(--ced4da-border)",
                              background: "var(--fa-background)",
                              width: "100%",
                              justifyContent: "start",
                            }}
                          >
                            {t("addRetention")}
                          </Button>
                          <div className={styles.infoCustomLabel}>
                            {!retention ? (
                              <span>{userData?.retentionQuantity}%</span>
                            ) : (
                              <input
                                type="number"
                                value={userData?.retentionQuantity}
                                onChange={(e) => {
                                  if (
                                    e.target.value >= 0 &&
                                    e.target.value <= 100
                                  ) {
                                    setUserData({
                                      ...userData,
                                      retentionQuantity: e.target.value,
                                    });
                                  }
                                }}
                                min={0}
                                max={100}
                                disabled={!retention}
                              />
                            )}

                            <div className={styles.btnContainer}>
                              <Button
                                type="button"
                                action={() => setRetention((prev) => !prev)}
                              >
                                {/* {retention ? t("save") : t("edit")} */}
                                <Pencil />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={styles.row}>
                      <CheckedInput
                        title={t("costproduction")}
                        text={t("checkIfYouWantAddCostProduction")}
                        setValueState={handleCheckedInputs}
                        fieldName="costProduction"
                        value={userData?.costProduction}
                        valueChecked={userData?.costProduction_checked}
                        valueCheckedName={"costProduction_checked"}
                      />
                    </div>

                    <div className={styles.row}>
                      <CheckedInput
                        title={t("recommendedRetailPrice")}
                        text={t("checkIfYouwWantAddRecommendedPrice")}
                        setValueState={handleCheckedInputs}
                        fieldName="retail_price"
                        value={userData?.retail_price}
                        valueChecked={userData?.retail_price_checked}
                        valueCheckedName={"retail_price_checked"}
                      />
                      <CheckedInput
                        title={t("supplement")}
                        text={t("checkIfYouWantAddSurchage")}
                        setValueState={handleCheckedInputs}
                        fieldName="supplement"
                        value={userData?.supplement}
                        valueChecked={userData?.supplement_checked}
                        valueCheckedName={"supplement_checked"}
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.sectionContact}>
                  <h3 id="complementaryAndSubstitute">
                    {t("complementaryAndSubstitute")}
                  </h3>
                  <div className={styles.infoLabelIdentification}>
                    <div
                      className={styles.inputContainer}
                      // style={{ background: !editing && "transparent" }}
                    >
                      <Lupa />
                      <input
                        type="text"
                        placeholder={t("searchForAssets")}
                        // disabled={!editing}
                        onFocus={() => setFocused(true)}
                        onBlur={handleBlur}
                        onChange={(e) =>
                          setInputValueAssetPopup(e.target.value)
                        }
                        value={inputValueAssetPopup}
                        className={styles.searchContactInput}
                      />
                      {focused && inputValueAssetPopup.length > 0 && (
                        <ContactsPopup
                          ref={contactsRef}
                          // handleContactClick={handleContactClick}
                          handleAssetClick={handleAssetInsumoClick}
                          // setShowNewContact={setShowNewContact}
                          type={"asset"}
                          inputValue={inputValueAssetPopup}
                          // setNewContact={setNewContact}
                          // setNewAsset={setNewAsset}
                          father={"newAsset"}
                        />
                      )}
                    </div>
                    <Button
                      type="white"
                      action={() => {
                        setUserData((prev) => ({
                          ...prev,
                          insumo: [
                            ...(Array.isArray(prev.insumo) ? prev.insumo : []),
                            {
                              id: Date.now(),
                              img: "",
                              name: "",
                              description: "",
                              unitPrice: 0,
                              sku: 0,
                              tax: 0,
                            },
                          ],
                        }));
                      }}
                    >
                      {t("addInsumo")}
                    </Button>

                    {userData?.insumo?.length == 0 || !userData?.insumo ? (
                      ""
                    ) : (
                      // <SkeletonScreen
                      //   labelText={t("noAssetFound")}
                      //   helperText={t("yourAssetsListedHere")}
                      //   showInput={true}
                      //   enableLabelClick={false}
                      // />
                      <DynamicTable
                        columns={tableHeaders}
                        ref={dynamicTableRef}
                        data={userData?.insumo || []}
                        renderRow={renderRowInsumo}
                        hideCheckbox={true}
                      />
                    )}
                  </div>

                  <div className={styles.infoLabelIdentification}>
                    <div
                      className={styles.inputContainer}
                      // style={{ background: !editing && "transparent" }}
                    >
                      <Lupa />
                      <input
                        type="text"
                        placeholder={t("searchForAssets")}
                        // disabled={!editing}
                        onFocus={() => setFocused2(true)}
                        onBlur={handleBlur2}
                        onChange={(e) =>
                          setInputValueAssetPopup2(e.target.value)
                        }
                        value={inputValueAssetPopup2}
                        className={styles.searchContactInput}
                      />
                      {focused2 && inputValueAssetPopup2.length > 0 && (
                        <ContactsPopup
                          ref={contactsRef2}
                          // handleContactClick={handleContactClick}
                          handleAssetClick={handleAssetSubstituteClick}
                          // setShowNewContact={setShowNewContact}
                          type={"asset"}
                          inputValue={inputValueAssetPopup2}
                          // setNewContact={setNewContact}
                          // setNewAsset={setNewAsset}
                          father={"newAsset"}
                        />
                      )}
                    </div>
                    <Button
                      type="white"
                      action={() => {
                        setUserData((prev) => ({
                          ...prev,
                          substitute: [
                            ...(Array.isArray(prev.substitute)
                              ? prev.substitute
                              : []),
                            {
                              id: Date.now(),
                              img: "",
                              name: "",
                              description: "",
                              unitPrice: 0,
                              sku: 0,
                              tax: 0,
                            },
                          ],
                        }));
                      }}
                    >
                      {t("addsubstitute")}
                    </Button>

                    {userData?.substitute?.length == 0 ||
                    !userData?.substitute ? (
                      ""
                    ) : (
                      // <SkeletonScreen
                      //   labelText={t("noAssetFound")}
                      //   helperText={t("yourAssetsListedHere")}
                      //   showInput={true}
                      //   enableLabelClick={false}
                      // />
                      <DynamicTable
                        columns={tableHeaders}
                        ref={dynamicTableRef}
                        data={userData?.substitute || []}
                        renderRow={renderRowSubstitute}
                        hideCheckbox={true}
                      />
                    )}
                  </div>
                </div>
                <div className={styles.infoContact}>
                  {/* <div className={styles.label}>
                    {" "}
                    <div className={styles.row}>
                      <CheckedInput
                        title={t("recommendedRetailPrice")}
                        text={t("checkIfYouwWantAddRecommendedPrice")}
                        setValueState={handleCheckedInputs}
                        fieldName="retail_price"
                        value={userData?.retail_price}
                        valueChecked={userData?.retail_price_checked}
                        valueCheckedName={"retail_price_checked"}
                      />
                      <CheckedInput
                        title={t("supplement")}
                        text={t("checkIfYouWantAddSurchage")}
                        setValueState={handleCheckedInputs}
                        fieldName="supplement"
                        value={userData?.supplement}
                        valueChecked={userData?.supplement_checked}
                        valueCheckedName={"supplement_checked"}
                      />
                    </div>
                  </div> */}
                  {/* <div className={styles.label}>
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
                      <ButtonLabelCommponentWithButton
                      textHeader={t("storeOrWarehouse")}
                      buttonText={t("addLocation")}
                      placeholder={"Almacén"}
                      inputValue={userData.name_store}
                      setInputValue={handleCheckedInputs}
                      fieldName="name_store"
                    />
                    </div>
                  </div> */}
                  <div className={styles.label}>
                    {" "}
                    <ParametersLabel
                      parameters={userData?.parameters}
                      setContactDataInputs={setUserData}
                      editingIndices={editingIndices}
                      setEditingIndices={setEditingIndices}
                      showCreateParameter={showCreateParameter}
                      setShowCreateParameter={setShowCreateParameter}
                      customStyleColumnDirection={customStyleColumnDirection}
                      // addUnit={true}
                      // isCategory={true}
                    />
                  </div>
                  {/* <div className={styles.label}>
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
                              if (
                                e.target.value >= 0 &&
                                e.target.value <= 100
                              ) {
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
                  </div> */}
                  {/* <div className={styles.label}>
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
                  <div
                    className={`${styles.label} ${styles.docsContainer}`}
                  ></div> */}
                </div>
                <div className={styles.sectionContact}>
                  <h3 id="transactions">
                    {t("transactions")}{" "}
                    {userData?.docs?.length > 0 &&
                      `(${userData?.docs?.length})`}
                  </h3>
                  <div className={styles.infoLabelIdentification}>
                    {userData?.docs?.length == 0 || !userData?.docs ? (
                      <SkeletonScreen
                        labelText={t("thisAssetNotHaveDoc")}
                        helperText={t("assetsListeredHere")}
                        showInput={true}
                        enableLabelClick={false}
                      />
                    ) : (
                      <DynamicTable
                        columns={tableHeadersDoc}
                        ref={dynamicTableRef}
                        data={userData?.docs || []}
                        renderRow={renderRowDoc}
                        hideCheckbox={true}
                      />
                    )}
                  </div>
                </div>
              </form>
            </div>
{/* } */}
            {/* <ProfileModalTemplate
            image={userData?.image}
            handleAssetData={handleAssetData}
            sticky={true}
          /> */}
          </div>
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
          setLocation={(location) => {
            typeLocation == 'parameter' ?setLocationParameter(location) :
            setUserData((prev) => ({
              ...prev,
              name_store: location,
            }))
          }}
          setBillingDetails={setBillingDetails}
          billingDetails={billingDetails}
          showButtonsOptions={false}
          setlocationParameters={setLocationParameter}
        />
      )}

        {deleteCategory &&
         <DeleteChatAgents
          user={user}
          setDeleteChats={setDeleteCategory}
          handleDeleteCategory={handleDeleteCategory}
          deleteCategory={deleteCategory}
          type={'newAsset'}
           /> }

      {showAddTags && (
        <NewTag
          setShowNewTagModal={setShowAddTags}
          setSelectedTags={setSelectedTags}
          selectedTags={selectedTags}
          setTags={setTags}
          tags={tags}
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

      {showCreateParameter && (
        <CreateParameterPopup
          setShowCreateParameter={setShowCreateParameter}
          setState={setUserData}
          setLocationState={setLocationState}
          setTypeLocation={setTypeLocation}
          locationParameter={locationParameter}
          setLocationParameter={setLocationParameter}
        />
      )}
    </div>
  );
};

export default NewProduct;
