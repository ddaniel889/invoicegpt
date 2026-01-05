import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import React, { useEffect, useRef, useState } from "react";
import styles from "./ModalTemplate.module.css";
import { ReactComponent as ArrowDown } from "../../assets/ArrowLeftWhite.svg";
import { ReactComponent as HorizontalDots } from "../../assets/S3/horizontalDots.svg";
import { ReactComponent as OpenEyeNewBill } from "../../assets/openEyeNewBill.svg";
import { ReactComponent as PadlockIcon } from "../../assets/padlockIcon.svg";
import { ReactComponent as PencilIcon } from "../../assets/pencilEdit.svg";
import { ReactComponent as SaveIcon } from "../../assets/saveIcon.svg";
import { ReactComponent as DeleteIcon } from "../../assets/deleteIcon.svg";
import { ReactComponent as PencilEdit } from "../../assets/pencilBlack.svg";
import { ReactComponent as TalkToAIGreen } from "../../assets/talkToAIGreen.svg";
import { ReactComponent as IconDocument } from "../PanelTemplate/HomeExplorer/assets/icon-document.svg";
import { ReactComponent as NewTagsIcon } from '../TablesComponents/TablesContainer/firstPartHeader/assets/headerTableIcon1.svg';
import Button from "../Button/Button";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import OptionsPopup from "../../components/OptionsPopup/OptionsPopup";
import { deleteAssets } from "../../../../actions/assets";
import { deleteContacts } from "@src/actions/contacts";
import { deleteRowTable, getTableData, getTableDataFiltered, getTablesWithCounts, getTableDataById } from "../../../../actions/user";
import { setFatherNewAsset } from "../../../../slices/assetsSlices";
import { setFatherNewContact } from "../../../../slices/contactsSlices";
import { setShowModal, setReloadTableData } from "../../../../slices/userSlices";

const ModalTemplate = ({
  children,
  onClick,
  actionSave,
  text,
  isAnimating,
  newContact,
  selectedContact,
  reverseMobile,
  setShowNewBill,
  assets,
  profileImageCenter,
  bill,
  saveDocument,
  type,
  customStyleModalTemplateHeader,
  customStyleContentContainer,
  customStyleButtonHeader,
  customStyleModalTemplate,
  father,
  assetId,
  fn,
  contactId,
  fnContact,
  setShowPopupNewContact,
  setShowPopupNewAsset,
  saveDraft,
  setSeeBill, tableId, docId,
  stateOptions,
  selectedOptionState,
  setSelectedOptionState,
  setShowBeforeApproveDocument,
  handleSetDefaultState,
  handleEditCutomDropdownOptionState,
  handleAddState,
  handleDeleteState,
  stateArrayOptions,
  state,
  disabled,
  saveOrUpdate,
  tagsAndSelectedTags
}) => {
  const [t] = useTranslation("Contacts");
  const navigate = useNavigate();
  const location = useLocation()
  const dispatch = useDispatch()
  const { sliceNewContactProp } = useSelector(state => state.contacts)
  const [currentScroll, setCurrentScroll] = useState()
  const [showOptionsPopup, setShowOptionsPopup] = useState(false)
  const popupButtonRef = useRef(null)
  const dotsButtonRef = useRef(null)


  const scrollRef = useRef();

  useEffect(() => {
    const div = scrollRef.current;

    const handleScroll = () => {
      setCurrentScroll(div.scrollTop)
    };

    div.addEventListener("scroll", handleScroll);
    return () => div.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCloseNewClient = (e) => {
    e.stopPropagation()
    onClick()
   };

  const handleActionSave = (e) => {
    actionSave(e)

  };

  const handleDelete = async (clientSelected) => {

    console.log('clientSelected', clientSelected)
    console.log('tableId', tableId)
    try {
      if (tableId) {
        if (father == "transaction") {
        await dispatch(deleteRowTable({ tableId, rowId: clientSelected, onlyDelete: true }))
        await dispatch(getTableDataFiltered({ tableId}));
         await dispatch(getTablesWithCounts());
        } else if (father == "contact" || father == "asset") {
          const res = await dispatch(getTableDataById({ tableId: tableId, rowId: clientSelected }))
    await dispatch(deleteRowTable({ tableId, rowId: clientSelected }));
    let tablesSelected = res?.payload?.data[0]?.tablesSelected
        for (const table of tablesSelected) {
          await dispatch(getTableDataFiltered({
            tableId: table.id,
          }));
        }
        // let reloadTableData = tablesSelected.filter(table => table.id !== tableId).
        // map(table =>{return {tableId: table.id, rowId: clientSelected} })

        // dispatch(setReloadTableData(reloadTableData));
    await dispatch(getTablesWithCounts());
        }
      } 
    } catch (error) {
      console.error("Error eliminando assets:", error);
    }
  }


  return (
    <>
      <div className={type !== "popup" && styles.bg} onClick={() => onClick()}></div>
      <div style={customStyleModalTemplate}
        className={`${type !== "popup" && styles.modalTemplate}  ${type !== "popup" && isAnimating ? styles.scaleDown : styles.scaleUp} ${type === "popup" && styles.modalTemplatePopup}`}
      >
        <div className={styles.modalTemplateHeader} style={{ ...customStyleModalTemplateHeader, position: type === "popup" && currentScroll >= 160 ? "sticky" : "static", }} >
          <div className={styles.modalTemplateInfo}>
            <Button
              action={(e) => {

                handleCloseNewClient(e)
              }}
              headerStyle={{ padding: type === "popup" ? "4px 6px" : "8px 12px" }}
            >
              <ArrowDown />
            </Button>
            {type !== "popup" &&
              <div className={styles.modalTemplateInfoTitle}>
                <h3>
                  {newContact ? t('new') : t('update')} {text}
                </h3> <PencilIcon className={styles.pencilIcon} /> </div>}
          </div>
          <div className={styles.buttonContainer} >

            {type !== "popup" && bill ? (
              <>
                <div className={styles.customDropdownContainer}>
                <CustomDropdown
                  disabled={disabled}
                  options={stateArrayOptions || stateOptions}
                  placeholder={'onlyState'}
                  setSelectedOption={setSelectedOptionState}
                  selectedOption={state || selectedOptionState}
                  father={"stateNewBill"}
                  setFeedBackIsOpen={handleSetDefaultState}
                  handleEditOption={handleEditCutomDropdownOptionState}
                  handleDeleteOption={handleDeleteState}
                  customSelectedOption={{display: 'flex', alignItems: 'center', gap: '10px'}}
                  generalStyleFilterSort={{background:"white", border: "1px solid #00000010", 
                    borderRadius:"8px", minWidth:"110px", maxWidth:"140px", width:"fit-content"}}
                  arrowColorCustom={"#757575"}
                  customStylesOptions={{ background: "white" }}
                />
                </div>
                <Button type="white" headerStyle={{padding: "2px 8px", borderRadius:"10px"}} action={() => setSeeBill(true)}>
                  <OpenEyeNewBill />
                  {t('preview')}
                </Button>
       
                <Button headerStyle={{padding: "2px 8px", borderRadius:"10px"}} action={() => saveDocument()}>
                  <SaveIcon />
                  {  saveOrUpdate ? t('update') : t('save')}
                </Button>
                <Button headerStyle={{padding: "2px 8px", borderRadius:"10px"}} action={() => setShowBeforeApproveDocument(true)}>
                  <div className={styles.approveDocumentIcon}>
                    <PadlockIcon />
                  </div>
                  {t('approveDocument')}
                </Button>     
              </>
            ) : (
              type !== "popup" &&
              <Button action={(e) => handleCloseNewClient(e)} type="white">
                {t('cancel')}
              </Button>
            )}
   
            {!bill && (

              type !== "popup" && <Button headerStyle={customStyleButtonHeader} action={(e) => handleActionSave(e)}>
                { <div className={styles.saveIconContainer}> <SaveIcon /> { contactId || assetId ? t('update') : t('save')}</div>}
              </Button>
            )}

            {type === "popup" &&
            <div className={ bill && styles.rightContainer}>
           {bill && 
           <div className={styles.customDropdownContainer}>
                <CustomDropdown
                  disabled={disabled}
                  options={stateArrayOptions || stateOptions}
                  placeholder={'onlyState'}
                  setSelectedOption={setSelectedOptionState}
                  selectedOption={state || selectedOptionState}
                  father={"stateNewBill"}
                  setFeedBackIsOpen={handleSetDefaultState}
                  handleEditOption={handleEditCutomDropdownOptionState}
                  handleDeleteOption={handleDeleteState}
                  customSelectedOption={{display: 'flex', alignItems: 'center', gap: '10px'}}
                  generalStyleFilterSort={{background:"white", border: "1px solid #00000010", 
                    borderRadius:"8px", minWidth:"120px", maxWidth:"140px", width:"fit-content"}}
                  arrowColorCustom={"#757575"}
                  customStylesOptions={{ background: "white" }}
                />
                </div>
                
                }
              <div ref={popupButtonRef} className={styles.dotsContainer} onClick={() => setShowOptionsPopup(!showOptionsPopup)}>
                <HorizontalDots />
              </div>
              </div>
            }

            {showOptionsPopup && type === "popup" &&

              <OptionsPopup
                style={{ position: "fixed", width: "fit-content", top: bill ? "70px" : "45px", left: bill ? "25px" : "40px" }}
                close={() => setShowOptionsPopup(false)}
                father={type}
                options={[
                  {
                    label: t("edit"),
                    key: "edit",
                    icon: <PencilEdit />,
                    onClick: (e) => {
                      e.stopPropagation();
                      if (father == "contact") {
                        dispatch(setFatherNewContact("tables"));
                        navigate(`/admin/contacts/${contactId}`, { state: { backgroundLocation: location } });
                        setShowPopupNewContact(false)
                      }
                      else if (father == "asset") {
                        dispatch(setFatherNewAsset('tables'))
                        navigate(`/admin/assets/${assetId}`, { state: { backgroundLocation: location } });
                        setShowPopupNewAsset(false)
                      } else if (father == "transaction") {
                        setShowNewBill(false)
                        navigate(`/admin/docs/${undefined}/${docId}`);
                      }
                      setShowOptionsPopup(false)
                    },
                  },
                  {
                    label: t("talkToAI"),
                    key: "talkToAI",
                    icon: <TalkToAIGreen />,
                    onClick: (e) => {
                      e.stopPropagation();
                      dispatch(setShowModal("selectAgent"))
                      setShowOptionsPopup(false)
                    },
                  },
                  {
                    label: t("seeDocumentAssociated"),
                    key: "seeDocumentAssociated",
                    icon: <IconDocument />,
                    onClick: (e) => {
                      e.stopPropagation();
                      setShowOptionsPopup(false)
                    },
                  },
                  {
                    label: t("addTag"),
                    key: "addTag",
                    icon: <NewTagsIcon />,
                    onClick: (e) => {
                      e.stopPropagation();
                      dispatch(setShowModal({type: "newTag", id: assetId || contactId || docId, selectedTags: tagsAndSelectedTags.selectedtags || [], tags: tagsAndSelectedTags.tags || [], status: "open"}))
                      setShowOptionsPopup(false)
                    },
                  },
                  {
                    label: t("delete"),
                    key: "delete",
                    icon: <DeleteIcon />,
                    onClick: (e) => {
                      e.stopPropagation();
                      if (father == "contact") {
                        handleDelete(contactId)
                        setShowOptionsPopup(false)
                        setShowPopupNewContact(false)
                      } else if (father == "asset") {
                        handleDelete(assetId)
                        setShowOptionsPopup(false)
                        setShowPopupNewAsset(false)
                      } else if (father == "transaction") {
                        handleDelete(docId)
                        setShowOptionsPopup(false)
                        setShowNewBill(false)
                      }
                    },
                  },
                ]}
              />
            }


          </div>
        </div>
        <div>
        </div>
        <div ref={scrollRef} style={customStyleContentContainer}
          className={`${styles.contentContainer} ${reverseMobile && styles.reverseMobile} ${profileImageCenter && styles.profileImageCenter} ${type === "popup" && styles.popupContentContainer}`}
        >
          {children}
        </div>
      </div>
    </>
  );
};

export default ModalTemplate;
