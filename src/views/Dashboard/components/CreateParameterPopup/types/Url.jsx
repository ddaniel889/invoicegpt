import React from 'react'
import LabelParameters from '../LabelParameters'
import Button from '../../Button/Button'
import { useTranslation } from 'react-i18next';
import styles from '../CreateParameterPopup.module.css'
const Url = ({parameterData, handleChange,editingInput,setEditingInput}) => {
  const [t] = useTranslation("Contacts");

  return (
    <div>
    <LabelParameters
    value={parameterData.url}
    text={"url"}
    editingInput={editingInput}
    setEditingInput={setEditingInput}
  >
 <div className={styles.urlContainer}>
     
  <input
          type="text"
          value={parameterData?.url}
          name={'number'}
          onChange={handleChange}
          placeholder='www.example.com'
        />
        <Button type='white' headerStyle={{borderRadius:"999px"}}>{t('openInNewTab')}</Button>
     
 </div>
  </LabelParameters>
    </div>
  )
}

export default Url