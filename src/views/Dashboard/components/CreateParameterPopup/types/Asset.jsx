import React, { useRef, useState } from "react";
import LabelParameters from "../LabelParameters";
import ContactsPopup from "../../ContactsPopup/ContactsPopup";
import { useTranslation } from "react-i18next";
import styles from "../CreateParameterPopup.module.css";
import imageEmpty from '../../../assets/ImageEmpty.svg'
import {ReactComponent as SearchGray} from '../../../assets/searchGray.svg'
import { FaChevronDown } from "react-icons/fa";
import { ReactComponent as WhiteXCloseIcon } from "../../../assets/WhiteXCloseIcon.svg";
import DeleteButton from "../../DeleteButton/DeleteButton";


const Asset = ({
    parameterData,
    setParameterData,
    handleChange,
    editingInput,
    setEditingInput,
  }) => {
    const [t] = useTranslation("Contacts");

    const [newAsset, setNewAsset] = useState(false);
    const [newContact, setNewContact] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [inputValue, setInputValue] = useState("");
  
    const assetRef = useRef(null);
  
    const handleContactClick = (asset) => {
        console.log('asset',asset)
      setInputValue('')
      setParameterData((prev) => ({
        ...prev,
        asset: [...(prev.asset || []), asset],
      }));
    };
  
    // Manejar clics fuera del contenedor de contactos
    const handleBlur = (event) => {
      setTimeout(() => {
        if (
          assetRef.current &&
          !assetRef.current.contains(event.relatedTarget)
        ) {
          setIsFocused(false);
        }
      }, 100);
    };
    const handleDeleteContact = (idToRemove) => {
      setParameterData((prev) => ({
        ...prev,
        asset: (prev.asset || []).filter((c) => c._id !== idToRemove),
      }));
    };
    
  return (
    <div>
    <LabelParameters
      value={parameterData.asset}
      text={"asset"}
      editingInput={editingInput}
      setEditingInput={setEditingInput}
    >
      <div className={styles.inputContainer}>
          <SearchGray/>
        <input
          type="text"
          placeholder={t("searchAsset")}
          onFocus={() => setIsFocused(true)}
          onBlur={handleBlur}
          onChange={(e) => setInputValue(e.target.value)}
          value={inputValue}
          className={styles.searchContactInput}
        /> 
        <FaChevronDown
           size={16}
           width={16}
           className={styles.chevronIcon}
           height={16}
           color={"#71717A"}
           />
        {isFocused && inputValue.length > 0 && (
          <ContactsPopup
            ref={assetRef}
            handleAssetClick={handleContactClick}
            type={"asset"}
            inputValue={inputValue}
            setNewContact={setNewContact}
            setNewAsset={setNewAsset}
          />
        )}
      </div>
    </LabelParameters>

    {parameterData?.asset?.map((asset) => (
      <div className={styles.contactContent}>
       <div>
       <img src={asset.image || imageEmpty} alt="" />
        <div className={styles.contactInfo}>
          <p>{asset?.name}</p>
          <span>{asset.description}</span>
          {/* {(() => {
            const bills = asset?.infoBill || [];
            const selectedBill = bills.find((b) => b.default) || bills[0];

            if (!selectedBill) return null; // No hay infoBill

            return (
              <div>
                <span>{selectedBill.address || t('address')}</span>
                <span>{selectedBill.population || t('population')}</span>
                <span>{selectedBill.province || t('province')}</span>
                <span>{selectedBill.zipCode || t('zipCode')}</span>
                <span>{selectedBill.country || t('country')}</span>
              </div>
            );
          })()} */}
        </div>
       </div>
        <DeleteButton
      action={() => handleDeleteContact(asset._id)}
      type="black"
      CustonIcon={WhiteXCloseIcon}
      customIconStyles={{
          height: "20px",
          minWidth: "20px",
          maxWidth: "20px",
          background: "#6E6E80",
        }}
    />
      </div>
    ))}
  </div>
  )
}

export default Asset