import { useTranslation } from 'react-i18next';
import React, { useState } from 'react';
import styles from '../CreateParameterPopup.module.css';
import BasicAdvancedSelector from '../components/BasicAdvancedSelector';
import Button from '../../Button/Button';
import DynamicTable from '../../DynamicTable/DynamicTable';
import EditableField from '../components/EditableField';
import LabelParameters from '../LabelParameters';
import OptionsSwitchComponent from '../../OptionsSwichComponent/OptionsSwitchComponent';

const Url = ({ parameterData, handleChange, editingInput, setEditingInput, data }) => {
  const [t] = useTranslation("Contacts");
  const [modifiedData, setModifiedData] = useState(null);

  const handleModeChange = (mode) => {
    handleChange({ target: { name: 'mode', value: mode } });
  };

  const [urlInput, setUrlInput] = useState("");

  const handleAddUrls = () => {
    if (!urlInput.trim()) return;
    const urls = urlInput.split(',').map(url => url.trim());
    // handleChange({ target: { name: 'url', value: [...(parameterData.url || []), urls] } });

    console.log("modifiedData", modifiedData)

    handleChange({ target: { name: 'url', value: 
      [...(modifiedData || (data?.webSite ? (typeof data.webSite === "string" ? [data.webSite] : data.webSite) 
      : data?.referenceUrl ? (typeof data.referenceUrl === "string" ? [data.referenceUrl] : data.referenceUrl) : [])), ...urls] } });
    setModifiedData([...(modifiedData || (data?.webSite ? (typeof data.webSite === "string" ? [data.webSite] : data.webSite) 
    : data?.referenceUrl ? (typeof data.referenceUrl === "string" ? [data.referenceUrl] : data.referenceUrl) : [])), ...urls]);
    setUrlInput("");
  };

  const tableHeaders = [
    { label: t(""), key: "" },
    { label: 'https://www.example.com', key: "url" },
  ];

  const renderRow = (item, index) => {
    return (
      <tr key={index}>
        <td><input type="checkbox" /></td>
        <td>{item}</td>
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
          title={'URL'}
          type="text"
          name="url"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="https://www.example.com"
        />
        <Button 
          type='white' 
          headerStyle={{borderRadius:"999px"}}
          action={handleAddUrls}
        >
          {t('addUrl')}
        </Button>
       </div>
        <DynamicTable
          columns={tableHeaders}
          // data={parameterData.url || []}
          data={ modifiedData || (data?.webSite ? (typeof data.webSite === "string" ? [data.webSite] : data.webSite) 
            : data?.referenceUrl ? (typeof data.referenceUrl === "string" ? [data.referenceUrl] : data.referenceUrl) : [])}
          renderRow={renderRow}
          hideCheckbox={true}
          father={"pricing"}
        />
      </>
    {parameterData.mode !== "basic" && (
    <>
      <div className={styles.corporateEmailContainer}>
         <OptionsSwitchComponent
                border={"none"}
                marginLeft={"0"}
                isChecked={parameterData?.ignoreHttp || false}
                setIsChecked={() =>
                {
                  if(parameterData?.ignoreHttp){
                    handleChange({ target: { name: 'ignoreHttp', value: false } })
                  } else {
                    handleChange({ target: { name: 'ignoreHttp', value: true } })
                  }
                }
                }
              />
              <p>{t("ignoreHttp")}</p>
      </div>
      <div className={styles.corporateEmailContainer}>
         <OptionsSwitchComponent
                border={"none"}
                marginLeft={"0"}
                isChecked={parameterData?.ignoreExtension || false}
                setIsChecked={() =>
                  {
                    if(parameterData?.ignoreExtension){
                      handleChange({ target: { name: 'ignoreExtension', value: false } })
                    } else {
                      handleChange({ target: { name: 'ignoreExtension', value: true } })
                    }
                  }
                }
              />
              <p>{t("ignoreExtension")}</p>
      </div>
    </>
    )}
  </div>
  )
}

export default Url