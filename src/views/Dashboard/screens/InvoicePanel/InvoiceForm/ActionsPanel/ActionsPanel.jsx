import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import React, { useEffect, useRef, useState } from "react";
import styles from "./ActionsPanel.module.css";
// import { ReactComponent as AddNoteGray } from "../../../../assets/addNote.svg";
// import { ReactComponent as DoubleIcon } from "../../../../assets/doubleIcon.svg";
// import { ReactComponent as DownloadIconUpdated } from "../../../../assets/downloadIconUpdated.svg";
import { ReactComponent as MoveToFolder } from "../../../../assets/MoveToFolder.svg";
// import { ReactComponent as PrintIcon } from "../../../../assets/Print.svg";
// import { ReactComponent as SendMail } from "../../../../assets/SendEmailIcon.svg";
// import { ReactComponent as ShareDiagonalIcon } from "../../../../assets/ShareIcon.svg";


import { ReactComponent as ExpandDocumentIcon } from "../../../../screens/InvoicePanel/assets/ExpandDocumentIcon.svg";
import { ReactComponent as PrintDocumentIcon } from "../../../../screens/InvoicePanel/assets/PrintDocumentIcon.svg";
import { ReactComponent as CopyDocumentIcon } from "../../../../screens/InvoicePanel/assets/CopyDocumentIcon.svg";
import { ReactComponent as DownloadDocumnetIcon } from "../../../../screens/InvoicePanel/assets/DownloadDocumnetIcon.svg";
import { ReactComponent as SendEmailDocumentIcon } from "../../../../screens/InvoicePanel/assets/SendEmailDocumentIcon.svg";
import { ReactComponent as UploadDocumentIcon } from "../../../../screens/InvoicePanel/assets/UploadDocumentIcon.svg";
import { ReactComponent as SelectTagDocumentIcon } from "../../../../screens/InvoicePanel/assets/SelectTagDocumentIcon.svg";
import { ReactComponent as SendMessageDocumentIcon } from "../../../../screens/InvoicePanel/assets/SendMessageDocumentIcon.svg";

import KIcon from "../../../../assets/KIcon.svg";
import CardAutomate from "../../../Automate/Components/CardAutomate/CardAutomate";
import SearchIconWithIcon from "../../../../components/SearchIconWithIcon/SearchIconWithIcon";
import AutomateDataComponent from "../../../Automate/utils/automatesJson";
import useFocusShortcut from "../../../../../../utils/useFocusShortcut";

import { fetchMetadataPDF, fetchPDF, getPdfBase64 } from "../../../../../../utils/pdfUtils";
import { useDocumentActions } from "../../../../../../hooks/useDocumentActions";
import { setSelectedAutomationDataSlice, setTypeContentAutomateSlice } from "../../../../../../slices/userSlices";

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

const ActionsPanel = ({ 
  setShowSelectLocation 
}) => {
  const { id } = useParams();
  const [pdfUrl, setPdfUrl] = useState(null);
  const [currentId, setCurrentId] = useState(id?.replace(/^"|"$/g, ""));
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [t] = useTranslation("InvoiceForm");
  const [showMovetoFolder, setShowMovetoFolder] = useState(false);
  const [mailModal, setMailModal] = useState(false);
  const [pdfName, setPdfName] = useState(null);
  const [pdfType, setPdfType] = useState(null);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [errorLoadingPdf, setErrorLoadingPdf] = useState(false);
  const fileInputRef = useRef(null);

  // Hook para las acciones de documentos
  const {
    handleShare,
    handlePrint,
    handleDownload,
    handleCopy,
    handleSendEmail,
    handleMoveToFolder,
    handleDeleteCurrent,
    documentoPDF
  } = useDocumentActions(setMailModal, setShowMovetoFolder, setShowSelectLocation);

  const fetchPdfAndSetId = async () => {
    setLoadingPdf(false);
    setErrorLoadingPdf(false);
    setPdfUrl(null);
    setPdfName(null);
    setPdfType(null);
    if (currentId) {
      const cleanId = currentId.replace(/^"|"$/g, "");
      const pdf = await getPdfBase64(cleanId);
      const url = await fetchPDF(cleanId);
      const metadataFiles = await fetchMetadataPDF(cleanId);
      const originalFilename = metadataFiles?.filename;
      const parts = originalFilename?.split("-");
      const realFilename = parts?.slice(1).join("-");
      if (!url) {
        setErrorLoadingPdf(true);
      }

      setLoadingPdf(true);
      setTimeout(() => {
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

  const { currentPath, userFiles, getFilesLoading, uploadingFilesLoading } =
    useSelector((state) => state.scaleway);
  const actions = [
    {
      text: t("addNote"),
      icon: SelectTagDocumentIcon,
      click: () => {
        handleAddNote();
        setEditingNote(false);
      },
    },
    {
      text: t("print"),
      action: "Descargar",
      icon: PrintDocumentIcon,
      type: "small",
      click: handlePrint,
    },
    {
      text: t("duplicate"),
      icon: CopyDocumentIcon,
      click: handleCopy,
    },
    {
      text: t("download"),
      icon: DownloadDocumnetIcon,
      click: handleDownload,
    },
    {
      text: t("sendMail"),
      icon: SendEmailDocumentIcon,
      click: handleSendEmail,
    },
    {
      text: t("share"),
      icon: UploadDocumentIcon,
      click: handleShare,
    },
    {
      text: t("moveFolder"),
      icon: MoveToFolder,
      type: "default",
      click: handleMoveToFolder,
    },
    // {
    //   text: t("delete"),
    //   icon: SelectTagDocumentIcon,
    //   type: "small",
    //   click: handleDeleteCurrent,
    // },
  ];

  useEffect(() => {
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
  useFocusShortcut(searchInputRef, "k");

  const [typeContentAutomate, setTypeContentAutomate] = useState("");
  const [selectedAutomationData, setSelectedAutomationData] = useState(null);


  const handleShowContentAutomate = (
    type,
    automationData,
    fromSelectedAutomation
  ) => {
    if (fromSelectedAutomation) {
      dispatch(setTypeContentAutomateSlice(""))
      setTimeout(() => {
        dispatch(setTypeContentAutomateSlice(type))
        dispatch(setSelectedAutomationDataSlice(automationData))
      }, 300);
    } else {
      dispatch(setTypeContentAutomateSlice(""))
      dispatch(setSelectedAutomationDataSlice(''))
      setTimeout(() => {
        dispatch(setTypeContentAutomateSlice(type))
        dispatch(setSelectedAutomationDataSlice(automationData))
      }, 300);
    }
  };

  return (
    <div className={styles.ActionsPanel}>
      <div className={styles.buttonActionsContainer}>
        {actions.map((action) => {
          if (action.componente) {
            return action.componente;
          } else if (action.action === 'Descargar') {
            return (
              <button 
                key={action.text} 
                className={`${styles.btnWithText} ${styles.btnAutomation} ${!pdfUrl && styles.linkDisabled}`}
                onClick={handlePrint}
                disabled={!pdfUrl}
              >
                <action.icon style={{
                  width: "15px",
                  height: "15px",
                }} />
                {action.text}
              </button>
            );
          } else {
            return (
              <ButtonActionsWithText
                key={action.text}
                classStyle={`${action.text ? styles.btnWithText : action.classOption} ${styles.btnAutomation}`}
                click={action.click}
                disabledValue={!(action.text === t("addNote") || action.text === t("delete")) && !pdfUrl}

                type={action.type}
              >
                <action.icon style={{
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
                }} />
                
                {action.text}
              </ButtonActionsWithText>
            );
          }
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
        .sort((a, b) => b.available - a.available)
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
            rol={card.role}
            // dispatch(setIsEditingAutomation('setting'))
            // handleShowContentAutomate("workflow")
            // dispatch(setRoleAutomateSlice("workflow"))
          />
        ))}


    </div>
  );
};

export default ActionsPanel;
