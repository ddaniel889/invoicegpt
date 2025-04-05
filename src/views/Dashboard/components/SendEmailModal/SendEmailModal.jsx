import apiBackend from "@src/apiBackend.js";
import React, { useEffect, useRef, useState } from "react";
import styles from "./SendEmailModal.module.css";
import Toolbar from "../Toolbar/Toolbar";
import pdf from "../../assets/pdfIcon.svg";
import jpg from "../../assets/jpgIcon.svg";
import png from "../../assets/pngIcon.svg";
import txt from "../../assets/txtIcon.svg";
import csv from "../../assets/csvIcon.svg";
import xml from "../../assets/xmlIconNew.svg";
import html from "../../assets/htmlIcon.svg";
import json from "../../assets/jsonIcon.svg";
import adjuntar from "../../assets/share.svg";
import minus from "../../assets/minus.svg";
import closeMenu from "../../assets/closeMenu.svg";
import { ReactComponent as GmailIcon } from "../../assets/gmailwithoutbg.svg";
import { ReactComponent as OutlookIcon } from "../../assets/outlook.svg";
import FolderIcon from "../../assets/folderIcon.svg";
import FileIcon from "../../assets/fileIcon.svg";
import CodeIcon from "../../assets/codeIcon.svg";
import ImageIcon from "../../assets/imageIcon.svg";
import ArrowWhite from "../../assets/ArrowLeftWhite.svg";

import facturaEjemplo from "../../assets/facturaEjemplo.png";
import Button from "../Button/Button";
import HeaderFormsComponent from "../HeadersFormsComponent/HeaderFormsComponent";
import { ReactComponent as DropboxIcon } from "../../assets/dropbox-icon.svg";
import HeaderCard from "../HeaderCard/HeaderCard";
import DeleteButton from "../DeleteButton/DeleteButton";
import MiniWordDocs from "../Automate/Components/TelamatelFormAutomate/MiniWordDocs/MiniWordDocs";
import ModalAddConnectionFTP from "../Automate/Components/FTPFormAutomate/ModalAddConnectionFTP";
import ModalAddConnectionGmail from "../Automate/Components/GmailFormCreateAutomate/ModalAddConnectionGmail";
import { getAuth } from "../../../../actions/automate";
import { useDispatch } from "react-redux";
import { createAsyncThunk } from "@reduxjs/toolkit";
// let documentoPDF;

// try {
//   documentoPDF = require("../../assets/pdfs/document.pdf");
// } catch (error) {
//   console.warn("El archivo document.pdf no existe:", error.message);
//   documentoPDF = null; // Valor por defecto si no existe el archivo
// }

      {/* const [pdfName,setPdfName] = useState(null)
      const [pdfType,setPdfType] = useState(null) */}
const SendEmailModal = ({
  mailModal,
  setMailModal,
  isAnimating,
  setIsAnimating,
  emailSubject = "",
  currentId,
  pdfUrl,
  setSeeBill,
  file,
  setFile,pdfName,pdfType
}) => {
  const [recipient, setRecipient] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [documentoPDF, setDocumentoPDF] = useState(null);
  const dispatch = useDispatch();
  useEffect(() => {
    try {
      const pdfFile = require("../../assets/pdfs/document.pdf");
      setDocumentoPDF(pdfFile);
    } catch (error) {
      console.warn("El archivo document.pdf no existe:", error.message);
      setDocumentoPDF(null);
    }
  }, []);

  const handleDeletePDF = () => {
    setDocumentoPDF(null);
  };
  const files = [
    {
      img: pdf,
      title: "Titulo del archivo",
      size: "557 kb",
    },
    {
      img: jpg,
      title: "Titulo del archivo",
      size: "557 kb",
    },
    {
      img: png,
      title: "Titulo del archivo",
      size: "557 kb",
    },
    {
      img: txt,
      title: "Titulo del archivo",
      size: "557 kb",
    },
    {
      img: csv,
      title: "Titulo del archivo",
      size: "557 kb",
    },
    {
      img: xml,
      title: "Titulo del archivo",
      size: "557 kb",
    },
    {
      img: html,
      title: "Titulo del archivo",
      size: "557 kb",
    },
    {
      img: json,
      title: "Titulo del archivo",
      size: "557 kb",
    },
  ];

  const handleCloseNewClient = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setMailModal(false);
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && mailModal) {
        handleCloseNewClient();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mailModal]);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef(null); // Referencia al input de tipo file

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(URL.createObjectURL(selectedFile)); // Genera una URL para el archivo
      setFileName(selectedFile.name); // Guarda el nombre del archivo
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current.click(); // Dispara el clic en el input file
  };

  const getFileIcon = (fileName) => {
    const extension = fileName.split(".").pop().toLowerCase();

    switch (extension) {
      case "pdf":
        return FileIcon;
      case "jpg":
      case "jpeg":
      case "png":
        return ImageIcon;
      case "txt":
        return FolderIcon;
      case "csv":
        return FolderIcon;
      case "xml":
        return FolderIcon;
      case "html":
      case "css":
      case "js":
      case "jsx":
      case "json":
        return CodeIcon;
      default:
        return null; // Si no hay coincidencia, no muestra icono
    }
  };
  const [configuration, setConfiguration] = useState({
    selectedEmailConnection: "",
  });

  const handleConfigurationChange = (key, value) => {
    setConfiguration((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const [showAddConnection, setShowAddConnection] = useState(false);

  const [authData, setAuthData] = useState([]);

  useEffect(() => {
    const getAuthData = async () => {
      const resp = await dispatch(getAuth("gmail"));
      console.log("resp data form auth", resp);

      if (resp.payload?.length > 0) {
        setAuthData(resp.payload);
      }
    };

    getAuthData();
  }, []);

  const [selectedAuthData, setSelectedAuthData] = useState(null);

  useEffect(() => {
    if (configuration.selectedEmailConnection && Array.isArray(authData)) {
      const foundAuth = authData.find(
        (auth) => auth.email === configuration.selectedEmailConnection
      );
      setSelectedAuthData(foundAuth || null);
      handleConfigurationChange("authData", foundAuth || null);
    }
  }, [configuration.selectedEmailConnection, authData]);

  console.log(pdfUrl);
  console.log(file);
  const sendEmail = createAsyncThunk(
    "user/send-emailUser",
    async (formData, { rejectWithValue }) => {
      console.log("Enviando correo con FormData...");

      try {
        // Realizar la petición con FormData, asegurando que los datos sean correctamente enviados
        const res = await apiBackend.post("/user/send-emailUser", formData, {
          headers: {
            "Content-Type": "multipart/form-data", // Especificamos que estamos enviando un FormData
          },
        });

        return res.data;
      } catch (error) {
        console.error(
          "Error enviando correo:",
          error.response?.data || error.message
        );
        return rejectWithValue(
          error.response?.data || "Error al enviar el correo"
        );
      }
    }
  );

  const handleSendEmail = async () => {
    if (
      !configuration.selectedEmailConnection ||
      !configuration.authData.email
    ) {
      console.error("Faltan datos para enviar el correo");
      return;
    }

    // Crear un objeto FormData para enviar datos y el archivo
    const formData = new FormData();
    formData.append("senderEmail", configuration.authData.email);
    formData.append("appPassword", configuration.authData.appPassword);
    formData.append("recipientEmail", configuration.recipient);
    formData.append("subject", configuration.subject);
    formData.append("htmlContent", configuration.gmailBody);

    if (file) {
      let fileData = file;
      const response = await fetch(file);

      // Obtener el blob de la respuesta
      const blob = await response.blob();

      // Intentar obtener el tipo del blob, si no, establecer uno por defecto
      const mimeType = blob.type || "application/octet-stream"; // Valor por defecto

      // Crear el archivo con el nombre y tipo correctos
      fileData = new File([blob], "archivo", { type: mimeType });

      // Agregar al FormData
      formData.append("file", fileData);
      console.log("archivo", fileData);
    } else if (pdfUrl) {
      console.log("pdf");
      // Si `file` no tiene valor, y existe `pdfUrl`, descargamos y agregamos el archivo del PDF
      const response = await fetch(pdfUrl);
      const blob = await response.blob();
      const fileData = new File([blob], "documento.pdf", {
        type: "application/pdf",
      });
      formData.append("file", fileData);
    }

    // Enviar los datos al backend
    try {
      console.log("hola");
      const res = await dispatch(sendEmail(formData)).unwrap();
      console.log("Correo enviado con éxito:", res);
    } catch (error) {
      console.error("Error al enviar el correo:", error);
    }
  };

  return (
    <>
      <div className={styles.bg} onClick={handleCloseNewClient}></div>

      <div
        className={`${styles.sendEmailModal} ${isAnimating ? styles.scaleDown : styles.scaleUp}`}
      >
        <HeaderCard
          title={"Send Email"}
          setState={handleCloseNewClient}
          headerStyle={{
            position: "sticky",
            top: "0",
            // background: "white",
            zIndex: "999",
          }}
        >
          <Button action={handleCloseNewClient} type="white">
            Cancelar
          </Button>
          <Button action={handleSendEmail}>Enviar</Button>
          {/* <Button>Aceptar</Button> */}
        </HeaderCard>

        <div className={styles.sendEmailContent}>
          <HeaderFormsComponent
            selectedEmailConnection={configuration?.selectedEmailConnection}
            setSelectedEmailConnection={(value) =>
              handleConfigurationChange("selectedEmailConnection", value)
            }
            emailConnections={(authData || []).map(
              (connection) => connection.email
            )}
            // emailConnections={(configuration?.emailConnectionData || []).map(
            //   (connection) => connection.email
            // )}
            action={() => setShowAddConnection(true)}
            // icon={type === "Outlook" ? <OutlookIcon /> : <GmailIcon />}
            icon={false ? <OutlookIcon /> : <GmailIcon />}
          />
          {showAddConnection && (
            <ModalAddConnectionGmail
              close={() => setShowAddConnection(false)}
              // addConnection={addConnection}
            />
          )}
          <div className={styles.infOptions}>
            <input
              type="text"
              placeholder="Para: [email], ..."
              value={configuration.recipient}
              onChange={(e) =>
                handleConfigurationChange("recipient", e.target.value)
              }
            />
            <input
              type="text"
              placeholder="Asunto: [document_title]"
              value={configuration.subject}
              onChange={(e) =>
                handleConfigurationChange("subject", e.target.value)
              }
            />
            {/* <textarea
        placeholder="Cuerpo"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      /> */}
            <MiniWordDocs
              configuration={configuration}
              handleConfigurationChange={handleConfigurationChange}
              // message={forToMessage.message}
              // setMessage={setForToMessage}
            />
            {/* <Toolbar /> */}
          </div>
        </div>
        <div className={styles.addFileEmail}>
          <div className={styles.attach}>
            <img src={adjuntar} />
          </div>
          <div className={styles.file}>
            <div className={styles.addFileRow}>
              <div style={{ color: "#1F184B" }}>Añadir Adjunto</div>
              <Button type="white" action={handleButtonClick}>
                Seleccionar Documento
              </Button>
            </div>
            <div>
              <div className={styles.fileIcon}>
                  <img
                    src={getFileIcon(fileName ||pdfName)}
                    alt="Icon"
                    className={styles.icon}
                  />
                <p className={styles.titleFile}>{fileName || pdfName}</p>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }} // Ocultamos el input
                onChange={handleFileChange}
              />
              {currentId && (
                <div className={styles.seeBillContainer}>
                  <embed
                    src={`${file || pdfUrl}#toolbar=0`}
                    type="application/pdf"
                    height="300px"
                    width={"100%"}
                  />
                  <div
                    className={styles.seeBillContent}
                    onClick={() => {
                      setMailModal(false);
                      setSeeBill(true);
                    }}
                  >
                    Vizualizar Preview
                  </div>
                </div>
              )}
            </div>
            {/* {documentoPDF && (
              <>
                <div className={styles.addFileRow}>
                  <div className={styles.fileIcon}>
                    <FolderIcon className={styles.icon} />
                    <FileIcon className={styles.icon} />
                    <CodeIcon className={styles.icon} />
                    <ImageIcon className={styles.icon} />
                    <p className={styles.titleFile}>Titulo del archivo</p>
                  </div>
                  <span className={styles.weight}>
                    557 KB
                    <DeleteButton action={handleDeletePDF} />
                  </span>
                </div>
                <div>
                  <embed
                    src={`${documentoPDF}#zoom=35`}
                    type=""
                    height={"400px"}
                  />
                </div>
              </>
            )} */}
          </div>
        </div>
      </div>
    </>
  );
};

export default SendEmailModal;
