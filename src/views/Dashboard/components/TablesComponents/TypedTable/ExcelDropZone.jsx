import React from 'react';
import { ReactComponent as ExcelIcon } from '../../../assets/excelIcon.svg';
import { ReactComponent as UploadIcon } from '../../../assets/uploadIcon.svg';
import styles from './ExcelDropZone.module.css';

const ExcelDropZone = ({ 
  isVisible, 
  onDragEnter, 
  onDragLeave, 
  onDragOver, 
  onDrop,
  isProcessing = false,
  t
}) => {

  if (!isVisible) return null;

  return (
    <div
      className={`${styles.excelDropZone} ${isProcessing ? styles.processing : ''}`}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <div className={styles.excelDropZoneContainer}>
        <div className={styles.excelDropZoneContent}>
          <div className={styles.excelDropZoneIcon}>
            {isProcessing ? (
              <div className={styles.spinner}></div>
            ) : (
              <ExcelIcon className={styles.excelIcon} />
            )}
          </div>
          
          <div className={styles.excelDropZoneText}>
            <h3 className={styles.excelDropZoneTitle}>
              {isProcessing ? t("ProcessingExcelFile") : t("DropExcelFileHere")}
            </h3>
            <p className={styles.excelDropZoneDescription}>
              {isProcessing 
                ? t("PleaseWaitWhileWeProcessYourFile") 
                : t("DragAndDropExcelFileToImportData")
              }
            </p>
          </div>

          <div className={styles.excelDropZoneActions}>
            <button 
              className={styles.cancelButton}
              onClick={() => {
                // Cancelar el drag and drop
                onDragLeave();
              }}
            >
              {t("Cancel")}
            </button>
          </div>
        </div>

        {!isProcessing && (
          <div className={styles.excelDropZoneInstructions}>
                         <div className={styles.instructionItem}>
               <UploadIcon className={styles.instructionIcon} />
               <span>{t("SupportedFormats")}: .xlsx, .xls, .csv, .ods, .xml, .txt</span>
             </div>
            <div className={styles.instructionItem}>
              <span className={styles.instructionText}>
                {t("FirstRowShouldContainHeaders")}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExcelDropZone;
