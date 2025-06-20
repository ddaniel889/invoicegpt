import React, { useState, useCallback, useRef, useEffect } from 'react';
import styles from './FacturaCustomizer.module.css';

import HeaderCard from '../views/Dashboard/components/HeaderCard/HeaderCard';
import Sidebar from './components/Sidebar/Sidebar';
import QRCodePreview from './components/QRCodePreview/QRCodePreview';
import SettingsPanel from './components/SettingsPanel/SettingsPanel';
import Button from '../views/Dashboard/components/Button/Button';

// Default settings based loosely on functional project's initial state
const initialQrConfig = {
  value: 'https://example.com',
  ecLevel: 'M', // Error correction level
  size: 220, // Default size
  quietZone: 10,
  bgColor: '#ffffff', // Default background color
  fgColor: '#000000', // Default foreground color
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
  dotShape: 'square', // Shape of the QR code dots
  cornerShape: 'square', // Shape of the corner squares
  // Using qr-code-styling library for advanced styling needs
};

const FacturaCustomizer = ({ initialConfig, onSave, onSelect, value, onClose }) => {
  const [qrConfig, setQrConfig] = useState({ 
    ...initialQrConfig, 
    ...initialConfig, 
    value: value || initialQrConfig.value,
    id: initialConfig?.id || `qr-${Date.now()}` // Ensure we have an ID for the config
  });  const [activeSection, setActiveSection] = useState('QR Code Style'); // Track active settings section
  const qrCodeRef = useRef(null); // Ref for accessing QR code component/SVG
  const settingsPanelRef = useRef(null); // Ref for the settings panel
  const sectionRefs = useRef({
    'QR Code Style': React.createRef(),
    'Logo Settings': React.createRef(),
    'Color Palette': React.createRef(),
    'Advanced Style': React.createRef(),
  });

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
  }, [qrConfig.bgColor, qrCodeRef]);  const handleSectionChange = useCallback((section) => {
    setActiveSection(section);

    const sectionIdMap = {
      'QR Code Style': 'qr-code-style',
      'Logo Settings': 'logo-settings',
      'Color Palette': 'color-palette',
      'Advanced Style': 'advanced-style',
    };

    // Scroll to the section
    const sectionId = sectionIdMap[section];
    if (sectionId && settingsPanelRef.current) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          // Custom smooth scroll implementation
          const container = settingsPanelRef.current;
          const elementRect = element.getBoundingClientRect();
          const containerRect = container.getBoundingClientRect();
          
          // Calculate the target scroll position
          const targetPosition = element.offsetTop - 30; // 30px offset from the top
          const startPosition = container.scrollTop;
          const distance = targetPosition - startPosition;
          
          // Animate the scroll
          let startTime = null;
          const duration = 500; // ms
          
          function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smoother animation
            const easeInOutQuad = progress => 
              progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;
            
            container.scrollTop = startPosition + distance * easeInOutQuad(progress);
            
            if (elapsed < duration) {
              window.requestAnimationFrame(step);
            }
          }
          
          window.requestAnimationFrame(step);
        }
      }, 100); // Small delay to ensure the DOM is updated
    }
  }, [settingsPanelRef]);
  // Scroll spy effect - improved implementation for better cross-browser support
  useEffect(() => {
    const handleScroll = () => {
      if (!settingsPanelRef.current) return;

      // Get all section elements by direct IDs to ensure better compatibility
      const sections = [
        document.getElementById('qr-code-style'),
        document.getElementById('logo-settings'),
        // document.getElementById('color-palette'),      // Commented out as requested
        // document.getElementById('advanced-style')      // Commented out as requested
      ].filter(Boolean); // Filter out any null values
      
      if (sections.length === 0) return;
      
      // Map of section IDs to section names
      const sectionNameMap = {
        'qr-code-style': 'QR Code Style',
        'logo-settings': 'Logo Settings',
        // 'color-palette': 'Color Palette',              // Commented out as requested
        // 'advanced-style': 'Advanced Style',            // Commented out as requested
      };

      // Get scroll container info
      const container = settingsPanelRef.current;
      const scrollTop = container.scrollTop;
      const containerHeight = container.clientHeight;
      const containerTop = container.getBoundingClientRect().top;
      
      // Find the section most visible in the viewport
      let mostVisibleSection = null;
      let maxVisibleHeight = -1;
      
      sections.forEach(section => {
        if (!section) return;
        
        // Calculate the visible height of this section
        const rect = section.getBoundingClientRect();
        const sectionTop = rect.top - containerTop;
        const sectionHeight = rect.height;
        
        // How much of the section is visible in the viewport?
        const visibleTop = Math.max(0, sectionTop);
        const visibleBottom = Math.min(sectionTop + sectionHeight, containerHeight);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);
        
        // Special case: if the section is just offscreen above but still the closest
        if (sectionTop <= 0 && -sectionTop < containerHeight / 2) {
          // Give it higher priority if it's right at the top
          const adjustedVisibility = visibleHeight + (1 - Math.abs(sectionTop / 200));
          
          if (adjustedVisibility > maxVisibleHeight) {
            maxVisibleHeight = adjustedVisibility;
            mostVisibleSection = section;
          }
        } 
        // Normal visibility calculation
        else if (visibleHeight > maxVisibleHeight) {
          maxVisibleHeight = visibleHeight;
          mostVisibleSection = section;
        }
      });
      
      // Check if we should update the active section
      if (mostVisibleSection && sectionNameMap[mostVisibleSection.id] && 
          sectionNameMap[mostVisibleSection.id] !== activeSection) {
        setActiveSection(sectionNameMap[mostVisibleSection.id]);
      }
    };
    
    // Throttle the scroll event for better performance
    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };
    
    const settingsPanel = settingsPanelRef.current;
    if (settingsPanel) {
      settingsPanel.addEventListener('scroll', throttledHandleScroll, { passive: true });
      
      // Initial calculation on mount
      setTimeout(handleScroll, 200); // Slight delay to ensure elements are rendered
    }
    
    return () => {
      if (settingsPanel) {
        settingsPanel.removeEventListener('scroll', throttledHandleScroll);
      }
    };
  }, [activeSection, settingsPanelRef]);
  
  return (
    <div className={styles.appContainer}>
      <HeaderCard 
        title="QR"
        setState={onClose}
        headerStyle={{ 
          padding: '10px 20px', 
          position: 'sticky', 
          top: 0, 
          zIndex: 100,
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}
      >
        <div className={styles.actions}>          <Button 
            type="white"
            action={onClose}
            title="Cancel customization"
            headerStyle={{
              backgroundColor: 'white', 
              color: 'black',
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '8px 16px'
            }}
          >
            Cancel
          </Button>          <Button 
            type="green"
            action={handleSave}
            title="Save this QR style for future use"
          >
            Save
          </Button>
          <Button 
            type="green"
            action={handleSelect}
            title="Apply this QR style to the current document"
          >
            Apply Style
          </Button>
        </div>
      </HeaderCard>
      <div className={styles.mainContent}>
        <div className={styles.contentArea}>
          <div className={styles.previewColumn}>
            <QRCodePreview config={qrConfig} qrCodeRef={qrCodeRef} onConfigChange={handleConfigChange} />
            {/* Section buttons commented out as requested */}
            {/* <div className={styles.sectionButtons}>
              {[
                'QR Code Style',
                'Logo Settings',
                // 'Color Palette',   // Commented out as requested
                // 'Advanced Style',  // Commented out as requested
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
            </div> */}
          </div>        
          
           <SettingsPanel
            config={qrConfig}
            activeSection={activeSection}
            onConfigChange={handleConfigChange}
            onValueChange={handleValueChange} // Pass specific handler for text
            onLogoChange={handleLogoChange}
            onDownload={handleDownload}
            settingsPanelRef={settingsPanelRef}
          />
        </div>
      </div>
    </div>
  );
};

export default FacturaCustomizer;
