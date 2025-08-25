import React, { useState } from 'react';
import styles from '../CreateParameterPopup.module.css'
import { useTranslation } from 'react-i18next';
import { ReactComponent as PencilEdit } from '../../../assets/pencilEdit.svg'
import LabelParameters from '../LabelParameters';
import BasicAdvancedSelector from '../components/BasicAdvancedSelector';
import EditableField from '../components/EditableField';
import Button from '../../Button/Button';

const NumberComponent = ({ parameterData, handleChange, editingInput, setEditingInput }) => {
  const [t] = useTranslation("Contacts");

  const handleModeChange = (mode) => {
    handleChange({ target: { name: 'mode', value: mode } });
  };


  const handleValueChange = (fieldName, operation) => {
    const currentValue = parameterData[fieldName] || 0;
    let newValue;

    if (operation === 'increment') {
      newValue = currentValue + 1;
    } else if (operation === 'decrement') {
      newValue = Math.max(0, currentValue - 1);
    }


    // Validación especial para decimales (máximo 10 decimales)
    if (fieldName === 'decimals') {
      newValue = Math.min(10, Math.max(0, newValue));
    }

    handleChange({
      target: {
        name: fieldName,
        value: newValue
      }

    });
  };

  // Función para validar y formatear números con decimales
  const handleDecimalChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === 'decimals') {
      // Validar que sea un número entero entre 0 y 10
      const intValue = parseInt(value);
      if (isNaN(intValue) || intValue < 0) {
        newValue = 0;
      } else if (intValue > 10) {
        newValue = 10;
      } else {
        newValue = intValue;
      }
    }

    handleChange({ target: { name, value: newValue } });
  };

  // Función para formatear números según los decimales configurados
  const formatNumberWithDecimals = (number, decimals) => {
    if (decimals === 0) {
      return Math.round(number).toString();
    }
    return number.toFixed(decimals);
  };

  // Ejemplo de número formateado
  const exampleNumber = 123.456789;
  const formattedExample = formatNumberWithDecimals(exampleNumber, parameterData.decimals || 0);

  // Función para aplicar formato de decimales al número principal
  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === 'number' && parameterData.decimals > 0) {
      // Aplicar formato de decimales al número ingresado
      const numValue = parseFloat(value);
      if (!isNaN(numValue)) {
        newValue = formatNumberWithDecimals(numValue, parameterData.decimals);
      }
    }

    handleChange({ target: { name, value: newValue } });
  };

  return (
    <div>
      <BasicAdvancedSelector
        selectedMode={parameterData.mode}
        onModeChange={handleModeChange}
      />

      {/* <LabelParameters value={parameterData.number} text={'number'} editingInput={editingInput} setEditingInput={setEditingInput}> */}

      <>
        <EditableField
          title={t("number")}
          type="number"
          name="number"
          value={parameterData?.number}
          onChange={handleNumberChange}
          placeholder={t('number')}
          step={parameterData.decimals > 0 ? `0.${'0'.repeat(parameterData.decimals - 1)}1` : '1'}
        />
      </>
      {parameterData.mode !== "basic" && (
        <div className={styles.advancedModeTextbox}>
          <div>
            <p>{t("minValue")}</p>
            <div>
              <Button
                type="white"
                action={() => handleValueChange('minValue', 'decrement')}
              >
                -
              </Button>
              <input
                type="number"
                name="minValue"
                value={parameterData.minValue || 0}
                onChange={handleChange}
              />
              <Button
                type="white"
                action={() => handleValueChange('minValue', 'increment')}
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
                action={() => handleValueChange('maxValue', 'decrement')}
              >
                -
              </Button>
              <input
                type="number"
                name="maxValue"
                value={parameterData.maxValue || 0}
                onChange={handleChange}
              />
              <Button
                type="white"
                action={() => handleValueChange('maxValue', 'increment')}
              >
                +
              </Button>
            </div>
          </div>
          <div>
            <p>{t("increment")}</p>
            <div>
              <Button
                type="white"
                action={() => handleValueChange('increment', 'decrement')}
              >
                -
              </Button>
              <input
                type="number"
                name="increment"
                value={parameterData.increment || 0}
                onChange={handleChange}
              />
              <Button
                type="white"
                action={() => handleValueChange('increment', 'increment')}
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
                action={() => handleValueChange('decimals', 'decrement')}
              >
                -
              </Button>
              <input
                type="number"
                name="decimals"
                value={parameterData.decimals || 0}
                onChange={handleDecimalChange}
                min="0"
                max="10"
                step="1"
              />
              <Button
                type="white"
                action={() => handleValueChange('decimals', 'increment')}
              >
                +
              </Button>
            </div>

          </div>
        </div>
      )}


      <EditableField
        title={t("number")}
        type="number"
        name="number"
        value={parameterData?.number}
        onChange={handleChange}
        placeholder={t('number')}
      />
      {parameterData.mode !== "basic" && (
        <div className={styles.advancedModeTextbox}>
          <div>
            <p>{t("minValue")}</p>
            <div>
              <Button
                type="white"
                action={() => handleValueChange('minValue', 'decrement')}
              >
                -
              </Button>
              <input
                type="number"
                name="minValue"
                value={parameterData.minValue || 0}
                onChange={handleChange}
              />
              <Button
                type="white"
                action={() => handleValueChange('minValue', 'increment')}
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
                action={() => handleValueChange('maxValue', 'decrement')}
              >
                -
              </Button>
              <input
                type="number"
                name="maxValue"
                value={parameterData.maxValue || 0}
                onChange={handleChange}
              />
              <Button
                type="white"
                action={() => handleValueChange('maxValue', 'increment')}
              >
                +
              </Button>
            </div>
          </div>
          <div>
            <p>{t("increment")}</p>
            <div>
              <Button
                type="white"
                action={() => handleValueChange('increment', 'decrement')}
              >
                -
              </Button>
              <input
                type="number"
                name="increment"
                value={parameterData.increment || 0}
                onChange={handleChange}
              />
              <Button
                type="white"
                action={() => handleValueChange('increment', 'increment')}
              >
                +
              </Button>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default NumberComponent;
