import React, {useEffect, useRef, useState} from 'react';
import styles from "../../views/Dashboard/screens/Contacts/Contacts.module.css";
import stylesView from "../../views/Dashboard/components/NewContact/NewContact.module.css";
import NavigationPopups from "../../views/Dashboard/components/NavigationPopups/NavigationPopups";
import {useTranslation} from "react-i18next";
import ProfileModalTemplate from "../../views/Dashboard/components/ProfileModalTemplate/ProfileModalTemplate";
import Button, {ButtonDiferentContentScreen} from "../../views/Dashboard/components/Button/Button";
import DeleteButton from "../../views/Dashboard/components/DeleteButton/DeleteButton";
import EditableInput from "../../views/Dashboard/screens/Contacts/EditableInput/EditableInput";
import FlagPhoneDropdown from "../../views/Dashboard/components/FlagPhoneDropdown/FlagPhoneDropdown";
import DetailsBillInputs from "../../views/Dashboard/components/InfoContact/DetailsBillInputs/DetailsBillInputs";
import PayMethod from "../../views/Dashboard/components/PayMethod/PayMethod";
import {ParametersLabel} from "../../views/Dashboard/components/ParametersLabel/ParametersLabel";
import { ReactComponent as FileIcon } from "../../views/Dashboard/assets/fileIcon.svg"
import { ReactComponent as Phone } from "../../views/Dashboard/assets/phoneIcon.svg";
import { ReactComponent as GreenMailIcon } from "../../views/Dashboard/assets/greenMailIcon.svg";
import { ReactComponent as GreenWebIcon } from "../../views/Dashboard/assets/greenWebIcon.svg";
import { ReactComponent as GreenPhoneIcon } from "../../views/Dashboard/assets/greenPhoneIcon.svg";
import { ReactComponent as GrayTagIcon } from "../../views/Dashboard/assets/grayTagIcon.svg";
import { ReactComponent as GreenCopyIcon } from "../../views/Dashboard/assets/greenCopyIcon.svg";
import { ReactComponent as AddBlack } from "../../views/Dashboard/assets/addBlack.svg";
import { ReactComponent as Pencil } from "../../views/Dashboard/assets/pencilEdit.svg";
import { ReactComponent as BlackCheckboxIcon} from "../../views/Dashboard/assets/blackCheckboxIcon.svg";
import {useDispatch, useSelector} from "react-redux";
import {getContactImage, getOneContact} from "../../actions/contacts";
import {clearContact, setFatherNewContact} from "../../slices/contactsSlices";
import {CameraIcon} from "lucide-react";
import emptyImage from "../../views/Dashboard/assets/ImageEmpty.svg";



const ViewContactLeft = (
    {
        setContactData,
        contactData,
        newContactProp,
        setShowNewContact,
        showNewContact
    }) => {
    // Variables
    const dispatch = useDispatch()
    const { t } = useTranslation(["Contacts","InfoContact"]);
    const {category,user} = useSelector(state => state.user);
    const { contact, fatherNewContact,fatherIdNewcontact } = useSelector((state) => state.contacts);


    const contactId = contact?._id;
    // State
    const inputTitleFile = useRef(null);
    const [showInput, setShowInput] = useState(false);
    const [showCreateParameter, setShowCreateParameter] = useState(false);
    const [editingFileTitle,setEditingFileTitle] = useState(false);
    const [copyClipboard,setCopyclipboard] = useState(false);
    const [showAddTags, setShowAddTags] = useState(false);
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
    const [tags, setTags] = useState([]);
    const [selectedTags, setSelectedTags] = useState([]);

    // Funciones
    const handleContactData = (field, value) => {
        const formattedValue =
            field === "cardNumber" ? formatCardNumber(value) : value;

        setContactData((prev) => ({
            ...prev,
            [field]: formattedValue,
        }));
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

    // useEffect
    useEffect(() => {
        if (contact && contact._id) {
            const fetchImage = async () => {
                try {
                    const response = await dispatch(
                        getContactImage({ contactId: contact._id })
                    );
                    const image = response.payload.image;
                    setContactData((prev) => ({
                        ...prev,
                        image: image,
                    }));
                } catch (err) {
                    console.error(
                        `Error al cargar imagen del contacto ${contact._id}:`,
                        err
                    );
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
                selectedtags: contact.selectedtags || [],
                tags: contact.tags || [],
                taxNumber: contact.taxNumber || "",
                companyAddress: contact.companyAddress || "",
                companyCity: contact.companyCity || "",
                companyProvince: contact.companyProvince || "",
                fileTitle: contact.fileTitle || "",
                companyCountry: contact.companyCountry || "",
                infoBill: contact.infoBill || [],
                paymethod: contact.paymethod || [],
                parameters: contact.parameters || [],
                image: "", // Inicializamos la imagen como un valor vacío
            });
            setTags(contact.tags || []);
            setSelectedTags(contact.selectedtags || []);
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
                selectedtags: [],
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
    useEffect(() => {
        if (showInput && inputRef.current) {
            inputRef.current.focus();
        }
    }, [showInput]);

    useEffect(() => {
        if (!showNewContact && contactId) {
            const fn = async () => {
                const response = await dispatch(getOneContact({ clientId: contactId }));
                setContactData({
                    contactName: response.payload.contactName,
                    companyEmail: response.payload.companyEmail,
                    companyPhoneNumber: response.payload.companyPhoneNumber,
                    codeCountry: response.payload.codeCountry,
                    type: response.payload.type || "company",
                    webSite: response.payload.webSite,
                    selectedtags: response.payload.selectedtags,
                    tags: response.payload.tags,
                    billingEmail: response.payload.billingEmail,
                    contactZip: response.payload.contactZip,
                    country: response.payload.country,
                    contactCif: response.payload.contactCif,
                    preferredCurrency: response.payload.preferredCurrency,
                    cardNumber: response.payload.cardNumber,
                    dni: response.payload.dni,
                    taxNumber: response.payload.taxNumber,
                    companyAddress: response.payload.companyAddress,
                    companyCity: response.payload.companyCity,
                    companyProvince: response.payload.companyProvince,
                    fileTitle: response.payload.fileTitle,
                    companyCountry: response.payload.companyCountry,
                    infoBill: response.payload.infoBill,
                    paymethod: response.payload.paymethod,
                    parameters: response.payload.parameters || [],
                    image: response.payload.image, // Inicializamos la imagen como un valor vacío
                });
                setTags(response.payload.tags || []);
                setSelectedTags(response.payload.selectedtags || []);
            };
            fn();
        }
    }, []);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape" && showNewContact) {
                setIsAnimating(true);
                setNewContact && setNewContact(false);
                setTimeout(() => {
                    dispatch(clearContact());
                    fatherNewContact === "home"
                        ? navigate("/admin/home")
                        : fatherNewContact === "contacts"
                            ? navigate("/admin/contacts")
                            : fatherNewContact === "panel"
                                ? setNewContact && setNewContact(false)
                                : fatherNewContact === "chat"
                                    ? navigate("/admin/chat")
                                    : fatherNewContact === "chatId"
                                        ? navigate(`/admin/chat/${fatherIdNewcontact.agentId}/${fatherIdNewcontact.chatId}`)
                                        : fatherNewContact === "agentId"
                                            ? navigate(`/admin/chat/${fatherIdNewcontact}`)
                                            : setShowNewContact(false);
                    dispatch(setFatherNewContact(""));

                    setIsAnimating(false);
                }, 300);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [showNewContact]);


    return (
        <main className={[styles.containerView]}>
            <Button
                headerStyle={{
                    width: "100%",
                    padding: "1rem",
                }}
                type="green">
                {t('InfoContact:save')} {t('contact')}
            </Button>
            {/*Section Profile*/}
            <ProfileModalTemplate
                image={contactData.image}
                handleContactData={handleContactData}
                id={contactData._id}
                sticky={true}
                customStyle={{
                    width: "120px",
                    height: "120px",
                }}
            />
            <div className={styles.containerInput}>
                <EditableInput
                    // label={t("fullName")}
                    nameInput={"nombre"}
                    placeholderInput={
                        contactData.contactName || t("enterAName")
                    }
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
                    newFormat={true}
                />
            </div>

        </main>
    )
}

export default ViewContactLeft
