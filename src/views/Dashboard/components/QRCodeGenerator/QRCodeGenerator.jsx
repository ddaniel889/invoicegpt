import React, { useState } from 'react';
import ReactQRCode from 'react-qr-code';
import styles from './QRCodeGenerator.module.css';
import FacturaCustomizer from '../../../../factura-customizer/FacturaCustomizer';
import { useDispatch, useSelector } from 'react-redux';
import { saveQRConfigToDb, saveSelectedQRConfigToDb } from '../../../../redux/slices/qrCodeSlice';
import { useAuth } from '../../../../hooks/useAuth';

const QRCodeGenerator = ({ url, docId }) => {
  const dispatch = useDispatch();
  const { user, loading } = useAuth();
  const [isHovered, setIsHovered] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const selectedConfig = useSelector(state => state.qrCode.selectedConfig);

  // Wrapper functions to handle FacturaCustomizer interactions
  const handleSave = (config) => {
    if (!user?.id) {
      console.error('User ID is not available');
      return;
    }
    dispatch(saveQRConfigToDb({ config, userId: user.id }));
    setShowEditor(false);
  };

  const handleSelect = (config) => {
    if (!user?.id || !docId) {
      console.error('User ID or Document ID is not available');
      return;
    }
    dispatch(saveSelectedQRConfigToDb({ config, userId: user.id, docId }));
    setShowEditor(false);
  };

  // Custom modal component to host FacturaCustomizer
  const CustomizerModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
      <div className={styles.modalOverlay}>
        <div className={styles.modalContent}>
          <div className={styles.modalHeader}>
            <h2>QR Code Customizer</h2>
            <button className={styles.closeButton} onClick={onClose}>
              ×
            </button>
          </div>
          <div className={styles.editorContent}>
            <FacturaCustomizer 
              initialConfig={selectedConfig}
              onSave={handleSave}
              onSelect={handleSelect}
              value={url}
            />
          </div>
        </div>
      </div>
    );
  };

  // If user data is still loading, show a loading state
  if (loading) {
    return <div className={styles.container}>Loading...</div>;
  }

  // If no URL is provided, show a placeholder
  if (!url) {
    return <div className={styles.container}>No URL provided</div>;
  }

  return (
    <div
      className={styles.container}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.qrWrapper}>
        {selectedConfig ? (
          <ReactQRCode
            value={url}
            size={'100%'}
            bgColor={selectedConfig.bgColor || '#ffffff'}
            fgColor={selectedConfig.fgColor || '#000000'}
            level={selectedConfig.ecLevel || 'M'}
            style={{ width: '100%', height: 'auto' }}
          />
        ) : (
          <ReactQRCode
            value={url}
            size={'100%'}
            style={{ width: '100%', height: 'auto' }}
          />
        )}

        {isHovered && user?.id && (
          <button
            className={styles.editButton}
            onClick={() => setShowEditor(true)}
          >
            Edit
          </button>
        )}
      </div>

      <CustomizerModal
        isOpen={showEditor}
        onClose={() => setShowEditor(false)}
      />
    </div>
  );
};

export default QRCodeGenerator;
