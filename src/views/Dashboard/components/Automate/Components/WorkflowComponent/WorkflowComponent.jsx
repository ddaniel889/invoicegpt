import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import styles from './WorkflowComponent.module.css';
import CustomAgent from '../TelamatelFormAutomate/CustomAgent/CustomAgent'
import FileInputNotification from '../FileInput/Notification'
import SaveProcessDocument from '../../../SaveProcessDocument/SaveProcessDocument';
import { ReactComponent as GrayChevron } from "../../../../assets/grayChevron.svg";
import { ReactComponent as SearchWhite } from "../../../../assets/searchWhite.svg";
import { ReactComponent as SearchGreen } from "../../../../assets/SearchIconGreen.svg";
import CustomAutomationsWrapper from '../../../CustomAutomationsWrapper/CustomAutomationsWrapper';
import FilterInfoDateKey from '../FilterInfoDateKey/FilterInfoDateKey';
import SelectInfoToProcessWorkflow from '../SelectInfoToProcessWorkflow/SelectInfoToProcessWorkflow';
import ConfigDataKey from '../TelamatelFormAutomate/selectInfoToProcces/ConfigDataKey';
const WorkflowComponent = ({
  type,
  typeContent,
  isAnimating,
  automationData,
  formAutomateContainerRef,
  configuration,
  setConfiguration,
  setShowCategory,
  handleModalAddConnection,
  typeVariableModal,
  setTypeVariableModal,
  showVariableListModal,
  setShowVariableListModal,
  showVariableModal,
  setShowVariableModal,
  setIsModalAutomate,
  setHideAutomate,
  setRoleAutomate,
  close 
}) => {
    const { t } = useTranslation();
    const [showContent, setShowContent] = useState({
        info1: false,
      });
      
      const [showSelectOutputLocation, setShowSelectOutputLocation] =
      useState(false);
      const [selectedAutomates,setSelectedAutomates] = useState([])

      
  const handleConfigurationChange = (field, value, index = null, filterIndex = null) => {
    setConfiguration(prev => {
      const updatedLabels = Array.isArray(prev.labels) ? [...prev.labels] : [];
  
      if (index !== null && updatedLabels[index]) {
        const label = { ...updatedLabels[index] };
  
        if (filterIndex !== null && Array.isArray(label.filters)) {
          const updatedFilters = [...label.filters];
          const filter = { ...updatedFilters[filterIndex] };
  
          // ✅ Soporte toggle para 'variables' en filtros
          if (field === "variables") {
            const currentArray = Array.isArray(filter.variables) ? [...filter.variables] : [];
            const exists = currentArray.some(v => v._id === value._id);
  
            filter.variables = exists
              ? currentArray.filter(v => v._id !== value._id)
              : [...currentArray, value];
          } else {
            // Resto de campos normales en filtros
            filter[field] = value;
          }
  
          updatedFilters[filterIndex] = filter;
          label.filters = updatedFilters;
        }
        // ✅ Soporte original para campos directos en label
        else if (["plainTextLabels", "labels", "variables"].includes(field)) {
          label[field] = value;
        }
  
        updatedLabels[index] = label;
  
        return {
          ...prev,
          labels: updatedLabels
        };
      }
  
      // ✅ Fallback global
      return {
        ...prev,
        [field]: value
      };
    });
  };
  return (
    <div>
         <ConfigDataKey
        configuration={configuration}
        handleConfigurationChange={handleConfigurationChange}
        setShowSelectOutputLocation={setShowSelectOutputLocation}
        typeContent={typeContent}
        type={type}
        formAutomateContainerRef={formAutomateContainerRef}
        close={close}
        setIsModalAutomate={setIsModalAutomate}
        setHideAutomate={setHideAutomate}
        typeVariableModal={typeVariableModal}
        setTypeVariableModal={setTypeVariableModal}
        showVariableListModal={showVariableListModal}
        setShowVariableListModal={setShowVariableListModal}
        showVariableModal={showVariableModal}
        setShowVariableModal={setShowVariableModal}
        setRoleAutomate={setRoleAutomate}
        setSelectedAutomates={setSelectedAutomates}
        selectedAutomates={selectedAutomates}
        onlyShowConfigDataKey={true}
      />
<CustomAgent 
configuration={configuration}
handleConfigurationChange={handleConfigurationChange}
formAutomateContainerRef={formAutomateContainerRef}
setShowCategory={setShowCategory}
setShowGmailModalAddConnection={handleModalAddConnection}
/> 

        <SaveProcessDocument
        configuration={configuration}
        handleConfigurationChange={handleConfigurationChange}
        setShowCategory={setShowCategory}
        formAutomateContainerRef={formAutomateContainerRef}
        typeVariableModal={typeVariableModal}
        setTypeVariableModal={setTypeVariableModal}
        showVariableListModal={showVariableListModal}
        setShowVariableListModal={setShowVariableListModal}
        showVariableModal={showVariableModal}
        setShowVariableModal={setShowVariableModal}
      />
          <FileInputNotification
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
          formAutomateContainerRef={formAutomateContainerRef}
          setShowCategory={setShowCategory}
          setShowGmailModalAddConnection={handleModalAddConnection}
        />
    </div>
  )
}

export default WorkflowComponent