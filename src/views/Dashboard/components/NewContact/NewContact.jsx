import React, { useEffect, useRef, useState } from "react";
import styles from "./NewContact.module.css";
import ProfileModalTemplate from "../ProfileModalTemplate/ProfileModalTemplate";
import ModalTemplate from "../ModalTemplate/ModalTemplate";

import { ParametersLabel } from "../ParametersLabel/ParametersLabel";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import useFocusShortcut from "../../../../utils/useFocusShortcut";
import DeleteButton from "../DeleteButton/DeleteButton";
import PayMethod from "../PayMethod/PayMethod";
import { clearContact, setContact } from "../../../../slices/contactsSlices";
import EditableInput from "../../screens/Contacts/EditableInput/EditableInput";
import {
  createContact,
  deleteContacts,
  getContactImage,
  getOneContact,
  updateContact,
} from "../../../../actions/contacts";
import DetailsBillInputs from "../InfoContact/DetailsBillInputs/DetailsBillInputs";
import FlagPhoneDropdown from "../FlagPhoneDropdown/FlagPhoneDropdown";
import useCloseOnEsc from "../../../../utils/useClose";

const NewContact = ({
  setShowNewContact,
  showNewContact,
  typeTextHeader = "Nuevo",
  newContactProp,
  selectedContact,
  setShowNewBill
}) => {
  // const [showNewContact, setShowNewContact] = useState(false);
  const [selectTypeContact, setSelectTypeContact] = useState("contact");
  const [isAnimating, setIsAnimating] = useState(false);
  const [showImportContacts, setShowImportContacts] = useState(false);
  // const [selectedContact, setSelectedContact] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const [newProductModal, setNewProductModal] = useState(false);
  const closeNewProductModal = () => {
    setNewProductModal(false);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && showNewContact) {
        setIsAnimating(true);
        setTimeout(() => {
          dispatch(clearContact());
          setShowNewContact(false);
          setIsAnimating(false);
        }, 300);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showNewContact]);

  const { contacts, loading, contact } = useSelector((state) => state.contacts);
  const [contactData, setContactData] = useState({
    contactName: "",
    companyEmail: "",
    companyPhoneNumber: [],
    codeCountry: "",
    webSite: "",
    billingEmail: "",
    contactZ: "",
    country: "",
    contactCif: "",
    preferredCurrency: "",
    cardNumber: "",
    companyAddress: "",
    companyCity: "",
    companyProvince: "",
    companyCountry: "",
    infoBill: [],
    paymethod: [],
    parameters: [],
    image:""
  });
  const handleContactData = (field, value) => {
    const formattedValue =
      field === "cardNumber" ? formatCardNumber(value) : value;

    setContactData((prev) => ({
      ...prev,
      [field]: formattedValue,
    }));
  };

  const [contactImage, setContactImage] = useState(null);
  useEffect(() => {
    if (contact && contact._id) {
      const fetchImage = async () => {
        try {
          const response = await dispatch(getContactImage({ contactId: contact._id }));
          const image = response.payload.image;
          setContactData((prev) => ({
            ...prev,
            image: image,
          }));
          
        } catch (err) {
          console.error(`Error al cargar imagen del contacto ${contact._id}:`, err);
        }
      };
  
      // Llamar a la función solo si contact._id está presente
      fetchImage();
    }
  }, [contact]); 
  useEffect(() => {
    if (contact) {
      // Primero actualizamos los datos del contacto (sin la imagen)
      setContactData({
        contactName: contact.contactName || "",
        companyEmail: contact.companyEmail || "",
        companyPhoneNumber: contact.companyPhoneNumber || "",
        codeCountry: contact.codeCountry || "",
        type: contact.type || "company",
        webSite: contact.webSite || "",
        billingEmail: contact.billingEmail || "",
        contactZip: contact.contactZip || "",
        country: contact.country || "",
        contactCif: contact.contactCif || "",
        preferredCurrency: contact.preferredCurrency || "",
        cardNumber: contact.cardNumber || "",
        dni: contact.dni || "",
        taxNumber: contact.taxNumber || "",
        companyAddress: contact.companyAddress || "",
        companyCity: contact.companyCity || "",
        companyProvince: contact.companyProvince || "",
        companyCountry: contact.companyCountry || "",
        infoBill: contact.infoBill || [],
        paymethod: contact.paymethod || [],
        parameters: contact.parameters || [],
        image: "", // Inicializamos la imagen como un valor vacío
      });
      
  console.log('contactDatacontactDatacontactData',contactData)
  console.log('contactcontactcontactcontact',contact)
    } else {
      setContactData({
        contactName: "",
        companyEmail: "",
        companyPhoneNumber: [],
        codeCountry: "",
        webSite: "",
        billingEmail: "",
        contactZip: "",
        country: "",
        contactCif: "",
        preferredCurrency: "",
        cardNumber: "",
        companyAddress: "",
        companyCity: "",
        companyProvince: "",
        companyCountry: "",
        infoBill: [],
        paymethod: [],
        parameters: [],
        image: "", // Asegúrate de resetear la imagen a un valor vacío
      });
    }
  
  }, [contact]); // Dependencia sobre "contact"
  


  useEffect(() => {
    // const fetchImages = async () => {
    //     try {
    //       const response = await dispatch(getContactImage({ contactId: contact._id }));
    //       const image = response.payload.image; // Ya es usable directamente en <img>
    //       handleContactData('image', image);
    //     } catch (err) {
    //       console.error(`Error al cargar imagen del contacto ${contact._id}:`, err);
    //     }
    // };
  
    // if (contacts.length > 0) {
    //   fetchImages();
    // }
  }, []); 
  

  const formatCardNumber = (value) => {
    return value.replace(/\D/g, "").replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const handleCreateContact = (e) => {
    e.preventDefault();
    // const userId = user?.id;
    // const email = user?.email;

    if (contact && contact) {
      dispatch(
        updateContact({
          id: contact?._id,
          contactData: contactData,
          
        })
      )
        .then((result) => {
          if (result.meta.requestStatus === "fulfilled") {
            setShowNewContact(false);
          } else {
            console.error("Error creating contact:", result.error);
          }
        })
        .catch((error) => {
          console.error("Unexpected error:", error);
        });
    } else {
      dispatch(
        createContact({
          // userId,
          // email,
          data: contactData,
        })
      )
        .then((result) => {
          if (result.meta.requestStatus === "fulfilled") {
            setShowNewContact(false);
            dispatch(setContact(null));
          } else {
            console.error("Error creating contact:", result.error);
          }
        })
        .catch((error) => {
          console.error("Unexpected error:", error);
        });
    }
  };

  const handleCloseNewContact = () => {
    setIsAnimating(true);
    setTimeout(() => {
      dispatch(clearContact());
      setShowNewContact(false);
      setShowNewContact(false);
      setShowImportContacts(false);
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsAnimating(true);
        setTimeout(() => {
          dispatch(clearContact());
          setShowNewContact(false);
          setShowNewContact(false);
          setShowImportContacts(false);

          setIsAnimating(false);
        }, 300);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showNewContact]);


  const [contactDataInputs, setContactDataInputs] = useState({
    name: "",
    email: "",
    phone: "",
    web: "",
    dni: "",
    taxNumber: "",
    info: [],
    parameters: [],
  });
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

  const [editingIndices, setEditingIndices] = useState([]);
  const handleAddBillingDetail = () => {
    setContactData((prevData) => ({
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
  const [selectedBillIndex, setSelectedBillIndex] = useState(null); // Índice del detalle que se está editando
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

  const handleDeleteBillingDetail = (index) => {
    setContactData((prev) => {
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
    setCurrentBill({ ...contactData.infoBill[index] }); // Carga los datos en los inputs
    setInputsEditing((prev) => ({ ...prev, info: true })); // Habilita la edición
  };

  // const handlePayMethodChange = (field, value) => {
  //   setCurrentPayMethod((prev) => {
  //     const updatedPayMethod = { ...prev, [field]: value };

  //     // Si estamos marcando un banco como predeterminado, desmarcamos los demás
  //     if (field === "default" && value) {
  //       // Desmarcar todos los métodos de pago, excepto el actual
  //       setContactData((prevData) => ({
  //         ...prevData,
  //         paymethod: prevData.paymethod.map((method) =>
  //           method === updatedPayMethod
  //             ? { ...method, default: true }
  //             : { ...method, default: false }
  //         ),
  //       }));
  //     }

  //     return updatedPayMethod;
  //   });
  // };

  const handleBillingDetailChange = (field, value, index) => {
    setCurrentBill((prev) => {
      const updatedBill = { ...prev, [field]: value };

      // Si estamos marcando este objeto como predeterminado, desmarcamos los demás
      if (field === "default" && value) {
        setContactData((prevData) => ({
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
      setContactData((prev) => {
        const updatedInfoBill = [...prev.infoBill];
        updatedInfoBill[selectedBillIndex] = { ...currentBill }; // Guarda cambios en el detalle seleccionado

        return { ...prev, infoBill: updatedInfoBill };
      });

      setInputsEditing((prev) => ({ ...prev, info: false })); // Deshabilita edición
      setSelectedBillIndex(null); // Reinicia selección
    }
  };

  const handleEditAll = (value) => {
    setNewContact(value);
    setInputsEditing((prevState) => {
      const updatedState = {};
      Object.keys(prevState).forEach((key) => {
        if (Array.isArray(prevState[key])) {
          updatedState[key] = prevState[key]; // Mantiene los arrays intactos
        } else {
          updatedState[key] = value;
        }
      });
      return updatedState;
    });
  };

  const handleChangePhoneNumbers = (index, field, value) => {
    const updatedNumbers = [...contactData.companyPhoneNumber];
    updatedNumbers[index][field] = value;
    handleContactData("companyPhoneNumber", updatedNumbers);
  };

  const addPhoneNumber = () => {
    handleContactData("companyPhoneNumber", [
      ...contactData.companyPhoneNumber,
      {  number: "" }, // Por defecto con España, ajusta según tus necesidades
    ]);
  };

  const removePhoneNumber = (index) => {
    const updatedNumbers = contactData.companyPhoneNumber.filter(
      (_, i) => i !== index
    );
    handleContactData("companyPhoneNumber", updatedNumbers);
  };
  const [currentPayMethod, setCurrentPayMethod] = useState({
    bank: "",
    accountNumber: "",
    swift: "",
    routingNumber: "",
    currency: "",
    default: false,
  });
  const [editingIndexPayMethod, setEditingIndexPayMethod] = useState(null);

  // Añadir un nuevo método de pago vacío
  const addPayMethod = () => {
    setContactData((prevData) => ({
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
  // Manejar cambios en el método de pago que se está editando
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

  const searchInputRef = useRef(null);

  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "k");

  const [selectedCountry, setSelectedCountry] = useState(null);

  useCloseOnEsc(handleCloseNewContact)
  const handleDelete= async() => {
    
    await dispatch(deleteContacts({ contactsSelected:contact._id })).unwrap(); 
    handleCloseNewContact()
  }
  return (
    <div>
      <div className={styles.bg} onClick={() => handleCloseNewContact()}></div>
      <div className={styles.newContactContainer}>
        <ModalTemplate
          actionSave={handleCreateContact}
          onClick={handleCloseNewContact}
          typeTextHeader={selectTypeContact == "contact" ? "Nuevo" : "Nueva"}
          text={selectTypeContact == "contact" ? "Contacto" : "Empresa"}
          isAnimating={isAnimating}
          className={`${styles.newContactContainer} `}
          newContact={newContactProp}
          selectedContact={contact}
          reverseMobile={true}
          handleDelete={handleDelete}
          setShowNewBill={setShowNewBill}
        >
          <div className={styles.containerNewContactForm}>
        

            <form
              className={styles.newContactForm}
              onSubmit={handleCreateContact}
            >
              <div
                className={`
                    ${styles.typeContact}
                   
                      `}
              >
                <button
                  className={contactData.type == "contact" && styles.selected}
                  onClick={() =>
                    setContactData((prev) => ({ ...prev, type: "contact" }))
                  }
                  type="button"
                  // disabled={!inputsEditing.name}
                >
                  Contacto
                </button>

                <button
                  className={contactData.type == "company" && styles.selected}
                  onClick={() => setContactData((prev) => ({ ...prev, type: "company" }))}
                  type="button"
                  // disabled={!inputsEditing.name}
                >
                  Empresa
                </button>

                <button
                  className={contactData.type == "client" && styles.selected}
                  onClick={() => setContactData((prev) => ({ ...prev, type: "client" }))}
                  type="button"
                  // disabled={!inputsEditing.name}
                >
                  Cliente
                </button>
                <button
                  className={contactData.type == "supplier" && styles.selected}
                  onClick={() => setContactData((prev) => ({ ...prev, type: "supplier" }))}
                  type="button"
                  // disabled={!inputsEditing.name}
                >
                  Proveedor
                </button>
                <button
                  className={contactData.type == "worker" && styles.selected}
                  onClick={() => setContactData((prev) => ({ ...prev, type: "worker" }))}
                  type="button"
                  // disabled={!inputsEditing.name}
                >
                  Trabajador
                </button>
              </div>
              <EditableInput
                label={"Nombre completo"}
                nameInput={"nombre"}
                placeholderInput={contactData.contactName || "Introduce un Nombre"}
                isEditing={inputsEditing.name}
                value={contactData.contactName}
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
                placeholderInput={contactData.companyEmail|| "Introduce un Email"}
                isEditing={inputsEditing.email}
                value={contactData.companyEmail}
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
                    contactData.companyPhoneNumber.length >= 1
                      ? styles.phoneContainer
                      : styles.phoneContainerUnknown
                  }
                >
                  {contactData.companyPhoneNumber.length >= 1 ? (
                    contactData.companyPhoneNumber.map((phone, index) => (
                      <div key={index} className={styles.phoneRow}>
                        <FlagPhoneDropdown
                          options={
                            contactData?.companyPhoneNumber[index]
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
                            handleChangePhoneNumbers(
                              index,
                              "number",
                              e.target.value
                            )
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
                placeholderInput={contactData.webSite || "Introduce un Dominio corporativo"}
                isEditing={inputsEditing.web}
                value={contactData.webSite}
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
                      <div
                        className={styles.button}
                        onClick={handleAddBillingDetail}
                      >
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
                    {contactData.infoBill?.length > 0 ? (
                      contactData.infoBill
                        .sort(
                          (a, b) => (b.default === true) - (a.default === true)
                        )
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
                                  <span> {bill.direccion || "Dirección"},</span>
                                  <span> {bill.poblacion || "Población"},</span>
                                  <span> {bill.provincia || "Provincia"},</span>
                                  <span>
                                    {bill.codigoPostal || "Código Postal"},
                                  </span>
                                  <span> {bill.pais || "País"}</span>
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
                                  {selectedBillIndex === index
                                    ? "Guardar"
                                    : "Editar"}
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
                  placeholderInput={contactData.dni ||"Introduce un Número de identidad (DNI, NIE, Otros)"}
                  isEditing={inputsEditing.dni}
                  value={contactData.dni}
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
                  placeholderInput={contactData.taxNumber ||"Introduce un CIF, Otros"}
                  isEditing={inputsEditing.taxNumber}
                  value={contactData.taxNumber}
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
                          setContactData((prev) => {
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

                  {Array.isArray(contactData.paymethod) &&
                    contactData.paymethod
                      .sort(
                        (a, b) => (b.default === true) - (a.default === true)
                      )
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
                                setContactData((prev) => {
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
                            {editingIndexPayMethod == index
                              ? "Guardar"
                              : "Editar"}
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

              <ParametersLabel
                parameters={contactData.parameters}
                setContactDataInputs={setContactData}
                editingIndices={editingIndices}
                setEditingIndices={setEditingIndices}
              />
            </form>
          </div>
          <ProfileModalTemplate image={contactData.image} handleContactData={handleContactData} id={contactData._id}/>
        </ModalTemplate>
      </div>
    </div>
  );
};

export default NewContact;
