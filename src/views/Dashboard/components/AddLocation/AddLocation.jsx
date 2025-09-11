import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useEffect, useState } from "react";
import styles from "./AddLocation.module.css";
import Button from "../Button/Button";
import DetailsBillLabelCorporative from "../InfoContact/DetailsBillLabel/DetailsBillLabelCorporative/DetailsBillLabelCorporative";
import DiscardChange from "../DiscardChange/DiscardChange";
import HeaderCard from "../HeaderCard/HeaderCard";
import { createVariable, getVariable } from "../../../../actions/user";
import { getTableDataFiltered } from "../../../../actions/user";
import { updateVariableTableData } from "../../../../actions/user";
import useCloseOnEsc from "../../../../utils/useClose";

const AddLocation = ({
  setShowLocationModal,
  isAnimating,
  setIsAnimating,
  setLocation,
  billingDetails, 
  setBillingDetails,
  showButtonsOptions,
  setUserData,
  userData,
  tableDataMap
}) => {
  const [t] = useTranslation("InfoBill");
  const [selectedRow, setSelectedRow] = useState(null);
  const [Locationes, setLocationes] = useState([]);
  const [LocationName, setLocationName] = useState("");
  const [population, setPopulation] = useState('')
  const [zipCode, setZipCode] = useState('')
  const [province, setProvince] = useState('')
  const [country, setCountry] = useState('')
  const [selectedLocation, setSelectedLocation] = useState(0);
  const [selectedBill,setSelectedBill]= useState(null)
  const dispatch = useDispatch()
  const variables = useSelector((state) => state.variables.variables);


  const handleRowClick = (index) => {
    setSelectedRow(index === selectedRow ? null : index);
  };
  
  const handleAddLocation = async (billingDetailsUpdated) => {
    if (billingDetailsUpdated.length > 0) {
     
      await dispatch(createVariable({
        variableData: {
          locations: billingDetailsUpdated,
          type: "location",
          category: "location",
          title: "location",
        },
      }))
  
    }
    setUserData((prev) => ({
      ...prev,
      selectedLocation: selectedBill,
    }))
  
    await dispatch(getVariable({ type: "location" }));
    console.log("userData", userData)
    let tableMain = tableDataMap[userData.tableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]
    console.log("tableMain", tableMain)
    let parameter = tableMain.variables.find(param => param.name === "locations")
    let newbillingDetailsUpdated = []
    console.log("parameter", parameter)
    console.log("billingDetailsUpdated", billingDetailsUpdated)
    if(billingDetailsUpdated.length > 0){
      newbillingDetailsUpdated = billingDetailsUpdated.map(detail => ({ ...detail, id: detail._id }))
    }
    parameter = {
      ...parameter,
      infoBill: newbillingDetailsUpdated
    }


    await dispatch(updateVariableTableData({tableId: userData.tableId,
      mainId: tableDataMap[userData.tableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
       data: {editParameter: {name: parameter.name, id: parameter.id, parameter: parameter}}}))
     await dispatch(getTableDataFiltered({tableId: userData.tableId}))


    
  };
  

  useEffect(() => {
    if (variables?.data?.[0]?.locations?.length && billingDetails.length === 0) {
      const clonedData = variables.data[0].locations.map(detail => ({ ...detail }));
      setBillingDetails(clonedData);
    }

    if(userData?.selectedLocation && selectedBill === null){
      setSelectedBill(userData.selectedLocation)
    }
  }, [userData, billingDetails.length, variables]);
  


  useEffect(() => {
    dispatch(getVariable({ type: "location" }));
  }, []);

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



  const handleSaveUpgrade = async (billingDetailsUpdated) => {
    handleAddLocation(billingDetailsUpdated)
  };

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
    setLocation(selectedBill)
    handleAddLocation(billingDetails)
    handleCloseNewClient();
  }}
>
  {t('select')}
</Button>

        </HeaderCard>
        <div className={styles.addLocationContent}>


        <DetailsBillLabelCorporative
            user={variables}
            billingDetails={billingDetails}
            setBillingDetails={setBillingDetails}
            handleSave={handleSaveUpgrade}
            showButtonsOptions={showButtonsOptions}
            setSelectedBill={setSelectedBill}
            selectedBill={selectedBill}
            />
            </div>
       
      </div>
    </div>
  );
};

export default AddLocation;
