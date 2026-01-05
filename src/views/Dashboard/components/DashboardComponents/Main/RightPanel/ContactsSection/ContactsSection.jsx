import { useSelector } from "react-redux";
import React, { useState } from "react";
import styles from "../RightPanel.module.css";
import DataItemCard from "../DataItemCard/DataItemCard";

const ContactsSection = () => {
  const { tables, contactsTable, assetsTable, docsTable, tablesFiltered } =
    useSelector((state) => state.user);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);

  const handleCopy = (contact) => {
    console.log("Copiando contacto:", contact);
  };

  const handleAddTags = (contact) => {
    console.log("Agregando tags a:", contact);
  };

  const handlePhoneClick = (contact) => {
    console.log("Llamando a:", contact);
  };

  const handleWebClick = (contact) => {
    if (contact.webSite) {
      window.open(contact.webSite, '_blank');
    }
  };

  const handleEmailClick = (contact) => {
    if (contact.companyEmail) {
      window.open(`mailto:${contact.companyEmail}`);
    }
  };

  const handleRemoveTag = (contact, tagIndex) => {
    const nuevasTags = contact.selectedTags.filter(
      (_, i) => i !== tagIndex
    );
    setSelectedTags(nuevasTags);
  };

  const handleOptionsClick = (contact) => {
    console.log("Opciones para:", contact);
  };

  return (
    <div>
      {contactsTable.map((contact) => (
        <DataItemCard
          key={contact._id}
          data={contact}
          type="contact"
          onCopy={handleCopy}
          onAddTags={handleAddTags}
          onPhoneClick={handlePhoneClick}
          onWebClick={handleWebClick}
          onEmailClick={handleEmailClick}
          onRemoveTag={handleRemoveTag}
          onOptionsClick={handleOptionsClick}
          showPercentage={true}
          showTransactions={true}
          className={styles.contactAssetItem}
        />
      ))}
    </div>
  );
};

export default ContactsSection;
