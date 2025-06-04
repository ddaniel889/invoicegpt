import React, { useState, useRef, useEffect, useMemo } from "react";
import styles from "./FileExplorer.module.css";
import folderIcon from "../../assets/folderClosed.svg";
import imageIcon from "../../assets/S3/imageIcon.svg";
import codeIcon from "../../assets/S3/codeIcon.svg";
import fileIcon from "../../assets/S3/fileIcon.svg";
import { ReactComponent as DownloadIcon } from "../../assets/downloadIconGray.svg";
import horizontalDots from "../../assets/S3/horizontalDots.svg";
import filterIcon from "../../assets/S3/filterIconBars.svg";
import filterIconGreen from "../../assets/filtersIconBarGreen.svg";
import Image from "../../assets/image-icon.svg";
import { MutatingDots } from "react-loader-spinner";
import pdfIcon from "../../assets/PdfCircle.svg";
import xmlIcon from "../../assets/XmlsCircle.svg";
import htmlIcon from "../../assets/htmlIcon.svg";
import jsonIcon from "../../assets/jsonIcon.svg";
import pngIcon from "../../assets/pngIcon.svg";
import { ReactComponent as HouseIcon } from "../../assets/HouseIcon.svg";
import { ReactComponent as ArrowRightText } from "../../assets/arrowRightText.svg";
import pdfIcon2 from "../../assets/pdfIcon2.svg";
import imageIcon2 from "../../assets/imageIcon2.svg";
import menuIcon from "../../assets/menuIconBlack.svg"; // Ícono de menú
import ImageEmpty from "../../assets/ImageEmpty.svg";
import { FaRegFilePdf } from "react-icons/fa";
import { TbFileTypeXml, TbFileTypeHtml } from "react-icons/tb";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  setCurrentPath,
  setUserFiles,
} from "../../../../slices/scalewaySlices";
import l from "../../assets/lIcon.svg";
import cmd from "../../assets/cmd.svg";
import {
  createFolder,
  deleteObject,
  duplicateFolderFiles,
  getUserFiles,
  moveObject,
  updateNameFileS3,
  updateNameFolderS3,
  updateObjectNameInS3,
  uploadFiles,
} from "../../../../actions/scaleway";
import SelectLocation from "../SelectLocation/SelectLocation";
import { FileOptionsPopup, FolderOptionsPopup } from "./FileOptionsPopup";

import FilesFilterModal from "../FilesFilterModal/FilesFilterModal";
import SearchIconWithIcon from "../SearchIconWithIcon/SearchIconWithIcon";
import SelectCurrencyPopup from "../SelectCurrencyPopup/SelectCurrencyPopup";
import useFocusShortcut from "../../../../utils/useFocusShortcut";
import GetPlusButton from "../GetPlusButton/GetPlusButton";
import useSwipe from "../../../../utils/useSwipe";
import { deletePDF, handleFileUpload } from "../../../../utils/pdfUtils";
import { useTranslation } from "react-i18next";
// import { goAutomate } from "../../../../actions/automate";
import { selectDocument } from "../../../../slices/userSlices";
import TruncatedText from "./TruncatedText/TruncatedText";
export default function FileExplorer({
  isOpen,
  setIsOpen,
  toggleMenu,
  setMobileSelectedDocument,
  mobileSelectedDocument,
  pagePath,
  setSwiped,
  swiped,
  setSelectedPdf,
  leftWidth,
  setSelectedFileS3,
  setFileNameS3,
}) {
  const { t } = useTranslation("PanelTemplate");
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const { currentPath, userFiles, getFilesLoading, uploadingFilesLoading } =
    useSelector((state) => state.scaleway);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activePopup, setActivePopup] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [userFilters, setUserFilters] = useState(null);
  const optionsButtonRefs = useRef([]);
  const fileExplorerRef = useRef(null);
  const breadCrumbsRef = useRef(null);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [symbolSelected, setSymbolSelected] = useState("$");
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const [iconSkeleton, setIconSkeleton] = useState(false);
  const handleMouseDown = (e) => {
    const element = breadCrumbsRef.current;
    element.isDragging = true;
    element.startX = e.pageX - element.offsetLeft;
    element.scrollLeft = element.scrollLeft;
  };
  // console.log("userFilesuserFilesuserFilesuserFiles", userFiles);
  const { path } = useParams();
  const [tempPath, setTempPath] = useState("");
  const [truncateActive, setTruncateActive] = useState(false);
   const [selectedLocationNew, setSelectedLocationNew] = useState(
      user?.id + "/"
    );
  const [isLoading, setIsLoading] = useState(false);
  const [existCreateFolder, setExistCreateFolder] = useState(false);
  const truncate = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 2) + '..'; // Solo dos puntos
};

  useEffect(() => {
    if (currentPath) {
      const encodedPath = encodeURIComponent(currentPath);
      const trimmed = encodedPath.split("%2F").slice(1).join("%2F");

      if (trimmed && path !== trimmed) {
        navigate(`/admin/panel/path/${trimmed}`, { replace: true });
      }
    }
  }, [currentPath]);

  useEffect(() => {
    if (path) {
      console.log(
        `🔍 Path encontrado en la URL al cargar:${user.id}/${decodeURIComponent(path)}`
      );
      setTempPath(`${user.id}/${decodeURIComponent(path)}`);
      dispatch(setCurrentPath(`${user.id}/${decodeURIComponent(path)}`));
    }
  }, [dispatch, path]);

  useEffect(() => {
    dispatch(setCurrentPath(tempPath));
  }, [tempPath]);

  const handleMouseMove = (e) => {
    const element = breadCrumbsRef.current;
    if (!element.isDragging) return;
    const x = e.pageX - element.offsetLeft;
    const walk = (x - element.startX) * 0.05;
    element.scrollLeft = element.scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    const element = breadCrumbsRef.current;
    element.isDragging = false;
  };

  // ============================================ DRAG / DROP =========================================================
  const [draggedItem, setDraggedItem] = useState(null);
  const [dropTarget, setDropTarget] = useState(null);

  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e, item) => {
    e.preventDefault();
    setDropTarget(item);
  };

  function moveSingleFileLocally(userFiles, sourceKey, destinationKey) {
    const fileName = sourceKey.split("/").pop();
    const newKey = `${destinationKey}${fileName}`;

    const updated = userFiles.map((item) => {
      if (item.Key === sourceKey) {
        return { ...item, Key: newKey };
      }
      return item;
    });
    return updated;
  }

  function moveFolderLocally(userFiles, sourceKey, destinationKey) {
    if (!sourceKey.endsWith("/")) {
      sourceKey += "/";
    }
    if (!destinationKey.endsWith("/")) {
      destinationKey += "/";
    }

    const folderSegments = sourceKey.split("/").filter(Boolean);
    const folderName = folderSegments[folderSegments.length - 1];
    const targetFolderKey = `${destinationKey}${folderName}/`;

    const updated = userFiles.map((item) => {
      if (item.Key.startsWith(sourceKey)) {
        if (item.Key === sourceKey) {
          return { ...item, Key: targetFolderKey };
        }

        const relativePath = item.Key.slice(sourceKey.length);
        const newKey = `${targetFolderKey}${relativePath}`;
        return { ...item, Key: newKey };
      }
      return item;
    });

    const final = updated.filter((item) => item.Key !== sourceKey);

    return final;
  }

  const dispatchLocalMove = (sourceKey, destinationKey, isFolder) => {
    let updatedFiles;

    if (!isFolder) {
      updatedFiles = moveSingleFileLocally(
        userFiles,
        sourceKey,
        destinationKey
      );
    } else {
      updatedFiles = moveFolderLocally(userFiles, sourceKey, destinationKey);
    }

    dispatch(setUserFiles(updatedFiles));
  };

  const handleDrop = (e, targetItem) => {
    if (e?.preventDefault) {
      e.preventDefault();
    }
    if (!targetItem.Key.endsWith("/")) {
      // console.log("Dropped on a file, no action taken.");
      setDraggedItem(null);
      setDropTarget(null);
      return;
    }

    const destinationKey = targetItem.Key;
    const sourceKey = draggedItem.Key;
    const isFolder = sourceKey.endsWith("/");

    // console.log("Dropping item onto folder:", destinationKey);
    // console.log("Moving", isFolder ? "folder" : "file", draggedItem);

    dispatchLocalMove(sourceKey, destinationKey, isFolder);

    dispatch(
      moveObject({
        sourceKey,
        destinationKey,
        isFolder,
      })
    );

    setDraggedItem(null);
    setDropTarget(null);
  };

  const handleDragEnd = (e) => {
    setDraggedItem(null);
    setDropTarget(null);
  };

  // ==================================================================================================================
const [popupPosition, setPopupPosition] = useState(null);

  const handleOptionsClick = (index, event) => {
    // console.log("index", index);
    // event.stopPropagation();
    // if (activePopup !== index) {
    //   setActivePopup(index);
    //   return;
    // }
    // setActivePopup(null);

      event.stopPropagation();

  if (activePopup !== index) {
    const ref = optionsButtonRefs.current[index];
    if (!ref) return;

    const rect = ref.getBoundingClientRect();
    setPopupPosition({
      top: rect.top + rect.height,
      left: rect.left,
    });
    setActivePopup(index);
  } else {
    setActivePopup(null);
    setPopupPosition(null);
  }
  };

  useEffect(() => {
    if (user && !currentPath) {
      dispatch(setCurrentPath(user.id + "/"));
    }
  }, [user]);

  const getFileIcon = (key) => {
    if (key.endsWith("/")) {
      return folderIcon;
    }

    const extension = key.split(".").pop().toLowerCase();

    if (["svg", "gif"].includes(extension)) {
      return imageIcon2;
    }

    if (["jpg", "jpeg", "JPG", "JPEG"].includes(extension)) {
      return imageIcon2;
    }

    if (["js", "css", "java"].includes(extension)) {
      return codeIcon;
    }

    if (["pdf", "PDF"].includes(extension)) {
      return pdfIcon2;
    }

    if (["xml", "XML"].includes(extension)) {
      return codeIcon;
    }

    if (["html", "HTML"].includes(extension)) {
      return codeIcon;
    }

    if (["json", "JSON"].includes(extension)) {
      return codeIcon;
    }

    if (["png", "PNG"].includes(extension)) {
      return imageIcon2;
    }

    return fileIcon;
  };

  const renderBreadcrumbs = () => {
    if (!currentPath) return null;

    const pathSegments = currentPath.split("/").filter(Boolean);

    if (pathSegments.length && pathSegments[0] === user.id) {
      pathSegments.shift();
    }

    const breadcrumbs = [
      <span key="inicio" className={styles.breadcrumb}>
        {pathSegments.length > 0 && (
          <span className={styles.breadcrumbSeparator}>
            <ArrowRightText />{" "}
          </span>
        )}
      </span>,
    ];

    pathSegments.forEach((segment, index) => {
      const partialSegments = pathSegments.slice(0, index + 1);
      const partialPath = `${user.id}/${partialSegments.join("/")}/`;

      breadcrumbs.push(
        <span key={partialPath} className={styles.breadcrumb}>
          <div
            onClick={() => handleBreadcrumbClick(partialPath)}
            className={`${index == pathSegments.length - 1 && styles.finalBreadcrumbButton} ${styles.breadcrumbButton}`}
          >
            {segment}
          </div>
          {index < pathSegments.length - 1 && (
            <span className={styles.breadcrumbSeparator}>
              {" "}
              <ArrowRightText />{" "}
            </span>
          )}
        </span>
      );
    });

    return (
      <div
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseUpOrLeave}
        onMouseUp={handleMouseUpOrLeave}
        ref={breadCrumbsRef}
        className={styles.breadcrumbs}
      >
        {breadcrumbs}
      </div>
    );
  };

  const handleBreadcrumbClick = (path) => {
    // console.log("clicking on breadcrumb", path);
    dispatch(setCurrentPath(path));
  };

  // useEffect(() => {
  //   console.log("userFiles CHANGED", userFiles);
  // }, [userFiles]);
  const filteredFiles = useMemo(() => {
    if (!userFiles) return [];

    if (!userFilters) {
      const lowerSearchTerm = searchTerm.trim().toLowerCase();
      const result = userFiles.filter((item) => {
        const isFolder = item.Key.endsWith("/");
        const fileName = isFolder
          ? item.Key.split("/").slice(-2, -1)[0]
          : item.Key.split("/").pop();

        const normalizedCurrentPath = currentPath?.replace(/\/$/, "");
        const normalizedItemPath = item?.Key?.replace(/\/$/, "");

        const currentSegments = normalizedCurrentPath?.split("/");
        const itemSegments = normalizedItemPath?.split("/");

        const isChildOfCurrent =
          itemSegments?.slice(0, currentSegments?.length).join("/") ===
          currentSegments?.join("/");

        const isOneLevelDeeper =
          itemSegments?.length === currentSegments?.length + 1;

        const isNotSameAsCurrent = normalizedItemPath !== normalizedCurrentPath;

        const nameMatches =
          !lowerSearchTerm || fileName?.toLowerCase().includes(lowerSearchTerm);

        return (
          isChildOfCurrent &&
          isOneLevelDeeper &&
          isNotSameAsCurrent &&
          nameMatches
        );
      });

      //  Ordenar carpetas primero
      result.sort((a, b) => {
        const isFolderA = a.Key.endsWith("/");
        const isFolderB = b.Key.endsWith("/");
        if (isFolderA && !isFolderB) return -1; //  (Carpeta antes que archivo)
        if (!isFolderA && isFolderB) return 1; //  (Archivo después de carpeta)
        return 0; // (Sin cambio si ambos son iguales)
      });

      return result;
    }

    const {
      keyWord = "",
      selectedCategory,
      allFiles = false,
      selectedTypes = [],
      selectedTags = [],
      selectedOption = {}
    } = userFilters;


    const lowerKeyWord = keyWord.toLowerCase().trim();
    const lowerSearchTerm = searchTerm.trim().toLowerCase();

    let filesWithNames = userFiles.map(item => {
      const isFolder = item.Key.endsWith("/");
      const fileName = isFolder
        ? item.Key.split("/").slice(-2, -1)[0]
        : item.Key.split("/").pop().split("_").slice(1).join("_");
      return { ...item, fileName: fileName }
    })

    let baseFiltered = filesWithNames.filter((item) => {
      const isFolder = item.Key.endsWith("/");
      const fileName = isFolder
        ? item.Key.split("/").slice(-2, -1)[0]
        : item.Key.split("/").pop();

      if (!lowerSearchTerm) {
        return true;
      } else {
        return fileName.toLowerCase().includes(lowerSearchTerm);
      }
    });

    const finalFiltered = baseFiltered.filter((item) => {
      const isFolder = item.Key.endsWith("/");
      const fileName = isFolder
        ? item.Key.split("/").slice(-2, -1)[0]
        : item.Key.split("/").pop();



      if (lowerKeyWord) {
        if (!fileName.toLowerCase().includes(lowerKeyWord)) {
          return false;
        }
      }

      // (B) Tag filtering — e.g., if item.tags is an array
      if (selectedTags.length > 0) {
        const hasAtLeastOneTag = selectedTags.some((tag) =>
          fileName.toLowerCase().includes(tag.toLowerCase())
        );
        if (!hasAtLeastOneTag) {
          return false;
        }
      }

      // (C) If allFiles is true, skip category & type checks
      if (allFiles) {
        return true;
      }

      // (D) Category-based logic
      if (selectedCategory === "Imagenes") {
        const extension = fileName.split(".").pop()?.toLowerCase() || "";
        const imageExtensions = ["png", "jpg", "jpeg", "svg", "gif"];
        if (!imageExtensions.includes(extension)) {
          return false;
        }
      } else if (selectedCategory === "Documentos") {
        const extension = fileName.split(".").pop()?.toLowerCase() || "";
        const docExtensions = ["pdf", "doc", "docx", "xlsx"];
        if (!docExtensions.includes(extension)) {
          return false;
        }
      }
      // ... other categories if needed

      // (E) File type check (e.g. "PNG", "JPEG")
      if (selectedTypes.length > 0) {
        const extension = fileName.split(".").pop()?.toLowerCase();
        const extensionMap = {
          PDF: ["pdf"],
          DOC: ["doc", "docx"],
          XLS: ["xlsx"],
          JPEG: ["jpeg", "jpg"],
          PNG: ["png"],
          SVG: ["svg"],
          GIF: ["gif"],
        };
        let matchesType = false;
        for (const t of selectedTypes) {
          const exts = extensionMap[t] || [];
          if (exts.includes(extension)) {
            matchesType = true;
            break;
          }
        }
        if (!matchesType) {
          return false;
        }
      }

      return true;
    });

    //  Ordenar carpetas primero
    finalFiltered.sort((a, b) => {
      const isFolderA = a.Key.endsWith("/");
      const isFolderB = b.Key.endsWith("/");
      if (isFolderA && !isFolderB) return -1; //  (Carpeta antes que archivo)
      if (!isFolderA && isFolderB) return 1; //  (Archivo después de carpeta)
      return 0; //  (Sin cambio si ambos son iguales)
    });

    if (selectedOption["Orden Alfabético"]) {
      finalFiltered.sort((a, b) => {
        const isFolderA = a.fileName;
        const isFolderB = b.fileName;
        return selectedOption["Orden Alfabético"] === "A-Z"
          ? isFolderA.localeCompare(isFolderB)
          : isFolderB.localeCompare(isFolderA);
      });
    }
    let definitiveFiltered
    if (selectedOption.date) {
      if (selectedOption.date) {
        const now = new Date();
        let limitDate = new Date();

        switch (selectedOption.date) {
          case "1month":
            limitDate.setMonth(now.getMonth() - 1);
            // limitDate.setDate(now.getDate() - 7);
            break;
          case "3month":
            limitDate.setMonth(now.getMonth() - 3);
            break;
          case "6month":
            limitDate.setMonth(now.getMonth() - 6);
            break;
          case "1year":
            limitDate.setFullYear(now.getFullYear() - 1);
            break;
          default:
            limitDate = null;
        }

        if (limitDate) {
          definitiveFiltered = finalFiltered.filter(item => {
            console.log(item.LastModified > limitDate.toISOString())
            return item.LastModified > limitDate.toISOString()
          })
        }
      }
    }

    if (selectedOption.date) return definitiveFiltered;
    else return finalFiltered;
  }, [userFiles, currentPath, searchTerm, userFilters]);
  const handleDropFiles = async (event) => {
    console.log("ejecutando handleDropFiles");
    event.preventDefault();
    if (!draggedItem) {
      const files = Array.from(event.dataTransfer.files);
      const uploadResponse = await dispatch(
        uploadFiles({ files, currentPath })
      );
      console.log("Respuesta de uploadFiles:", uploadResponse);
      const ETag = uploadResponse.payload[0].ETag;

      console.log("ETag: ", ETag);
      const pdfFiles = files.filter((file) => file.type === "application/pdf");

      if (pdfFiles.length > 0) {
        try {
          for (const file of pdfFiles) {
            await handleFileUpload(file, ETag);
          }
        } catch (error) {
          console.error("Error al subir archivo(s):", error);
        }
      } else {
        console.warn("No se ha soltado un archivo PDF");
      }
    }
  };

  const [dragingOverContainer, setDragingOverContainer] = useState(false);
  const handleContainerDragOver = (event) => {
    event.preventDefault();
    setDragingOverContainer(true);
  };

  const handleDownload = (item) => {
    const location = `https://s3.fr-par.scw.cloud/factura-gpt/${item.Key}`;
    const link = document.createElement("a");
    link.href = location;
    link.target = "_blank";
    link.download = item.Key.split("/").pop();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDelete = (item) => {
    console.log("Deleting item:", item);

    const oldUserFiles = userFiles;
    const newUserFiles = removeItemLocally(oldUserFiles, item);

    dispatch(setUserFiles(newUserFiles));

    dispatch(deleteObject({ key: item.Key, isFolder: item.Key.endsWith("/") }))
      .unwrap()
      .catch((error) => {
        console.error("Delete failed, reverting local change:", error);
        dispatch(setUserFiles(oldUserFiles));
      });
  };
  const handleDuplicateFolder = async (e, item) => {
    const coincidencias = userFiles.filter(
      (file) => file.Key.includes(item.Key) && file.Key !== item.Key
    );

    const cleanItemKey = (key) => {
      const index = key.indexOf("/");
      if (index === -1) return key; // No hay "/", devolvemos el key original

      let cleaned = key.substring(index + 1); // Retornamos todo después del primer "/"

      if (cleaned.endsWith("/")) {
        cleaned = cleaned.slice(0, -1); // Eliminamos el "/" final si existe
      }

      return cleaned;
    };

    const cleanFileName = (key) => {
      const filename = key.split("/").pop(); // Tomamos solo la parte final

      // Buscamos el primer "_" después de FILE-uuid_
      const index = filename.indexOf("_", filename.indexOf("-") + 1);

      if (index === -1) return filename; // Si no hay guión bajo, devolvemos el filename completo

      const cleanName = filename.substring(index + 1); // Tomamos todo después del primer "_"
      return cleanName;
    };
    const cleaned = cleanItemKey(item.Key);
    const archivosLimpios = coincidencias.map((file) =>
      cleanFileName(file.Key)
    );

    // Aquí despachas tu acción para duplicar
    const res = await dispatch(
      duplicateFolderFiles({
        userId: user?.id,
        sourceFolder: cleaned,
        destinationFolder: cleaned,
      })
    );

    // dispatch(setUserFiles(res.payload));
    console.log("resssss:", res);
  };
  function removeItemLocally(userFiles, item) {
    console.log("userFiles, item", userFiles, item);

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
  }

  const handleShare = (item) => {
    console.log(item.ETag);
    const fileUrl = `https://facturagpt.com/admin/panel/${encodeURIComponent(item.ETag)}`;

    console.log(fileUrl);
    if (navigator.share) {
      navigator
        .share({
          title: t("checkoutThisFile"),
          text: t("haveLookThisFile"),
          url: fileUrl,
        })
        .catch((err) => {
          console.error("Error sharing:", err);
        });
    } else {
      navigator.clipboard.writeText(fileUrl).then(
        () => {
          alert(t("linkCopied"));
        },
        (err) => {
          console.error("Failed to copy link:", err);
        }
      );
    }
  };
  const handleApplyFilters = (filters) => {
    console.log("Applying filters:", filters);
    setUserFilters(filters);
    // console.log(userFilters);
    // console.log(!!userFilters && Object.keys(userFilters).length > 0);
    // console.log(userFilters.keyWord !== "");
  };

  // ---------------------------------------------------

  const searchInputRef = useRef(null);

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

  const isMobile = windowWidth <= 768; // Usar el ancho de la ventana actualizado
  // Manejador para ocultar el menú

  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "/");

  // useEffect(() => {
  //   console.log(userFilters);
  // }, [userFilters]);
  const hasActiveFilters =
    userFilters &&
    (userFilters.keyWord !== "" ||
      userFilters.maxValue !== "" ||
      userFilters.minValue !== "" ||
      userFilters.selectedCategory !== "" ||
      userFilters.selectedCurrency !== "" ||
      (userFilters.selectedTags && userFilters.selectedTags.length > 0) ||
      (userFilters.selectedTypes && userFilters.selectedTypes.length > 0));

  // useSwipe(setSwiped);

  const [renameFolder, setRenameFolder] = useState("");
  const [tempFileNames, setTempFileNames] = useState({});
  const { id } = useParams();
  // Ref que guarda referencias para cada input, usando item.Key como clave
  const inputRefs = useRef({});

  useEffect(() => {
    // Hacemos focus solo si hay una ref para la carpeta activa
    if (renameFolder && inputRefs.current[renameFolder]) {
      inputRefs.current[renameFolder].focus();
    }
  }, [renameFolder]);

  const iconToUserFiles = (key) => {
    // if (key.includes(".pdf") || key.includes(".PDF")) {
    //   return (
    //     <div style={{ width: "24px" }}>
    //       <FaRegFilePdf style={{ width: "100%" }} />
    //     </div>
    //   );
    // } else if (key.includes(".xml") || key.includes(".XML")) {
    //   return (
    //     <div style={{ width: "16px" }}>
    //       <TbFileTypeXml style={{ width: "100%" }} />
    //     </div>
    //   );
    // } else if (key.includes(".html") || key.includes(".HTML")) {
    //   return (
    //     <div style={{ width: "16px" }}>
    //       <TbFileTypeHtml style={{ width: "100%" }} />
    //     </div>
    //   );
    // } else {

    //     console.log("key", key);
    //     return (
    //       <img
    //         src={getFileIcon(key)}
    //         alt="file-icon"
    //         className={styles.iconImages}
    //         style={{
    //           width: key.toLowerCase().includes(".pdf")
    //             ? "18px"
    //             : key.toLowerCase().includes(".png") ||
    //                 key.toLowerCase().includes(".jpg") ||
    //                 key.toLowerCase().includes(".jpeg") ||
    //                 key.toLowerCase().includes(".gif") ||
    //                 key.toLowerCase().includes(".svg") || 
    //                 key.toLowerCase().includes(".json") ||
    //                 key.toLowerCase().includes(".xml") ||
    //                 key.toLowerCase().includes(".html")
    //               ? "16px"
    //               : "",
    //           height: key.toLowerCase().includes(".pdf")
    //             ? "18px"
    //             : key.toLowerCase().includes(".png") ||
    //                 key.toLowerCase().includes(".jpg") ||
    //                 key.toLowerCase().includes(".jpeg") ||
    //                 key.toLowerCase().includes(".gif") ||
    //                 key.toLowerCase().includes(".svg") ||
    //                 key.toLowerCase().includes(".json") ||
    //                 key.toLowerCase().includes(".xml") ||
    //                 key.toLowerCase().includes(".html")
    //               ? "16px"
    //               : "",
    //         }}
    //       />
    //     );
    return (<>
      <div
        style={iconSkeleton ? { opacity: "0" } : { opacity: "1" }}
        className={styles.loadingImage}
      />
      <img src={getFileIcon(key)} alt="file-icon" onLoad={() => setIconSkeleton(true)} className={styles.iconImages} />
    </>)
    // }
  };


  // const [fileNameS3, setFileNameS3] = useState("");

  return (
    <>
      <div
        style={{
          maxWidth: `${leftWidth}px`,
          display: isOpen ? "block" : "none",
        }}
        className={`
          ${styles.container} 
          ${styles.asideBar} 
          ${isMobile ? styles.mobileMenu : ""} 
          ${swiped ? "" : styles.offAsideBar}
          `}
        ref={fileExplorerRef}
        onDrop={handleDropFiles}
        onDragOver={handleContainerDragOver}
        onDragLeave={() => setDragingOverContainer(false)}
      >
        <div className={styles.searchContainer}>
          <SearchIconWithIcon
            ref={searchInputRef}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            iconRight={
              userFilters &&
                Object.keys(userFilters).length > 0 &&
                hasActiveFilters
                ? filterIconGreen
                : filterIcon
            }
            classNameIconRight={styles.searchContainerL}
            onClickIconRight={() => setIsFilterOpen(true)}
          >
            {userFilters &&
              Object.keys(userFilters).length > 0 &&
              hasActiveFilters ? (
              <img
                src={l}
                alt="filterIcon"
                className={styles.searchContainerIcon}
              />
            ) : (
              <img
                src={l}
                alt="filterIcon"
                className={styles.searchContainerIcon}
              />
            )}
          </SearchIconWithIcon>
        </div>
        <div className={styles.filesContainer}>
          <div className={styles.fileListt}>
            {getFilesLoading ? (
              <div className={styles.loaderContainer}>
                <MutatingDots
                  visible={true}
                  height="100"
                  width="100"
                  color="#000"
                  secondaryColor="#3f3f3f"
                  radius="10"
                  ariaLabel="mutating-dots-loading"
                />
              </div>
            ) : (
              (filteredFiles.length === 0 &&
                (hasActiveFilters || searchTerm !== "") && (
                  <div className={styles.noFilesContainerMessage}>
                    <h4>{t("noResultsFound")}</h4>
                    <h4>{t("toAddDocumentDragHere")}</h4>
                  </div>
                )) ||
              (filteredFiles.length === 0 && (
                <div onClick={() => setShowLocationModal(true)}
                  style={{ background: dragingOverContainer && "#ECECF1" }}
                  className={styles.noFilesContainer}
                >
                  <h3>{t("dragYourFilesHereToUpload")}</h3>
                  <DownloadIcon />
                </div>
                
              )) ||
              filteredFiles?.map((item, index) => {
                const isFolder = item.Key.endsWith("/");
                let fileName = isFolder
                  ? item.Key.split("/").slice(-2, -1)[0]
                  : item.Key.split("/").pop();
                // console.log("item.key", fileName);
                const filePrefix = /^FILE-([^_]+)/;
                const match = fileName.match(filePrefix);
                const uuid = match ? match[1] : null;
                if (id === uuid) {
                  setSelectedFileS3(item);
                }

                // Quitar el "FILE-[uuid]" del nombre
                // fileName = fileName.replace(/^FILE-[^_]+/, "");
                fileName = fileName.replace(/^FILE-[^_]+_/, "");
                const tempFileName = tempFileNames[item.Key] || fileName; // Si no existe, usamos el nombre original
                return (
                  <div
                    // onClick={() => {
                    //   if (isFolder) {
                    //     console.log("setting current path to", item.Key);
                    //     dispatch(setCurrentPath(item.Key));
                    //   }

                    //   if (isFolder) {
                    //     navigate("/admin/panel");
                    //   } else if (uuid) {
                    //     console.log("item.Key", item);
                    //     navigate("/admin/panel/" + uuid);
                    //   } else {
                    //     console.log("item.Key", item);
                    //     navigate("/admin/panel/" + item.ETag);
                    //   }
                    // }}
                    key={index}
                    draggable
                    onDragStart={(e) => handleDragStart(e, item)}
                    onDragOver={(e) => handleDragOver(e, item)}
                    onDrop={(e) => {
                      console.log("triggering drop", item);
                      handleDrop(e, item);
                    }}
                    onDragEnd={handleDragEnd}
                    className={styles.fileItem}
                  >
                    <div onMouseEnter={() => setTruncateActive(index)}
                             onMouseLeave={() => setTruncateActive(false)}
                      className={styles.itemInner}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isFolder) {
                          dispatch(setCurrentPath(item.Key));
                        }

                        if (isFolder) {
                          // navigate("/admin/panel");
                        } else if (uuid) {
                          if (typeof setSelectedFileS3 === "function") {
                            setSelectedFileS3(item);
                          }
                          setFileNameS3(item.Key.split("/").pop());
                          console.log("este es el item a seleccionar", item);
                          dispatch(selectDocument({ item }));
                          navigate("/admin/panel/" + uuid);
                        } else {
                          navigate(
                            "/admin/panel/" + item.ETag.replace(/"/g, "")
                          );

                          setSelectedFileS3(item);
                          dispatch(selectDocument({ item }));
                          setFileNameS3(item.Key.split("/").pop());
                          console.log("este es el item a seleccionar", item);
                        }
                      }}
                    >
                      {iconToUserFiles(item.Key)}
                      {renameFolder == item.Key ? (
                        <input
                          ref={(el) => {
                            if (el) inputRefs.current[item.Key] = el;
                          }}
                          value={tempFileNames[item.Key]} // Usamos el nombre temporal
                          onChange={(e) => {
                            setTempFileNames((prev) => ({
                              ...prev,
                              [item.Key]: e.target.value, // Actualizamos solo el nombre del archivo correspondiente
                            }));
                          }}
                          onKeyDown={async (e) => {
                            if (e.key === "Enter") {
                              const keyParts = item.Key.split("/");

                              const userId = keyParts[0]; // account_xxx
                              const oldFolder = keyParts[1]; // nombre de la carpeta
                              const newFolder = tempFileNames[item.Key]; // el nuevo nombre desde el input

                              setRenameFolder(null);

                              await dispatch(
                                updateNameFolderS3({
                                  userId,
                                  oldFolder,
                                  newFolder,
                                })
                              );
                            }
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          onBlur={() => {
                            // Evento que se ejecuta cuando el input pierde el foco
                            // Ejecutar la misma lógica que en onChange
                            const keyParts = item.Key.split("/");
                            const userId = keyParts[0]; // account_xxx
                            const oldFolder = keyParts[1]; // nombre de la carpeta
                            const newFolder = tempFileNames[item.Key]; // el nuevo nombre desde el input

                            setRenameFolder(null);

                            dispatch(
                              updateNameFolderS3({
                                userId,
                                oldFolder,
                                newFolder,
                              })
                            );
                          }}
                        />
                      ) : (
                        <span  className={styles.itemText}>
                        {truncateActive === index ? <TruncatedText style={{width:"100%"}} text={tempFileNames[item.Key] || fileName} /> : (tempFileNames[item.Key] || fileName)}
                         {/* {truncateActive === index ? (tempFileNames[item.Key] ? truncate(tempFileNames[item.Key],15) :  truncate(fileName,15)) : (tempFileNames[item.Key] || fileName) }  */}
                         {/* {tempFileNames[item.Key] || fileName}
                          {tempFileNames[item.Key] ? truncate(tempFileNames[item.Key],14) :  truncate(fileName,14)} */}
                        </span>
                      )}
                      <button
                        ref={(el) => (optionsButtonRefs.current[index] = el)}
                        className={styles.moreButton}
                        aria-label="More options"
                        onClick={(e) => handleOptionsClick(index, e)}
                      >
                        <div className={styles.dotsWrapperHoverHorizontal}>
                          <div
                            className={styles.shadowContainerHorizontal}
                          ></div>
                          <img src={horizontalDots} alt="horizontalDots" />{" "}
                        </div>
                      </button>
                    </div>
                    {activePopup === index &&
                      (isFolder ? (
                        <FolderOptionsPopup
                          parentRef={optionsButtonRefs.current[index]}
                          onClose={() => setActivePopup(null)}
                          onRename={() => {
                            setRenameFolder(item.Key);
                            setTempFileNames((prev) => ({
                              ...prev,
                              [item.Key]: tempFileNames[item.Key] || fileName, // Establecemos el nombre original cuando iniciamos el renombrado
                            }));
                          }}
                          onDuplicate={(e) => handleDuplicateFolder(e, item)}
                          onDelete={() => handleDelete(item)}
                          // onClose={() => console.log("cerrar")}
                          style={{
                            position: "fixed",
                            top: `${popupPosition.top}px`,
                            left: `${popupPosition.left}px`,
                            // top:
                            //   optionsButtonRefs.current[
                            //     index
                            //   ].getBoundingClientRect().top +
                            //   optionsButtonRefs.current[index].offsetHeight,
                            // left: optionsButtonRefs.current[
                            //   index
                            // ].getBoundingClientRect().left,
                          }}
                        />
                      ) : (
                        <FileOptionsPopup
                          parentRef={optionsButtonRefs.current[index]}
                          onDownload={() => handleDownload(item)}
                          onShare={() => handleShare(item)}
                          onDelete={() => {
                            deletePDF(item.ETag);
                            handleDelete(item);
                            navigate("/admin/panel");
                          }}
                          onClose={() => setActivePopup(null)}
                          style={{
                            position: "fixed",
                            top: `${popupPosition.top}px`,
                            left: `${popupPosition.left}px`,
                            // top:
                            //   optionsButtonRefs.current[
                            //     index
                            //   ].getBoundingClientRect().top +
                            //   optionsButtonRefs.current[index].offsetHeight,
                            // left: optionsButtonRefs.current[
                            //   index
                            // ].getBoundingClientRect().left,
                          }}
                        />
                      ))}
                  </div>
                );

                // {
                //   activePopup === index && !isFolder && (
                //     <FileOptionsPopup
                //       parentRef={optionsButtonRefs.current[index]}
                //       onDownload={() => handleDownload(item)}
                //       onShare={() => handleShare(item)}
                //       onDelete={() => handleDelete(item)}
                //       onClose={() => setActivePopup(null)}
                //       style={{
                //         position: "fixed",
                //         top:
                //           optionsButtonRefs.current[index].getBoundingClientRect()
                //             .top + optionsButtonRefs.current[index].offsetHeight,
                //         left: optionsButtonRefs.current[
                //           index
                //         ].getBoundingClientRect().left,
                //       }}
                //     />
                //   )
                // }
              })
            )}

            {uploadingFilesLoading && (
              <div className={styles.bottomLoaderContainer}>
                <MutatingDots
                  visible={true}
                  height="100"
                  width="100"
                  color="#000"
                  secondaryColor="#3f3f3f"
                  radius="10"
                  ariaLabel="mutating-dots-loading"
                />
              </div>
            )}
          </div>
          {currentPath?.split("/").filter(Boolean).length >= 2 && (
            <div
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseUpOrLeave}
              onMouseUp={handleMouseUpOrLeave}
              ref={breadCrumbsRef}
              className={styles.bottomMenu}
            >
              <div
                className={styles.houseContainer}
                onClick={() => {
                  navigate("/admin/panel/");
                  dispatch(setCurrentPath(user.id + "/"));
                }}
              >
                <HouseIcon
                  onClick={() => {
                    navigate("/admin/panel/");
                    dispatch(setCurrentPath(user.id + "/"));
                  }}
                  className={`${styles.icon} ${styles.house}`}
                />
              </div>

              {renderBreadcrumbs()}
            </div>
          )}
        </div>
        {/* {showLocationModal && (
          <SelectLocation onClose={() => setShowLocationModal(false)} />
        )} */}
        <FilesFilterModal
          onClose={() => setIsFilterOpen(false)}
          handleApplyFilters={handleApplyFilters}
          isFilterOpen={isFilterOpen}
          setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
          setSelectedCurrency={setSelectedCurrency}
          selectedCurrency={selectedCurrency}
          symbolSelected={symbolSelected}
        />{" "}
        {showSelectCurrencyPopup && (
          <SelectCurrencyPopup
            setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
            setSelectedCurrency={setSelectedCurrency}
            selectedCurrency={selectedCurrency}
            setSymbolSelected={setSymbolSelected}
          />
        )}

           {showLocationModal && (
                <SelectLocation
                  onClose={() => setShowLocationModal(false)}
                  setSelectedLocationNew={setSelectedLocationNew}
                  selectedLocationNew={selectedLocationNew}
                  showNewFolder={false}
                  setIsLoading={setIsLoading}
                  existCreateFolder={existCreateFolder}
                  father={'fileExplorer'}
                />
              )}
      </div>
    </>
  );
}
