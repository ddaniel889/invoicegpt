import React, { useEffect } from 'react';
import useExcelFile from '../../../../../hooks/useExcelFile';
import { createTableData } from '../../../../../actions/user';
import { refreshTableInfo } from '../../../../../actions/user';
import { getTableDataFiltered } from '../../../../../actions/user';
import { useDispatch } from 'react-redux';

const ExcelProcessor = ({ 
  file, 
  onDataProcessed, 
  onError, 
  onCancel,
  tableId
}) => {
  const { handleExcelFile, isLoading, error } = useExcelFile();
  const dispatch = useDispatch();

  useEffect(() => {
    if (file) {
      processFile();
    }
  }, [file]);

  const processFile = async () => {
    try {
      const data = await handleExcelFile(file);

      // Extraer propiedades del primer objeto y crear array de objetos

      let headersArray = [];
      if (data && data.length > 0) {
        const firstObject = data[0];
        const properties = Object.keys(firstObject);
         headersArray = properties.map(prop => ({
          title: prop,
          key: prop,
          label: prop,
          type: "textBox",
          selected: false,
          editing: false
        }));

      }

      
       
       const allPromise = Promise.all(data.map(async (item, index) => {
         // Convertir todos los valores a strings de forma eficiente
         const stringItem = Object.fromEntries(
           Object.entries(item).map(([key, value]) => [
             key, 
             value !== null && value !== undefined ? String(value) : ''
           ])
         );
         
         // Solo el primer elemento actualiza los headers
         const shouldUpdateHeaders = index === 0 ? "create" : false;
         
         return await dispatch(
           createTableData({ 
             tableId: tableId, 
             headers: headersArray, 
             data: stringItem, 
             type: "blank",
             changeHeaders: shouldUpdateHeaders
           })
         );
       }));
       
       await allPromise;

       dispatch(refreshTableInfo({ tableId: tableId }));
       dispatch(getTableDataFiltered({
        tableId: tableId,
       }));
        
      onDataProcessed && onDataProcessed(data);
    } catch (err) {
      onError && onError(err);
    }
  };

  if (isLoading) {
    return <div>Procesando archivo...</div>;
  }

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <button onClick={onCancel}>Cancelar</button>
      </div>
    );
  }

  return null;
};

export default ExcelProcessor;
