import { useDispatch, useSelector } from 'react-redux';
import React, { useState, useEffect } from 'react';
import ReactQRCode from 'react-qr-code';
import styles from './QRCodeGenerator.module.css';
import { ReactComponent as IconCopy } from '../../assets/icon-copy.svg';
// import FacturaCustomizer from '../../../../factura-customizer/FacturaCustomizer';
import ModalBlackBgTemplate from '../../components/ModalBlackBgTemplate/ModalBlackBgTemplate';
import { fetchQRConfigurations } from '@src/actions/docs';
import { useAuth } from '../../../../hooks/useAuth';

const copyToClipboard = async (text) => {
  try {
    if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.setAttribute('readonly', '');
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch (error) {
    console.error('Failed to copy to clipboard', error);
    return false;
  }
};

const QRCodeGenerator = ({ url, onSave, onSelect, selectedConfig, littleSize, disabled }) => {
  const dispatch = useDispatch();
  const { user, loading } = useAuth();
  // const { savedConfigs } = useSelector(state => state.qrCode);
  const savedConfigs = []

  const [isHovered, setIsHovered] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [modalDimensions, setModalDimensions] = useState({
    width: window.innerWidth > 1024 ? "90vw" : "100vw",
    height: window.innerWidth > 1024 ? "50vh" : "85vh",
    maxWidth: "900px",
    maxHeight: "800px",
    minHeight: "600px"

  });
  useEffect(() => {
    dispatch(fetchQRConfigurations());
  }, [dispatch]);

  useEffect(() => {
    const handleResize = () => {
      setModalDimensions({
        width: window.innerWidth > 1024 ? "90vw" : "100vw",
        height: window.innerWidth > 1024 ? "50vh" : "85vh",
        maxWidth: "900px",
        maxHeight: "600px"
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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

  const handleCloseEditor = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsAnimating(false);
      setShowEditor(false);
    }, 300);
  };


  if (loading) {
    return <div className={styles.container}>Loading...</div>;
  }

  if (!url) {
    return <div className={styles.container}>No URL provided</div>;
  }

  return (
    <div
      className={`${styles.container} ${littleSize && styles.littleSize}`}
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
        {isHovered && user?.id && !disabled && (
          <button
            className={styles.editButton}
            onClick={() => {
              setIsAnimating(false);
              setShowEditor(true);
            }}
          >
            Edit
          </button>
        )}
        <div className={littleSize && styles.littleSizeCopyContainer}>
          <button
            onClick={() => {
              copyToClipboard(url);
            }}
          >
            <IconCopy />
          </button>
          <b>
            ····
          </b>
          485

        </div>
      </div>

      {savedConfigs && savedConfigs.length > 0 && (
        <div className={styles.savedConfigsContainer}>
          <div className={styles.savedConfigsList} >
            {savedConfigs.map((config, index) => (
              <div
                key={config.id}
                className={`${styles.savedConfigItem} ${selectedConfig?.id === config.id ? styles.selectedConfig : ''}`}
                onClick={!disabled ? () => handleSelectConfig(config) : undefined}
                style={{
                  filter: index === 0 ? 'grayscale(0)' : 'grayscale(1)',
                  backgroundColor: config.bgColor || '#ffffff',
                  borderColor: config.fgColor || '#000000'
                }}
              >
                <div
                  className={styles.colorPreview}
                  style={{ backgroundColor: config.fgColor || '#000000' }}
                />
                <span className={styles.savedConfigItemText} style={{ color: config.fgColor || '#000000' }}>
                  {config.name || `Style ${config.id.split('-')[1].slice(0, 4)}`}
                </span>
              </div>
            ))}
          </div>
        </div>)}
      {showEditor && (
        <ModalBlackBgTemplate
          close={!disabled ? handleCloseEditor : undefined}
          isAnimating={isAnimating}
          customStyle={{
            ...modalDimensions,
            overflow: "hidden",
            padding: 0
          }}
        >
          <div className={styles.editorContent}>
            {/* <FacturaCustomizer 
              onClose={!disabled ? handleCloseEditor : undefined}
              initialConfig={selectedConfig}
              onSave={handleSaveConfig}
              onSelect={handleSelectConfig}
              value={url}
            /> */}
          </div>
        </ModalBlackBgTemplate>
      )}
    </div>
  );
};

export default QRCodeGenerator;
