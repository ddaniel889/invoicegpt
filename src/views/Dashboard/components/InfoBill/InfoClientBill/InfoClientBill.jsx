import React, { useState, useRef } from "react";
import styles from "./InfoClientBill.module.css";
import emptyImage from "../../../assets/ImageEmpty.svg";
import profile1 from "../../../assets/profile1.png";
import profile2 from "../../../assets/profile2.png";
import profile3 from "../../../assets/profile3.png";
import { ReactComponent as Lupa } from "../../../assets/searchGray.svg";
import { ReactComponent as PlusIconGray } from "../../../assets/plusIconGray.svg";
import ContactsPopup from "../../ContactsPopup/ContactsPopup";
import { useDispatch } from "react-redux";
import { updateContactId } from "../../../../../actions/docs";

const InfoClientBill = ({
  name,
  address,
  setShowNewContact,
  textareaPlaceHolder,
  textHeader = "De",
  placeholderInput = "Buscar contacto...",
  showSearch = true,
  type,
  contact,
  setStateContact,
  stateDoc,
}) => {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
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
                  }}
                >
                  Eliminar Contacto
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
                  {editing ? "Guardar" : "Editar"}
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
            <textarea
              disabled={!editing}
              value={contact?.address}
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
              setShowNewContact={setShowNewContact}
              type={type}
              inputValue={inputValue}
            />
          )}
        </div>
      ) : (
        <textarea
          placeholder={textareaPlaceHolder}
          disabled={!editing}
        ></textarea>
      )}
    </div>
  );
};

export default InfoClientBill;
