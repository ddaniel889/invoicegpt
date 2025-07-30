import React from 'react'
import styles from './NewUserInformation.module.css'
import ProfileModalTemplate from '../ProfileModalTemplate/ProfileModalTemplate'
import { useTranslation } from 'react-i18next';

const Step1 = () => {
  const { t } = useTranslation("navbarAdmin");
  return (
    <div className={styles.Step1Container}>
            <ProfileModalTemplate
            //    image={user?.profileImage}
            //    handleContactData={({ name, newValue }) => {
            //      // Actualizar la imagen de perfil usando el sistema existente
            //      if (name === 'profileImage' && user) {
            //        dispatch(updateAccount({
            //          data: {
            //            id: user.id || user._id,
            //            profileImage: newValue
            //          }
            //        }))
            //      }
            //    }}
            //    id={user?._id}
            //    letters={user?.nombre?.split(' ').map(word => word[0] || 'U').slice(0, 2)}
            type='popup'
            sticky={true}
               customStyle={{
                 height: "auto",
                 width: "40%",
                 aspectRatio:'1/1'
               }}
               camStyles={{
                 padding: "0"
               }}
             />
             <h3>{t('welcomeToFacturagpt')}, <strong className={styles.green}>[[firstname]]</strong></h3>
       
       <span className={styles.completePersonalInformation}>{t('completePersonalInformation')}</span>

      <div className={styles.step1Form}>
      <div>
        <p>{t('firstname')}</p>
        <input type="text" placeholder={t('firstname')}/>
       </div>

       <div>
        <p>{t('surname')}</p>
        <input type="text" placeholder={t('surname')}/>
       </div>

       <div>
        <p>{t('secondSurname')}</p>
        <input type="text" placeholder={t('secondFamilyName')}/>
       </div>

       <div>
        <p>{t('alias')}</p>
        <input type="text" placeholder={t('fullname')}/>
       </div>
      </div>
    </div>
  )
}

export default Step1