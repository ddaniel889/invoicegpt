import React from 'react'
import LabelParameters from '../LabelParameters'
import styles from '../CreateParameterPopup.module.css'
import { useTranslation } from 'react-i18next';
import CustomDropdown from '../../CustomDropdown/CustomDropdown';
import EditableField from '../components/EditableField';
import Button from '../../Button/Button';
import BasicAdvancedSelector from '../components/BasicAdvancedSelector';

    const UnitOfMeasurement = ({parameterData, handleChange,editingInput,setEditingInput}) => {
  const [t] = useTranslation("Contacts");
  const handleValueChange = (fieldName, operation) => {
    const currentValue = parameterData[fieldName] || 0;
    let newValue;
    
    if (operation === 'increment') {
      newValue = currentValue + 1;
    } else if (operation === 'decrement') {
      newValue = Math.max(0, currentValue - 1); // Evita valores negativos
    }
    
    handleChange({ 
      target: { 
        name: fieldName, 
        value: newValue 
      } 
    });
  };
  const handleModeChange = (mode) => {
    handleChange({ target: { name: 'mode', value: mode } });
  };
  return (
    <div>
      <BasicAdvancedSelector
        selectedMode={parameterData.mode}
        onModeChange={handleModeChange}
      />
      {/* <LabelParameters value={parameterData.UnitOfMeasurement} text={'unitOfMeasurement'} editingInput={editingInput} setEditingInput={setEditingInput} > */}
      {parameterData.mode === "basic" ? (
        <></>
        // <EditableField
        //   title={t("amount")}
        //   type="number"
        //   name="amount"
        //   value={parameterData?.amount}
        //   onChange={handleChange}
        //   placeholder='00.00'
        // />
        // <div className={styles.unitMeasure}>
        //       <CustomDropdown
        //         editable={true}
        //         editing={true}
        //         options={[
        //           t("length"),
        //           t("weight"),
        //           t("volumen"),
        //           t("time"),
        //           t("speed"),
        //         ]}
        //         customStyles={styles.noPadding}
        //         selectedOption={parameterData?.physicalQuantities}
        //         setSelectedOption={(option) =>
        //           handleChange({ name: "physicalQuantities", newValue: option })
        //         }
        //         father={'automate'}
        //       />
        //       <input
        //     type="text"
        //     value={parameterData?.UnitOfMeasurement}
        //     name={'UnitOfMeasurement'}
        //     onChange={handleChange}
        //     placeholder='00.00'
        //   />
        //       <CustomDropdown
        //         editable={true}
        //         editing={true}
        //         options={[
        //           t("length"),
        //           t("weight"),
        //           t("volumen"),
        //           t("time"),
        //           t("speed"),
        //         ]}
        //         customStyles={styles.noPadding}
        //         selectedOption={parameterData?.unitMeasure}
        //         setSelectedOption={(option) =>
        //           handleChange({ name: "unitMeasure", newValue: option })
        //         } 
        //         father={'automate'}
        //       />
        //     </div>
      ) : ( 
        <div className={styles.advancedModeTextbox}>
        <div>
          <p>{t("minValue")}</p>
          <div>
                   <Button 
               type="white" 
               action={() => handleValueChange('minValueUnitMeasurement', 'decrement')}
             >
               -
             </Button>
             <input
               type="number"
               name="minValueUnitMeasurement"
               value={parameterData.minValueUnitMeasurement || 0}
               onChange={handleChange}
             />
             <Button 
               type="white" 
               action={() => handleValueChange('minValueUnitMeasurement', 'increment')}
             >
               +
             </Button>
          </div>
        </div>
        <div>
          <p>{t("maxValue")}</p>
          <div>
                   <Button 
               type="white" 
               action={() => handleValueChange('maxValueUnitMeasurement', 'decrement')}
             >
               -
             </Button>
             <input
               type="number"
               name="maxValueUnitMeasurement"
               value={parameterData.maxValueUnitMeasurement || 0}
               onChange={handleChange}
             />
             <Button 
               type="white" 
               action={() => handleValueChange('maxValueUnitMeasurement', 'increment')}
             >
               +
             </Button>
          </div>
        </div>
        <div>
          <p>{t("decimals")}</p>
          <div>
                   <Button 
               type="white" 
               action={() => handleValueChange('decimalsUnitMeasurement', 'decrement')}
             >
               -
             </Button>
             <input
               type="number"
               name="decimalsUnitMeasurement"
               value={parameterData.decimalsUnitMeasurement || 0}
               onChange={handleChange}
             />
             <Button 
               type="white" 
               action={() => handleValueChange('decimalsUnitMeasurement', 'increment')}
             >
               +
             </Button>
          </div>
        </div>
      
      </div>
    )}
    </div>


)}

export default UnitOfMeasurement