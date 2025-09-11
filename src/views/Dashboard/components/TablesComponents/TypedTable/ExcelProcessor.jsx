import { useDispatch } from 'react-redux';
import React, { useEffect } from 'react';
import { createTableData } from '../../../../../actions/user';
import { getTableDataFiltered } from '../../../../../actions/user';
import { refreshTableInfo } from '../../../../../actions/user';
import useExcelFile from '../../../../../hooks/useExcelFile';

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
         const stringItem = Object.fromEntries(
           Object.entries(item).map(([key, value]) => [
             key, 
             value !== null && value !== undefined ? String(value) : ''
           ])
         );
         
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
