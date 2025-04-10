import React, { useRef, useState } from "react";
import styles from "./InfoContact.module.css";
import check from "../../assets/checkProgram.svg";
import PayMethod from "../PayMethod/PayMethod";
import DeleteButton from "../DeleteButton/DeleteButton";
import DetailsBillInputs from "./DetailsBillInputs/DetailsBillInputs";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import { useNavigate } from "react-router-dom";
import ProfileImage from "../ProfileImage/ProfileImage";
import { ReactComponent as Flag_of_Venezuela } from "../../assets/Flag_of_Venezuela.svg";
import { ReactComponent as Flag_of_Argentina } from "../../assets/Flag_of_Argentina.svg";
import { ReactComponent as Flag_of_UnitedStates } from "../../assets/Flag_of_UnitedStates.svg";
import { ReactComponent as Flag_of_Spain } from "../../assets/Flag_of_Spain.svg";
import { ReactComponent as Flag_of_Bolivia } from "../../assets/Flag_of_Bolivia.svg";
import { ReactComponent as Flag_of_Brasil } from "../../assets/Flag_of_Brasil.svg";
import { ReactComponent as Flag_of_Chile } from "../../assets/Flag_of_Chile.svg";
import { ReactComponent as Flag_of_Ecuador } from "../../assets/Flag_of_Ecuador.svg";
import { ReactComponent as Flag_of_Guyana } from "../../assets/Flag_of_Guyana.svg";
import { ReactComponent as Flag_of_Peru } from "../../assets/Flag_of_Peru.svg";
import { ReactComponent as Flag_of_Suriname } from "../../assets/Flag_of_Suriname.svg";
import { ReactComponent as Flag_of_Uruguay } from "../../assets/Flag_of_Uruguay.svg";
import EditableInput from "../../screens/Contacts/EditableInput/EditableInput";
import FlagPhoneDropdown from "../FlagPhoneDropdown/FlagPhoneDropdown";
const InfoContact = ({ idFile, stateContact, setStateContact }) => {
  const navigate = useNavigate();
  const inputRefs = useRef({});
  const [sectionSelected, setSectionSelected] = useState(0);
  const [selectedBillIndex, setSelectedBillIndex] = useState(null); // Índice del detalle que se está editando
  const [editingIndexPayMethod, setEditingIndexPayMethod] = useState(null);

  const [currentBill, setCurrentBill] = useState({
    direccion: "",
    poblacion: "",
    provincia: "",
    codigoPostal: "",
    pais: "",
    default: false,
    dni: "",
    taxNumber: "",
  });
  const [currentPayMethod, setCurrentPayMethod] = useState({
    bank: "",
    accountNumber: "",
    swift: "",
    routingNumber: "",
    currency: "",
    default: false,
  });

  console.log("stateContactstateContact", stateContact);

  const addPhoneNumber = () => {
    handleContactData("companyPhoneNumber", [
      ...stateContact.companyPhoneNumber,
      { number: "" }, // Por defecto con España, ajusta según tus necesidades
    ]);
  };

  const removePhoneNumber = (index) => {
    const updatedNumbers = contactData.companyPhoneNumber.filter(
      (_, i) => i !== index
    );
    handleContactData("companyPhoneNumber", updatedNumbers);
  };

  const handlePayMethodChange = (field, value) => {
    setCurrentPayMethod((prev) => {
      const updatedPayMethod = { ...prev, [field]: value };

      // Si estamos marcando un banco como predeterminado, desmarcamos los demás
      if (field === "default" && value) {
        // Desmarcar todos los métodos de pago, excepto el actual
        setContactData((prevData) => ({
          ...prevData,
          paymethod: prevData.paymethod.map((method) =>
            method === updatedPayMethod
              ? { ...method, default: true }
              : { ...method, default: false }
          ),
        }));
      }

      return updatedPayMethod;
    });
  };

  const handleDeleteBillingDetail = (index) => {
    setStateContact((prev) => {
      const updatedInfoBill = prev.infoBill.filter((_, i) => i !== index); // Elimina el índice seleccionado
      return { ...prev, infoBill: updatedInfoBill };
    });

    // Si se está editando el mismo detalle que se eliminó, restablece la edición
    if (selectedBillIndex === index) {
      setSelectedBillIndex(null);
      setInputsEditing((prev) => ({ ...prev, info: false }));
    }
  };

  const handleEditBillingDetail = (index) => {
    setSelectedBillIndex(index); // Establece el índice del detalle seleccionado
    setCurrentBill({ ...stateContact.infoBill[index] }); // Carga los datos en los inputs
    setInputsEditing((prev) => ({ ...prev, info: true })); // Habilita la edición
  };
  const handleBillingDetailChange = (field, value, index) => {
    setCurrentBill((prev) => {
      const updatedBill = { ...prev, [field]: value };

      // Si estamos marcando este objeto como predeterminado, desmarcamos los demás
      if (field === "default" && value) {
        setStateContact((prevData) => ({
          ...prevData,
          infoBill: prevData.infoBill.map((bill, i) =>
            i === index
              ? { ...bill, default: true }
              : { ...bill, default: false }
          ),
        }));
      }

      return updatedBill;
    });
  };

  const handleSaveBillingDetail = () => {
    if (selectedBillIndex !== null) {
      setStateContact((prev) => {
        const updatedInfoBill = [...prev.infoBill];
        updatedInfoBill[selectedBillIndex] = { ...currentBill }; // Guarda cambios en el detalle seleccionado

        return { ...prev, infoBill: updatedInfoBill };
      });

      setInputsEditing((prev) => ({ ...prev, info: false })); // Deshabilita edición
      setSelectedBillIndex(null); // Reinicia selección
    }
  };

  const [inputsEditing, setInputsEditing] = useState({
    name: false,
    email: false,
    phone: false,
    web: false,
    info: false,
    dni: false,
    taxNumber: false,
    billingDetails: [],
  });
  const handleAddBillingDetail = () => {
    setStateContact((prevData) => ({
      ...prevData,
      infoBill: [
        ...prevData.infoBill,
        {
          direccion: "",
          poblacion: "",
          provincia: "",
          codigoPostal: "",
          pais: "",
          default: false,
          dni: "",
          taxNumber: "",
        },
      ],
    }));
  };

  const addPayMethod = () => {
    setStateContact((prevData) => ({
      ...prevData,
      paymethod: [...prevData.paymethod, { ...currentPayMethod }],
    }));
    setCurrentPayMethod({
      bank: "",
      accountNumber: "",
      swift: "",
      routingNumber: "",
      currency: "",
      default: false,
    });
  };

  const handleContactData = (field, value) => {
    const formattedValue =
      field === "cardNumber" ? formatCardNumber(value) : value;

    setStateContact((prev) => ({
      ...prev,
      [field]: formattedValue,
    }));
  };
  const handleChangePhoneNumbers = (index, field, value) => {
    const updatedNumbers = [...stateContact.companyPhoneNumber];
    updatedNumbers[index][field] = value;
    handleContactData("companyPhoneNumber", updatedNumbers);
  };

  return (
    <div>
      <div className={styles.saveContact}>
        Guardar Contacto para Futuras Transacciones
      </div>
      <div className={styles.seeTransactions}>
        <div>
          Guardado <img src={check} alt="" />
        </div>
        <button
          onClick={() => {
            navigate(`/admin/contacts/${idFile}`);
          }}
        >
          Ver Transacciones
        </button>
      </div>
      <div className={styles.typeClient}>
        <ProfileImage />
        <div className={styles.btnSectionsSelector}>
          <button
            className={`${stateContact?.type === "worker" ? styles.sectionSelect : ""}`}
            onClick={() =>
              setStateContact((prev) => ({ ...prev, type: "worker" }))
            }
          >
            Trabajador
          </button>
          <button
            className={`${stateContact?.type === "cliente" ? styles.sectionSelect : ""}`}
            onClick={() =>
              setStateContact((prev) => ({ ...prev, type: "cliente" }))
            }
          >
            Cliente
          </button>
          <button
            className={`${stateContact?.type === "supplier" ? styles.sectionSelect : ""}`}
            onClick={() =>
              setStateContact((prev) => ({ ...prev, type: "supplier" }))
            }
          >
            Proveedor
          </button>
        </div>
      </div>
      <div className={styles.detailsContainer}>
        <EditableInput
          label={"Nombre completo"}
          nameInput={"nombre"}
          placeholderInput={stateContact?.contactName || "John Doe"}
          isEditing={inputsEditing.name}
          value={stateContact?.contactName}
          onChange={(e) => {
            handleContactData("contactName", e.target.value);
          }}
          onClick={() =>
            setInputsEditing((prev) => ({
              ...prev,
              name: !prev.name,
            }))
          }
        ></EditableInput>
        <EditableInput
          label={"Email"}
          nameInput={"email"}
          placeholderInput={"johndoe@gmail.com"}
          isEditing={inputsEditing.email}
          value={stateContact?.companyEmail}
          onChange={(e) => {
            handleContactData("companyEmail", e.target.value);
          }}
          onClick={() =>
            setInputsEditing((prev) => ({
              ...prev,
              email: !prev.email,
            }))
          }
        />

        <label className={styles.phoneNumber}>
          <div className={styles.headerPhoneNumer}>
            {" "}
            <p><strong>Teléfono</strong></p>
            <div className={styles.buttonPhoneContainer}>
              <div
                className={styles.button}
                onClick={() =>
                  setInputsEditing((prev) => ({
                    ...prev,
                    phone: !prev.phone,
                  }))
                }
              >
                {inputsEditing.phone ? "Guardar" : "Editar"}
              </div>
              <div className={styles.button} onClick={addPhoneNumber}>
                Añadir número
              </div>
            </div>
          </div>
          <div
            className={
              stateContact?.companyPhoneNumber?.length >= 1
                ? styles.phoneContainer
                : styles.phoneContainerUnknown
            }
          >
            {stateContact?.companyPhoneNumber?.length >= 1 ? (
              stateContact?.companyPhoneNumber.map((phone, index) => (
                <div key={index} className={styles.phoneRow}>
                  <FlagPhoneDropdown
                    options={
                      stateContact?.companyPhoneNumber[index]
                        ?.companyPhoneNumber
                    }
                    setSelectedOptionProp={(option) => {
                      handleChangePhoneNumbers(
                        index,
                        "companyPhoneNumber",
                        option
                      );
                    }}
                    editing={inputsEditing.phone}
                  />

                  <input
                    type="text"
                    disabled={!inputsEditing.phone}
                    placeholder="Número de teléfono"
                    className={styles.inputEdit}
                    value={phone}
                    onChange={(e) =>
                      handleChangePhoneNumbers(index, "number", e.target.value)
                    }
                  />
                  <DeleteButton action={() => removePhoneNumber(index)} />
                </div>
              ))
            ) : (
              <div className={styles.unknown}>Desconocido</div>
            )}
          </div>
        </label>

        <EditableInput
          label={"Web o dominio corporativo"}
          nameInput={"web"}
          placeholderInput={"www.web.com"}
          isEditing={inputsEditing.web}
          value={stateContact?.webSite}
          onChange={(e) => {
            handleContactData("webSite", e.target.value);
          }}
          onClick={() =>
            setInputsEditing((prev) => ({ ...prev, web: !prev.web }))
          }
        />
        <label>
          <div>
            <div className={styles.detailsBill}>
              <p><strong>Detalles de Facturación</strong></p>
              <div className={styles.optionsDetailsBill}>
                <div className={styles.button} onClick={handleAddBillingDetail}>
                  Añadir Detalles de Facturación
                </div>

                <div
                  className={styles.button}
                  onClick={handleSaveBillingDetail}
                >
                  Guardar Detalles de Facturación
                </div>
              </div>
            </div>
            <div className={styles.infoBill}>
              {stateContact?.infoBill?.length > 0 ? (
                stateContact?.infoBill
                  .sort((a, b) => (b.default === true) - (a.default === true))
                  .map((bill, index) => (
                    <div style={{ width: "100%" }}>
                      {" "}
                      <div
                        key={index}
                        className={styles.infoBillContainer}
                        style={{ flexDirection: "row" }}
                      >
                        <div className={styles.info}>
                          <p>
                            {" "}
                            <span> {bill?.direccion || "Dirección"},</span>
                            <span> {bill?.poblacion || "Población"},</span>
                            <span> {bill?.provincia || "Provincia"},</span>
                            <span>
                              {bill?.codigoPostal || "Código Postal"},
                            </span>
                            <span> {bill?.pais || "País"}</span>
                          </p>

                          <button
                            type="button"
                            onClick={() => {
                              selectedBillIndex === index
                                ? handleSaveBillingDetail()
                                : handleEditBillingDetail(index);
                            }}
                            className={styles.button}
                          >
                            {selectedBillIndex === index ? "Guardar" : "Editar"}
                          </button>
                        </div>
                        <DeleteButton
                          action={() => handleDeleteBillingDetail(index)}
                        />
                      </div>
                      {selectedBillIndex === index && (
                        <>
                          <DetailsBillInputs
                            direccion={currentBill.direccion || ""}
                            poblacion={currentBill.poblacion || ""}
                            provincia={currentBill.provincia || ""}
                            codigoPostal={currentBill.codigoPostal || ""}
                            pais={currentBill.pais || ""}
                            defaultInput={currentBill.default}
                            handleChange={(key, value) =>
                              handleBillingDetailChange(key, value)
                            }
                            showCheckbox={true}
                          />
                        </>
                      )}
                    </div>
                  ))
              ) : (
                <span>No hay detalles de facturación disponibles.</span>
              )}
            </div>
          </div>
        </label>

        <EditableInput
          label={"Documento de Identidad"}
          nameInput={"DNI"}
          placeholderInput={
            stateContact?.dni || "Número de identidad (DNI, NIE, Otros)"
          }
          isEditing={inputsEditing.dni}
          value={stateContact?.dni}
          onChange={(e) => {
            handleContactData("dni", e.target.value);
          }}
          onClick={() =>
            setInputsEditing((prev) => ({
              ...prev,
              dni: !prev.dni,
            }))
          }
        />

        <EditableInput
          label={"Número Fiscal"}
          nameInput={"taxNumber"}
          placeholderInput={stateContact?.taxNumber || "CIF, Otros"}
          isEditing={inputsEditing.taxNumber}
          value={stateContact?.taxNumber}
          onChange={(e) => {
            handleContactData("taxNumber", e.target.value);
          }}
          onClick={() =>
            setInputsEditing((prev) => ({
              ...prev,
              taxNumber: !prev.taxNumber,
            }))
          }
        />
        <label>
          <div style={{ marginBottom: "30px" }}>
            <div className={styles.detailsBill}>
              <p>Métodos de Pago</p>
              <div className={styles.optionsDetailsBill}>
                <div className={styles.button} onClick={addPayMethod}>
                  Añadir Método de Pago
                </div>
                <div
                  onClick={() => {
                    setStateContact((prev) => {
                      const updatedPayMethods = [...prev.paymethod];
                      if (editingIndexPayMethod !== null) {
                        // Actualiza el método de pago en el índice correspondiente
                        updatedPayMethods[editingIndexPayMethod] =
                          currentPayMethod;
                      }
                      return {
                        ...prev,
                        paymethod: updatedPayMethods,
                      };
                    });
                    setEditingIndexPayMethod(null); // Reset al índice después de guardar
                    setCurrentPayMethod({
                      bank: "",
                      accountNumber: "",
                      swift: "",
                      routingNumber: "",
                      currency: "",
                      default: false,
                    });
                  }}
                  className={styles.button}
                >
                  Guardar Método de Pago
                </div>
              </div>
            </div>

            {Array.isArray(stateContact?.paymethod) &&
              stateContact?.paymethod
                .sort((a, b) => (b.default === true) - (a.default === true))
                .map((method, index) => (
                  <div key={index} className={styles.infoBillContainer}>
                    <div className={styles.info}>
                      <p>
                        <span>{method.bank || "Banco"}, </span>
                        <span>
                          {method.accountNumber || "Número de Cuenta"},{" "}
                        </span>
                        <span> {method.swift || "SWIFT/BIC"}, </span>
                        <span>
                          {method.routingNumber || "Routing Number"},{" "}
                        </span>
                        <span> {method.currency || "Moneda"}</span>
                      </p>
                      <DeleteButton />
                    </div>
                    <div
                      className={styles.button}
                      onClick={() => {
                        if (editingIndexPayMethod === index) {
                          // Si ya estamos editando este índice, guarda los cambios
                          setStateContact((prev) => {
                            const updatedPayMethods = [...prev.paymethod];
                            updatedPayMethods[editingIndexPayMethod] =
                              currentPayMethod;
                            return {
                              ...prev,
                              paymethod: updatedPayMethods,
                            };
                          });

                          setEditingIndexPayMethod(null); // Reset al índice después de guardar
                          setCurrentPayMethod({
                            bank: "",
                            accountNumber: "",
                            swift: "",
                            routingNumber: "",
                            currency: "",
                            default: false,
                          });
                        } else {
                          // Si no estamos editando este índice, entonces pasamos a modo edición
                          setCurrentPayMethod(method);
                          setEditingIndexPayMethod(index);
                        }
                      }}
                    >
                      {editingIndexPayMethod == index ? "Guardar" : "Editar"}
                    </div>
                    {editingIndexPayMethod == index && (
                      <PayMethod
                        method={currentPayMethod}
                        onChange={handlePayMethodChange}
                      />
                    )}
                  </div>
                ))}
          </div>
        </label>
      </div>
    </div>
  );
};

export default InfoContact;
