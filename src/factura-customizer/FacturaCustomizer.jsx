import React, { useState, useCallback, useRef } from 'react';
import styles from './FacturaCustomizer.module.css';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import QRCodePreview from './components/QRCodePreview/QRCodePreview';
import SettingsPanel from './components/SettingsPanel/SettingsPanel';

// Default settings based loosely on functional project's initial state
const initialQrConfig = {
  value: 'https://example.com',
  ecLevel: 'M', // Error correction level
  size: 256, // Default size
  quietZone: 10,
  bgColor: 'var(--white-background)',
  fgColor: 'var(--black-color)',
  logoImage: '',
  logoWidth: 60, // Approx 25% of 256
  logoHeight: 60,
  logoOpacity: 1,
  removeQrCodeBehindLogo: true,
  logoPadding: 0,
  qrStyle: 'squares', // 'dots' or 'squares' for qr-code-styling
  qrStyleName: 'Default', // Name of the selected style for the UI
  eyeRadius: null, // For rounded eyes
  eyeColor: '', // Inner eye color, empty means same as fgColor
  // Using qr-code-styling library for advanced styling needs
};

const FacturaCustomizer = ({ initialConfig, onSave, onSelect, value }) => {
  const [qrConfig, setQrConfig] = useState({ 
    ...initialQrConfig, 
    ...initialConfig, 
    value: value || initialQrConfig.value,
    id: initialConfig?.id || `qr-${Date.now()}` // Ensure we have an ID for the config
  });
  const [activeSection, setActiveSection] = useState('QR Code Style'); // Track active settings section
  const qrCodeRef = useRef(null); // Ref for accessing QR code component/SVG

  // Handler for save action
  const handleSave = useCallback(() => {
    onSave?.(qrConfig);
  }, [qrConfig, onSave]);

  // Handler for select action
  const handleSelect = useCallback(() => {
    onSelect?.(qrConfig);
  }, [qrConfig, onSelect]);

  // Handler to update any part of the QR configuration
  const handleConfigChange = useCallback((newConfig) => {
    setQrConfig((prevConfig) => ({ ...prevConfig, ...newConfig }));
  }, []);

  // Specific handler for text input
  const handleValueChange = useCallback(
    (event) => {
      handleConfigChange({ value: event.target.value });
    },
    [handleConfigChange]
  );

  // Handler for logo upload
  const handleLogoChange = useCallback(
    (event) => {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          handleConfigChange({ logoImage: reader.result });
        };
        reader.readAsDataURL(file);
      }
    },
    [handleConfigChange]
  );

  const handleDownload = useCallback(() => {
    if (qrCodeRef.current) {
      const svgElement = qrCodeRef.current.querySelector('svg');
      if (svgElement) {
        try {
          // Create a blob from the SVG
          const svgData = new XMLSerializer().serializeToString(svgElement);
          const svgBlob = new Blob([svgData], {
            type: 'image/svg+xml;charset=utf-8',
          });
          const svgUrl = URL.createObjectURL(svgBlob);

          const img = new Image();
          img.onload = () => {
            // Scale canvas to desired output size (e.g., 1024x1024 for higher res)
            const desiredSize = 1024;
            const canvas = document.createElement('canvas');
            canvas.width = desiredSize;
            canvas.height = desiredSize;
            const ctx = canvas.getContext('2d');

            // Fill background
            ctx.fillStyle = qrConfig.bgColor;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw the SVG image
            ctx.drawImage(img, 0, 0, desiredSize, desiredSize);

            // Create download link
            canvas.toBlob((blob) => {
              const url = URL.createObjectURL(blob);
              const downloadLink = document.createElement('a');
              downloadLink.download = 'qrcode.png';
              downloadLink.href = url;
              downloadLink.click();

              // Clean up
              setTimeout(() => {
                URL.revokeObjectURL(url);
                URL.revokeObjectURL(svgUrl);
              }, 1000);
            }, 'image/png');
          };

          img.src = svgUrl;
        } catch (error) {
          console.error('Error generating QR code download:', error);
          alert('Failed to generate QR code download: ' + error.message);
        }
      } else {
        console.error(
          'Could not find SVG element within the QR code component.'
        );
        alert('Failed to initiate download. Could not find SVG element.');
      }
    } else {
      console.error('QR Code reference is not available.');
      alert('Failed to initiate download. QR Code reference not found.');
    }
  }, [qrConfig.bgColor, qrCodeRef]);

  const handleSectionChange = useCallback((section) => {
    setActiveSection(section);

    const sectionIdMap = {
      'QR Code Style': 'qr-code-style',
      'Logo Settings': 'logo-settings',
      'Color Palette': 'color-palette',
      'Advanced Style': 'advanced-style',
    };

    // Scroll to the section
    const sectionId = sectionIdMap[section];
    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100); // Small delay to ensure the DOM is updated
    }
  }, []);

  return (
    <div className={styles.appContainer}>
      <Header onSave={handleSave} onSelect={handleSelect} />
      <div className={styles.mainContent}>
        <div className={styles.contentArea}>
          <div className={styles.previewColumn}>
            <QRCodePreview config={qrConfig} qrCodeRef={qrCodeRef} />
            <div className={styles.sectionButtons}>
              {[
                'QR Code Style',
                'Logo Settings',
                'Color Palette',
                'Advanced Style',
              ].map((section) => (
                <button
                  key={section}
                  className={`${styles.sectionButton} ${
                    activeSection === section ? styles.activeSection : ''
                  }`}
                  onClick={() => handleSectionChange(section)}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
          <SettingsPanel
            config={qrConfig}
            activeSection={activeSection}
            onConfigChange={handleConfigChange}
            onValueChange={handleValueChange} // Pass specific handler for text
            onLogoChange={handleLogoChange}
            onDownload={handleDownload}
          />
        </div>
      </div>
    </div>
  );
};

export default FacturaCustomizer;
