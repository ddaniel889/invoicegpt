import React, { useState, useEffect } from 'react';
import ReactQRCode from 'react-qr-code';
import styles from './QRCodeGenerator.module.css';
import FacturaCustomizer from '../../../../factura-customizer/FacturaCustomizer';
import { useDispatch, useSelector } from 'react-redux';
import { saveQRConfig, selectQRConfig } from '@src/slices/qrCodeSlice';
import { fetchQRConfigurations } from '@src/actions/docs';
import { useAuth } from '../../../../hooks/useAuth';

const QRCodeGenerator = ({ url, onSave, onSelect, selectedConfig }) => {
  const dispatch = useDispatch();
  const { user, loading } = useAuth();
  const { savedConfigs } = useSelector(state => state.qrCode);
  const [isHovered, setIsHovered] = useState(false);
  const [showEditor, setShowEditor] = useState(false);

  // Fetch saved QR configurations on component mount
  useEffect(() => {
    dispatch(fetchQRConfigurations());
  }, [dispatch]);

  const handleSaveConfig = (config) => {
    if (onSave) {
      onSave(config);
    }
  };

  const handleSelectConfig = (config) => {
    if (onSelect) {
      onSelect(config);
    }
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
              onSave={handleSaveConfig}
              onSelect={handleSelectConfig}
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
      
      {/* Display saved QR configurations */}
      {savedConfigs && savedConfigs.length > 0 && (
        <div className={styles.savedConfigsContainer}>
          <h3>Saved QR Styles</h3>
          <div className={styles.savedConfigsList}>
            {savedConfigs.map((config) => (
              <div 
                key={config.id} 
                className={`${styles.savedConfigItem} ${selectedConfig?.id === config.id ? styles.selectedConfig : ''}`}
                onClick={() => handleSelectConfig(config)}
                style={{ 
                  backgroundColor: config.bgColor || '#ffffff',
                  borderColor: config.fgColor || '#000000' 
                }}
              >
                <div 
                  className={styles.colorPreview} 
                  style={{ backgroundColor: config.fgColor || '#000000' }}
                ></div>
                <span style={{ color: config.fgColor || '#000000' }}>
                  {config.name || `Style ${config.id.split('-')[1].slice(0, 4)}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <CustomizerModal
        isOpen={showEditor}
        onClose={() => setShowEditor(false)}
      />
    </div>
  );
};

export default QRCodeGenerator;
