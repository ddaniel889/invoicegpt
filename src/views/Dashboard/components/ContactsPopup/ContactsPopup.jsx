import React, { useState, forwardRef, useEffect } from "react";
import styles from "./ContactsPopup.module.css";
import emptyImage from "../../assets/ImageEmpty.svg";
import { ReactComponent as PlusIconGray } from "../../assets/plusIconGray.svg";
import { useDispatch, useSelector } from "react-redux";
import { getAllContacts, getContactImage } from "../../../../actions/contacts";

const ContactsPopup = forwardRef(
  ({ handleContactClick, setShowNewContact, type, inputValue }, ref) => {
    const dispatch = useDispatch();

    const { contacts, loading } = useSelector((state) => state.contacts);
    const [contactImages, setContactImages] = useState({});

    useEffect(() => {
      dispatch(
        getAllContacts({
          search: inputValue,
          limit: 3,
        })
      );
    }, [dispatch, inputValue]);

    useEffect(() => {
      const fetchImages = async () => {
        const imageMap = {};
        for (const contact of contacts) {
          try {
            const response = await dispatch(getContactImage({ contactId: contact._id }));
            imageMap[contact._id] = response.payload.image; // Ya es usable directamente en <img>
            console.log('responseresponseresponseresponse',response)
            console.log('imageMapimageMap',imageMap)
          } catch (err) {
            console.error(`Error al cargar imagen del contacto ${contact._id}:`, err);
          }
        }
        setContactImages(imageMap);
      };

      if (contacts.length > 0) {
        fetchImages();
      }
    }, [contacts]);

    return (
      <div className={styles.contacts} ref={ref}>
        {contacts.map((contact) => (
          <div
            key={contact._id}
            className={styles.contact}
            onMouseDown={() => handleContactClick(contact)}
          >
            <img
              src={contactImages[contact._id] || emptyImage}
              width={30}
              height={30}
              alt=""
            />
            <div>
              <p>{contact.contactName}</p>
              <span>
                {contact.email}, {contact.companyAddress}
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
