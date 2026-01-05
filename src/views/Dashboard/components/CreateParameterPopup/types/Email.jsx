import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import styles from "../CreateParameterPopup.module.css";
import BasicAdvancedSelector from "../components/BasicAdvancedSelector";
import Button from "../../Button/Button";
import DynamicTable from "../../DynamicTable/DynamicTable";
import EditableField from "../components/EditableField";
import LabelParameters from "../LabelParameters";
import OptionsSwitchComponent from "../../OptionsSwichComponent/OptionsSwitchComponent";

const Email = ({
  parameterData,
  handleChange,
  editingInput,
  setEditingInput,
  data,
}) => {
  const [t] = useTranslation("Contacts");
  const [emailInput, setEmailInput] = useState("");
  const [modifiedData, setModifiedData] = useState(null);
  const handleModeChange = (mode) => {
    handleChange({ target: { name: 'mode', value: mode } });
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleAddEmails = () => {
    if (!emailInput.trim()) return;

    const emails = emailInput
      .split(',')
      .map(email => email.trim())
      .filter(email => email.length > 0);

    if (emails.length === 0) return;

    const existingEmails = parameterData.emails || [];

    const validNewEmails = emails
      .filter(email => {
        if (!isValidEmail(email)) {
          console.warn(`Email inválido: ${email}`);
          return false;
        }

        const alreadyExists = existingEmails.some(existing =>
          existing.email.toLowerCase() === email.toLowerCase()
        );

        if (alreadyExists) {
          console.warn(`Email duplicado: ${email}`);
          return false;
        }

        return true;
      })
      .map(email => ({ email }));

    if (validNewEmails.length === 0) {
      console.warn('No se agregaron emails: todos eran inválidos o duplicados');
      return;
    }

    const updatedEmails = [...existingEmails, ...validNewEmails];
    handleChange({
      target: {
        name: 'email',
        // value: [...(parameterData.email || []), ...updatedEmails]
        value: [...(modifiedData || (data?.companyEmail ? (typeof data.companyEmail === "string" ? [{email: data.companyEmail}] : data.companyEmail) : [])), ...validNewEmails]
      }
    });
    console.log("validNewEmails", validNewEmails)
    setModifiedData([...(modifiedData || (data?.companyEmail ? (typeof data.companyEmail === "string" ? [{email: data.companyEmail}] : data.companyEmail) : [])), ...validNewEmails]);

    setEmailInput("");
  };

  console.log("modifiedData", modifiedData)
  const tableHeaders = [
    { label: t(""), key: "" },
    { label: 'example@example.com', key: "email" },
  ];

  const renderRow = (item, index) => {
    return (
      <tr key={index}>
        <td><input type="checkbox" /></td>
        <td>{item.email}</td>
      </tr>
    );
  };

  return (
    <div>
      <BasicAdvancedSelector
        selectedMode={parameterData.mode}
        onModeChange={handleModeChange}
      />
      <>
        <div className={styles.addEmailContainer}>
          <EditableField
            title={t("email")}
            type="text"
            name="email"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            placeholder="example@example.com, example@example.com"
          />
          <Button
            type='white'
            headerStyle={{ borderRadius: "999px" }}
            action={handleAddEmails}
          >
            {t('addEmail')}
          </Button>
        </div>
        <DynamicTable
          columns={tableHeaders}
          data={modifiedData ? modifiedData : (data?.companyEmail ? (typeof data.companyEmail === "string" ? [{email: data.companyEmail}] : data.companyEmail) : [])}
          renderRow={renderRow}
          hideCheckbox={true}
          father={"pricing"}
        />
      </>

      {parameterData.mode !== "basic" && (
        <div className={styles.corporateEmailContainer}>
          <OptionsSwitchComponent
            marginLeft={"0"}
            isChecked={parameterData?.corporateEmailOnly || false}
            setIsChecked={(value) => {
              if (parameterData?.corporateEmailOnly) {
                handleChange({ target: { name: 'corporateEmailOnly', value: false } })
              } else {
                handleChange({ target: { name: 'corporateEmailOnly', value: true } })
              }
            }
            }
          />
          <p>{t("corporateEmailOnly")}</p>
        </div>
      )}
    </div>
  );
};

export default Email;
