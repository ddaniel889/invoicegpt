import { useState, useCallback } from 'react';
import * as XLSX from 'xlsx';

const useExcelFile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleExcelFile = useCallback(async (file) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const ext = file.name.split(".").pop().toLowerCase();
      let workbook;
      if (ext === "csv") {
        const text = await file.text();
        workbook = XLSX.read(text, { type: "string" });
      } else if (ext === "ods") {
        // Para archivos ODS, usar el mismo método que Excel
        const arrayBuffer = await file.arrayBuffer();
        const data = new Uint8Array(arrayBuffer);
        workbook = XLSX.read(data, { type: "array" });
      } else {
        // Para archivos Excel (.xlsx, .xls)
        const arrayBuffer = await file.arrayBuffer();
        const data = new Uint8Array(arrayBuffer);
        workbook = XLSX.read(data, { type: "array" });
      }
      
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const result = XLSX.utils.sheet_to_json(sheet);
      
      setIsLoading(false);
      return result;
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
      throw err;
    }
  }, []);

  return {
    handleExcelFile,
    isLoading,
    error
  };
};

export default useExcelFile;
