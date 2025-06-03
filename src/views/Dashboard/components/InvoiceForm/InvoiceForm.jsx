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
import AgoDate, { agoDateUtil } from "../../../../utils/agoDateUtil";
import { ReactComponent as LockIcon } from "../../assets/WhiteLock.svg";
import ApproveDocument from "../ApproveDocument/ApproveDocument";
import BeforeApprovingPopup from "../BeforeApprovingPopup/BeforeApprovingPopup";
import { ReactComponent as LittleIconStateStripePending } from "../../assets/littleIconStateStripePending.svg";
import { ReactComponent as LittleIconStateStripeDue } from "../../assets/littleIconStateStripeDue.svg";
import { ReactComponent as LittleIconStateStripePaid2 } from "../../assets/littleIconStateStripePaid2.svg";
import { ReactComponent as LittleIconStateStripeDefaulted2 } from "../../assets/littleIconStateStripeDefaulted2.svg";
import { ReactComponent as LittleIconStateStripeVoided2 } from "../../assets/littleIconStateStripeVoided2.svg";
import { ReactComponent as NewChatWithAgent} from "../../assets/newChatWithAgent.svg";
import { ReactComponent as EditWithAI} from "../../assets/EditWithAI.svg";
import { ReactComponent as Pencil } from "../../assets/pencilEdit.svg";
import { ReactComponent as StateIcon } from "../../assets/StateIcon.svg";
import Button from "../Button/Button";
import { updateDoc } from "../../../../actions/docs";
import QRCodeGenerator from "../QRCodeGenerator/QRCodeGenerator";
import ActionsPanel from "../ActionsPanel/ActionsPanel";
import WantCancelDocument from "../WantCancelDocument/WantCancelDocument";
import ModalStatesDoc from "../modalStatesDoc/ModalStatesDoc";
import DynamicTable from "../DynamicTable/DynamicTable";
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
  isNewBill,
}) {
  const [sectionSelected, setSectionSelected] = useState(0);
  const [t] = useTranslation("InvoiceForm");
  const dispatch = useDispatch();
  const { id, docsId } = useParams();
  const [agoDate, setAgoDate] = useState();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const [beforeApproveDocument, setBeforeApproveDocument] = useState(false);
  const [approveDocument, setApproveDocument] = useState(false);
  const [wantCancelDocument, setWantCancelDocument] = useState(false);
  const [cancelDocument, setCancelDocument] = useState(false);
  const [stateStripe, setStateStripe] = useState("Pagado");

  const scrollContainerRef = useRef();
  const [showButtonFixed, setShowButtonFixed] = useState(false)
  const [showThead, setShowThead ] = useState(false)
  const [showPaddingTop, setShowPaddingTop ] = useState(false)

  console.log('esto es showButtonFixed',showButtonFixed)

  useEffect(() => {
    const container = scrollContainerRef.current;
    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      console.log("Scroll top:", scrollTop);
      if (scrollTop > 260) {
        setShowButtonFixed(true)
      }else setShowButtonFixed(false)
      if (scrollTop > 125 && scrollTop < 240) {
        setShowThead(true)
      }else setShowThead(false)
      if (scrollTop > 100) {
        setShowPaddingTop(true)
      }else setShowPaddingTop(false)
    };

    if (container) {
      container.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);
  
  const icons = [
    <LittleIconStateStripePaid2 />,
    <LittleIconStateStripePending />,
    <LittleIconStateStripeDefaulted2 />,
    <LittleIconStateStripeDue />,
    <LittleIconStateStripeVoided2 />,
  ];
  const colorMap = {
    [t("Paid")]: "#009F7A",
    [t("pending")]: "#FF9D00",
    [t("defaulted")]: "#FF5500",
    [t("due")]: "#C5221F",
    [t("voided")]: "#8A0300",
  };

  const optionsName = [
    t("Paid"),
    t("pending"),
    t("defaulted"),
    t("due"),
    t("voided"),
  ];

  const [selectedColor, setSelectedColor] = useState(colorMap[optionsName[0]]);

  // const icons = [<FaCheckCircle color="#009F7A"/>
  //   ,<FaClock color="#FF9D00" />
  //   ,<TbAlertTriangleFilled color="#FF5500" />
  //   ,<GoXCircleFill color="#C5221F" />
  //   ,<LuTrash2 color="#8A0300" />]

  const [localIcon, setIcon] = useState(0);

  useEffect(() => {
    const fn = async () => {
      console.log("=======================");
      const response = await dispatch(
        getOneDocsById(id ? { docId: id } : { docId: docsId })
      );
      console.log("db", response);
      if (response.payload.success) {
        if (response.payload.doc.createdAt) {
          setAgoDate(<AgoDate dateString={response.payload.doc.createdAt} />);
        }
      }
    };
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
  const [styleFixed, setStyleFixed] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [statesStripe, setStatesStripe] = useState([]);
  const handleConfigurationChange = (key, value) => {
    setStateDoc((prev) => ({
      ...prev,
      [key]: value,
    }));
  };
  const { user, selectedDocument } = useSelector((state) => state.user);

  useEffect(() => {
    if (selectedDocument) {
      console.log("selectedDocumentselectedDocument", selectedDocument);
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

  const fnUpDateDoc = async (index) => {
    const response = await dispatch(getOneDocsById({ docId: id }));
    const state = response?.payload?.doc?.statesDoc || [];
    setStatesStripe([
      {
        logo: index,
        state: index,
        createdAt: new Date().toISOString(),
      },
      ...state,
    ]);

    await dispatch(
      updateDoc({
        docId: id,
        updates: {
          statesDoc: [
            {
              logo: index,
              state: index,
              createdAt: new Date().toISOString(),
            },
            ...state,
          ],
        },
      })
    );
  };


  const [showStatesStripes,setShowStatesStripes] = useState(false)
  const [currentIdDoc, setCurrentIdDoc] = useState()
  const tableHeaders = [
    { label: t("Logo"), key: "Logo" },
    { label: t("state"), key: "state" },
    { label: t("date"), key: "date" },
  ];
  useEffect(() => {
    const fn = async () => {
      console.log('=======================')
      if(!isNewBill) {
console.log('este se el id',id)
        const response = await dispatch(getOneDocsById({ docId: id }));
            const state = response?.payload?.doc?.statesDoc
                if(currentIdDoc !== response?.payload?.doc?._id){
            if(state?.length > 0) {
                setStatesStripe(state)
                setSelectedColor(colorMap[optionsName[state[0].state]])
        setStateStripe(optionsName[state[0].state])
        setIcon(state[0].logo)
         setCurrentIdDoc(response?.payload?.doc?._id)
      }else{
      setCurrentIdDoc(response?.payload?.doc?._id)
      setStatesStripe([])
      setSelectedColor(colorMap[optionsName[0]])
        setStateStripe(optionsName[0])
        setIcon(0)
      }
    }
  }
    }
  fn()
  }, [])

  const colorsIndex = ["#009F7A","#FF9D00","#FF5500","#C5221F","#8A0300",]
  const renderRow = (row, index) => (
    <tr
      key={index}
    >
      <td>{icons[row.logo]}</td>
      <td style={{color:`${colorsIndex[row.state]}`}}>{optionsName[row.state]}</td>
      <td>{row.createdAt ? <AgoDate
                    dateString={
                      row.createdAt
                    }
                  />:""}
      </td>
    </tr>
  );

const setOrderedTable= () => {
  
}
  return (
    <div ref={scrollContainerRef}
      className={`${styles.container} ${showInfoMobileBill && styles.showInfoMobileBill}`}
      style={{...customStyles, padding: showPaddingTop ?"0px 10px 0 10px" : "20px 10px 0 10px"}}
    >
      <div className={styles.secondContainer}>
        {/* {isMobile && (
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
      )} */}
      {showButtonFixed && 
          <div className={styles.rowApprove}>
            <Button action={() => setBeforeApproveDocument(true)} headerStyle={{width:"100%",height:"40px"}}>
              <LockIcon /> {t("approveDocument")}
            </Button>
            <Button type="white" headerStyle={{minWidth:"40px",height:"40px",padding:'0'}}>
              <Pencil />
            </Button>
          </div>
            }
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
                onBlur={async () => {
                  const fullKey = selectedFileS3?.Key;

                  if (fullKey) {
                    const lastSlashIndex = fullKey.lastIndexOf("/");

                    // basePath incluye todo hasta la última barra (sin el archivo)
                    const basePath = fullKey.substring(0, lastSlashIndex + 1);
                    const path = selectedDocument?.item?.Key;

                    let prefix;

                    const matchWithFile = path?.match(/^(.*?\/FILE-[^_]+_)/);
                    if (matchWithFile) {
                      prefix = matchWithFile[1];
                    } else {
                      prefix = path.substring(0, path.lastIndexOf("/"));
                      // prefix = matchWithoutFile ? matchWithoutFile[1] : null;
                    }

                    console.log("prefixprefixprefix", prefix);

                    console.log("cambiando nombre: ", {
                      newName: fileNameS3,
                      path: prefix,
                      oldKey: selectedFileS3?.Key,
                    });
                    const userLocalStorage = localStorage.getItem("user");
                    const parsedUser = userLocalStorage
                      ? JSON.parse(userLocalStorage)
                      : null;
                    await dispatch(
                      updateNameFileS3({
                        newName: fileNameS3,
                        path: prefix,
                        oldKey: selectedFileS3?.Key,
                      })
                    );
                    // console.log("selecteds3", selectedFileS3);
                    // console.log("fileNameS3", fileNameS3);
                    await dispatch(
                      getUserFiles({
                        userId: user.id,
                        token: parsedUser.accessToken,
                      })
                    ).unwrap();
                  }
                  setEditingName(false);
                }}
                value={fileNameS3}
                onChange={(e) => setFileNameS3(e.target.value)} // actualiza el valor
                onKeyDown={async (e) => {
                  console.log("test");
                  if (e.key === "Enter") {
                    const fullKey = selectedFileS3?.Key;

                    if (fullKey) {
                      const lastSlashIndex = fullKey.lastIndexOf("/");

                      // basePath incluye todo hasta la última barra (sin el archivo)
                      const basePath = fullKey.substring(0, lastSlashIndex + 1);
                      const path = selectedDocument?.item?.Key;

                      let prefix;

                      const matchWithFile = path?.match(/^(.*?\/FILE-[^_]+_)/);
                      if (matchWithFile) {
                        prefix = matchWithFile[1];
                      } else {
                        prefix = path.substring(0, path.lastIndexOf("/"));
                        // prefix = matchWithoutFile ? matchWithoutFile[1] : null;
                      }

                      console.log("prefixprefixprefix", prefix);

                      console.log("cambiando nombre: ", {
                        newName: fileNameS3,
                        path: prefix,
                        oldKey: selectedFileS3?.Key,
                      });
                      const userLocalStorage = localStorage.getItem("user");
                      const parsedUser = userLocalStorage
                        ? JSON.parse(userLocalStorage)
                        : null;
                      await dispatch(
                        updateNameFileS3({
                          newName: fileNameS3,
                          path: prefix,
                          oldKey: selectedFileS3?.Key,
                        })
                      );
                      // console.log("selecteds3", selectedFileS3);
                      // console.log("fileNameS3", fileNameS3);
                      await dispatch(
                        getUserFiles({
                          userId: user.id,
                          token: parsedUser.accessToken,
                        })
                      ).unwrap();
                    }
                    setEditingName(false);
                  }
                }}
              />
            </div>
            <div className={styles.headerBillMobile}>
              <div className={styles.notesHeaderBillMobile}>
                <button onClick={() => setEditingName((prev) => !prev)}>
                  {" "}
                  <AddnoteGray />
                </button>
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
            {/* <div className={styles.dropdown}>
              <CurrencyDropdownBtn
                selectedCurrency={selectedCurrency}
                setSelectedCurrency={setSelectedCurrency}
                setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                setStyleFixed={setStyleFixed}
              />
            </div> */}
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
          {!showButtonFixed && 
          <div className={styles.rowApprove}>
            <Button action={() => setBeforeApproveDocument(true)} headerStyle={{width:"100%",height:"40px"}}>
              <LockIcon /> {t("approveDocument")}
            </Button>
            <Button type="white" headerStyle={{minWidth:"40px",height:"40px",padding:'0'}}>
              <Pencil />
            </Button>
          </div>}


          <div className={styles.state}>


        <div>
        <Button type="border">
              <StateIcon />
            </Button>{" "}
            <p>{t("state")}</p>
        </div>
            <div className={styles.stateStripeContainer}>
              {/* <StripeText /> */}
              {icons[localIcon]}

              <CustomDropdown
                editable={true}
                editing={true}
                options={optionsName}
                icons={icons}
                stateStripe={true}
                selectedOption={stateStripe}
                setSelectedOption={setStateStripe}
                selectedColor={selectedColor}
                setSelectedColor={setSelectedColor}
                setIcon={setIcon}
                iconSelected={localIcon}
                fnUpDateDoc={fnUpDateDoc}
              />
            </div>
          </div>
          {statesStripe.length > 0 &&
            <DynamicTable 
             columns={tableHeaders}
            data={statesStripe}
            renderRow={renderRow}
            hideCheckbox={true}
            limit={2}
            icons={icons}
            setShowStatesStripes={setShowStatesStripes}
            states={optionsName}
            setOrderedTable={setOrderedTable}
            showThead={showThead}
            />}
            
          {showStatesStripes && <ModalStatesDoc
              tableHeaders={tableHeaders}
              statesStripe={statesStripe}
              renderRow={renderRow}
              icons={icons}
              setShowStatesStripes={setShowStatesStripes}
              optionsName={optionsName}/>}

          <Button type="white" headerStyle={{color:"#8E8E93"}}  action={() => setSectionSelected(3)}><NewChatWithAgent/> {t('talkWithAi')}</Button>
          {/* <Button type="white" headerStyle={{color:"#8E8E93"}}><EditWithAI/> {t('editWithAi')}</Button> */}
         
        </header>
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
          {t("infoActivity")}
          </button>
          <button
            className={`${sectionSelected == 2 ? styles.sectionSelect : ""}`}
            onClick={() => setSectionSelected(2)}
          >
            {t('actions')}
          </button>
          {/* <button
            className={`${sectionSelected == 3 ? styles.sectionSelect : ""}`}
            onClick={() => setSectionSelected(3)}
          >
            {t("talkWithAi")}
          </button> */}
        </div>
        {showSelectCurrencyPopup && (
          <SelectCurrencyPopup
            setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
            setSelectedCurrency={setSelectedCurrency}
            selectedCurrency={selectedCurrency}
            setSymbolSelected={setSymbolSelected}
            configuration={stateDoc}
            handleConfigurationChange={handleConfigurationChange}
            setStyleFixed={setStyleFixed}
            styleFixed={styleFixed}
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
            setStateDoc={setStateDoc}
          />
        ) : sectionSelected == 1 ? (
          <InfoActivity />
        ) : sectionSelected == 2 ? (
        <ActionsPanel/>
          // <InfoContact
          //   idFile={idFile}
          //   stateContact={stateContact}
          //   setStateContact={setStateContact}
          //   />
        ) : (
          <TalkWithAi stateDoc={stateDoc} />
        )}
      </div>
      {beforeApproveDocument && (
        <BeforeApprovingPopup
          setBeforeApproveDocument={setBeforeApproveDocument}
          setApproveDocument={setShowStatesStripes}
          icons={icons}
          selectedOption={stateStripe}
          setSelectedOption={(option) => {
            setStateStripe(option);
          }}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          setIcon={setIcon}
          fnUpDateDoc={fnUpDateDoc}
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
  );
}
