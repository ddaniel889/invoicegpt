import React from "react";
import styles from "./ModalTemplate.module.css";
import Button from "../Button/Button";
import { ReactComponent as ArrowDown } from "../../assets/ArrowLeftWhite.svg";
import { ReactComponent as RedTrash } from "../../assets/redTrash.svg";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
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
  assets
}) => {
  const [t] = useTranslation("Contacts");
  const navigate = useNavigate();

  const handleCloseNewClient = () => {
    onClick()
    setTimeout(() => {
      assets && navigate(`/admin/assets`)
    //  assets ? navigate(`/admin/assets`) : navigate(`/admin/contacts`)
    }, 300);
  };

  const handleActionSave = (e) => {
    actionSave(e)
    setTimeout(() => {
      assets && navigate(`/admin/assets`)
      // assets ? navigate(`/admin/assets`) : navigate(`/admin/contacts`)
    }, 300);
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
                <Button action={() => setShowNewBill(true)}>{t('newInvoice')}</Button>
              </>
            )}

            <Button action={(e) => handleActionSave(e)}>
              {newContact ? t('save') : t('update')}
            </Button>
          </div>
        </div>
        <div>
          {!newContact && (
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
