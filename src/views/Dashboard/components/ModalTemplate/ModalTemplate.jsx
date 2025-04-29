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
  contact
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
              {typeTextHeader} {text}
            </h3>
          </div>
          <div className={styles.buttonContainer}>
            {(!sliceNewContactProp && assets) && (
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
                <Button action={() =>  dispatch(sliceSetShowNewBill())}>{t('newInvoice')}</Button>
              </>
            )}

            <Button action={(e) => handleActionSave(e)}>
              {sliceNewContactProp ? t('save') : t('update')}
            </Button>
          </div>
        </div>
        <div>
          {!sliceNewContactProp && (
            <div className={styles.deleteContact} onClick={handleDelete}>
              <RedTrash className={styles.icon} /> {t('delete')} {text}
            </div>
          )}
        </div>
        <div
          className={`${styles.contentContainer} ${reverseMobile && styles.reverseMobile}`}
        >
          {children}
        </div>
    
      </div>
    </>
  );
};

export default ModalTemplate;
