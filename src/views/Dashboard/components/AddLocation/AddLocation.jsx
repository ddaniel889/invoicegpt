import React, { useEffect, useState } from "react";
import HeaderCard from "../HeaderCard/HeaderCard";
import styles from "./AddLocation.module.css";
import DeleteButton from "../DeleteButton/DeleteButton";
import Button from "../Button/Button";
import DiscardChange from "../DiscardChange/DiscardChange";
import useCloseOnEsc from "../../../../utils/useClose";
import { createVariable, getVariable } from "../../../../actions/user";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
const AddLocation = ({
  setShowLocationModal,
  isAnimating,
  setIsAnimating,
  setLocation
}) => {
  const [t] = useTranslation("InfoBill");
  const [selectedRow, setSelectedRow] = useState(null);
  const [Locationes, setLocationes] = useState([]);
  const [LocationName, setLocationName] = useState("");
  const [LocationRate, setLocationRate] = useState("");
  const [isCompound, setIsCompound] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(0);
  const dispatch = useDispatch()
  const variables = useSelector((state) => state.variables.variables);

  const handleRowClick = (index) => {
    setSelectedRow(index === selectedRow ? null : index);
  };

  const handleAddLocation = async() => {
    if (LocationName.trim() === "") return;

    const newLocation = {
      title: LocationName,
      quantity: 0,
      compound: 'no',
      type: "location",
    };

    
    // Esperar a que la creación de la variable termine
    await dispatch(createVariable({ variableData: newLocation }));
  
    // Una vez que createVariable haya terminado, despachar getVariable
    dispatch(getVariable({ type: "location" }));
    setLocationName("");
    setLocationRate("");
    setIsCompound(false);
  };
 
  useEffect(() => {
    dispatch(getVariable({ type: "location" }));
  }, [dispatch]);

  useEffect(() => {
    setLocationes(Array.isArray(variables.data) ? variables.data : []);
  }, [variables]);
  

  const handleDeleteLocation = (index) => {
    setLocationes(Locationes.filter((_, i) => i !== index));
    setSelectedRow(null);
  };
  const [showDiscardChange, setShowDiscardChange] = useState(false);
  const handleCloseNewClient = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setShowLocationModal(false);
      setIsAnimating(false);
    }, 300);
  };


  useCloseOnEsc(setShowLocationModal)

  return (
    <div className={styles.overlay}>
      <div className={styles.bg} onClick={() => handleCloseNewClient()}></div>
      {showDiscardChange && (
        <DiscardChange
          actionSave={() => handleCloseNewClient()}
          actionDiscard={() => {
            setShowDiscardChange(false);
            handleCloseNewClient();
          }}
        />
      )}
      <div
        className={`${styles.addLocationContainer}  ${isAnimating ? styles.scaleDown : styles.scaleUp}`}
      >
        <HeaderCard title={t('selectLocation')} setState={setShowLocationModal}>
          <Button type="white" action={() => handleCloseNewClient()}>
            {t('cancel')}
          </Button>
          <Button
            action={() => {
                setLocation((prev) => ({...prev, name_store: selectedLocation}));
              handleCloseNewClient();
            //   handlePercentageChange(Number(selectedLocation), 'Location',true)
            }}
          >
            {t('select')}
          </Button>
        </HeaderCard>
        <div className={styles.addLocationContent}>
          <div className={styles.Locationes}>
            <div className={styles.column}>
              <p>{t('LocationName')}</p>
              <input
                type="text"
                placeholder={t('LocationName')}
                value={LocationName}
                onChange={(e) => setLocationName(e.target.value)}
              />
            </div>
            {/* <div className={styles.column}>
              <p>{t('LocationRate')}</p>
              <input
                type="number"
                placeholder="%"
                value={LocationRate}
                onChange={(e) => {
                  if (e.target.value <= 100 && e.target.value >= 0)
                    setLocationRate(e.target.value);
                }}
                min={0}
                max={100}
              />
            </div> */}
            {/* <div className={styles.compuesto}>
              <input
                type="checkbox"
                checked={isCompound}
                onChange={() => setIsCompound(!isCompound)}
              />
              <span>{t('compositeLocation')}</span>
            </div> */}
          </div>
          <div className={styles.tableLocationes}>
            <button onClick={handleAddLocation}>{t('addLocation')}</button>
            <table>
              <thead>
                <tr>
                  <th className={styles.small}></th>
                  <th className={styles.LocationName}>{t('LocationName')}</th>
                  {/* <th>{t('LocationRate')}</th> */}
                  {/* <th>{t('compositeLocation')}</th> */}
                  <th className={styles.small}></th>
                </tr>
              </thead>
              <tbody>
                {Locationes.map((Location, index) => (
                  <tr
                    key={index}
                    className={selectedRow === index ? styles.selectedRow : ""}
                    onClick={() => {
                      selectedRow !== index
                        ? setSelectedLocation(Location.title)
                        : setSelectedLocation(0);
                      handleRowClick(index);
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    <td className={styles.small}>
                      <input
                        type="checkbox"
                        checked={selectedRow === index}
                        readOnly
                      />
                    </td>
                    <td>{Location.title}</td>
                    {/* <td>{Location.quantity}%</td>
                    <td>{Location.compound}</td> */}
                    <td className={styles.small}>
                      <DeleteButton
                        action={(e) => {
                          e.stopPropagation();
                          handleDeleteLocation(index);
                        }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddLocation;
