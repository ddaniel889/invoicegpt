import { useEffect, useRef, useState } from "react";
import styles from "./InvoiceForm.module.css";
import imageIcon from "../../assets/imageIcon.svg";

import InfoContact from "../InfoContact/InfoContact";
import InfoBill from "../InfoBill/InfoBill";
import InfoActivity from "../InfoActivity/InfoActivity";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import { FaChevronDown } from "react-icons/fa";
import { getOneDocsById } from "@src/actions/docs";
import { ReactComponent as OptionDots } from "../../assets/optionDots.svg";
import { ReactComponent as ArrowLeftTextBlack } from "../../assets/ArrowLeftTextBlack.svg";
import { ReactComponent as AddnoteGray } from "../../assets/addNoteGray.svg";
import AiIcon2 from "../../assets/AIcon.svg";
import CurrencyDropdownBtn from "../CurrencyDropdownBtn/CurrencyDropdownBtn";
import VariableModal from "../VariableModal/VariableModal";
import VariableListModal from "../VariableListModal/VariableListModal";
import SelectCurrencyPopup from "../SelectCurrencyPopup/SelectCurrencyPopup";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUserFiles, updateNameFileS3 } from "../../../../actions/scaleway";
import TalkWithAi from "./TalkWithAi/TalkWithAi";
import AgoDate, {agoDateUtil} from "../../../../utils/agoDateUtil"

export default function InvoiceForm({
  handleAddNote,
  customStyles = {},
  noteColor,
  setEditingNote,
  idFile,
  showInfoMobileBill,
  setShowInfoMobileBill,
  createdNote,
  editorContentFinal,
  isEditing,
  setIsEditing,
  stateContact,
  setStateContact,
  stateAsset,
  setStateAsset,
  stateDoc,
  setStateDoc,
  setSelectedCurrency,
  selectedCurrency,
  setShowSelectCurrencyPopup,
  showSelectCurrencyPopup,
  setSymbolSelected,
  setSelectedFileS3,
  selectedFileS3,
  setFileNameS3,
  fileNameS3,
  isNewBill
}) {

  const [sectionSelected, setSectionSelected] = useState(0);
  const [t] = useTranslation("InvoiceForm");
  const dispatch = useDispatch();
  const { id, docsId } = useParams();
  const [agoDate, setAgoDate] = useState()
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);


   useEffect(() => {

      const fn = async () => {
        console.log('=======================')
        const response = await dispatch(
          getOneDocsById(id ? {docId: id} :{docId:docsId})
        );
        console.log("db", response);
        if(response.payload.success){
          if (response.payload.doc.createdAt) {
           
            setAgoDate( <AgoDate
              dateString={
                response.payload.doc.createdAt
              }
            />)
          }
        }
      }
      if (id || docsId) {
        fn();
      }
    }, [id, docsId]);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobile = windowWidth <= 768;

  const [showVariableModal, setShowVariableModal] = useState(false);
  const [typeVariableModal, setTypeVariableModal] = useState("category");
  const [showVariableListModal, setShowVariableListModal] = useState(false);
  const [styleFixed, setStyleFixed] = useState(false)
const [editingName,setEditingName] = useState(false)

  const handleConfigurationChange = (key, value) => {
    setStateDoc((prev) => ({
      ...prev,
      [key]: value,
    }));
  };
  const { user,selectedDocument } = useSelector((state) => state.user);

  useEffect(() => {
    if (selectedDocument) {
    console.log('selectedDocumentselectedDocument',selectedDocument)
      let fullKey = selectedDocument?.item?.Key.split("/").pop(); // Obtiene solo el nombre del archivo
  
      // Si empieza con "FILE-<uuid>_", lo removemos
      const filePattern = /^FILE-[^_]+_(.+)$/;
  
      const match = fullKey?.match(filePattern);
      const fileName = match ? match[1] : fullKey;
  
      setFileNameS3(fileName);

  
    }
  }, [selectedDocument]);
  
  const inputRef = useRef(null);

  useEffect(() => {
    if (editingName && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editingName]);
  return (
    <div
      className={`${styles.container} ${showInfoMobileBill && styles.showInfoMobileBill}`}
      style={customStyles}
    >
      <div className={styles.secondContainer}>
      {isMobile && (
        <div className={styles.headerBillMobile}>
          <button onClick={() => setShowInfoMobileBill(false)}>
            <ArrowLeftTextBlack /> {t("titleDocument")}
          </button>
          <div className={styles.headerBillMobile}>
            <div className={styles.notesHeaderBillMobile}>
              <button
                onClick={() => {
                  handleAddNote();
                  setEditingNote(false);
                }}
              >
                +{t("addNote")}
              </button>
              <OptionDots className={styles.verticalOptionDots} />
            </div>
          </div>
        </div>
      )}
      {!isMobile && (
        <header className={styles.header}>
          <div className={styles.titleWrapper}>
            <div className={styles.titleContent}>
              <img src={imageIcon} alt="icon" />
              {/* {selectedFileS3?.Key} */}
              <input
                type="text"
                ref={inputRef}
                disabled={!editingName}
                placeholder={fileNameS3 || t("titleDocument")}
                className={styles.title}
                onBlur={async()=> {
                  const fullKey = selectedFileS3?.Key;

                      if (fullKey) {
                        const lastSlashIndex = fullKey.lastIndexOf("/");

                        // basePath incluye todo hasta la última barra (sin el archivo)
                        const basePath = fullKey.substring(0, lastSlashIndex + 1);
                  const path =  selectedDocument?.item?.Key

                      let prefix;

                      const matchWithFile = path?.match(/^(.*?\/FILE-[^_]+_)/);
                      if (matchWithFile) {
                        prefix = matchWithFile[1];
                      } else {
                        prefix = path.substring(0, path.lastIndexOf("/"));
                        // prefix = matchWithoutFile ? matchWithoutFile[1] : null;
                      }

                      console.log('prefixprefixprefix',prefix)

                  console.log('cambiando nombre: ',{
                    newName: fileNameS3,
                    path: prefix,
                    oldKey: selectedFileS3?.Key,
                  })
                  const userLocalStorage = localStorage.getItem("user");
                  const parsedUser = userLocalStorage ? JSON.parse(userLocalStorage) : null;
                    await dispatch(
                      updateNameFileS3({
                         newName: fileNameS3,
                          path: prefix,
                          oldKey: selectedFileS3?.Key,
                      })
                    );
                    // console.log("selecteds3", selectedFileS3);
                    // console.log("fileNameS3", fileNameS3);
                    await dispatch(getUserFiles({ userId: user.id ,token: parsedUser.accessToken })).unwrap();

                  }
                  setEditingName(false)

                }}
                value={fileNameS3}
                onChange={(e) => setFileNameS3(e.target.value)} // actualiza el valor
                onKeyDown={async (e) => {
                  console.log('test')
                  if (e.key === "Enter") {
                      
                      const fullKey = selectedFileS3?.Key;

                      if (fullKey) {
                        const lastSlashIndex = fullKey.lastIndexOf("/");

                        // basePath incluye todo hasta la última barra (sin el archivo)
                        const basePath = fullKey.substring(0, lastSlashIndex + 1);
                  const path =  selectedDocument?.item?.Key

                      let prefix;

                      const matchWithFile = path?.match(/^(.*?\/FILE-[^_]+_)/);
                      if (matchWithFile) {
                        prefix = matchWithFile[1];
                      } else {
                        prefix = path.substring(0, path.lastIndexOf("/"));
                        // prefix = matchWithoutFile ? matchWithoutFile[1] : null;
                      }

                      console.log('prefixprefixprefix',prefix)

                  console.log('cambiando nombre: ',{
                    newName: fileNameS3,
                    path: prefix,
                    oldKey: selectedFileS3?.Key,
                  })
                  const userLocalStorage = localStorage.getItem("user");
                  const parsedUser = userLocalStorage ? JSON.parse(userLocalStorage) : null;
                    await dispatch(
                      updateNameFileS3({
                         newName: fileNameS3,
                          path: prefix,
                          oldKey: selectedFileS3?.Key,
                      })
                    );
                    // console.log("selecteds3", selectedFileS3);
                    // console.log("fileNameS3", fileNameS3);
                    await dispatch(getUserFiles({ userId: user.id ,token: parsedUser.accessToken })).unwrap();

                  }
                  setEditingName(false)
                }

                }}
              />
            </div>
            <div className={styles.headerBillMobile}>
              <div className={styles.notesHeaderBillMobile}>
                <button onClick={() => setEditingName((prev) => !prev)}> <AddnoteGray /></button>
                <button
                  onClick={() => {
                    handleAddNote();
                    setEditingNote(false);
                  }}
                >
                  {t("addNote")}
                </button>
              </div>
            </div>
          </div>
          <div className={styles.dropdownContainer}>
            <div className={styles.dropdownsLeft}>
              <div
                className={styles.dropdown}
                onClick={() => {
                  setTypeVariableModal("category");
                  setShowVariableListModal(true);
                }}
              >
                {t("selectCategory")}{" "}
                <img src={AiIcon2} alt="Icono" height={"15px"} />{" "}
                <FaChevronDown className={styles.chevronIcon} />
              </div>
              <div
                className={styles.dropdown}
                onClick={() => {
                  setTypeVariableModal("concept");
                  setShowVariableListModal(true);
                }}
              >
                {t("concept")}
                <FaChevronDown className={styles.chevronIcon} />
              </div>
            </div>
            <div>
            <span>{agoDate}</span>
              </div>
            <div className={styles.dropdown}>
              <CurrencyDropdownBtn
                selectedCurrency={selectedCurrency}
                setSelectedCurrency={setSelectedCurrency}
                setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                setStyleFixed={setStyleFixed}
              />
            </div>
          </div>
          {showVariableListModal && (
            <VariableListModal
              type={typeVariableModal}
              setShowVariableListModal={setShowVariableListModal}
              setShowVariableModal={setShowVariableModal}
            />
          )}
          {showVariableModal && (
            <VariableModal
              setShowVariableModal={setShowVariableModal}
              VariableModal={showVariableModal}
              type={typeVariableModal}
            />
          )}
          <div className={styles.addNote}>
            {createdNote && (
              <div className={`${styles.note} ${styles[noteColor]}`}>
                <div className={styles.text}>
                  <span
                    dangerouslySetInnerHTML={{ __html: editorContentFinal }}
                  ></span>
                </div>
                <div
                  className={styles.button}
                  onClick={() => {
                    handleAddNote();
                    setEditingNote(true);
                  }}
                >
                  {t("editNote")}
                </div>
              </div>
            )}
          </div>
        </header>
      )}
      <div className={styles.btnSectionsSelector}>
        <button
          className={`${sectionSelected == 0 ? styles.sectionSelect : ""}`}
          onClick={() => setSectionSelected(0)}
        >
          {t("infoBill")}
        </button>
        <button
          className={`${sectionSelected == 1 ? styles.sectionSelect : ""}`}
          onClick={() => setSectionSelected(1)}
        >
          {t("infoContact")}
        </button>
        <button
          className={`${sectionSelected == 2 ? styles.sectionSelect : ""}`}
          onClick={() => setSectionSelected(2)}
        >
          {t("infoActivity")}
        </button>
        <button
          className={`${sectionSelected == 3 ? styles.sectionSelect : ""}`}
          onClick={() => setSectionSelected(3)}
        >
          {t("talkWithAi")}
        </button>
      </div>
      {showSelectCurrencyPopup && (
        <SelectCurrencyPopup
          setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
          setSelectedCurrency={setSelectedCurrency}
          selectedCurrency={selectedCurrency}
          setSymbolSelected={setSymbolSelected}
          configuration={stateDoc}
          handleConfigurationChange={handleConfigurationChange}
          setStyleFixed = {setStyleFixed}
          styleFixed = {styleFixed}
        />
      )}
      {sectionSelected == 0 ? (
        <InfoBill
          stateAsset={stateAsset}
          setStateAsset={setStateAsset}
          stateContact={stateContact}
          setStateContact={setStateContact}
          stateDoc={stateDoc}
          isNewBill={isNewBill}
        />
      ) : sectionSelected == 1 ? (
        <InfoContact
          idFile={idFile}
          stateContact={stateContact}
          setStateContact={setStateContact}
        />
      ) : sectionSelected == 2 ? (
        <InfoActivity />
      ) : (
        <TalkWithAi stateDoc={stateDoc}/>
      )}
      </div>
    </div>
  );
}
