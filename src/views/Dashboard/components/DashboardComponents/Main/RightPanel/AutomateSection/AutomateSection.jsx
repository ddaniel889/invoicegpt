import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next';
import React, { useState } from 'react'
import CardAutomate from '../../../../../screens/Automate/Components/CardAutomate/CardAutomate';
import AutomateDataComponent from '../../../../../screens/Automate/utils/automatesJson';

const AutomateSection = () => {
  const { t } = useTranslation();
  const { userAutomations } = useSelector((state) => state.automate);

  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [selectedAutomateToDelete, setSelectedAutomateToDelete] = useState(null);
  const [hideAutomate, setHideAutomate] = useState(false);
  const [roleAutomate, setRoleAutomate] = useState('');

  const [selectedOption, setSelectedOption] = useState({
    [t("alphabeticOrder")]: "A-Z",
    [t("orderByType")]: t("all"),
  });

  const handleShowContentAutomate = () => {
  };

  const handleCloseNewClient = () => {
  };

  const close = () => {
  };


  let filteredData = userAutomations ? [...userAutomations] : [];

  const data = AutomateDataComponent();

  return (
    <div>
      {filteredData?.length > 0 &&
        filteredData
          .sort((a, b) => {
            const order = selectedOption[t("alphabeticOrder")];
            const nameA = (
              a.inputValue ||
              a.type ||
              ""
            ).toLowerCase();
            const nameB = (
              b.inputValue ||
              b.type ||
              ""
            ).toLowerCase();
            if (order === "A-Z") return nameA.localeCompare(nameB);
            if (order === "Z-A") return nameB.localeCompare(nameA);
            return 0;
          })
          .slice(page * limit, (page + 1) * limit)
          .map((card, i) => {
            const filteredAutomation = data.find(
              (automation) => automation?.type === card?.type
            );
            return (
              <CardAutomate
                key={card.id}
                index={i}
                loadingTime={card.selectedActionFrequency || 0}
                fullContent={true}
                type={filteredAutomation?.type}
                handleShowContentAutomate={handleShowContentAutomate}
                name={filteredAutomation?.automateName}
                nameTitle={card.inputValue}
                image={filteredAutomation?.image}
                rol={filteredAutomation?.role}
                automationData={card}
                isBorders={true}
                last={i === filteredData.length - 1}
                id={card.id}
                fromWhere={"selectedAutomate"}
                searchTerm={searchTerm}
                handleCloseNewClient={handleCloseNewClient}
                showDeletePopup={showDeletePopup}
                setShowDeletePopup={setShowDeletePopup}
                setSelectedAutomateToDelete={
                  setSelectedAutomateToDelete
                }
                close={close}
                setHideAutomate={setHideAutomate}
                setRoleAutomate={setRoleAutomate}
              />
            );
          })}
    </div>
  );
};

export default AutomateSection;