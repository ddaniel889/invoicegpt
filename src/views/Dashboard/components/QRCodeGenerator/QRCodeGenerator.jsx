import React, { useState } from 'react';
import ReactQRCode from 'react-qr-code';
import styles from './QRCodeGenerator.module.css';
import FacturaCustomizer from '../../../../factura-customizer/FacturaCustomizer';

const QRCodeGenerator = ({ url, onSave, onSelect, selectedConfig }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [localConfig, setLocalConfig] = useState(selectedConfig);

  // Wrapper functions to handle FacturaCustomizer interactions
  const handleSave = (config) => {
    setLocalConfig(config);
    onSave?.(config);
    setShowEditor(false);
  };

  const handleSelect = (config) => {
    setLocalConfig(config);
    onSelect?.(config);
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
              initialConfig={localConfig || selectedConfig}
              onSave={handleSave}
              onSelect={handleSelect}
              value={url}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className={styles.container}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.qrWrapper}>
        {localConfig || selectedConfig ? (
          <ReactQRCode
            value={url}
            size={'100%'}
            bgColor={
              localConfig?.bgColor || selectedConfig?.bgColor || '#ffffff'
            }
            fgColor={
              localConfig?.fgColor || selectedConfig?.fgColor || '#000000'
            }
            level={localConfig?.ecLevel || selectedConfig?.ecLevel || 'M'}
            style={{ width: '100%', height: 'auto' }}
          />
        ) : (
          <ReactQRCode
            value={url}
            size={'100%'}
            style={{ width: '100%', height: 'auto' }}
          />
        )}

        {isHovered && (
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
