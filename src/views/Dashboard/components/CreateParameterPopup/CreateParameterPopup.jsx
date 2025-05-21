import React, { useState } from 'react';
import styles from './CreateParameterPopup.module.css';
import HeaderCard from '../HeaderCard/HeaderCard';
import Button from '../Button/Button';
import { useTranslation } from 'react-i18next';
import CustomDropdown from '../CustomDropdown/CustomDropdown';
import {ReactComponent as CharacterParamIcon} from '../../assets/CharacterParamIcon.svg'
import {ReactComponent as TextBoxParamIcon} from '../../assets/TextBoxParamIcon.svg'
import {ReactComponent as UnitMeasureParamIcon} from '../../assets/UnitMeasureParamIcon.svg'
import {ReactComponent as DateParamIcon} from '../../assets/DateParamIcon.svg'
import {ReactComponent as LocationParamIcon} from '../../assets/LocationParamIcon.svg'

const CreateParameterPopup = ({ setState,setShowCreateParameter }) => {
  const [t] = useTranslation("Contacts");

  const [parameterType, setParameterType] = useState("input");
  const [parameterData, setParameterData] = useState({
    name: '',
    type: 'input',
    value: '',
    value2: '', // solo se usará si el tipo lo requiere
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setParameterData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddParameter = () => {
    const newParam = {
      ...parameterData,
      id: Date.now(), // ID único
    };
  
    setState((prev) => ({
      ...prev,
      parameters: [...(prev.parameters || []), newParam],
    }));
    setShowCreateParameter(false)
    // Limpiar el formulario (opcional)
    setParameterData({
      name: '',
      type: parameterType,
      value: '',
      value2: '',
    });
  };
  

  const renderParameterInput = () => {
    switch (parameterType) {
      case 'input':
        return <input name="value" type="text" value={parameterData.value} onChange={handleChange} placeholder={t('parameterValue')}/>;
      case 'textarea':
        return <textarea name="value" value={parameterData.value} onChange={handleChange} placeholder={t('parameterValue')}/>;
      case 'selects':
        return (
          <div className={styles.unitMeasure}>
             <CustomDropdown
                editable={true}
                editing={true}
                options={[t('length'),t('weight'),t('volumen'),t('time'),t('speed')]}
                customStyles={styles.noPadding}
                selectedOption={parameterData?.physicalQuantities}
                // setSelectedOption={(option) =>
                //   handleChange({ name: "language", newValue: option })
                // }
              />
             <CustomDropdown
                editable={true}
                editing={true}
                options={[t('length'),t('weight'),t('volumen'),t('time'),t('speed')]}
                customStyles={styles.noPadding}
                selectedOption={parameterData?.unitMeasure}
                // setSelectedOption={(option) =>
                //   handleChange({ name: "language", newValue: option })
                // }
              />
        
          </div>
        );
      case 'date':
        return <input name="value" type="date" value={parameterData.value} onChange={handleChange} />;
      case 'button':
        return <Button type='white' headerStyle={{width:"100%"}}>{t('addLocation')}</Button>;
      default:
        return null;
    }
  };

  return (
    <div className={styles.CreateParameterPopup}>
      <div className={styles.bg} onClick={() => setShowCreateParameter(false)}></div>
      <div className={styles.CreateParameterPopupContent}>
        <HeaderCard title={t('newParameterLinkeram')} setState={setShowCreateParameter}>
          <Button type='white'>{t('discard')}</Button>
          <Button action={handleAddParameter}>{t('add')}</Button>
        </HeaderCard>

        <div className={styles.contentContiner}>
          <div className={styles.contentParameter}>
            <div>
              <p className={styles.textContent}>{t('parameterTitle')}</p>
              <input
                type="text"
                name="name"
                value={parameterData.title}
                onChange={handleChange}
                placeholder={t('parameterTitle')}
              />
            </div>

            <div className={styles.types}>
              <button onClick={() => { setParameterType('input'); setParameterData((prev) => ({ ...prev, type: 'input' })); }}>
                <div><CharacterParamIcon/></div>
                {t('character')}
              </button>
              <button onClick={() => { setParameterType('textarea'); setParameterData((prev) => ({ ...prev, type: 'textarea' })); }}>
                <div><TextBoxParamIcon/></div>
                {t('textBox')}
              </button>
              <button onClick={() => { setParameterType('selects'); setParameterData((prev) => ({ ...prev, type: 'selects' })); }}>
                <div><UnitMeasureParamIcon/></div>
                {t('unitMeasure')}
              </button>
              <button onClick={() => { setParameterType('date'); setParameterData((prev) => ({ ...prev, type: 'date' })); }}>
                <div><DateParamIcon/></div>
                {t('date')}
              </button>
              <button onClick={() => { setParameterType('button'); setParameterData((prev) => ({ ...prev, type: 'button' })); }}>
                <div><LocationParamIcon/></div>
                {t('location')}
              </button>
            </div>

            <div>
              <p className={styles.textContent}>{t('parameterValue')}</p>
              {renderParameterInput()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateParameterPopup;
