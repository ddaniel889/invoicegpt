import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { fetchMetadataPDF, fetchPDF, getPdfBase64 } from '../../../../utils/pdfUtils';
import styles from './SharePDF.module.css'
const SharePDF = () => {
    const { id } = useParams();
    const [pdfUrl, setPdfUrl] = useState(null);
    const [pdfName, setPdfName] = useState(null);
    const [pdfType, setPdfType] = useState(null);
    const [currentId, setCurrentId] = useState(id?.replace(/^"|"$/g, "")); // Limpia las comillas al inicializar

    const [loadingPdf, setLoadingPdf] = useState(false);
  const [errorLoadingPdf, setErrorLoadingPdf] = useState(false);

  useEffect(() => {
    // Si el `id` cambia, actualiza el estado de `currentId`.
    console.log(id);
    setCurrentId(id);
  }, [id]);




    const fetchPdfAndSetId = async () => {
        setLoadingPdf(false);
        setErrorLoadingPdf(false);
        setPdfUrl(null);
        setPdfName(null);
        setPdfType(null);
        console.log(currentId);
        if (currentId) {
          const cleanId = currentId.replace(/^"|"$/g, ""); // Elimina comillas al inicio y al final
          console.log("cleanid", cleanId);

          const pdf = await getPdfBase64(cleanId); 
          const url = await fetchPDF(cleanId); // Cargar el PDF con el id limpio
          const metadataFiles = await fetchMetadataPDF(cleanId); // Cargar el PDF con el id limpio
          const originalFilename = metadataFiles?.filename;
          const parts = originalFilename?.split("-");
          const realFilename = parts?.slice(1).join("-");
          console.log("metadataFiles", metadataFiles);
          if (!url) {
            setErrorLoadingPdf(true);
          }
          setLoadingPdf(true);
          setTimeout(() => {
            // setPdfUrl(url);
            setPdfUrl(pdf?.data?.pdfBase64);
            setPdfName(realFilename);
            setPdfType(metadataFiles.type);
            setLoadingPdf(false);
          }, 3000);
        }
      };
      useEffect(() => {
        fetchPdfAndSetId();
      }, [currentId]);
    
  return (
    <div className={styles.sharePDFContainer}>
          <embed
              src={`${pdfUrl}`}
              type="application/pdf"

            />
    </div>
  )
}

export default SharePDF