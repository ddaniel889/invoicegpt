import React, { useState, forwardRef } from "react";
import styles from "./ContactsPopup.module.css";
import profile1 from "../../assets/profile1.png";
import profile2 from "../../assets/profile2.png";
import profile3 from "../../assets/profile3.png";
import emptyImage from "../../assets/ImageEmpty.svg";
import { ReactComponent as PlusIconGray } from "../../assets/plusIconGray.svg";

// Usar forwardRef para poder pasar la referencia correctamente
const ContactsPopup = forwardRef(
  ({ handleContactClick, setShowNewContact }, ref) => {
    const [contacts, setContacts] = useState([
      {
        name: "Nombre de la Cuenta 1",
        email: "email1@example.com",
        address:
          "Email adress, Dirección, Población, Provincia, Código Postal, País 1",
        imgUrl: profile1,
      },
      {
        name: "Nombre de la Cuenta 2",
        email: "email2@example.com",
        address:
          "Email adress, Dirección, Población, Provincia, Código Postal, País 2",
        imgUrl: profile2,
      },
      {
        name: "Nombre de la Cuenta 3",
        email: "email3@example.com",
        address:
          "Email adress, Dirección, Población, Provincia, Código Postal, País 3",
        imgUrl: profile3,
      },
    ]);

    return (
      <div className={styles.contacts} ref={ref}>
        {contacts.map((contact, index) => (
          <div
            key={index}
            className={styles.contact}
            onMouseDown={() => handleContactClick(contact)}
          >
            <img
              src={contact.imgUrl || emptyImage}
              width={30}
              height={30}
              alt=""
            />
            <div>
              <p>{contact.name}</p>
              <span>
                {contact.email}, {contact.address}
              </span>
            </div>
          </div>
        ))}
        <div
          className={styles.newContactInfoClient}
          onClick={() => {
            setShowNewContact(true);
          }}
        >
          <PlusIconGray /> Nuevo contacto
        </div>
      </div>
    );
  }
);

export default ContactsPopup;
