import React, { useEffect, useRef, useState } from "react";
import styles from "./NewProduct.module.css";
import PayMethod from "../PayMethod/PayMethod";
import ModalTemplate from "../ModalTemplate/ModalTemplate";
import EditableInput from "../../screens/Clients/EditableInput/EditableInput";
import ProfileModalTemplate from "../ProfileModalTemplate/ProfileModalTemplate";
import { ParametersLabel } from "../ParametersLabel/ParametersLabel";
import Button from "../Button/Button";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import SelectTag from "./SelectTag/SelectTag";
import NewTag from "../NewTag/NewTag";
import AddTemplate from "./AddTemplate/AddTemplate";
import { getOneClient } from "../../../../actions/clients";
import { useDispatch } from "react-redux";
import ContactsPopup from "../ContactsPopup/ContactsPopup";
import AddTax from "../AddTax/AddTax";
import AddDiscount from "../AddDiscount/AddDiscount";

const ButtonLabelCommponentWithButton = ({
  textHeader,
  buttonText,
  inputValue,
  setInputValue,
  typeInput = "text",
  stylesButton,
}) => {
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
                    setInputValue(newValue);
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
                  setInputValue(e.target.value);
                }}
              />
            )}
          </div>
          <div
            className={styles.button}
            onClick={() => setEditing((prev) => !prev)}
          >
            {editing ? "Guardar" : "Editar"}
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
const LabelCommponent = ({
  textHeader,
  buttonText,
  placeholder,
  children,
  editing,
  setEditing,
}) => {
  return (
    <div className={styles.ButtonLabelCommponent}>
      <div>
        {" "}
        <p>{textHeader}</p>{" "}
        {/* <div
          className={styles.button}
          onClick={() => setEditing((prev) => !prev)}
        >
          {editing ? "Guardar" : "Editar"}
        </div> */}
      </div>

      {children}
    </div>
  );
};

const CheckedInput = ({
  text,
  title,
  type,
  inputPlaceholder = "Ingrese un Valor",
  setShowNewContact,
  showNewContact,
}) => {
  const [isChecked, setIsChecked] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const contactsRef = useRef(null);

  console.log(showNewContact);
  const handleContactClick = (contact) => {
    setSelectedContact(contact);
    setInputValue(contact.name);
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
          onChange={() => setIsChecked((prev) => !prev)}
        />
        <span>{text}</span>
      </div>

      {/* Solo se muestra el input si el checkbox está marcado */}
      {isChecked && (
        <input
          type="text"
          placeholder={inputPlaceholder}
          onFocus={() => setIsFocused(true)}
          onBlur={handleBlur}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      )}

      {/* Mostrar "hola" si type es "supplier", el input está enfocado y tiene un valor */}
      {type === "supplier" && isFocused && inputValue && (
        <ContactsPopup
          ref={contactsRef}
          handleContactClick={handleContactClick}
          setShowNewContact={setShowNewContact}
        />
      )}
    </div>
  );
};

const NewProduct = ({
  showNewProduct,
  setShowNewProduct,
  setShowAddTags,
  setShowNewTagModal,
  setSelectedTags,
  selectedTags,
  setTags,
  tags,
  creatingBill,
  newContactProp,
  setShowNewContact,
  showNewContact,
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isAnimatingModal, setIsAnimatingModal] = useState(false);
  const [userData, setUserData] = useState();
  const [editingAcr, setEditingAcr] = useState(true);
  const [editingProductsCategory, setEditingProductsCategory] = useState(true);
  const [suppliesData, setSuppliesData] = useState([]);
  const [alternateData, setAlternateData] = useState([]);

  // Etiquetas seleccionadas
  const handleChange = ({ name, newValue }) => {
    console.log(`Setting ${name} to ${newValue}`);
    const updatedData = { ...userData, [name]: newValue };
    setUserData(updatedData);
  };

  const [editingIndices, setEditingIndices] = useState([]);
  const [clientDataInputs, setClientDataInputs] = useState({
    name: "",
    desc: "",
    unitPrice: "",
    retailPrice: "",
    parameters: [],
  });

  const [inputsEditing, setInputsEditing] = useState({
    name: false,
    description: false,
    unitPrice: false,
    sku: false,
    baseImport: false,
    retailPrice: false,
    parameters: false,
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

  const [selectTypeClient, setSelectTypeClient] = useState("producto");

  const handleCloseNewClient = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setShowNewProduct(false);
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && showNewProduct) {
        setIsAnimating(true);
        setTimeout(() => {
          setShowNewProduct(false);
          setIsAnimating(false);
        }, 300);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showNewProduct]);

  const dispatch = useDispatch();
  const handleGetOneClient = async (clientId) => {
    console.log("CLIENTIDDD", clientId);

    try {
      const response = await dispatch(
        getOneClient({ userId: user?.id, clientId })
      ).unwrap();
      console.log("Cliente obtenido:", response);
      navigate(`/admin/clients/${clientId}`);
    } catch (error) {
      console.error("Error al obtener el cliente:", error);
    }
  };
  const [taxState, setTaxState] = useState(false);
  const [shopState, setShopState] = useState("Almacén");
  const [discountState, setDiscountState] = useState(false);
  const [category, setCategory] = useState("Compra");
  const [taxQuantity, setTaxQuantity] = useState(21);
  const [DiscountQuantity, setDiscoundQuantity] = useState(21);
  const [editingTax, setEditingTax] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState(false);
  return (
    <div className={styles.overlay}>
      <div className={styles.bg} onClick={() => handleCloseNewClient()}></div>
      <div className={styles.newProductContainer}>
        <ModalTemplate
          text={selectTypeClient}
          typeTextHeader={
            selectTypeClient == "servicio" || selectTypeClient == "producto"
              ? "Nuevo"
              : "Nuevo"
          }
          onClick={() => handleCloseNewClient()}
          isAnimating={isAnimating}
          newContact={newContactProp}
          handleGetOneClient={handleGetOneClient}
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
                  className={selectTypeClient == "otros" && styles.selected}
                  onClick={() => setSelectTypeClient("otros")}
                  type="button"
                  // disabled={!inputsEditing.name}
                >
                  Otros
                </button>

                <button
                  className={selectTypeClient == "servicio" && styles.selected}
                  onClick={() => {
                    setSelectTypeClient("servicio");
                    setCategory("Servicios Recurrentes");
                  }}
                  type="button"
                  // disabled={!inputsEditing.name}
                >
                  Servicio
                </button>
                <button
                  className={selectTypeClient == "producto" && styles.selected}
                  onClick={() => {
                    setSelectTypeClient("producto");
                    setCategory("Compra");
                  }}
                  type="button"
                  // disabled={!inputsEditing.name}
                >
                  Producto
                </button>
              </div>
              <div className={styles.label}>
                {" "}
                <div>
                  {/* <EditableInput
                    label={"Nombre"}
                    value={userData?.nombre}
                    name="nombre"
                    onSave={handleChange}
                    placeholder="Añade un nombre a tu producto"
                    typeclient={true}
                    readOnly={true}
                  /> */}

                  <EditableInput
                    label={"Nombre "}
                    nameInput={"nombre"}
                    placeholderInput={userData?.nombre || "yeremi"}
                    isEditing={inputsEditing.name}
                    value={userData?.nombre || clientDataInputs.name}
                    onChange={(e) => {
                      setClientDataInputs({
                        ...clientDataInputs,
                        name: e.target.value,
                      });
                      // handleClientData("clientName", e.target.value);
                    }}
                    onClick={() =>
                      setInputsEditing((prev) => ({
                        ...prev,
                        name: !prev.name,
                      }))
                    }
                  ></EditableInput>
                  <div className={styles.categoryContainer}>
                    <p>
                      <strong>Categoria</strong>
                    </p>
                    <CustomDropdown
                      options={
                        selectTypeClient == "producto"
                          ? [
                              "Compra",
                              "Venta",
                              "Inventario",
                              "Producción",
                              "Consumo Interno",
                            ]
                          : selectTypeClient == "servicio"
                            ? [
                                "Servicios Recurrentes",
                                "Servicios Únicos",
                                "Horas de Trabajo",
                                "Proyectos",
                                "Asesoría",
                              ]
                            : [
                                "Compra",
                                "Venta",
                                "Inventario",
                                "Producción",
                                "Consumo Interno",
                                "Servicios Recurrentes",
                                "Servicios Únicos",
                                "Horas de Trabajo",
                                "Proyectos",
                                "Asesoría",
                              ]
                      }
                      selectedOption={category}
                      setSelectedOption={(selected) => setCategory(selected)}
                    />
                  </div>
                </div>
              </div>
              <div className={styles.label}>
                {/* <EditableInput
                  label={"Descripcion"}
                  value={userData?.description}
                  name="description"
                  onSave={handleChange}
                  placeholder="Especifica las características del artículo"
                  isTextarea={true}
                /> */}

                <EditableInput
                  label={"Descripcion"}
                  nameInput={"descripcion"}
                  placeholderInput={
                    "Especifica las características del artículo"
                  }
                  type="textarea"
                  isEditing={inputsEditing.description}
                  value={userData?.description || clientDataInputs.description}
                  onChange={(e) => {
                    setClientDataInputs({
                      ...clientDataInputs,
                      description: e.target.value,
                    });
                    // handleClientData("description", e.target.value);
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
                <div>
                  {" "}
                  {/* <EditableInput
                    label={"Base Importe"}
                    value={userData?.baseImport}
                    name="baseImport"
                    onSave={handleChange}
                    placeholder="Base Importe"
                    options={true}
                    readOnly={false}
                    info="Precio de venta al público sin IVA"
                  /> */}
                  <EditableInput
                    label={"Base Importe"}
                    nameInput={"baseImport"}
                    placeholderInput={"0.0"}
                    isEditing={inputsEditing.baseImport}
                    value={userData?.baseImport || clientDataInputs.baseImport}
                    rigthText="Precio de venta al público sin IVA"
                    onChange={(e) => {
                      setClientDataInputs({
                        ...clientDataInputs,
                        baseImport: e.target.value,
                      });
                      // handleClientData("baseImport", e.target.value);
                    }}
                    onClick={() =>
                      setInputsEditing((prev) => ({
                        ...prev,
                        baseImport: !prev.baseImport,
                      }))
                    }
                  />
                </div>
                <div className={styles.baseImportContainer}>
                  <EditableInput
                    label={"Base Importe"}
                    nameInput={"baseImport"}
                    placeholderInput={"0.0"}
                    isEditing={inputsEditing.baseImport}
                    rigthText="Precio de venta al público sin IVA"
                    value={userData?.baseImport || clientDataInputs.baseImport}
                    onChange={(e) => {
                      setClientDataInputs({
                        ...clientDataInputs,
                        baseImport: e.target.value,
                      });
                      // handleClientData("baseImport", e.target.value);
                    }}
                    onClick={() =>
                      setInputsEditing((prev) => ({
                        ...prev,
                        baseImport: !prev.baseImport,
                      }))
                    }
                  />
                  <div className={styles.customLabel}>
                    <p>Impuesto</p>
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
                      Añadir Impuesto
                    </Button>
                    <div className={styles.infoCustomLabel}>
                      <input
                        type="number"
                        value={taxQuantity}
                        onChange={(e) => {
                          if (e.target.value >= 0 && e.target.value <= 100) {
                            setTaxQuantity(e.target.value);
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
                          {editingTax ? "Guardar" : "Editar"}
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
                      title={"Proveedor por defecto"}
                      text={
                        "Marca la casilla si tu eres el dueño de este activo"
                      }
                      inputPlaceholder="Busca y selecciona proveedores..."
                      type={"supplier"}
                      setShowNewContact={setShowNewContact}
                      showNewContact={showNewContact}
                    />
                    <CheckedInput
                      title={"Coste de Producción/Adquisición"}
                      text={
                        "Marca la casilla si quieres añadir el coste de aquisición del activo "
                      }
                    />
                  </div>
                </div>
                <div className={styles.label}>
                  {" "}
                  <div className={styles.row}>
                    <CheckedInput
                      title={"Recommended Retail Price (RRP)"}
                      text={
                        "Marca la casilla si quieres añadir un precio de venta al público recomendado diferente al PVP"
                      }
                    />
                    <CheckedInput
                      title={"Suplemento"}
                      text={
                        "Marca la casilla si deseas agregar un suplemento al importe base, ya sea por embalaje, servicios adicionales u otros cargos."
                      }
                    />
                  </div>
                </div>
                <div className={styles.label}>
                  {" "}
                  <div className={styles.row}>
                    {/* <EditableInput
                      label={"# (SKU)"}
                      value={userData?.sku}
                      name="sku"
                      onSave={handleChange}
                      placeholder="#"
                    /> */}

                    <EditableInput
                      label={"# (SKU)"}
                      nameInput={"sku"}
                      placeholderInput={"#"}
                      isEditing={inputsEditing.sku}
                      value={userData?.sku || clientDataInputs.sku}
                      onChange={(e) => {
                        setClientDataInputs({
                          ...clientDataInputs,
                          sku: e.target.value,
                        });
                        // handleClientData("sku", e.target.value);
                      }}
                      onClick={() =>
                        setInputsEditing((prev) => ({
                          ...prev,
                          sku: !prev.sku,
                        }))
                      }
                    />

                    <ButtonLabelCommponentWithButton
                      textHeader={"Tienda o Almacén"}
                      buttonText={"Añadir Ubicación"}
                      placeholder={"Almacén"}
                      inputValue={shopState}
                      setInputValue={setShopState}
                    />
                  </div>
                </div>
                <div className={styles.label}>
                  {" "}
                  <ParametersLabel
                    parameters={clientDataInputs.parameters}
                    setClientDataInputs={setClientDataInputs}
                    editingIndices={editingIndices}
                    setEditingIndices={setEditingIndices}
                    addUnit={true}
                    isCategory={true}
                  />
                </div>
                <div className={styles.label}>
                  {" "}
                  <div className={styles.productsCategory}>
                    {/* <div className={styles.column}>
                      <ButtonLabelCommponentWithoutButton
                        textHeader={"Categoria"}
                      >
                        <CustomDropdown
                          editable={editingProductsCategory}
                          setSelectedOption={(option) =>
                            handleChange({
                              name: "productsCategory",
                              newValue: option,
                            })
                          }
                          editing={editingProductsCategory}
                          hasObject={true}
                          options={[
                            { value: "Compra", label: "Compra" },
                            { value: "Venta", label: "Venta" },
                            { value: "Inventario", label: "Inventario" },
                            { value: "Producción", label: "Producción" },
                            { value: "Consumo", label: "Consumo" },
                          ]}
                          selectedOption={userData?.productsCategory}
                        />
                      </ButtonLabelCommponentWithoutButton>
                    </div> */}
                    {/* <div className={styles.column}>
                      <ButtonLabelCommponentWithoutButton
                        textHeader={"Asiento Contable Relacionado"}
                      >
                        <CustomDropdown
                          editable={editingAcr}
                          setSelectedOption={(option) =>
                            handleChange({ name: "acr", newValue: option })
                          }
                          editing={editingAcr}
                          hasObject={true}
                          options={[
                            {
                              value: "600 - Compras de mercancías",
                              label: "600 - Compras de mercancías",
                            },
                            {
                              value: "700 - Compras de mercancías",
                              label: "700 - Compras de mercancías",
                            },
                            {
                              value: "800 - Compras de mercancías",
                              label: "800 - Compras de mercancías",
                            },
                            {
                              value: "900 - Compras de mercancías",
                              label: "900 - Compras de mercancías",
                            },
                          ]}
                          selectedOption={userData?.acr}
                        />

                        <input
                          type="text"
                          placeholder="0.0"
                          className={styles.acr}
                        />
                      </ButtonLabelCommponentWithoutButton>
                    </div> */}
                    {/* <div className={styles.column}>
                      <ButtonLabelCommponentWithButton
                        textHeader={"Retención"}
                        buttonText={"Añadir Retención"}
                        placeholder={"15.00%"}
                        inputValue={retentionState}
                        setInputValue={setDiscountState}
                        type="number"
                        stylesButton={{ justifyContent: "start" }}
                      />
                    </div> */}
                    <div className={styles.customLabel}>
                      <p>Descuento</p>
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
                        Añadir Descuento
                      </Button>
                      <div className={styles.infoCustomLabel}>
                        <input
                          type="number"
                          value={DiscountQuantity}
                          onChange={(e) => {
                            if (e.target.value >= 0 && e.target.value <= 100) {
                              setDiscoundQuantity(e.target.value);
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
                            {editingDiscount ? "Guardar" : "Editar"}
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
                    setTags={setTags}
                    tags={tags}
                    setShowAddTags={setShowAddTags}
                  />
                </div>
                <div className={styles.label}>
                  <AddTemplate
                    state={suppliesData}
                    setState={setSuppliesData}
                    textButton="Insumo"
                  />
                </div>
                <div className={styles.label}>
                  {" "}
                  <AddTemplate
                    state={alternateData}
                    setState={setAlternateData}
                    textButton="Suplente"
                  />
                </div>
              </div>
            </form>
          </div>
          <ProfileModalTemplate />
        </ModalTemplate>
      </div>
      {taxState && (
        <AddTax
          setShowTaxModal={setTaxState}
          showTaxModal={taxState}
          isAnimating={isAnimatingModal}
          setIsAnimating={setIsAnimatingModal}
          setTaxQuantity={setTaxQuantity}
        />
      )}

      {discountState && (
        <AddDiscount
          setShowDiscountModal={setDiscountState}
          isAnimating={isAnimatingModal}
          setIsAnimating={setIsAnimatingModal}
          setDiscountQuantity={setDiscoundQuantity}
        />
      )}
    </div>
  );
};

export default NewProduct;
