import React, { useEffect, useRef, useState } from 'react'
import styles from './DocSection.module.css'
import LogoSelector from '../../LogoSelector/LogoSelector'
import { uploadFiles } from '@src/actions/scaleway';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import QRCodeGenerator from '../../QRCodeGenerator/QRCodeGenerator';
import { useParams } from 'react-router-dom';
import EditableInput from '../../AccountSettings/EditableInput/EditableInput';
import DateInput from '../../Calendar/Calendar';
import { saveQRConfig, selectQRConfig } from '@src/slices/qrCodeSlice';
import { saveQRConfigToDb, saveSelectedQRConfigToDoc } from '@src/actions/docs';
import { testEmails } from '../../../../../actions/user';

const DocSection = ({ stateDoc, setStateDoc }) => {
  const [t] = useTranslation("InfoBill");
  const { user } = useSelector((state) => state.user);
  const { id } = useParams();
  const [test, setTest] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const dispatch = useDispatch();
  const { selectedConfig } = useSelector((state) => state.qrCode);
console.log('stateDoc',stateDoc)
  useEffect(() => {
    if (!user) return;
    if (test) return;
    const shouldUpdateCorporative =
      user?.corporativeLogos?.length > 0 && (!stateDoc?.corporativeLogos || stateDoc?.corporativeLogos.length === 0);

    const shouldUpdateSignature =
      user?.signatureImages?.length > 0 && (!stateDoc?.signatureImages || stateDoc?.signatureImages.length === 0);

    if (shouldUpdateCorporative || shouldUpdateSignature) {
      setStateDoc((prev) => ({
        ...prev,
        corporativeLogos: shouldUpdateCorporative ? user?.corporativeLogos : prev?.corporativeLogos,
        signatureImages: shouldUpdateSignature ? user?.signatureImages : prev?.signatureImages,
      }));
    }
  }, [user, stateDoc]);

  const handleDeleteLogo = (urlToRemove, type) => {
    setTest(true);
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
      return prevData;
    });
  };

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
        const uploadedItem = uploadResponse[0];
        const newLocation = uploadedItem?.Location;

        if (type === "profileImage") {
          setStateDoc({
            ...stateDoc,
            profileImage: newLocation,
          });
        } else {
          const updatedArray = [...(stateDoc?.[type] || []), newLocation];
          setStateDoc({
            ...stateDoc,
            [type]: updatedArray,
          });
        }
      })
      .catch((error) => {
        console.error(`Error uploading new ${type.slice(0, -1)}:`, error);
      });
  };

  const handleChange = ({ name, newValue }) => {
    setStateDoc({ ...stateDoc, [name]: newValue });
  };

  // QR Code handlers
  // const handleSaveQRConfig = async (config) => {
  //   dispatch(saveQRConfig(config));
    
  //   try {
  //     await dispatch(saveQRConfigToDb({ config }));
  //   } catch (error) {
  //     console.error('Error saving QR config to database:', error);
  //   }
  // };
  const [statusMessage, setStatusMessage] = useState('');
  
  const handleSaveQRConfig = async (config) => {
    // Add a name if one doesn't exist
    const configWithName = {
      ...config,
      name: config.name || `Style ${new Date().toLocaleDateString()}`,
    };
    
    // Update Redux state
    dispatch(saveQRConfig(configWithName));

    // Save to db_id_qr for future use
    try {
      await dispatch(saveQRConfigToDb({ config: configWithName }));
      setStatusMessage('QR style saved successfully');
      setTimeout(() => setStatusMessage(''), 3000);
    } catch (error) {
      console.error('Error saving QR config to database:', error);
      setStatusMessage('Error saving QR style');
      setTimeout(() => setStatusMessage(''), 3000);
    }
  };    const handleSelectQRConfig = async (config) => {
    // Update Redux state
    dispatch(selectQRConfig(config));
    
    // Save to the current document in db_id_docs
    if (id) {
      console.log("DocSection handleSelectQRConfig: document ID:", id);
      console.log("DocSection handleSelectQRConfig: config:", config);
      try {
        await dispatch(saveSelectedQRConfigToDoc({
          docId: id,
          config
        }));
        setStatusMessage('QR style applied to document');
        setTimeout(() => setStatusMessage(''), 3000);
      } catch (error) {
        console.error('Error saving selected QR config to document:', error);
        setStatusMessage('Error applying QR style to document');
        setTimeout(() => setStatusMessage(''), 3000);
      }
    }
  };

  // Generate QR code URL
  const qrCodeUrl = id ? `https://facturagpt.com/admin/panel/${id}` : null;
  return (
    <div className={styles.DocSection}>
      <div className={styles.qrContainer}>
        <QRCodeGenerator 
          url={qrCodeUrl} 
          onSave={handleSaveQRConfig}
          onSelect={handleSelectQRConfig}
          selectedConfig={selectedConfig}
        />
        {statusMessage && (
          <div 
            style={{
              marginTop: '10px',
              padding: '8px 12px',
              backgroundColor: statusMessage.includes('Error') ? '#f8d7da' : '#d1e7dd',
              color: statusMessage.includes('Error') ? '#721c24' : '#155724',
              borderRadius: '4px',
              transition: 'all 0.3s ease',
              textAlign: 'center'
            }}
          >
            {statusMessage}
          </div>
        )}
      </div>

      {/* <EditableInput
              label={t("expirationDate")}
              type='date'
              placeholder="25 Dec 2025"
              onSave={(value) => {
                setStateDoc((prev) => ({
                  ...prev,
                  expirationDate: value.newValue,
                }));
              }}
            /> */}

  <div className={styles.expirationDateContainer}>
  <p className={styles.expirationDateContent}><span>{t("expirationDate")}</span> </p>

<DateInput
  value={stateDoc?.expirationDate}
  onChange={(date) => {
    setStateDoc((prev) => ({
      ...prev,
      expirationDate: date,
    }));
  }}
  language={'es'}
/>
<div onClick={async() => {
      const resp = await dispatch(testEmails({
        nombre:user?.nombre,
        email: user?.email,
        language:'Español',
        type:"welcome"
      })).unwrap();
}}>
  probar correo bienvenida
</div>
<div onClick={async() => {
      const resp = await dispatch(testEmails({
        nombre:user?.nombre,
        email: user?.email,
        language:'Español',
        type:"bill"
      })).unwrap();
}}>
  probar correo factura
</div>
<div onClick={async() => {
      const resp = await dispatch(testEmails({
        nombre:user?.nombre,
        email: user?.email,
        language:'Español',
        type:"impago"
      })).unwrap();
}}>
  probar correo impago
</div>
  </div>
      <br />

      <EditableInput
        label={t("termsAndMethodsPayment")}
        placeholder={t("exampleTermsAndMethod")}
        isTextarea={true}
        value={stateDoc?.termsAndMethodsPayment || ''}
        name={'termsAndMethodsPayment'}
        onSave={(value) => {
          setStateDoc((prev) => ({
            ...prev,
            termsAndMethodsPayment: value.newValue,
          }));
        }}
        limit={500}
        showLimit={true}
        labelClassName={styles.labelName}
      />
      <LogoSelector
        text={t("corporateLogo")}
        logos={stateDoc?.corporativeLogos}
        selectedLogo={stateDoc?.selectedCorporativeLogo}
        onAddLogo={() => handleAddImageClick("corporativeLogos")}
        onDeleteLogo={(url) => handleDeleteLogo(url, 'corporativeLogos')}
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
        onDeleteLogo={(url) => handleDeleteLogo(url, 'signatureImages')}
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