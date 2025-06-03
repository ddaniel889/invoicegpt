import React from "react";
import styles from "./NavigationPopups.module.css";
import ContactAssetNavigation from "./ContactAssetNavigation/ContactAssetNavigation";
import BillNavigation from "./BillNavigation/BillNavigation";
const NavigationPopups = ({
  type,
  setParameters,
  parameters,
  newContact,
  handleDelete,
  text,
  setInfoBill,
  infoBill,
  addAssetsLine,
  setShowNewBill,
  setShowDiscountModalNavigation,
  setShowTaxModalNavigation,
  docsId,
  setShowCreateParameter,
  showCreateParameter
}) => {
  return (
    <div className={styles.navigationPopupsContainer}>
      {type == "asset" || type == "contact" ? (
        <ContactAssetNavigation
          type={type}
          setParameters={setParameters}
          parameters={parameters}
          newContact={newContact}
          handleDelete={handleDelete}
          text={text}
          setShowCreateParameter={setShowCreateParameter}
          showCreateParameter={showCreateParameter}
        />
      ) : (
        <BillNavigation
          setInfoBill={setInfoBill}
          infoBill={infoBill}
          assets={infoBill?.assetLines}
          addAssetsLine={addAssetsLine}
          setShowNewBill={setShowNewBill}
          setShowDiscountModalNavigation={setShowDiscountModalNavigation}
          setShowTaxModalNavigation={setShowTaxModalNavigation}
          docsId={docsId}
          
        />
      )}
    </div>
  );
};

export default NavigationPopups;
