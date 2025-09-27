import { useTranslation } from 'react-i18next'
import React from 'react'
import styles from '../../CreateParameterPopup.module.css'
import RelationshipsFormulas from '../RelationshipsFormulas/RelationshipsFormulas'

const ManyToManyRelationship = ({parameterData, handleChange}) => {
    const [t] = useTranslation("Contacts");
  return (
    <div>
        <p className={styles.textContent}>{t("manyToMany")} (N:20)</p>
        <RelationshipsFormulas 
          parameterData={{
            ...parameterData, 
            databaseRelationship: 'Many to Many',
            manyToManyRelationships: parameterData.manyToManyRelationships
          }} 
          handleChange={handleChange} 
          maxLevels={99} 
          blockScrollClasses={['contentParameter']}
          maxVariables={20}
        />
    </div>
  )
}

export default ManyToManyRelationship