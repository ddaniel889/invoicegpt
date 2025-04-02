import React, { useEffect, useState } from "react";
import styles from "./DetailsBillLabel.module.css";
import DetailsBillInputs from "../DetailsBillInputs/DetailsBillInputs";
import DeleteButton from "../../DeleteButton/DeleteButton";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Button from "../../Button/Button";

const DetailsBillLabel = ({ billingDetails, setBillingDetails }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const { contact } = useSelector((state) => state.contacts);

  // Nuevo estado para manejar solo los detalles de facturación

  useEffect(() => {
    if (contact?.clientData?.infoBill) {
      setBillingDetails(contact.clientData.infoBill);
    } else {
      setBillingDetails([]);
    }
  }, [contact]);

  const handleAddBillingDetail = () => {
    setBillingDetails((prev) => [
      ...prev,
      {
        direccion: "",
        poblacion: "",
        provincia: "",
        codigoPostal: "",
        pais: "",
        default: false,
        dni: "",
        taxNumber: "",
      },
    ]);
  };

  const handleDeleteBillingDetail = (index) => {
    setBillingDetails((prev) => prev.filter((_, i) => i !== index));
  };

  const [selectedBillIndex, setSelectedBillIndex] = useState(null);
  const [currentBill, setCurrentBill] = useState({
    direccion: "",
    poblacion: "",
    provincia: "",
    codigoPostal: "",
    pais: "",
    default: false,
    dni: "",
    taxNumber: "",
  });

  const handleEditBillingDetail = (index) => {
    setSelectedBillIndex(index);
    setCurrentBill({ ...billingDetails[index] });
  };

  const handleBillingDetailChange = (field, value, index) => {
    setCurrentBill((prev) => {
      const updatedBill = { ...prev, [field]: value };

      if (field === "default" && value) {
        setBillingDetails((prevData) =>
          prevData.map((bill, i) =>
            i === index
              ? { ...bill, default: true }
              : { ...bill, default: false }
          )
        );
      }

      return updatedBill;
    });
  };

  const handleSaveBillingDetail = () => {
    if (selectedBillIndex !== null) {
      setBillingDetails((prev) => {
        const updatedInfoBill = [...prev];
        updatedInfoBill[selectedBillIndex] = { ...currentBill };
        return updatedInfoBill;
      });

      setSelectedBillIndex(null);
    }
  };

  return (
    <label>
      <div>
        <div className={styles.detailsBill}>
          <p>Detalles de Facturación</p>
          <div className={styles.optionsDetailsBill}>
            <div className={styles.button} onClick={handleAddBillingDetail}>
              Añadir Detalles de Facturación
            </div>
            <div className={styles.button} onClick={handleSaveBillingDetail}>
              Guardar Detalles de Facturación
            </div>
          </div>
        </div>
        <div className={styles.infoBill}>
          {billingDetails.length > 0 ? (
            billingDetails
              .sort((a, b) => (b.default === true) - (a.default === true))
              .map((bill, index) => (
                <div key={index} style={{ width: "100%" }}>
                  <div
                    className={styles.infoBillContainer}
                    style={{ flexDirection: "row" }}
                  >
                    <div className={styles.info}>
                      <p>
                        <span> {bill.direccion || "Dirección"},</span>
                        <span> {bill.poblacion || "Población"},</span>
                        <span> {bill.provincia || "Provincia"},</span>
                        <span>{bill.codigoPostal || "Código Postal"},</span>
                        <span> {bill.pais || "País"}</span>
                      </p>
                      <div
                        className={styles.button}
                        type="button"
                        onClick={() => {
                          selectedBillIndex === index
                            ? handleSaveBillingDetail()
                            : handleEditBillingDetail(index);
                        }}
                      >
                        {selectedBillIndex === index ? "Guardar" : "Editar"}
                      </div>
                    </div>
                    <DeleteButton
                      action={() => handleDeleteBillingDetail(index)}
                    />
                  </div>
                  {selectedBillIndex === index && (
                    <DetailsBillInputs
                      direccion={currentBill.direccion || ""}
                      poblacion={currentBill.poblacion || ""}
                      provincia={currentBill.provincia || ""}
                      codigoPostal={currentBill.codigoPostal || ""}
                      pais={currentBill.pais || ""}
                      defaultInput={currentBill.default}
                      handleChange={(key, value) =>
                        handleBillingDetailChange(key, value)
                      }
                      showCheckbox={true}
                    />
                  )}
                </div>
              ))
          ) : (
            <span>No hay detalles de facturación disponibles.</span>
          )}
        </div>
      </div>
    </label>
  );
};

export default DetailsBillLabel;
