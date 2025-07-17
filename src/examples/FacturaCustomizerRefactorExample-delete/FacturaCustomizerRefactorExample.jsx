import React from 'react';
import styles from './FacturaCustomizerRefactorExample.module.css';
import SectionNavigation from '../../../components/SectionNavigation/SectionNavigation';

const FacturaCustomizerRefactorExample = () => {
  
  const sections = [
    'QR Code Style',
    'Logo Settings',
    'Color Palette',
    'Advanced Style'
  ];
  
  const sectionIdMap = {
    'QR Code Style': 'qr-code-style',
    'Logo Settings': 'logo-settings',
    'Color Palette': 'color-palette',
    'Advanced Style': 'advanced-style'
  };
  
  const handleSectionChange = (section) => {
    console.log(`Active section changed to: ${section}`);
  };
  
  return (
    <div className={styles.exampleContainer}>
      <div className={styles.contentArea}>
        <div className={styles.previewColumn}>
          <div className={styles.qrPreview}>QR Code Preview</div>
          <SectionNavigation 
            sections={sections}
            initialActiveSection="QR Code Style"
            sectionIdMap={sectionIdMap}
            onSectionChange={handleSectionChange}
            orientation="vertical"
            navPosition="left"
            scrollSync={true}
            className={styles.qrNavigation}
          />
        </div>
        
        <div className={styles.settingsPanel}>
          <div id="qr-code-style" className={styles.section}>
            <h2>QR Code Style</h2>
            <p>QR Code Style content would go here</p>
          </div>
          
          <div id="logo-settings" className={styles.section}>
            <h2>Logo Settings</h2>
            <p>Logo Settings content would go here</p>
          </div>
          
          <div id="color-palette" className={styles.section}>
            <h2>Color Palette</h2>
            <p>Color Palette content would go here</p>
          </div>
          
          <div id="advanced-style" className={styles.section}>
            <h2>Advanced Style</h2>
            <p>Advanced Style content would go here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacturaCustomizerRefactorExample;
