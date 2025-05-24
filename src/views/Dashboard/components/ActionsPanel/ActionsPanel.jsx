import React, { useEffect, useRef, useState } from "react";
import styles from "./ActionsPanel.module.css";
import { useParams } from "react-router-dom";
import { fetchMetadataPDF, fetchPDF, getPdfBase64 } from "../../../../utils/pdfUtils";
import KIcon from "../../assets/KIcon.svg";
import sendMail from "../../assets/sendMail.svg";
import moveToFolder from "../../assets/moveToFolderIcon.svg";
import printIcon from "../../assets/printIcon.svg";
import addNoteGray from "../../assets/addNoteBlack.svg";
import downloadIconUpdated from "../../assets/downloadIconUpdated.svg";
import doubleIcon from "../../assets/doubleIcon.svg";
import shareDiagonalIcon from "../../assets/shareDiagonalIcon.svg";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import AutomateDataComponent from "../Automate/utils/automatesJson";
import SearchIconWithIcon from "../SearchIconWithIcon/SearchIconWithIcon";
import CardAutomate from "../Automate/Components/CardAutomate/CardAutomate";
import useFocusShortcut from "../../../../utils/useFocusShortcut";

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

const ActionsPanel = () => {
  const { id } = useParams();
  const [showSelectLocation, setShowSelectLocation] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [currentId, setCurrentId] = useState(id?.replace(/^"|"$/g, "")); // Limpia las comillas al inicializar
  const [t] = useTranslation("InvoiceForm");
  const [options, setOptions] = useState(0);
  const [showMovetoFolder, setShowMovetoFolder] = useState(false);
  const [mailModal, setMailModal] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [seeBill, setSeeBill] = useState(false);
  const { user } = useSelector((state) => state.user);
  const [statesStripe, setStatesStripe] = useState([]);
  const [stateStripe, setStateStripe] = useState("Pagado");
  const [showStatesStripes, setShowStatesStripes] = useState(false);
  const [currentIdDoc, setCurrentIdDoc] = useState();
  const [pdfName, setPdfName] = useState(null);
  const [pdfType, setPdfType] = useState(null);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [errorLoadingPdf, setErrorLoadingPdf] = useState(false);
  const fileInputRef = useRef(null);

  let documentoPDF;

  try {
    documentoPDF = require("../../assets/pdfs/document.pdf");
  } catch (error) {
    console.warn("El archivo document.pdf no existe:", error.message);
    documentoPDF = null; // Valor por defecto si no existe el archivo
  }

  const fetchPdfAndSetId = async () => {
    setLoadingPdf(false);
    setErrorLoadingPdf(false);
    setPdfUrl(null);
    setPdfName(null);
    setPdfType(null);
    console.log(currentId);
    if (currentId) {
      const cleanId = currentId.replace(/^"|"$/g, ""); // Elimina comillas al inicio y al final
      const pdf = await getPdfBase64(cleanId);
      console.log("pdfpdf", pdf);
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

      console.log("urlURL", url);
      setLoadingPdf(true);
      setTimeout(() => {
        // setPdfUrl(url);
        setPdfUrl(pdf?.data?.pdfBase64);
        setPdfName(realFilename);
        setPdfType(metadataFiles?.type);
        setLoadingPdf(false);
      }, 200);
    }
  };
  useEffect(() => {
    fetchPdfAndSetId();
  }, [currentId]);

  const handleShare = () => {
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
        console.log(selectedFileS3);
        setShowMovetoFolder(true);
        console.log(setXMLConfiguration);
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

  useEffect(() => {
    // Si el `id` cambia, actualiza el estado de `currentId`.
    console.log(id);
    setCurrentId(id);
  }, [id]);
  const [searchTerm, setSearchTerm] = useState("");
  const data = AutomateDataComponent();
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

  const searchInputRef = useRef(null);
  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "k");

  const [typeContentAutomate, setTypeContentAutomate] = useState("");
  const [selectedAutomationData, setSelectedAutomationData] = useState(null);

  const handleShowContentAutomate = (type, automationData) => {
    setTypeContentAutomate(type);
    setSelectedAutomationData(automationData);
  };

  return (
    <div className={styles.ActionsPanel}>
      <div className={styles.buttonActionsContainer}>
        {actions.map((action) => {
          if (action.componente) {
            // return action.componente;

            return action.componente;
          } else if (action.action === 'Descargar') {
            return (
              <a href={pdfUrl && documentoPDF} download="Factura" key={action.text} className={!pdfUrl && styles.linkDisabled}>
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
                disabledValue={action.text !== t("addNote") && !pdfUrl}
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
     
   
      </div>

      <div className={styles.searchContainer}>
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
      </div>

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
              description={card.description}
            />
          ))}

    
    </div>
  );
};

export default ActionsPanel;
