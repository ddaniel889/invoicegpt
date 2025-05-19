import React, { useEffect } from "react";
import styles from "./ModalTemplate.module.css";
import Button from "../Button/Button";
import { ReactComponent as ArrowDown } from "../../assets/ArrowLeftWhite.svg";
import { ReactComponent as RedTrash } from "../../assets/redTrash.svg";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { sliceSetShowNewBill } from "../../../../slices/contactsSlices";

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
  saveDocument
}) => {
  const [t] = useTranslation("Contacts");
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const {sliceNewContactProp} = useSelector(state => state.contacts)

  const handleCloseNewClient = () => {
    onClick()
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
      <div className={styles.bg} onClick={() => onClick()}></div>
      <div
        className={`${styles.modalTemplate}  ${isAnimating ? styles.scaleDown : styles.scaleUp}`}
      >
        <div className={styles.modalTemplateHeader}>
          <div className={styles.modalTemplateInfo}>
            <Button
              action={() => {
              // onClick();
              handleCloseNewClient()
              }}
              headerStyle={{ padding: "8px 12px" }}
            >
              <ArrowDown />
            </Button>
            {/* <div className={styles.iconContainer} onClick={() => onClick()}>
              <ArrowDown className={styles.icon} />
            </div> */}
            <h3>
            {newContact ? t('new') : t('update')} {text}
              {/* {typeTextHeader} {text} */}
            </h3>
          </div>
          <div className={styles.buttonContainer}>
            {(!newContact && assets) && (
              <>
                <Button
                  type={"white"}
                  action={() =>{
                    navigate(`/admin/contacts/${selectedContact._id}`)
                    // console.log('selectedcontact', selectedContact)
                  }}
                >
                  {t('seeTransactions')}
                </Button>
                {/* <Button action={() => setShowNewBill(true)}>{t('newInvoice')}</Button> */}
                {/* <Button action={() =>  dispatch(sliceSetShowNewBill())}>{t('newInvoice')}</Button> */}
              </>
            )}
{bill ? (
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

  <Button action={() => handleCloseNewClient()} type="white">
              {t('cancel')}
            </Button>
            )}
            {(!newContact && assets) && (
              <>
            
                {/* <Button action={() => setShowNewBill(true)}>{t('newInvoice')}</Button> */}
                <Button action={() =>  dispatch(sliceSetShowNewBill())}>{t('newInvoice')}</Button>
              </>
            )}
         {!bill && (
             <Button action={(e) => handleActionSave(e)}>
             {newContact ? t('save') : t('update')}
           </Button>
         )}
          </div>
        </div>
        <div>
        </div>
        <div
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
