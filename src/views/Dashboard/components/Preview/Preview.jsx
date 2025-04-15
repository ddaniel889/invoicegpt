import { MoreVertical } from "lucide-react";
import styles from "./Preview.module.css";
import { useEffect, useRef, useState } from "react";
import sendMail from "../../assets/sendMail.svg";
import moveToFolder from "../../assets/moveToFolderIcon.svg";
import printIcon from "../../assets/printIcon.svg";
import addNoteGray from "../../assets/addNoteBlack.svg";
import downloadIconUpdated from "../../assets/downloadIconUpdated.svg";
import doubleIcon from "../../assets/doubleIcon.svg";
import shareDiagonalIcon from "../../assets/shareDiagonalIcon.svg";
import gestionaEsPublico from "../../assets/gestionaEsPublicoIcon.svg";
import stripeIcon from "../../assets/stripeIconText.svg";
import winIcon from "../../assets/winIcon.svg";
import KIcon from "../../assets/KIcon.svg";
import imageIcon from "../../assets/imageIcon.svg";
import AiIcon2 from "../../assets/AIcon.svg";
import whatsapp from "../../assets/WhatsappOutlineWhite.svg";
import SendEmailModal from "../SendEmailModal/SendEmailModal";
import { ReactComponent as EyeWhiteIcon } from "../../assets/eyeWhiteIcon.svg";
import SeeBill from "./SeeBill/SeeBill";
import Button from "../Button/Button";
import EditableRow from "./EditableRow/EditableRow";
import EditableInput from "../AccountSettings/EditableInput/EditableInput";
import { ReactComponent as SeleccionarPlantilla } from "../../assets/seleccionar plantilla.svg";
import { ReactComponent as FacturaGPTLogoIconandText } from "../../assets/FacturaGPTLogoIconandText.svg";
import { ReactComponent as InfoPanelIcon } from "../../assets/infoPanelIcon.svg";
import { ReactComponent as OptionDots } from "../../assets/optionDots.svg";
import { ReactComponent as EditCode } from "../../assets/editCode.svg";
import { ReactComponent as ArrowLeftTextBlack } from "../../assets/ArrowLeftTextBlack.svg";
import { ReactComponent as LockIcon } from "../../assets/WhiteLock.svg";
import { ReactComponent as CheckedIconGreen } from "../../assets/checkGreenIcon.svg";
import { ReactComponent as EditCodeRays } from "../../assets/editCodeRays.svg";
import wolters from "../../assets/wolters-icon.svg";
import qrCodeExample from "../../assets/qrCodeExample.png";
import agenciaTributaria from "../../assets/agenciaTributariaCircle.svg";
import AddDiscount from "../AddDiscount/AddDiscount";
import AddTax from "../AddTax/AddTax";
import LogoSelector from "../LogoSelector/LogoSelector";
import { useDispatch } from "react-redux";
import { uploadFiles } from "../../../../actions/scaleway";
import SelectLocation from "../SelectLocation/SelectLocation";
import MoveToFolder from "../MoveToFolder/MoveToFolder";
import PanelAutomate from "../Automate/panelAutomate/PanelAutomate";
import SearchIconWithIcon from "../SearchIconWithIcon/SearchIconWithIcon";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import { ReactComponent as StripeText } from "../../assets/stripePurple.svg";
import useFocusShortcut from "../../../../utils/useFocusShortcut";
import CurrencyDropdownBtn from "../CurrencyDropdownBtn/CurrencyDropdownBtn";
import SelectCurrencyPopup from "../SelectCurrencyPopup/SelectCurrencyPopup";
import { data } from "../Automate/utils/automatesJson.js";
import CardAutomate from "../Automate/Components/CardAutomate/CardAutomate";
import OptionsPopup from "../OptionsPopup/OptionsPopup.jsx";
import BeforeApprovingPopup from "../BeforeApprovingPopup/BeforeApprovingPopup.jsx";
import ApproveDocument from "../ApproveDocument/ApproveDocument.jsx";
import WantCancelDocument from "../WantCancelDocument/WantCancelDocument.jsx";
import CancelDocument from "../CancelDocument/CancelDocument.jsx";
import QRCodeGenerator from "../QRCodeGenerator/QRCodeGenerator.jsx";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchFiles,
  fetchMetadataPDF,
  fetchPDF,
  handleFileUpload,
} from "../../../../utils/pdfUtils.js";
import { getOneDocsById, updateDoc } from "../../../../actions/docs.js";
import { useTranslation } from "react-i18next";
let documentoPDF;

try {
  documentoPDF = require("../../assets/pdfs/document.pdf");
} catch (error) {
  console.warn("El archivo document.pdf no existe:", error.message);
  documentoPDF = null; // Valor por defecto si no existe el archivo
}

const ButtonActionsWithText = ({
  children,
  classStyle,
  click,
  disabledValue,
}) => {
  return (
    <button className={classStyle} onClick={click} disabled={disabledValue}>
      {children}
    </button>
  );
};
const DocumentPreview = ({
  document,
  handleAddNote,
  setHasNote,
  customStyles,
  setEditingNote,
  setShowInfoMobileBill,
  setMobileSelectedDocument,
  createdNote,
  setCreatedNote,
  noteColor,
  editorContentFinal,
  setEditorContentFinal,
  selectedCurrency,
  setSelectedCurrency,
  setSwiped,
  isNewBill = false,
  stateDoc,
  setStateDoc,
}) => {
  const [t] = useTranslation("Preview");
  const [options, setOptions] = useState(0);
  const [showMovetoFolder, setShowMovetoFolder] = useState(false);
  const [mailModal, setMailModal] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [seeBill, setSeeBill] = useState(false);
  const [selectedAutomationData, setSelectedAutomationData] = useState(null);
  const [isModalAutomate, setIsModalAutomate] = useState(false);
  const [file, setFile] = useState(null);

  const [showSelectLocation, setShowSelectLocation] = useState(false);

  const [typeContentAutomate, setTypeContentAutomate] = useState("");
  const handleCloseNewClient = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setTypeContentAutomate(false);
      setIsAnimating(false);
    }, 300);
  };
  // =======================

  const handleShowContentAutomate = (type, automationData) => {
    setTypeContentAutomate(type);
    setSelectedAutomationData(automationData);
  };

  const { id } = useParams();
  // ========================

  const [XMLConfiguration, setXMLConfiguration] = useState({
    filesSource: "/Inicio/",
    folderLocation: "/Inicio/",
  });

  const handleShare = (item) => {
    console.log(`${window.location.origin}/${id}`);

    const fileUrl = `${window.location.origin}/view/${id}`;

    if (navigator.share) {
      navigator
        .share({
          title: "Check out this file",
          text: "Have a look at this file",
          url: fileUrl,
        })
        .catch((err) => {
          console.error("Error sharing:", err);
        });
    } else {
      navigator.clipboard.writeText(fileUrl).then(
        () => {
          alert("Link copied to clipboard!");
        },
        (err) => {
          console.error("Failed to copy link:", err);
        }
      );
    }
  };
  const searchInputRef = useRef(null);
  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "k");

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const actions = [
    {
      text: t("share"),
      icon: shareDiagonalIcon,
      click: () => {
        handleShare();
      },
    },
    {
      text: t("duplicate"),
      icon: doubleIcon,
      click: () => {
        setShowSelectLocation(true);
      },
    },
    {
      text: t("sendMail"),
      icon: sendMail,
      click: () => {
        setMailModal(true);
      },
    },
    {
      text: t("download"),
      icon: downloadIconUpdated,
      click: () => {
        const link = document.createElement("a"); // Crea un elemento <a>
        link.href = documentoPDF; // Establece la URL del PDF
        link.download = "archivo.pdf"; // Nombre que tendrá el archivo descargado
        link.click(); // Simula un clic en el enlace
      },
    },
    {
      text: t("addNote"),
      icon: addNoteGray,
      click: () => {
        handleAddNote();
        setEditingNote(false);
      },
    },
    {
      text: t("moveFolder"),
      icon: moveToFolder,
      type: "default",
      click: () => {
        setShowMovetoFolder(true);
      },
    },
    {
      text: t("print"),
      action: "Descargar",
      icon: printIcon,
      type: "small",
      click: () => {
        const printWindow = window.open(documentoPDF, "_blank"); // Abre el PDF en una nueva ventana o pestaña
        printWindow.onload = () => {
          printWindow.print(); // Ejecuta la acción de impresión
        };
      },
    },
  ];

  const Actions = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const [dataFilter, setDataFilter] = useState(data || newData);
    const handleDataFilter = (searchTerm) => {
      const filteredData = data.filter((card) =>
        card.automateName.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setDataFilter(filteredData);
    };

    useEffect(() => {
      if (searchTerm === "") {
        setDataFilter(data || newData);
      } else {
        handleDataFilter(searchTerm);
      }
    }, [searchTerm]);

    return (
      <div className={styles.buttonActionsContainer}>
        {actions.map((action) => {
          if (action.componente) {
            // return action.componente;

            return action.componente;
          } else if (action.action === "Descargar") {
            return (
              <a href={documentoPDF} download="Factura" key={action.text}>
                <img src={action.icon} alt="icon" />
                {action.text}
              </a>
            );
          } else {
            // if (!action.text && searchTerm.includes(action.pseudoName)) {
            return (
              <ButtonActionsWithText
                key={action.text}
                classStyle={`${action.text ? styles.btnWithText : action.classOption} ${styles.btnAutomation}`}
                click={action.click}
                disabledValue={action.services}
                type={action.type}
              >
                <img
                  src={action.icon}
                  alt="icon"
                  style={{
                    width:
                      action.type === "small"
                        ? "25px"
                        : action.type !== "default"
                          ? "15px"
                          : undefined,
                    height:
                      action.type === "small"
                        ? "25px"
                        : action.type !== "default"
                          ? "15px"
                          : undefined,
                  }}
                />
                {action.text}
              </ButtonActionsWithText>
            );
          }
          // }
        })}
        <SearchIconWithIcon
          ref={searchInputRef}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          classNameIconRight={styles.searchContainerL}
          onClickIconRight={() => setIsFilterOpen(true)}
          placeholder={t("searchAutomations")}
          stylesComponent={{ padding: "0" }}
        >
          <>
            <div
              style={{ marginLeft: "5px" }}
              className={styles.searchIconsWrappers}
            >
              <img src={KIcon} alt="kIcon" />
            </div>
          </>
        </SearchIconWithIcon>

        {dataFilter
          .sort((a, b) => b.available - a.available) // Ordena primero los disponibles (true) y luego los no disponibles (false)
          .filter((card) => card.role === "output")
          .map((card) => (
            <CardAutomate
              fromPanel={true}
              key={card.id}
              type={card.type}
              name={card.automateName}
              image={card.image}
              available={card.available}
              contactType={card.contactType}
              typeContent={handleShowContentAutomate}
            />
          ))}
      </div>
    );
  };

  const Details = () => {
    const [t] = useTranslation("Preview");
    const [showTaxModal, setShowTaxModal] = useState(false);
    const [showDiscountModal, setShowDiscountModal] = useState(false);
    const navigate = useNavigate();

    const dispatch = useDispatch();
    const corporativeFileInputRef = useRef(null);
    const signatureFileInputRef = useRef(null);
    const profileFileInputRef = useRef(null);
    const [isAnimating, setIsAnimating] = useState(false);

    const [userData, setUserData] = useState({
      selectedSignatureImage: "",
      selectedCorporativeLogo: "",
    });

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

    const handleFileChange = (e, type) => {
      const file = e.target.files[0];
      if (!file) return;
      console.log("hola");
      const currentPath =
        type === "corporativeLogos"
          ? "corporativeLogos/"
          : type === "signatureImages"
            ? "signatureImages/"
            : "profileImages/";

      dispatch(uploadFiles({ files: [file], currentPath }))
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
    const handleChange = ({ name, newValue }) => {
      console.log(`Setting ${name} to ${newValue}`);
      setUserData({ ...userData, [name]: newValue });
    };
    const [stateStripe, setStateStripe] = useState("Pagado");
    const [beforeApproveDocument, setBeforeApproveDocument] = useState(false);
    const [approveDocument, setApproveDocument] = useState(false);
    const [wantCancelDocument, setWantCancelDocument] = useState(false);
    const [cancelDocument, setCancelDocument] = useState(false);
    const documents = [
      {
        img: wolters,
        status: "Aceptado",
        statusClass: styles.acceptedDoc,
        hasOptions: true,
      },
      {
        img: agenciaTributaria,
        status: "Anulado",
        statusClass: styles.canceledDoc,
        hasOptions: false,
      },
    ];
    const [openPopupIndex, setOpenPopupIndex] = useState(null);

    const togglePopup = (index) => {
      setOpenPopupIndex(openPopupIndex === index ? null : index);
    };

    const handlePercentageChange = async (
      value,
      field,
      isPercentage = false
    ) => {
      setStateDoc((prev) => {
        const subtotal = prev.subtotal || 0;
        const parsedValue = parseFloat(value);

        // Si el subtotal es 0, evitamos divisiones y simplemente asignamos
        if (isNaN(parsedValue) || subtotal === 0) return prev;

        const updatedDoc = { ...prev };

        let computedValue;
        let computedPercentage;

        if (isPercentage) {
          computedValue = Number(((parsedValue / 100) * subtotal).toFixed(2)); // cantidad a partir del %
          computedPercentage = Number(parsedValue.toFixed(2)); // el mismo %
        } else {
          computedValue = Number(parsedValue.toFixed(2)); // cantidad fija
          computedPercentage = Number(
            ((parsedValue / subtotal) * 100).toFixed(2)
          ); // % respecto al subtotal
        }

        updatedDoc[field] = computedValue;

        // Guardar también el porcentaje correspondiente
        if (field === "discount") {
          updatedDoc.discountPercentage = computedPercentage;
        } else if (field === "tax") {
          updatedDoc.taxPercentage = computedPercentage;
        }

        // Recalcular total
        const discount =
          field === "discount" ? computedValue : prev.discount || 0;
        const tax = field === "tax" ? computedValue : prev.tax || 0;
        const effectiveSubtotal =
          field === "subtotal" ? computedValue : subtotal;
        const total = field === "total" ? computedValue : prev.total || 0;

        if (field === "total") {
          updatedDoc.subtotal = Number((total + discount - tax).toFixed(2));
        } else if (["discount", "tax", "subtotal"].includes(field)) {
          updatedDoc.total = Number(
            (effectiveSubtotal - discount + tax).toFixed(2)
          );
        }

        saveToBackend(updatedDoc);

        return updatedDoc;
      });
    };

    // Función auxiliar para guardar en el backend
    const saveToBackend = async (updatedDoc) => {
      try {
        await dispatch(
          updateDoc({
            docId: updatedDoc._id,
            updates: updatedDoc,
          })
        );

        // Refrescar desde backend
        const response = await dispatch(
          getOneDocsById({ docId: updatedDoc._id })
        );
        if (response.payload) {
          setStateDoc(response.payload.doc);
        }
      } catch (err) {
        console.error("Error actualizando el documento:", err);
      }
    };

    return (
      <div className={styles.detailsContainer}>
        <div className={styles.detailsContent}>
          <div className={styles.containerEditableInput}>
            <div className={styles.state}>
              <p>{t("state")}</p>
              <div className={styles.stateStripeContainer}>
                <StripeText />
                <CustomDropdown
                  editable={true}
                  editing={true}
                  options={[
                    t("Paid"),
                    t("pending"),
                    t("defaulted"),
                    t("due"),
                    t("voided"),
                  ]}
                  stateStripe={true}
                  selectedOption={stateStripe}
                  setSelectedOption={(option) => {
                    setStateStripe(option);
                  }}
                />
              </div>
            </div>
            <Button action={() => setBeforeApproveDocument(true)}>
              <LockIcon /> {t('approveDocument')}
            </Button>

            <div className={styles.documentsContainer}>
              {documents.map((doc, index) => (
                <div key={index} className={styles.document}>
                  <img src={doc.img} alt="" />
                  <p className={doc.statusClass}>{doc.status}</p>
                  <div
                    onClick={() => togglePopup(index)}
                    className={styles.optionDots}
                  >
                    <OptionDots />
                  </div>
                  {openPopupIndex === index && (
                    <div className={styles.optionsPopupContainer}>
                      <OptionsPopup
                        close={() => setOpenPopupIndex(null)}
                        options={[
                          { label: t('edit'), onClick: () => {} },
                          { label: t('delete'), onClick: (e) => {} },
                        ]}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div
              className={styles.documentCanceledTag}
              onClick={() => setCancelDocument(true)}
            >
              {t('canceledDocument')}
            </div>
            <EditableRow
              name={t('subtotal')}
              type="subtotal"
              value={stateDoc?.subtotal}
              onValueChange={handlePercentageChange}
              isReadOnly={true}
            />
            <EditableRow
              name={t('discount')}
              type="discount"
              value={stateDoc?.discount}
              onValueChange={handlePercentageChange}
              isReadOnly={false}
              isPercentage={true}
              percentValue={stateDoc?.discountPercentage}
              action={() => setShowDiscountModal(true)}
            />
            <EditableRow
              name={t('tax')}
              type="tax"
              value={stateDoc?.tax}
              onValueChange={handlePercentageChange}
              isReadOnly={false}
              isPercentage={true}
              percentValue={stateDoc?.taxPercentage}
              action={() => setShowTaxModal(true)}
            />
            <EditableRow
              name={t('total')}
              type="total"
              value={stateDoc?.total}
              onValueChange={handlePercentageChange}
              isReadOnly={true}
            />
          </div>

          <div className={styles.containerEditableInput}>
            <EditableInput label={t('#bill')} placeholder="0001" />
            <EditableInput label={t('purchaseOrder')} placeholder={t('optional')} />
            <EditableInput label={t('date')} placeholder="25 Dec 2025" />
            <EditableInput
              label={t('expirationDate')}
              placeholder="25 Dec 2025"
            />
          </div>
          <div className={styles.containerEditableInput}>
            <EditableInput
              label={t('termsAndMethodsPayment')}
              placeholder={t('exampleTermsAndMethod')}
              isTextarea={true}
            />
          </div>
          <div className={styles.logoSelectorContainer}>
            <LogoSelector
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
              buttonDown={true}
            />

            <LogoSelector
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
              buttonDown={true}
            />
          </div>

          <div className={styles.qrContainer}>
            <div className={styles.qrHeader}>
              <p>{t('qrIdentification')}</p>
              <button>{t('copy')}</button>
            </div>
            <QRCodeGenerator url={`https://facturagpt.com/admin/panel/${id}`} />
          </div>
          <div className={styles.btnTemplateContainer}>
            <Button
              type="white"
              headerStyle={{
                fontWeight: "500",
                width: "100%",
                alignItem: "center",
                display: "flex",
                justifyContent: "center",
                gap: "10px",
                padding: "8px",
              }}
              action={() => navigate("/contact")}
            >
              <EditCode /> {t('editHtml')} <EditCodeRays />
            </Button>
            {showDiscountModal && (
              <AddDiscount
                showDiscountModal={showDiscountModal}
                setShowDiscountModal={setShowDiscountModal}
                isAnimating={isAnimating}
                setIsAnimating={setIsAnimating}
                setDiscountQuantity={setStateDoc}
                handlePercentageChange={handlePercentageChange}
              />
            )}
            {showTaxModal && (
              <AddTax
                setShowTaxModal={setShowTaxModal}
                showTaxModal={showTaxModal}
                isAnimating={isAnimating}
                setIsAnimating={setIsAnimating}
                setTaxQuantity={setStateDoc}
                handlePercentageChange={handlePercentageChange}
              />
            )}

            {beforeApproveDocument && (
              <BeforeApprovingPopup
                setBeforeApproveDocument={setBeforeApproveDocument}
                setApproveDocument={setApproveDocument}
              />
            )}
            {approveDocument && (
              <ApproveDocument
                approveDocument={approveDocument}
                setApproveDocument={setApproveDocument}
                setWantCancelDocument={setWantCancelDocument}
              />
            )}
            {wantCancelDocument && (
              <WantCancelDocument
                setWantCancelDocument={setWantCancelDocument}
              />
            )}
            {cancelDocument && (
              <CancelDocument setCancelDocument={setCancelDocument} />
            )}
          </div>
        </div>
      </div>
    );
  };

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Actualizar el ancho de la ventana cuando se cambie el tamaño de la pantalla
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    // Limpiar el evento cuando el componente se desmonta
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobile = windowWidth <= 768;
  const [typeBill, setTypeBill] = useState();
  const [typeExpense, setTypeExpense] = useState();
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const [showNotesOptions, setShowNotesOptions] = useState(false);

  const [currentId, setCurrentId] = useState(id?.replace(/^"|"$/g, "")); // Limpia las comillas al inicializar
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pdfName, setPdfName] = useState(null);
  const [pdfType, setPdfType] = useState(null);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [errorLoadingPdf, setErrorLoadingPdf] = useState(false);
  const fileInputRef = useRef(null);

  const handleClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  useEffect(() => {
    // Si el `id` cambia, actualiza el estado de `currentId`.
    console.log(id);
    setCurrentId(id);
  }, [id]);

  const fetchPdfAndSetId = async () => {
    setLoadingPdf(false);
    setErrorLoadingPdf(false);
    setPdfUrl(null);
    setPdfName(null);
    setPdfType(null);
    console.log(currentId);
    if (currentId) {
      const cleanId = currentId.replace(/^"|"$/g, ""); // Elimina comillas al inicio y al final
      console.log("cleanid", cleanId);
      const url = await fetchPDF(cleanId); // Cargar el PDF con el id limpio
      const metadataFiles = await fetchMetadataPDF(cleanId); // Cargar el PDF con el id limpio
      const originalFilename = metadataFiles?.filename;
      const parts = originalFilename?.split("-");
      const realFilename = parts?.slice(1).join("-");
      console.log("metadataFiles", metadataFiles);
      if (!url) {
        setErrorLoadingPdf(true);
      }
      setLoadingPdf(true);
      setTimeout(() => {
        setPdfUrl(url);
        setPdfName(realFilename);
        setPdfType(metadataFiles?.type);
        setLoadingPdf(false);
      }, 3000);
    }
  };
  useEffect(() => {
    fetchPdfAndSetId();
  }, [currentId]);

  const handleDropFiles = async (event, ETag) => {
    event.preventDefault();
    const files = event.dataTransfer
      ? Array.from(event.dataTransfer.files)
      : Array.from(event.target.files);
    console.log(files);

    const pdfFiles = files.filter((file) => file.type === "application/pdf");

    if (pdfFiles.length > 0) {
      try {
        for (const file of pdfFiles) {
          await handleFileUpload(file, ETag);
        }
        fetchPdfAndSetId();
      } catch (error) {
        console.error("Error al subir archivo(s):", error);
      }
    } else {
      console.warn("No se ha soltado un archivo PDF");
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault(); // Necesario para permitir el "drop"
  };

  const handleDrop = (event) => {
    event.preventDefault();
    handleDropFiles(event, currentId); // Llama a la función de subida
  };
  return (
    <div className={styles.container} style={customStyles}>
      {isMobile && (
        <>
          <div className={styles.headerBillMobile}>
            {!isNewBill ? (
              <button
                onClick={() => {
                  setMobileSelectedDocument(false);
                  setSwiped(true);
                }}
              >
                <ArrowLeftTextBlack /> Atrás
              </button>
            ) : (
              <span></span>
            )}
            <div className={styles.notesHeaderBillMobile}>
              {createdNote && (
                <div className={`${styles.note} ${styles[noteColor]}`}>
                  <div
                    className={styles.text}
                    onClick={() => {
                      handleAddNote();
                      setEditingNote(true);
                    }}
                  >
                    <span
                      dangerouslySetInnerHTML={{ __html: editorContentFinal }}
                    ></span>
                  </div>
                </div>
              )}
              <button
                onClick={() => {
                  handleAddNote();
                  setEditingNote(false);
                }}
              >
                +Añadir Nota
              </button>
              <OptionDots
                className={styles.verticalOptionDots}
                onClick={() => setShowNotesOptions((prev) => !prev)}
              />
              {showNotesOptions && (
                <div className={styles.optionsPopupContainer}>
                  <OptionsPopup
                    close={setShowNotesOptions}
                    options={[
                      {
                        label: "Eliminar",
                        onClick: () => {
                          setEditorContentFinal("");
                          setHasNote(false);
                          setCreatedNote(false);
                          setShowNotesOptions(false);
                        },
                      },
                      {
                        label: "Duplicar",
                        onClick: () => {
                          setShowNotesOptions(false);
                        },
                      },
                      {
                        label: "Imprimir",
                        onClick: () => {
                          if (!createdNote) return;
                          setShowNotesOptions(false);
                          const printWindow = window.open("", "_blank");
                          printWindow.document.write(`
                            <html>
                              <head>
                                <title>Nota</title>
                                <style>
                                  body { font-family: Arial, sans-serif; padding: 20px; background:${noteColor} }
                                </style>
                              </head>
                              <body>
                                ${editorContentFinal}
                              </body>
                            </html>
                          `);
                          printWindow.document.close();
                          printWindow.print();
                        },
                      },
                      {
                        label: "Acciones rápidas",
                        onClick: () => {
                          setShowNotesOptions(false);
                        },
                      },
                    ]}
                  />
                </div>
              )}
            </div>
          </div>
          <header className={styles.header}>
            <div className={styles.titleWrapper}>
              <div className={styles.titleContent}>
                <img src={imageIcon} alt="icon" />
                <input
                  type="text"
                  placeholder="Document Title"
                  className={styles.title}
                />
              </div>
            </div>
            <div className={styles.dropdownCurrencyContainer}>
              <div className={styles.dropdownContainer}>
                <div className={styles.dropdown}>
                  <CustomDropdown
                    customStyles={styles.transparent}
                    hasObject={true}
                    biggerWidth={true}
                    selectedOption={typeBill}
                    setSelectedOption={(option) => setTypeBill(option)}
                    options={[
                      {
                        value: "factura ordinaria",
                        label: (
                          <div className={styles.facturaContainer}>
                            <p>Factura Ordinaria</p>
                            <span>
                              La más común, refleja una operación de venta o
                              servicio.
                            </span>
                          </div>
                        ),
                      },
                      {
                        value: "factura simplificada",
                        label: (
                          <div className={styles.facturaContainer}>
                            <p>Factura Simplificada</p>
                            <span>
                              Usada en operaciones de bajo importe (tickets de
                              caja)
                            </span>
                          </div>
                        ),
                      },
                      {
                        value: "factura rectificativa",
                        label: (
                          <div className={styles.facturaContainer}>
                            <p>Factura Rectificativa</p>
                            <span>
                              Corrige errores o realiza devoluciones sobre
                              facturas previas.
                            </span>
                          </div>
                        ),
                      },
                      {
                        value: "factura recapitulativa",
                        label: (
                          <div className={styles.facturaContainer}>
                            <p>Factura Recapitulativa </p>
                            <span>
                              Agrupa varias operaciones de un mismo cliente en
                              un período.
                            </span>
                          </div>
                        ),
                      },
                    ]}
                  />
                </div>
                <div className={styles.dropdown}>
                  <CustomDropdown
                    customStyles={styles.transparent}
                    hasObject={true}
                    selectedOption={typeExpense}
                    setSelectedOption={(option) => setTypeExpense(option)}
                    textStyles={{
                      display: "flex",
                      // align: "center",

                      gap: "5px",
                      fontWeight: 500,
                      color: "#3d3c42",
                      marginLeft: "6px",
                      userSelect: "none",
                    }}
                    placeholder={
                      <>
                        Seleccionar Categoria{" "}
                        <img src={AiIcon2} alt="Icono" height={"15px"} />
                      </>
                    }
                    multioption={true}
                    options={[
                      {
                        title: "Ingreso",
                        items: [
                          {
                            value: "Ventas de Productos",
                            label: "Ventas de Productos",
                          },
                          {
                            value: "Servicios",
                            label: "Servicios",
                          },
                          {
                            value: "Ingresos Recurrentes",
                            label: "Ingresos Recurrentes",
                          },
                          { value: "Otros Ingresos", label: "Otros Ingresos" },
                        ],
                      },
                      {
                        title: "Gasto",
                        items: [
                          {
                            value: "Operativos",
                            label: "Operativos",
                          },
                          {
                            value: "Administrativos",
                            label: "Administrativos",
                          },
                          {
                            value: "Comerciales",
                            label: "Comerciales",
                          },
                          {
                            value: "Financieros",
                            label: "Financieros",
                          },
                          {
                            value: "Personales",
                            label: "Personales",
                          },
                          {
                            value: "Infraestructura",
                            label: "Infraestructura",
                          },
                          {
                            value: "Otro Gastos",
                            label: "Otro Gastos",
                          },
                        ],
                      },
                    ]}
                  />
                </div>
              </div>
              <CurrencyDropdownBtn
                selectedCurrency={selectedCurrency}
                setSelectedCurrency={setSelectedCurrency}
                setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
              />
            </div>
          </header>
          <Button
            action={() => setShowInfoMobileBill(true)}
            headerStyle={{
              background: "transparent",
              color: "#B4B4B4",
              border: " 1px solid rgba(0, 0, 0, 0.10)",
              margin: "10px 0",
            }}
          >
            <InfoPanelIcon />
            Info
          </Button>
        </>
      )}
      <div>
        {" "}
        {pdfUrl ? (
          <div className={styles.seeBillContainer}>
            <embed
              src={`${pdfUrl}#toolbar=0`}
              type="application/pdf"
              height="300px"
              width="100%"
            />
            <div
              className={styles.seeBillContent}
              onClick={() => {
                setFile(null);
                setSeeBill(true);
              }}
            >
              Vizualizar Preview
            </div>
          </div>
        ) : loadingPdf ? (
          <div className={styles.centedText}>Cargando...</div>
        ) : (
          errorLoadingPdf && (
            <div
              className={styles.centedText}
              onClick={handleClick}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              style={{
                cursor: "pointer",
                padding: "20px",
                border: "2px dashed #ccc",
              }}
            >
              Esta factura no contiene archivo, haz click o arrastra una para
              agregar
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={(event) => handleDropFiles(event, currentId)}
              />
            </div>
          )
        )}
      </div>

      {showSelectLocation && (
        <SelectLocation onClose={() => setShowSelectLocation(false)} />
      )}
      {showMovetoFolder && (
        <MoveToFolder
          setShowMovetoFolder={setShowMovetoFolder}
          showMovetoFolder={showMovetoFolder}
          configuration={XMLConfiguration}
          setConfiguration={setXMLConfiguration}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
        />
      )}

      <div className={styles.actionsSection}>
        <div className={styles.actionsContainer}>
          <button
            onClick={() => setOptions(0)}
            className={options === 0 ? styles.btnActionSelected : ""}
          >
            Detalles
          </button>
          <button
            onClick={() => setOptions(1)}
            className={options === 1 ? styles.btnActionSelected : ""}
          >
            Acciones
          </button>
        </div>
        {options === 0 ? <Details /> : <Actions />}
        {typeContentAutomate && (
          <PanelAutomate
            automationData={selectedAutomationData}
            typeContent={handleShowContentAutomate}
            setIsModalAutomate={setIsModalAutomate}
            close={handleCloseNewClient}
            type={typeContentAutomate}
            isAnimating={isAnimating}
          />
        )}
      </div>
      {mailModal && (
        <SendEmailModal
          setMailModal={setMailModal}
          mailModal={mailModal}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
          currentId={currentId}
          pdfUrl={pdfUrl}
          setSeeBill={setSeeBill}
          file={file}
          setFile={setFile}
          pdfName={pdfName}
          pdfType={pdfType}
        />
      )}
      {seeBill && (
        <SeeBill pdfUrl={pdfUrl} file={file} setSeeBill={setSeeBill} />
      )}
      {showSelectCurrencyPopup && (
        <SelectCurrencyPopup
          setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
          setSelectedCurrency={setSelectedCurrency}
          selectedCurrency={selectedCurrency}
        />
      )}
    </div>
  );
};

export default DocumentPreview;
