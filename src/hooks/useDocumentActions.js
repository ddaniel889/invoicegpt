import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import {
  deleteObject,
} from "../actions/scaleway";
import { setUserFiles } from "../slices/scalewaySlices";
import { selectDocument } from "../slices/userSlices";

// Función para obtener el documento PDF
const getDocumentoPDF = () => {
  try {
    return require("../views/Dashboard/assets/pdfs/document.pdf");
  } catch (error) {
    console.warn("El archivo document.pdf no existe:", error.message);
    return null;
  }
};

// Hook personalizado para las acciones de documentos
export const useDocumentActions = (setMailModal, setShowMovetoFolder, setShowSelectLocation, setShowNewTagModal) => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [t] = useTranslation("Preview");

  const { currentPath, userFiles } = useSelector((state) => state.scaleway);

  const documentoPDF = getDocumentoPDF();

  // Función para compartir documento
  const handleShare = () => {
    const fileUrl = `${window.location.origin}/view/${id}`;
console.log('compartiendo')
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

  // Función para imprimir documento
  const handlePrint = () => {
    console.log('imprimiendo')
    if (documentoPDF) {
      const printWindow = window.open(documentoPDF, "_blank");
      if (printWindow) {
        printWindow.onload = () => {
          printWindow.print();
        };
      }
    }
  };

  // Función para descargar documento
  const handleDownload = () => {
    if (documentoPDF) {
      const link = document.createElement("a");
      link.href = documentoPDF;
      link.download = "archivo.pdf";
      link.click();
    }
  };

  // Función para copiar documento (duplicar)
  const handleCopy = () => {
    if (setShowSelectLocation) {
      setShowSelectLocation(true);
    }
  };

  // Función para enviar por email
  const handleSendEmail = () => {
    if (setMailModal) {
      setMailModal(true);
    }
  };

  // Función para mover a carpeta
  const handleMoveToFolder = () => {
    if (setShowMovetoFolder) {
      setShowMovetoFolder(true);
    }
  };

  // Función para eliminar documento
  const removeItemLocally = (userFiles, item) => {
    const isFolder = item.Key.endsWith("/");
    const sourceKey = item.Key;

    if (!isFolder) {
      return userFiles.filter((f) => f.Key !== sourceKey);
    } else {
      let folderKey = sourceKey;
      if (!folderKey.endsWith("/")) {
        folderKey += "/";
      }
      return userFiles.filter((f) => !f.Key.startsWith(folderKey));
    }
  };

  const handleDelete = (item) => {
    const oldUserFiles = userFiles;
    const newUserFiles = removeItemLocally(oldUserFiles, item);

    dispatch(setUserFiles(newUserFiles));

    dispatch(deleteObject({ key: item.Key, isFolder: item.Key.endsWith("/") }))
      .unwrap()
      .catch((error) => {
        console.error("Delete failed, reverting local change:", error);
        dispatch(setUserFiles(oldUserFiles));
      });

    if (id === item.ETag?.replace(/^"|"$/g, '')) {
      dispatch(selectDocument(null));
      navigate("/admin/panel");
    }
  };

  // Función para eliminar documento actual
  const handleDeleteCurrent = () => {
    const cleanedId = id?.trim();
    if (!cleanedId) return;

    const matchedFile = userFiles.find(file => {
      const cleanedETag = file.ETag?.replace(/^"|"$/g, '');
      return cleanedETag === cleanedId;
    });

    if (matchedFile) {
      handleDelete(matchedFile);
    } else {
      console.warn('No se encontró el archivo con ETag igual a id:', id);
    }
  };

  // Función para subir archivo (placeholder)
  const handleUpload = () => {
    // Esta función puede ser implementada según las necesidades específicas
    console.log("Upload functionality - to be implemented");
  };

  // Función para seleccionar etiqueta
  const handleSelectTag = () => {
    if (setShowNewTagModal) {
      setShowNewTagModal(true);
    }
  };

  // Función para enviar mensaje (placeholder)
  const handleSendMessage = () => {
    // Esta función puede ser implementada según las necesidades específicas
    console.log("Send message functionality - to be implemented");
  };

  return {
    // Funciones principales
    handleShare,
    handlePrint,
    handleDownload,
    handleCopy,
    handleSendEmail,
    handleMoveToFolder,
    handleDeleteCurrent,
    handleUpload,
    handleSelectTag,
    handleSendMessage,
    
    // Datos
    documentoPDF,
    userFiles,
    currentPath,
    id,
    t
  };
};
