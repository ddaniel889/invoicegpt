import { useTranslation } from 'react-i18next';
import React, { useState, useEffect } from 'react';
import styles from '../../NewContact/NewContact.module.css';
import { ReactComponent as AddBlack } from "../../../assets/addBlack.svg";
import { ReactComponent as BlackCheckboxIcon } from "../../../assets/blackCheckboxIcon.svg";
import { ReactComponent as Pencil } from "../../../assets/pencilEdit.svg";
import Button, { ButtonDiferentContentScreen } from '../../Button/Button';
import DeleteButton from '../../DeleteButton/DeleteButton';
import DetailsBillInputs from '../../InfoContact/DetailsBillInputs/DetailsBillInputs';
import LabelParameters from '../LabelParameters';
import PayMethod from '../../PayMethod/PayMethod';

const Location = ({ parameterData, handleChange, editingInput, setEditingInput, setTypeLocation, setLocationState, locationParameter, data }) => {
  const [t] = useTranslation("Contacts");
  
  const [currentBill, setCurrentBill] = useState({
    id: null,
    address: "",
    population: "",
    province: "",
    zipCode: "",
    country: "",
    default: false
  });
  
  const [selectedBillIndex, setSelectedBillIndex] = useState(null);
  const [modifiedInfoBill, setModifiedInfoBill] = useState(false);
 const [infoBillMap, setInfoBillMap] = useState([])
  const [currentPayMethod, setCurrentPayMethod] = useState({
    bank: "",
    accountNumber: "",
    swift: "",
    routingNumber: "",
    currency: "",
    default: false,
  });
  
  const [editingIndexPayMethod, setEditingIndexPayMethod] = useState(null);

  const handleAddBillingDetail = (e) => {
    e.preventDefault();
    const newBill = {
      id: Date.now(),
      address: "",
      population: "",
      province: "",
      zipCode: "",
      country: "",
      default: false
    };
    
    setCurrentBill(newBill);
    setSelectedBillIndex(newBill.id);
    
    const updatedInfoBill = [...(parameterData.infoBill || []), newBill];
    setModifiedInfoBill(updatedInfoBill)
    handleChange({
      name: "infoBill",
      newValue: updatedInfoBill
    });
  };

  const handleSaveBillingDetail = () => {
    if (selectedBillIndex !== null) {
      const updatedInfoBill = (parameterData.infoBill || []).map((bill) =>
        bill.id === selectedBillIndex ? { ...currentBill } : bill
      );
      
      handleChange({
        name: "infoBill",
        newValue: updatedInfoBill
      });
      setModifiedInfoBill(updatedInfoBill)
      
      setSelectedBillIndex(null);
      setCurrentBill({
        id: null,
        address: "",
        population: "",
        province: "",
        zipCode: "",
        country: "",
        default: false
      });
    }
  };

  const handleEditBillingDetail = (id) => {
    const bill = (parameterData.infoBill || []).find(b => b.id === id);
    if (bill) {
      setCurrentBill(bill);
      setSelectedBillIndex(id);
    }
  };

  const handleDeleteBillingDetail = (id) => {
    const updatedInfoBill = (parameterData.infoBill || []).filter(bill => bill.id !== id);
    handleChange({
      name: "infoBill",
      newValue: updatedInfoBill
    });
    
    if (selectedBillIndex === id) {
      setSelectedBillIndex(null);
      setCurrentBill({
        id: null,
        address: "",
        population: "",
        province: "",
        zipCode: "",
        country: "",
        default: false
      });
    }
  };

  const handleBillingDetailChange = (key, value, index, id) => {
    setCurrentBill(prev => {
      const updated = { ...prev, [key]: value };
      
      if (key === "default" && value === true) {
        const updatedInfoBill = (parameterData.infoBill || []).map(bill => ({
          ...bill,
          default: bill.id === id
        }));
        handleChange({
          name: "infoBill",
          newValue: updatedInfoBill
        });
      }
      
      return updated;
    });
  };

  const addPayMethod = (e) => {
    e.preventDefault();
    const newPayMethod = { ...currentPayMethod, id: Date.now() };
    
    const updatedPayMethods = [...(parameterData.paymethod || []), newPayMethod];
    handleChange({
      name: "paymethod",
      newValue: updatedPayMethods
    });
    
    setCurrentPayMethod({
      bank: "",
      accountNumber: "",
      swift: "",
      routingNumber: "",
      currency: "",
      default: false,
    });
  };

  const handlePayMethodChange = (field, value) => {
    setCurrentPayMethod(prev => {
      const updated = { ...prev, [field]: value };
      
      if (field === "default" && value === true) {
        const updatedPayMethods = (parameterData.paymethod || []).map(method => ({
          ...method,
          default: false
        }));
        handleChange({
          name: "paymethod",
          newValue: updatedPayMethods
        });
      }
      
      return updated;
    });
  };

  useEffect(() => {
    setInfoBillMap(modifiedInfoBill || (data?.infoBill ? data?.infoBill : parameterData?.infoBill))
  }, [modifiedInfoBill, data, parameterData])

  return (
    <div className={styles.newContactForm}>
      <div className={styles.infoLabel}>
        <div>
          <div className={styles.detailsBill}>
            <p>
              <strong>{t("address")}</strong>
            </p>
            <div className={styles.optionsDetailsBill}>
              <ButtonDiferentContentScreen
                threshold={768}
                smallContent={<AddBlack />}
                largeContent={
                  <>
                    <AddBlack />
                    {t("addAddress")}
                  </>
                }
                buttonProps={{
                  type: "white",
                  action: (e) => handleAddBillingDetail(e),
                  headerStyle: { borderRadius: "999px" },
                }}
              />

              <Button type="green" action={handleSaveBillingDetail}>
                {t("save")}
              </Button>
            </div>
          </div>
          <div className={styles.infoBill}>
            {infoBillMap?.length > 0 ? (
              [...infoBillMap]
                .sort(
                  (a, b) =>
                    (b.default === true) - (a.default === true)
                )
                .map((bill, index) => (
                  <div key={bill.id} className={styles.billingDetailsContainer}>
                    <div
                      className={styles.infoBillContainer}
                      style={{ flexDirection: "row" }}
                    >
                      <div className={styles.info}>
                        <p>
                          {bill.default && <BlackCheckboxIcon />}
                          <span>
                            {bill.address || t("address")},
                          </span>
                          <span>
                            {bill.population || t("population")},
                          </span>
                          <span>
                            {bill.province || t("province")},
                          </span>
                          <span>
                            {bill.zipCode || t("zipCode")},
                          </span>
                          <span>
                            {bill.country || t("country")}
                          </span>
                        </p>
                      </div>
                      <div
                        onClick={() => {
                          selectedBillIndex === bill.id
                            ? handleSaveBillingDetail()
                            : handleEditBillingDetail(bill.id);
                        }}
                        className={styles.editPencilContainer}
                      >
                        <Pencil />
                      </div>
                      <DeleteButton
                        action={() =>
                          handleDeleteBillingDetail(bill.id)
                        }
                      />
                    </div>
                    {selectedBillIndex === bill.id && (
                      <>
                        <DetailsBillInputs
                          type="bill"
                          address={currentBill.address || ""}
                          population={currentBill.population || ""}
                          province={currentBill.province || ""}
                          zipCode={currentBill.zipCode || ""}
                          country={currentBill.country || ""}
                          defaultInput={currentBill.default}
                          selectedBillIndex={index}
                          selectedBillId={currentBill.id}
                          handleChange={(key, value) =>
                            handleBillingDetailChange(
                              key,
                              value,
                              index,
                              currentBill.id
                            )
                          }
                          showCheckbox={true}
                        />
                      </>
                    )}
                  </div>
                ))
            ) : (
              <span>{t("noBillingDetails")}</span>
            )}
          </div>
        </div>

      
      </div>
      

    </div>
  )
}

export default Location