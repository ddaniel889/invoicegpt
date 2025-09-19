import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import React from 'react'
import styles from '../CardExplore/CardExplore.module.css';
import { ReactComponent as StarMarketplace } from "../../../assets/starMarketplace.svg"
import Button from '../../../components/Button/Button';
import { setShowModal } from "../../../../../slices/userSlices";

const DocumentCard = ({document}) => {
    const [t] = useTranslation("ChatView");
    const dispatch = useDispatch();
  return (
        <div className={styles.documentCard}  onClick={() => {
            dispatch(
              setShowModal({
                modal: "infoExploreCommunity",
                type: "document",
                selectedOptionCommunity: document,
              })
            );
          }}>
            <div className={styles.documentCardImage}>
                {document?.image ? <img src={document?.image} alt="ImageEmpty" /> : <div className={styles.imageDefault}></div>}
            </div>
            <div className={styles.documentCardContent}>
                <p className={styles.titleDocumentCard}>{document?.title || '.txt'}</p>
                <div className={styles.categoryConceptContainer}>
                    <p>{document?.category || t('category')}</p>
                    <span>{document?.concept || t('concept')}</span>
                </div>
                <div className={styles.textContainer}>
            <span className={styles.colorGrey}>{t(`${t('usedBy')} 99 ${t('users')}`)}</span>
            <StarMarketplace />
          </div>
                <div className={styles.buttonsContainer}>
                    <Button headerStyle={{borderRadius:"999px"}}>{t('saveTemplate')}</Button>
                    <Button headerStyle={{borderRadius:"999px",fontWeight:"bold"}} type='white'>{t('buyTemplate')} <div className={styles.priceDocumentCard}>{t('price')}</div></Button>
                </div>
            </div>
    </div>
  )
}

export default DocumentCard