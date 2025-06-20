import React, { useEffect, useRef,useState } from "react";
import styles from "./ModalTemplate.module.css";
import Button from "../Button/Button";
import { ReactComponent as ArrowDown } from "../../assets/ArrowLeftWhite.svg";
import { ReactComponent as RedTrash } from "../../assets/redTrash.svg";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { sliceSetShowNewBill } from "../../../../slices/contactsSlices";
import { ReactComponent as HorizontalDots } from "../../assets/S3/horizontalDots.svg";

const ModalTemplate = ({
  children,
  onClick,
  actionSave,
  text,
  isAnimating,
  newContact,
  selectedContact,
  typeTextHeader = "Nuevo",
  reverseMobile,
  handleDelete,
  setShowNewBill,
  assets,
  contact,
  profileImageCenter,
  setShowNewContact,
  bill,
  saveDocument,
  type,
  customStyleModalTemplateHeader,
  customStyleContentContainer,
  customStyleButtonContainer,
  customStyleButtonHeader,
  customStyleModalTemplate,
  father
}) => {
  const [t] = useTranslation("Contacts");
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const {sliceNewContactProp} = useSelector(state => state.contacts)
  const [currentScroll, setCurrentScroll] = useState()


   const scrollRef = useRef();
  
  useEffect(() => {
    const div = scrollRef.current;
  
    const handleScroll = () => {
      // console.log("Scroll en el div:", div.scrollTop);
      setCurrentScroll(div.scrollTop)
    };
  
    div.addEventListener("scroll", handleScroll);
    return () => div.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCloseNewClient = (e) => {
    onClick()
    e.stopPropagation()
    // setTimeout(() => {
    //   assets && navigate(`/admin/assets`)
    //   contact && navigate(`/admin/contacts`)
    // }, 250);
  };

  const handleActionSave = (e) => {
    actionSave(e)
    // setTimeout(() => {
    //   assets && navigate(`/admin/assets`)
    //   contact && navigate(`/admin/contacts`)
    // }, 250);
  };

  return (
    <>
      <div className={ type !== "popup" && styles.bg} onClick={() => onClick()}></div>
      <div style={customStyleModalTemplate}
        className={`${ type !== "popup" && styles.modalTemplate}  ${ type !== "popup" && isAnimating ? styles.scaleDown : styles.scaleUp}`}
      >
        <div className={styles.modalTemplateHeader} style={{position: type === "popup" && currentScroll >= 160 ? "sticky" : "static",...customStyleModalTemplateHeader }} >
          <div className={styles.modalTemplateInfo}>
            <Button
              action={(e) => {
              // onClick();
              handleCloseNewClient(e)
              }}
              headerStyle={{ padding: type === "popup" ?"4px 6px" : "8px 12px" }}
            >
              <ArrowDown />
            </Button>
            {/* <div className={styles.iconContainer} onClick={() => onClick()}>
              <ArrowDown className={styles.icon} />
            </div> */}
            {type !== "popup" && 
            <h3>
            {newContact ? t('new') : t('update')} {text}
              {/* {typeTextHeader} {text} */}
            </h3>}
          </div>
          <div className={styles.buttonContainer} >
            {(!newContact && assets) && (
             type !== "popup" &&  <>
                <Button
                  type={"white"}
                  action={() =>{
                    navigate(`/admin/contacts/${selectedContact._id}`)
                  }}
                >
                  {t('seeTransactions')}
                </Button>
                {/* <Button action={() => setShowNewBill(true)}>{t('newInvoice')}</Button> */}
                {/* <Button action={() =>  dispatch(sliceSetShowNewBill())}>{t('newInvoice')}</Button> */}
              </>
            )}
{type !== "popup" && bill ? (
<>
<Button type="white">
  {t('saveDraft')}
</Button>
<Button>
  {t('previewData')}
</Button>
<Button action={saveDocument}>
  {t('saveAndSend')}
</Button>
</>
) : (
type !== "popup" && 
  <Button action={() => handleCloseNewClient()} type="white">
              {t('cancel')}
            </Button>
            )}
            {(!newContact && assets) && (
            type !== "popup" &&   <>
            
                {/* <Button action={() => setShowNewBill(true)}>{t('newInvoice')}</Button> */}
                <Button action={() =>  dispatch(sliceSetShowNewBill())}>{t('newInvoice')}</Button>
              </>
            )}
         {!bill && (
         
           type !== "popup" &&  <Button headerStyle={customStyleButtonHeader} action={(e) => handleActionSave(e)}>
             { newContact ? t('save') : t('update')}
           </Button>
         )}
         {/* {type === "popup" &&  <Button headerStyle={customStyleButtonHeader} action={(e) => handleActionSave(e)}>
             {  father == "asset" ? t('saveAsset') :  t('saveContact')}
           </Button>} */}
           {/* {type === "popup" && father == "transaction" &&
<Button action={saveDocument}>
  {t('saveDocument')}
</Button>
           } */}
           {type === "popup" && <HorizontalDots/>}


          </div>
        </div>
        <div>
        </div>
        <div ref={scrollRef} style={customStyleContentContainer}
          className={`${styles.contentContainer} ${reverseMobile && styles.reverseMobile} ${profileImageCenter && styles.profileImageCenter}`}
          >
          {children}
          </div>
    
          {/* {!newContact && (
            <div className={styles.deleteContact} onClick={handleDelete}>
              <RedTrash className={styles.icon} /> {t('delete')} {text}
            </div>
          )} */}
      </div>
    </>
  );
};

export default ModalTemplate;
