import React from 'react'
import styles from './NavigationPopups.module.css'
import ContactAssetNavigation from './ContactAssetNavigation/ContactAssetNavigation'
const NavigationPopups = ({type,setParameters,parameters,newContact,handleDelete,text}) => {
  return (
    <div className={styles.navigationPopupsContainer}>

        {type == 'asset' || type == 'contact' ?
        <ContactAssetNavigation type={type} setParameters={setParameters} parameters={parameters} newContact={newContact} handleDelete={handleDelete} text={text}/> :(
            'transactions'
        )}
    </div>
  )
}

export default NavigationPopups