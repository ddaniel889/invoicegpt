import React from 'react'
import styles from './NavigationPopups.module.css'
import ContactAssetNavigation from './ContactAssetNavigation/ContactAssetNavigation'
import BillNavigation from './BillNavigation/BillNavigation'
const NavigationPopups = ({type,setParameters,parameters,newContact,handleDelete,text,setInfoBill,infoBill,addAssetsLine}) => {
  return (
    <div className={styles.navigationPopupsContainer}>

        {type == 'asset' || type == 'contact' ?
        <ContactAssetNavigation type={type} setParameters={setParameters} parameters={parameters} newContact={newContact} handleDelete={handleDelete} text={text}/> :(
            <BillNavigation setInfoBill={setInfoBill} infoBill={infoBill} assets={infoBill.assetLines} addAssetsLine={addAssetsLine}/>
        )}
    </div>
  )
}

export default NavigationPopups