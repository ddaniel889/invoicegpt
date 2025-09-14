import { FaChevronDown } from "react-icons/fa";
import React, { useState, useRef, useEffect } from 'react'
import { useSelector } from 'react-redux'
import styles from './ActionDropdown.module.css'
import { ReactComponent as AssetIconColor } from "../../assets/assetIconColor.svg";
import { ReactComponent as ContactIconColor } from "../../assets/contactIconColor.svg";
import { ReactComponent as DocIconColor } from "../../assets/docIconColor.svg";
import { ReactComponent as IconClock } from "../../assets/ClockTimerIcon.svg";
import { ReactComponent as TableIconColor } from "../../assets/tableIconColor.svg";
import OptionContent from '../CreateParameterPopup/DatabaseRelationship/RelationshipsFormulas/OptionContent';
import AutomateDataComponent from '../Automate/utils/automatesJson';
import { ReactComponent as IconSearch } from "../../assets/searchGray.svg";

const ActionDropdown = ({type, options, placeholder, data, handleOptionChange, onFocus, showVariableModal = false, onVariableSelect, initialVariable = null, blockScrollClasses = ['NewAgentContainer']}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchFilter, setSearchFilter] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options || []);
  const [selectedOption, setSelectedOption] = useState(data);
  const [showVariableModalInternal, setShowVariableModalInternal] = useState(false);
  const [selectedVariable, setSelectedVariable] = useState(initialVariable);
  const [selectedAutomation, setSelectedAutomation] = useState(null);
  const [currentView, setCurrentView] = useState('agents'); // 'agents' o 'chats'
  const [selectedAgentId, setSelectedAgentId] = useState(null);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);
  const modalRef = useRef(null);
  console.log('initialVariable',initialVariable)
  console.log('selectedVariable',selectedVariable)
  console.log('searchTerm',searchTerm)
  // Obtener userAutomations del store de Redux
  const { userAutomations } = useSelector((state) => state.automate);
  const automateData = AutomateDataComponent();

  const typeIcons = {
    contacts: <ContactIconColor />,
    docs: <DocIconColor />,
    assets: <AssetIconColor />,
    blank: <TableIconColor />,
};

const { agents } = useSelector((state) => state.agents);
const { chatList } = useSelector((state) => state.chat);

  useEffect(() => {
    if (type === 'workflow' && userAutomations) {
      // Para workflow, filtrar userAutomations por role === 'workflow'
      const workflowAutomations = (userAutomations || []).filter(automation => 
        automation?.role === 'workflow'
      );
      
      // Usar searchFilter si está disponible, sino usar searchTerm
      const searchQuery = searchFilter.trim() !== '' ? searchFilter : searchTerm;
      
      if (searchQuery.trim() === '') {
        setFilteredOptions(workflowAutomations);
      } else {
        const filtered = workflowAutomations.filter(automation => 
          (automation?.inputValue || automation?.type || "")
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
        );
        setFilteredOptions(filtered);
      }
    } else if ((type === 'newChat' || type === 'searchChat') && agents?.agents) {
      // Para newChat y searchChat, mostrar agentes o chats según la vista actual
      const searchQuery = searchFilter.trim() !== '' ? searchFilter : searchTerm;
      
      if (currentView === 'agents') {
        // Mostrar agentes
        if (searchQuery.trim() === '') {
          setFilteredOptions(agents.agents || []);
        } else {
          const filtered = (agents.agents || []).filter(agent => 
            (agent?.name || agent?.title || "")
              .toLowerCase()
              .includes(searchQuery.toLowerCase())
          );
          setFilteredOptions(filtered);
        }
      } else if (currentView === 'chats' && selectedAgentId) {
        // Mostrar chats del agente seleccionado
        const agentChats = (chatList || []).filter(chat => 
          chat?.agent === selectedAgentId
        );
        
        if (searchQuery.trim() === '') {
          setFilteredOptions(agentChats);
        } else {
          const filtered = agentChats.filter(chat => 
            (chat?.title || chat?.name || "")
              .toLowerCase()
              .includes(searchQuery.toLowerCase())
          );
          setFilteredOptions(filtered);
        }
      }
    } else {
      // Para otros tipos, usar options normal
      // Usar searchFilter si está disponible, sino usar searchTerm
      const searchQuery = searchFilter.trim() !== '' ? searchFilter : searchTerm;
      
      if (searchQuery.trim() === '') {
        setFilteredOptions(options || []);
      } else {
        const filtered = (options || []).filter(option => 
          option.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredOptions(filtered);
      }
    }
  }, [searchTerm, searchFilter, options, type, userAutomations, agents?.agents, chatList, currentView, selectedAgentId]);

  useEffect(() => {
      setSelectedVariable(null);
      setSearchTerm('');
      setSearchFilter('');
      setSelectedOption('');
      setSelectedAutomation(null);
      setCurrentView('agents');
      setSelectedAgentId(null);
  }, [type]);

  // Manejar cambios en initialVariable
  useEffect(() => {
    if (initialVariable) {
      if (type === 'workflow') {
        // Para workflows, extraer solo los campos específicos
        const workflowData = {
          inputValue: initialVariable?.inputValue,
          _id: initialVariable?._id,
          userId: initialVariable?.userId,
          email: initialVariable?.email,
          automateName: initialVariable?.automateName,
          type: initialVariable?.type,
          role: initialVariable?.role,
          createdAt: initialVariable?.createdAt
        };
        
        setSelectedAutomation(workflowData);
        const displayName = workflowData?.inputValue || workflowData?.type || 'Sin nombre';
        setSelectedOption(displayName);
        setSearchTerm(displayName);
      } else {
        // Para variables, crear el objeto completo con toda la información necesaria
        const completeInitialVariable = {
          ...initialVariable,
          type: initialVariable.type || 'variable',
          tableType: initialVariable.tableType || initialVariable.table?.type,
          tableName: initialVariable.tableName || initialVariable.table?.name || initialVariable.table?.title,
          variableName: initialVariable.variableName || initialVariable.name,
          variableType: initialVariable.variableType || initialVariable.type,
          tableIcon: initialVariable.tableIcon,
          tableColor: initialVariable.tableColor || initialVariable.color || initialVariable.table?.color,
        };
        
        setSelectedVariable(completeInitialVariable);
        
        // Crear el texto a mostrar basado en la variable inicial
        let displayText = '';
        if (completeInitialVariable.tableName && completeInitialVariable.variableName) {
          displayText = `${completeInitialVariable.tableName}/${completeInitialVariable.variableName}`;
        } else if (completeInitialVariable.tableName) {
          displayText = completeInitialVariable.tableName;
        } else if (completeInitialVariable.name) {
          displayText = completeInitialVariable.name;
        }
        setSelectedOption(displayText);
        setSearchTerm(displayText);
      }
    }
  }, [initialVariable, type]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchFilter(''); // Limpiar el filtro cuando se cierra el dropdown
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // useEffect(() => {
  //   const handleClickOutsideModal = (event) => {
  //     if (modalRef.current && !modalRef.current.contains(event.target) && showVariableModalInternal) {
  //       setShowVariableModalInternal(false);
  //     }
  //   };

  //   if (showVariableModalInternal) {
  //     document.addEventListener('mousedown', handleClickOutsideModal);
  //   }

  //   return () => {
  //     document.removeEventListener('mousedown', handleClickOutsideModal);
  //   };
  // }, [showVariableModalInternal]);

  const handleAgentSelect = (agent) => {
    setSelectedAgentId(agent._id);
    setCurrentView('chats');
    setSearchTerm('');
    setSearchFilter('');
    setSelectedOption(agent.name || agent.title || 'Agente seleccionado');
    // No cerrar el dropdown para mostrar los chats
  };

  const handleChatSelect = (chat) => {
    // Obtener el nombre del agente seleccionado
    const selectedAgent = agents?.agents?.find(agent => agent._id === selectedAgentId);
    const agentName = selectedAgent?.name || selectedAgent?.title || 'Agente';
    const chatName = chat.title || chat.name || 'Chat';
    
    // Mostrar tanto el agente como el chat
    const displayText = `${agentName} / ${chatName}`;
    setSelectedOption(displayText);
    setSearchTerm(displayText);
    setSearchFilter('');
    setIsOpen(false);
    handleOptionChange(chat);
  };

  const handleBackToAgents = () => {
    setCurrentView('agents');
    setSelectedAgentId(null);
    setSearchTerm('');
    setSearchFilter('');
    setSelectedOption('');
  };

  const handleWorkflowSelect = (workflow) => {
    const displayName = workflow?.inputValue || workflow?.type || 'Sin nombre';
    setSelectedOption(displayName);
    setSearchTerm(displayName);
    setSearchFilter('');
    
    // Guardar solo los campos específicos del workflow que necesitas
    const workflowData = {
      inputValue: workflow?.inputValue,
      _id: workflow?._id,
      userId: workflow?.userId,
      email: workflow?.email,
      automateName: workflow?.automateName,
      type: workflow?.type,
      role: workflow?.role,
      createdAt: workflow?.createdAt
    };
    
    setSelectedAutomation(workflowData);
    setIsOpen(false);
    handleOptionChange(workflowData);
    
    // Llamar a onVariableSelect para workflows también
    if (onVariableSelect) {
      onVariableSelect('workflow', workflowData);
    }
  };

  const handleOptionSelect = (option) => {
    if ((type === 'newChat' || type === 'searchChat') && currentView === 'agents') {
      // Si estamos en la vista de agentes, seleccionar agente
      handleAgentSelect(option);
    } else if ((type === 'newChat' || type === 'searchChat') && currentView === 'chats') {
      // Si estamos en la vista de chats, seleccionar chat
      handleChatSelect(option);
    } else if (type === 'workflow' && userAutomations) {
      // Para workflow, usar la función específica
      handleWorkflowSelect(option);
    } else {
      // Para otros tipos, option es un string
      setSelectedOption(option);
      setSearchTerm(option);
      setSearchFilter(''); // Limpiar el filtro de búsqueda
      setSelectedAutomation(null); // Limpiar automatización seleccionada
      setIsOpen(false);
      handleOptionChange(option);
    }
  };

  const handleInputFocus = () => {
    if (showVariableModal) {
      setShowVariableModalInternal(true);
    } else {
      setIsOpen(true);
      setSearchTerm('');
    }
    if (onFocus) {
      onFocus();
    }
  };

  const handleVariableSelect = (type, variableData) => {
    // Crear el objeto completo con toda la información necesaria
    const completeVariableData = {
      ...variableData,
      type: type,
      tableType: variableData.tableType || variableData.table?.type,
      tableName: variableData.tableName || variableData.table?.name || variableData.table?.title,
      variableName: variableData.variableName || variableData.name,
      variableType: variableData.variableType || variableData.type,
      tableIcon: variableData.tableIcon,
      tableColor: variableData.tableColor || variableData.color || variableData.table?.color,
    };
    
    setSelectedVariable(completeVariableData);
    console.log('completeVariableData', completeVariableData);
    setShowVariableModalInternal(false);
    
    let displayText = '';
    if (completeVariableData.tableName && completeVariableData.variableName) {
      displayText = `${completeVariableData.tableName}.${completeVariableData.variableName}`;
    } else if (completeVariableData.tableName) {
      displayText = completeVariableData.tableName;
    }
    
    setSelectedOption(displayText);
    setSearchTerm(displayText);
    
    if (handleOptionChange) {
      handleOptionChange(completeVariableData);
    }
    
    if (onVariableSelect) {
      onVariableSelect(type, completeVariableData);
    }
  };

  const handleVariableModalClose = () => {
    setShowVariableModalInternal(false);
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
    setIsOpen(true);
  };

  // Función para obtener el icono correcto
  const getDisplayIcon = () => {
    if (type === 'workflow' && selectedAutomation) {
      // Para workflow con automatización seleccionada, mostrar el icono de la automatización
      const filteredAutomation = automateData.find(
        (automation) => automation?.type === selectedAutomation?.type
      );
      if (filteredAutomation?.image) {
        return (
          <img 
            src={filteredAutomation.image} 
            alt={selectedAutomation.type}
            // style={{ width: '20px', height: '20px' }}
          />
        );
      }
    }
    
    // Para otros casos, usar la lógica original
    return typeIcons[selectedVariable?.tableType] || <IconClock style={{fill:"#fff", height: "20px", width: "20px"}}/>;
  };

  // Determinar la clase del contenedor
  const containerClassName = type === 'workflow' && selectedAutomation 
    ? `${styles.relationshipDropdownContainer} ${styles.workflowSelected}`
    : styles.relationshipDropdownContainer;

    
  return (
    <div className={styles.actionDropdownWrapper} ref={dropdownRef}>
      <div className={containerClassName} >
      {/* Solo mostrar el icono si es workflow y hay automatización seleccionada, o si no es workflow */}
      {!(type === 'workflow' && !selectedAutomation) && (
        <div className={styles.relationshipDropdownIcon} style={{color: selectedVariable?.color || '#fff',backgroundColor: (!selectedVariable?.color && type !== 'workflow') && '#fff' && '#10a37f'}}>
          {getDisplayIcon()}
        </div>
      )}
      <div className={styles.searchInputContainer} >
        <span
          ref={inputRef}
          className={styles.searchInput}
          onClick={handleInputFocus}
        >
          {selectedVariable ? 
            (selectedVariable.tableName && selectedVariable.variableName ? 
              `${selectedVariable.tableName}/${selectedVariable.variableName}` : 
              selectedVariable.tableName) : 
            searchTerm || placeholder
          }
        </span>
        <FaChevronDown 
          className={`${styles.dropdownArrow} ${isOpen ? styles.rotated : ''}`}
        />
        
        {isOpen && (
          <div className={styles.dropdownOptions}>
        
            
            <div className={styles.search}>
              <div>
                  <IconSearch />
              </div>
              <input 
                  type="text" 
                  placeholder="Buscar..." 
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
              />
              <div>/</div>
          </div>
    {/* Breadcrumb para newChat y searchChat cuando estamos en vista de chats */}
    {((type === 'newChat' || type === 'searchChat') && currentView === 'chats') && (
              <div className={styles.breadcrumbs}>
                <div onClick={handleBackToAgents} className={styles.breadcrumbsItem} style={{ cursor: 'pointer' }}>
                  <div className={styles.icon}>
                    <IconClock style={{fill:"#10a37f", height: "16px", width: "16px"}}/>
                  </div>
                  <b>{selectedAgentId ? agents?.agents?.find(agent => agent._id === selectedAgentId)?.name || agents?.agents?.find(agent => agent._id === selectedAgentId)?.title || 'Agente' : 'Agentes'}</b>
                </div>
              </div>
            )}
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => {
                if (type === 'workflow' && userAutomations) {
                  // Para workflow, renderizar userAutomations con iconos
                  const filteredAutomation = automateData.find(
                    (automation) => automation?.type === option?.type
                  );
                  
                  return (
                    <div
                      key={option.id || index}
                      className={styles.optionItem}
                      onClick={() => handleOptionSelect(option)}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      {filteredAutomation?.image && (
                        <img 
                          src={filteredAutomation.image} 
                          alt={option.type}
                          style={{ width: '20px', height: '20px' }}
                        />
                      )}
                      <span>
                        {option?.inputValue || 
                         `${option?.type || 'Sin nombre'}`}
                      </span>
                    </div>
                  );
                } else if ((type === 'newChat' || type === 'searchChat') && currentView === 'agents') {
                  // Para vista de agentes, renderizar agentes
                  return (
                    <div
                      key={option._id || index}
                      className={styles.optionItem}
                      onClick={() => handleOptionSelect(option)}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      <span>
                        {option?.name || option?.title || 'Sin nombre'}
                      </span>
                    </div>
                  );
                } else if ((type === 'newChat' || type === 'searchChat') && currentView === 'chats') {
                  // Para vista de chats, renderizar chats
                  return (
                    <div
                      key={option._id || index}
                      className={styles.optionItem}
                      onClick={() => handleOptionSelect(option)}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      <span>
                        {option?.title || option?.name || 'Sin título'}
                      </span>
                    </div>
                  );
                } else {
                  // Para otros tipos, renderizar opciones normales
                  return (
                    <div
                      key={index}
                      className={styles.optionItem}
                      onClick={() => handleOptionSelect(option)}
                    >
                      {option}
                    </div>
                  );
                }
              })
            ) : (
              <div className={styles.noOptions}>
                No se encontraron opciones
              </div>
            )}
          </div>
        )}
    
        </div>
      </div>
      
      {showVariableModalInternal && (
        <div ref={modalRef}>
          <OptionContent
            selectedOption="variable"
            onClose={handleVariableModalClose}
            onConfirm={handleVariableSelect}
            onOperatorSelect={handleVariableSelect}
            blockScrollClasses={blockScrollClasses}
            triggerElement={dropdownRef.current}
            position={{
              top: "100%",
              left: "0",
              transform: "none"
            }}
          />
        </div>
      )}
    </div>
  )
}

export default ActionDropdown