import React, { useState, useRef,useEffect } from "react";
import styles from "./InfoClientBill.module.css";
import emptyImage from "../../../assets/ImageEmpty.svg";
import { ReactComponent as Lupa } from "../../../assets/searchGray.svg";
import ContactsPopup from "../../ContactsPopup/ContactsPopup";
import { useDispatch } from "react-redux";
import { getOneDocsById, updateContactId } from "../../../../../actions/docs";
import { createAsset } from "../../../../../actions/assets";
import { useTranslation } from "react-i18next";
import NewAsset from "../../NewAsset/NewAsset"
import NewContact from "../../NewContact/NewContact";


const InfoClientBill = ({

  setShowNewContact,
  textareaPlaceHolder,
  textHeader ,
  placeholderInput ,
  showSearch = true,
  type,
  contact,
  setStateContact,
  stateDoc,
  setStateAsset,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation("InfoBill");

 const [newAsset, setNewAsset] = useState(false)
  const [newContact, setNewContact]= useState(false)
  const [editing, setEditing] = useState(true);
  const [isFocused, setIsFocused] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [toggleInputs, setToggleInput] = useState(true);
  const [contacts, setContacts] = useState([]);
  const [showContact, setShowContact] = useState(true);


  const contactsRef = useRef(null);

  const handleContactClick = (contact) => {
    setShowContact(true);
    setStateContact(contact);
    setEditing(true);
    console.log("seleccionando contacto", contact);
    // setSelectedContact(contact);
    setInputValue(contact.contactName);
    setIsFocused(false); // Cierra el dropdown después de seleccionar
  };

  const handleAssetClick = async(asset) => {
    console.log("asset antes de modificar:", asset);
    console.log("id del doc:", stateDoc);
  
    // Cambiar el docId (por ejemplo, asignar un nuevo docId)
    const modifiedAsset = {
      ...asset,
      _rev: undefined,
      _id: undefined,
      docId: stateDoc._id, // Aquí asignas el nuevo docId que necesitas
    };
  
    console.log("asset después de modificar:", modifiedAsset);
  
    // Ahora despachas el asset con el nuevo docId
   await dispatch(
      createAsset({
        assetData: modifiedAsset,
      })
    );

    const response = await dispatch(
      getOneDocsById({
        docId: stateDoc._id,
      })
    );
    if (response.payload) {
      setStateAsset(response.payload.assets)
    }
  };
  
  // Manejar clics fuera del contenedor de contactos
  const handleBlur = (event) => {
    setTimeout(() => {
      if (
        contactsRef.current &&
        !contactsRef.current.contains(event.relatedTarget)
      ) {
        setIsFocused(false);
      }
    }, 100);
  };

  return (
    <div className={styles.columnInfoBill}>
      {showSearch && (
        <div className={styles.headerInfoBill}>
          <p>{textHeader}</p>
          <div className={styles.search}>
            {!contact || !showContact ? (
              <div className={styles.searchContactContainer}>
                <Lupa
                  className={styles.icon}
                  onClick={() => setToggleInput((prev) => !prev)}
                />
              </div>
            ) : (
              <>
                <div
                  className={styles.button}
                  onClick={() => {
                    setEditing(true);
                    setShowContact(false);
                    setStateContact({  })
                  }}
                >
                  {t('deleteContact')}
                </div>
                <div
                  className={styles.button}
                  onClick={() => {
                    setEditing((prev) => !prev);
                    if (editing) {
                      dispatch(
                        updateContactId({
                          docId: stateDoc._id,
                          contactId: contact._id,
                        })
                      );
                    }
                  }}
                >
                  {editing ? t('save') : t('edit')}
                </div>
              </>
            )}
          </div>
        </div>
      )}
      {contact && showContact ? (
        <div className={styles.info}>
          <img src={contact?.image || emptyImage} alt="Profile picture" />
          <div className={styles.profile}>
            <input
              disabled={!editing}
              value={contact?.contactName}
              onChange={(e) =>
                setStateContact({ ...contact, contactName: e.target.value })
              }
            />
               <span className={styles.infoSpan}>
                        {t("typeContactName")}
                      </span>
            <textarea
              disabled={!editing}
              value={contact?.address}
              placeholder={textareaPlaceHolder}
              onChange={(e) =>
                setStateContact({
                  ...contact,
                  address: e.target.value,
                })
              }
            />
          </div>
        </div>
      ) : toggleInputs ? (
        <div
          className={styles.inputContainer}
          style={{ background: !editing && "transparent" }}
        >
          <Lupa />
          <input
            type="text"
            placeholder={placeholderInput}
            disabled={!editing}
            onFocus={() => setIsFocused(true)}
            onBlur={handleBlur}
            onChange={(e) => setInputValue(e.target.value)}
            value={inputValue}
            className={styles.searchContactInput}
          />
          {isFocused && inputValue.length > 0 && (
            // <div className={styles.contacts} ref={contactsRef}>
            //   {contacts.map((contact, index) => (
            //     <div
            //       key={index}
            //       className={styles.contact}
            //       onMouseDown={() => handleContactClick(contact)}
            //     >
            //       <img
            //         src={contact.imgUrl || emptyImage}
            //         width={30}
            //         height={30}
            //         alt=""
            //       />
            //       <div>
            //         <p>{contact.name}</p>
            //         <span>
            //           {contact.email}, {contact.address}
            //         </span>
            //       </div>
            //     </div>
            //   ))}
            //   <div
            //     className={styles.newContactInfoClient}
            //     onClick={() => {
            //       setShowNewContact(true);
            //     }}
            //   >
            //     <PlusIconGray /> Nuevo contacto
            //   </div>
            // </div>
            <ContactsPopup
              ref={contactsRef}
              handleContactClick={handleContactClick}
              handleAssetClick={handleAssetClick}
              setShowNewContact={setShowNewContact}
              type={type}
              inputValue={inputValue}
              setNewContact={setNewContact}
              setNewAsset={setNewAsset}
            />
          )}
        </div>
      ) : (
        <textarea
          placeholder={textareaPlaceHolder}
          disabled={!editing}
        ></textarea>
      )}
      {newContact && <NewContact setNewContact={setNewContact}/>}
      {newAsset && (<NewAsset  setNewAsset={setNewAsset}/>)} 
    </div>
  );
};

export default InfoClientBill;
