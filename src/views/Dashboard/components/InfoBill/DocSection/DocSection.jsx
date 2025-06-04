import React, { useEffect, useRef, useState } from 'react'
import styles from './DocSection.module.css'
import LogoSelector from '../../LogoSelector/LogoSelector'
import { uploadFiles } from '../../../../../actions/scaleway';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import QRCodeGenerator from '../../QRCodeGenerator/QRCodeGenerator';
import { useParams } from 'react-router-dom';
import EditableInput from '../../AccountSettings/EditableInput/EditableInput';

const DocSection = ({stateDoc,setStateDoc}) => {
    const [t] = useTranslation("InfoBill");
    const { user } = useSelector((state) => state.user)
    const { id} = useParams();
    const [test,setTest] = useState(false)
    
    useEffect(() => {
        if (!user) return;
      if(test)return
        const shouldUpdateCorporative =
          user?.corporativeLogos?.length > 0 && (!stateDoc?.corporativeLogos || stateDoc?.corporativeLogos.length === 0);
      
        const shouldUpdateSignature =
          user?.signatureImages?.length > 0 && (!stateDoc?.signatureImages || stateDoc?.signatureImages.length === 0);
      
        if (shouldUpdateCorporative || shouldUpdateSignature) {
          console.log('Actualizando stateDoc con datos del user');
          
      
          setStateDoc((prev) => ({
            ...prev,
            corporativeLogos: shouldUpdateCorporative ? user?.corporativeLogos : prev?.corporativeLogos,
            signatureImages: shouldUpdateSignature ? user?.signatureImages : prev?.signatureImages,
          }));
        }
      }, [user, stateDoc]);
      
      const handleDeleteLogo = (urlToRemove, type) => {
        setTest(true)
        setStateDoc((prevData) => {
          if (type === "corporativeLogos") {
            return {
              ...prevData,
              corporativeLogos: prevData.corporativeLogos?.filter(
                (url) => url !== urlToRemove
              ),
            };
          } else if (type === "signatureImages") {
            return {
              ...prevData,
              signatureImages: prevData.signatureImages?.filter(
                (url) => url !== urlToRemove
              ),
            };
          }
          return prevData; // por si el tipo no coincide
        });
      };
    
    const dispatch = useDispatch();
    const corporativeFileInputRef = useRef(null);
    const signatureFileInputRef = useRef(null);
    const profileFileInputRef = useRef(null);
    
    const handleAddImageClick = (type) => {
        if (type === "corporativeLogos" && corporativeFileInputRef.current) {
          corporativeFileInputRef.current.click();
        }
        if (type === "signatureImages" && signatureFileInputRef.current) {
          signatureFileInputRef.current.click();
        }
        if (type === "profileImage" && profileFileInputRef.current) {
          profileFileInputRef.current.click();
        }
      };
  
      const handleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (!file) return;
        const currentPath =
          type === "corporativeLogos"
            ? "corporativeLogos/"
            : type === "signatureImages"
              ? "signatureImages/"
              : "profileImages/";
  
        dispatch(uploadFiles({ files: [file], currentPath }))
          .unwrap()
          .then((uploadResponse) => {
            console.log(`UPLOAD RESPONSE for ${type}`, uploadResponse);
            const uploadedItem = uploadResponse[0];
            const newLocation = uploadedItem?.Location;
  
            if (type === "profileImage") {
              setStateDoc({
                ...stateDoc,
                profileImage: newLocation,
              });
              console.log("Uploaded new profile image:", newLocation);
            } else {
              const updatedArray = [...(stateDoc?.[type] || []), newLocation];
              setStateDoc({
                ...stateDoc,
                [type]: updatedArray,
              });
              console.log(`Uploaded new ${type.slice(0, -1)}:`, newLocation);
            }
          })
          .catch((error) => {
            console.error(`Error uploading new ${type.slice(0, -1)}:`, error);
          });
      };

      const handleChange = ({ name, newValue }) => {
        console.log(`Setting ${name} to ${newValue}`);
        setStateDoc({ ...stateDoc, [name]: newValue });
      };
  
        

  
  return (
    <div> 
         <div className={styles.qrContainer}>
          <QRCodeGenerator url={`https://facturagpt.com/admin/panel/${id}`} />
          </div>

          <EditableInput
              label={t("expirationDate")}
              type='date'
              placeholder="25 Dec 2025"
              onSave={(value) => {
                console.log('newvalue de terms',value.newValue)
                setStateDoc((prev) => ({
                  ...prev,
                  expirationDate: value.newValue,
                }));
              }}
            />

<EditableInput
              label={t("termsAndMethodsPayment")}
              placeholder={t("exampleTermsAndMethod")}
              isTextarea={true}

              value={stateDoc?.termsAndMethodsPayment}
              name={'termsAndMethodsPayment'}
              onSave={(value) => {
                console.log('newvalue de terms',value.newValue)
                setStateDoc((prev) => ({
                  ...prev,
                  termsAndMethodsPayment: value.newValue,
                }));
              }}
              limit={500}
              showLimit={true}

            />
         <LogoSelector
    text={t("corporateLogo")}
    logos={stateDoc?.corporativeLogos}
    selectedLogo={stateDoc?.selectedCorporativeLogo}
    onAddLogo={() => handleAddImageClick("corporativeLogos")}
    onDeleteLogo={(url) => handleDeleteLogo(url,'corporativeLogos')}
    onSelectLogo={(logo) =>
      handleChange({
        name: "selectedCorporativeLogo",
        newValue: logo,
      })
    }
    fileInputRef={corporativeFileInputRef}
    onFileChange={(e) => handleFileChange(e, "corporativeLogos")}
    buttonDown={true}
    userLogos={true}
  />

  <LogoSelector
    text={t("signature")}
    logos={stateDoc?.signatureImages}
    selectedLogo={stateDoc?.selectedSignatureImage}
    onAddLogo={() => handleAddImageClick("signatureImages")}
    onDeleteLogo={(url) => handleDeleteLogo(url,'signatureImages')}
    onSelectLogo={(logo) =>
      handleChange({ name: "selectedSignatureImage", newValue: logo })
    }
    fileInputRef={signatureFileInputRef}
    onFileChange={(e) => handleFileChange(e, "signatureImages")}
    buttonDown={true}
    userLogos={true}
  /></div>
  )
}

export default DocSection