import React, { useEffect, useRef, useState } from "react";
import styles from "./ModalTemplate.module.css";
import Button from "../Button/Button";
import { ReactComponent as ArrowDown } from "../../assets/ArrowLeftWhite.svg";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { setFatherNewContact, sliceSetShowNewBill } from "../../../../slices/contactsSlices";
import { ReactComponent as HorizontalDots } from "../../assets/S3/horizontalDots.svg";
import { ReactComponent as SaveIcon } from "../../assets/saveIcon.svg";
import { ReactComponent as PencilIcon } from "../../assets/pencilEdit.svg";
import { ReactComponent as OpenEyeNewBill } from "../../assets/openEyeNewBill.svg";
import { ReactComponent as PadlockIcon } from "../../assets/padlockIcon.svg";
import OptionsPopup from "../../components/OptionsPopup/OptionsPopup";
import { setFatherNewAsset } from "../../../../slices/assetsSlices";
import { deleteAssets } from "../../../../actions/assets";
import { deleteContacts } from "@src/actions/contacts";
import { deleteRowTable, getTableData } from "../../../../actions/user";
import CustomDropdown from "../CustomDropdown/CustomDropdown";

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
  setSelectedOptionState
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
    onClick()
    e.stopPropagation()


  };

  const handleActionSave = (e) => {
    actionSave(e)

  };

  const handleDelete = async (clientSelected) => {
    try {
      if (tableId) {

        await dispatch(deleteRowTable({ tableId, rowId: clientSelected }))
        dispatch(getTableData(tableId))
      } else if (father == "contact") {
        await dispatch(
          deleteContacts({ contactsSelected: clientSelected })
        ).unwrap();
        fnContact();
      } else {

        await dispatch(
          deleteAssets({ clientSelected })
        ).unwrap();
        fn();
      }
    } catch (error) {
      console.error("Error eliminando assets:", error);
    }
  }


  return (
    <>
      <div className={type !== "popup" && styles.bg} onClick={() => onClick()}></div>
      <div style={customStyleModalTemplate}
        className={`${type !== "popup" && styles.modalTemplate}  ${type !== "popup" && isAnimating ? styles.scaleDown : styles.scaleUp}`}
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
                <CustomDropdown
                  options={stateOptions}
                  placeholder={'onlyState'}
                  setSelectedOption={setSelectedOptionState}
                  selectedOption={selectedOptionState}
                  father={"stateNewBill"}
                  customSelectedOption={{display: 'flex', alignItems: 'center', gap: '10px'}}
                  generalStyleFilterSort={{background:"white", border: "1px solid #00000010", borderRadius:"8px"}}
                  arrowColorCustom={"#757575"}
                />
                {/* <Button type="white" action={saveDraft}>
                  {t('saveDraft')}
                </Button> */}
                <Button type="white" headerStyle={{padding: "2px 8px", borderRadius:"10px"}} action={() => setSeeBill(true)}>
                  <OpenEyeNewBill />
                  {t('preview')}
                </Button>
                <Button type="white" headerStyle={{padding: "2px 8px", borderRadius:"10px"}} >
                  <input type="checkbox" />
                  {t('recurrentDocument')}
                </Button>
                <Button headerStyle={{padding: "2px 8px", borderRadius:"10px"}} action={() => saveDocument('pending')}>
                  <SaveIcon />
                  {t('save')}
                </Button>
                <Button headerStyle={{padding: "2px 8px", borderRadius:"10px"}} >
                  <div className={styles.approveDocumentIcon}>
                    <PadlockIcon />
                  </div>
                  {t('approveDocument')}
                </Button>
                <Button type="white" headerStyle={{padding: "2px 8px", borderRadius:"10px"}} >
                <div ref={dotsButtonRef} className={styles.dotsVerticalContainer} >
                <HorizontalDots />
              </div>
                </Button>
                <div className={styles.buttonXContainer}>
                <Button headerStyle={{padding: "2px 8px", backgroundColor: "#9C9E9D", borderRadius:"10px", display:"flex", alignItems:"center", justifyContent:"center"}} >
                  <div className={styles.xContainer}>
                    x
                  </div>
                </Button>
                </div>
              </>
            ) : (
              type !== "popup" &&
              <Button action={() => handleCloseNewClient()} type="white">
                {t('cancel')}
              </Button>
            )}
   
            {!bill && (

              type !== "popup" && <Button headerStyle={customStyleButtonHeader} action={(e) => handleActionSave(e)}>
                {newContact ? <div className={styles.saveIconContainer}> <SaveIcon /> {t('save')}</div> : <div className={styles.saveIconContainer}> <SaveIcon /> {t('update')}</div>}
              </Button>
            )}

            {type === "popup" &&
              <div ref={popupButtonRef} className={styles.dotsContainer} onClick={() => setShowOptionsPopup(!showOptionsPopup)}>
                <HorizontalDots />
              </div>
            }

            {showOptionsPopup && type === "popup" &&

              <OptionsPopup
                style={{ position: "fixed", width: "fit-content" }}
                close={() => setShowOptionsPopup(false)}
                father={type}
                options={[
                  {
                    label: t("edit"),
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
                    label: t("delete"),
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
