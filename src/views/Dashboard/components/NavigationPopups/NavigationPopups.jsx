import React from "react";
import styles from "./NavigationPopups.module.css";
import ContactAssetNavigation from "./ContactAssetNavigation/ContactAssetNavigation";
import BillNavigation from "./BillNavigation/BillNavigation";
import AgentNavigation from "./AgentNavigation/AgentNavigation";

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
  showCreateParameter,
  data,
  setShowTestAgent,
  handleAddScheduledResponse
}) => {
  const components = [
    {
      types: ["asset", "contact"],
      Component: () => (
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
      ),
    },
    {
      types: ["bill"], // puedes agregar más tipos si aplica
      Component: () => (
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
      ),
    },
    {
      types: ["agent"], // puedes agregar más tipos si aplica
      Component: () => (
        <AgentNavigation
        setParameters={setParameters}
        parameters={parameters}
          setShowNewBill={setShowNewBill}
          setShowDiscountModalNavigation={setShowDiscountModalNavigation}
          setShowTaxModalNavigation={setShowTaxModalNavigation}
          docsId={docsId}
          data={data}
          setShowTestAgent={setShowTestAgent}
          handleAddScheduledResponse={handleAddScheduledResponse}
        />
      ),
    },
  ];

  const matched = components.find((item) => item.types.includes(type));

  return (
    <div className={`${styles.navigationPopupsContainer} ${type == 'bill' && styles.navigationPopupsContainerBill}`}>
      {matched ? matched.Component() : null}
    </div>
  );
};

export default NavigationPopups;
