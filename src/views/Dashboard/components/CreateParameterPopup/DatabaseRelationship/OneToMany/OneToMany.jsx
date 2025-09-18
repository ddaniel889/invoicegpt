import { useTranslation } from 'react-i18next'
import React from 'react'
import styles from '../../CreateParameterPopup.module.css'
import RelationshipsFormulas from '../RelationshipsFormulas/RelationshipsFormulas'

const OneToMany = ({parameterData, handleChange}) => {
    const [t] = useTranslation("Contacts");
  return (
    <div>
    <p className={styles.textContent}>{t("oneToMany")}</p>
    <RelationshipsFormulas 
      parameterData={{
        ...parameterData, 
        databaseRelationship: 'One to Many',
        oneToManyRelationships: parameterData.oneToManyRelationships
      }} 
      handleChange={handleChange} 
      blockScrollClasses={['contentParameter']}
    />
</div>
  )
}

export default OneToMany