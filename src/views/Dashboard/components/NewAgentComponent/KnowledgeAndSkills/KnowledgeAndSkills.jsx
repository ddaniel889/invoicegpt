import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import React, { useEffect, useMemo, useState } from "react";
import styles from "../NewAgentComponent.module.css";
import { ReactComponent as ArrowDown } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as AssetIconColor } from "../../../assets/assetIconColor.svg";
import { ReactComponent as ContactIconColor } from "../../../assets/contactIconColor.svg";
import { ReactComponent as DocIconColor } from "../../../assets/docIconColor.svg";
import { ReactComponent as SearchGray } from "../../../assets/searchGray.svg";
import { ReactComponent as TableIconColor } from "../../../assets/tableIconColor.svg";
import ImageEmpty from "../../../assets/ImageEmpty.svg";
import DeleteButton from "../../DeleteButton/DeleteButton";
import OptionsSwitchComponent from "../../OptionsSwichComponent/OptionsSwitchComponent";
import { getTotalContactsAssetsDocuments } from "../../../../../actions/user";
import { useVariableTablesSelector } from '../../../../../hooks/useVariableTablesSelector';
import AutomateDataComponent from "../../../screens/Automate/utils/automatesJson";
import useTables from "../../../../../hooks/useTables";
import ChatMenuCapacities from "../../../screens/ChatView/CapabilitiesMenu/CapabilitiesMenu";
import { ReactComponent as AbcIcon } from "../../../screens/ChatView/assets/menu/capacities-ABC-icon.svg";
import { ReactComponent as TableSuggestionsIcon } from "../../../screens/ChatView/assets/menu/capacities-table-suggestions-icon.svg";
import { ReactComponent as DocumentIcon } from "../../../screens/ChatView/assets/menu/capacities-document-icon.svg";
import { ReactComponent as BillableDocumentIcon } from "../../../screens/ChatView/assets/menu/capacities-billable-document-icon.svg";
import { ReactComponent as PresentationIcon } from "../../../screens/ChatView/assets/menu/capacities-presentation-icon.svg";
import { ReactComponent as FormIcon } from "../../../screens/ChatView/assets/menu/capacities-form-icon.svg";
import { ReactComponent as MindmapIcon } from "../../../screens/ChatView/assets/menu/capacities-mindmap-icon.svg";
import { ReactComponent as GraphIcon } from "../../../screens/ChatView/assets/menu/capacities-graph-icon.svg";
import { ReactComponent as ScenarioSimulationIcon } from "../../../screens/ChatView/assets/menu/capacities-scenarioSimulation-icon.svg";
import { ReactComponent as ImageIcon } from "../../../screens/ChatView/assets/menu/capacities-image-icon.svg";
import { ReactComponent as VideoIcon } from "../../../screens/ChatView/assets/menu/capacities-video-icon.svg";
import { ReactComponent as LipsyncIcon } from "../../../screens/ChatView/assets/menu/capacities-lipsync-icon.svg";
import { ReactComponent as TextToSpeechIcon } from "../../../screens/ChatView/assets/menu/capacities-text-to-speech-icon.svg";
import { ReactComponent as SpeechToTextIcon } from "../../../screens/ChatView/assets/menu/capacities-speech-to-text-icon.svg";
import { ReactComponent as TranslationIcon } from "../../../screens/ChatView/assets/menu/capacities-translation-icon.svg";
import { ReactComponent as ContactIcon } from "../../../screens/ChatView/assets/menu/capacities-contact-icon.svg";
import { ReactComponent as SentimentAnalysisIcon } from "../../../screens/ChatView/assets/menu/capacities-sentiment-analysis-icon.svg";
import { ReactComponent as AutomateIcon } from "../../../screens/ChatView/assets/menu/capacities-automate-icon.svg";
import { ReactComponent as AssetIcon } from "../../../screens/ChatView/assets/menu/capacities-asset-icon.svg";
import { ReactComponent as AppIcon } from "../../../screens/ChatView/assets/menu/capacities-app-icon.svg";
import { ReactComponent as CodeIcon } from "../../../screens/ChatView/assets/menu/capacities-code-icon.svg";
import { ReactComponent as AvatarIcon } from "../../../screens/ChatView/assets/menu/capacities-avatar-icon.svg";
import { ReactComponent as MusicIcon } from "../../../screens/ChatView/assets/menu/capacities-music-icon.svg";
import { ReactComponent as LogoIcon } from "../../../screens/ChatView/assets/menu/capacities-logo-icon.svg";

const initialSwitchStates = {
  documents: false,
  contacts: false,
  assets: false,
};
const initialSwitchStates2 = {
  webNavigation: false,
  canvas: false,
  imageGeneration: false,
  orchestrator: false,
  bluetoothConnection: false,
  codeInterpreter: false,
};

const KnowledgeAndSkills = ({ localAgent, setLocalAgent }) => {
  const dispatch = useDispatch()
  const [t] = useTranslation("ChatView");
  const [totalContacts, setTotalContacts] = useState(0)
  const [totalDocuments, setTotalDocuments] = useState(0)
  const [totalAssets, setTotalAssets] = useState(0)
  const data = AutomateDataComponent();
  const [dataFilter, setDataFilter] = useState(data);
  const { userAutomations } = useSelector((state) => state.automate);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showDropdownCapabilities, setShowDropdownCapabilities] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchTermCapabilities, setSearchTermCapabilities] = useState("");
  const [searchTermAutomate, setSearchTermAutomate] = useState("");
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState(null);
  const [searchAutomation, setSearchAutomation] = useState("");
  const [showAutomationDropdown, setShowAutomationDropdown] = useState(false);
  const [searchTable, setSearchTable] = useState("");
  const [showTableDropdown, setShowTableDropdown] = useState(false);
  const [showToolsDropdown, setShowToolsDropdown] = useState(false);
  // Mapeo de iconos para renderizar correctamente
  const iconMap = {
    'ocrWriting': AbcIcon,
    'tableSuggestions': TableSuggestionsIcon,
    'document': DocumentIcon,
    'billableDocument': BillableDocumentIcon,
    'presentation': PresentationIcon,
    'form': FormIcon,
    'mindmap': MindmapIcon,
    'graph': GraphIcon,
    'scenarioSimulation': ScenarioSimulationIcon,
    'predictions': ScenarioSimulationIcon,
    'image': ImageIcon,
    'video': VideoIcon,
    'lipsync': LipsyncIcon,
    'textToSpeech': TextToSpeechIcon,
    'speechToText': SpeechToTextIcon,
    'translation': TranslationIcon,
    'sentimentAnalysis': SentimentAnalysisIcon,
    'contact': ContactIcon,
    'automation': AutomateIcon,
    'asset': AssetIcon,
    'app': AppIcon,
    'code': CodeIcon,
    'avatar3d': AvatarIcon,
    'music': MusicIcon,
    'logo': LogoIcon,
    'map': LogoIcon,
  };

  // Función para manejar el clic en los capacityItems

  const { mainTables } = useVariableTablesSelector();


  const { workspaces } = useSelector(
    (state) => ({
      workspaces: state.workspace.workspaces,
    }),
    shallowEqual
  );
  const { id } = useParams();
  const {tables} = useTables({ id, styles });
  
  const handleDataFilter = (searchTerm) => {
    const filteredData = data.filter((card) =>
      card.automateName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setDataFilter(filteredData);
  };

  useEffect(() => {
    if (searchTermAutomate === "") {
      setDataFilter(data);
    } else {
      handleDataFilter(searchTermAutomate);
    }
  }, [searchTermAutomate]);

  const handleAddWorkspace = () => {
    const newWorkspace = {
      id: Date.now(),
      name: `Workspace ${localAgent?.workspaces?.length + 1}`,
      switches: { ...initialSwitchStates },
      accesses: 0,
      contacts: 0,
      assets: 0,
      automations: [],
    };

    const updated = {
      ...localAgent,
      workspaces: [...(localAgent.workspaces || []), newWorkspace],
    };

    setLocalAgent(updated);
    setSelectedWorkspaceId(newWorkspace.id);
    setSearchTerm("");
  };

  const handleSelectWorkspace = (id) => {
    setSelectedWorkspaceId(id);
    setShowDropdown(false);
    setSearchTerm("");
    
    const selectedWs = workspaces.find(ws => ws._id === id);
    if (selectedWs) {
      const existingWorkspace = localAgent.workspaces?.find(ws => ws._id === id);
      
      if (existingWorkspace) {
        const updatedWorkspace = {
          ...existingWorkspace,
          title: selectedWs.title,
          description: selectedWs.description,
          createdAt: selectedWs.createdAt,
          image: selectedWs.image,
          currentMember: selectedWs.currentMember,
          switches: existingWorkspace.switches || { ...initialSwitchStates },
          automations: existingWorkspace.automations || [],
          tables: existingWorkspace.tables || []
        };
        
        const updatedWorkspaces = localAgent.workspaces?.map(ws => 
          ws._id === id ? updatedWorkspace : ws
        ) || [];
        
        setLocalAgent({
          ...localAgent,
          workspaces: updatedWorkspaces,
          selectedWorkspaceId: id
        });
      } else {
        const newWorkspace = {
          _id: selectedWs._id,
          title: selectedWs.title,
          description: selectedWs.description,
          createdAt: selectedWs.createdAt,
          image: selectedWs.image,
          currentMember: selectedWs.currentMember,
          switches: { ...initialSwitchStates },
          automations: [],
          tables: []
        };
        
        setLocalAgent({
          ...localAgent,
          workspaces: [...(localAgent.workspaces || []), newWorkspace],
          selectedWorkspaceId: id
        });
      }
    }
  };

  const selectedWorkspace = useMemo(() => {
    const localWorkspace = localAgent.workspaces?.find((ws) => ws._id === selectedWorkspaceId);
    if (localWorkspace) {
      return localWorkspace;
    }
    const globalWorkspace = workspaces?.find((ws) => ws._id === selectedWorkspaceId);
    return globalWorkspace;
  }, [localAgent.workspaces, workspaces, selectedWorkspaceId]);

  const currentAgentWorkspace = useMemo(() => {
    return localAgent.workspaces?.find((ws) => ws._id === selectedWorkspaceId);
  }, [localAgent.workspaces, selectedWorkspaceId]);

  const agentLevelSwitchKeys = Object.keys(initialSwitchStates2);

  const handleToggleSwitch = (key, value) => {
    if (agentLevelSwitchKeys.includes(key)) {
      setLocalAgent({
        ...localAgent,
        [key]: value,
      });
    } else {
      const updatedWorkspaces = localAgent.workspaces?.map((ws) =>
        ws._id === selectedWorkspaceId
          ? {
              ...ws,
              switches: {
                ...ws.switches,
                [key]: value,
              }
            }
          : ws
      ) || [];

      setLocalAgent({
        ...localAgent,
        workspaces: updatedWorkspaces
      });
    }
  };

  const filteredWorkspaces = (localAgent?.workspaces || []).filter((ws) =>
    ws?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteWorkspace = () => {
    const updatedWorkspaces = localAgent.workspaces.filter(
      (ws) => ws?.id !== selectedWorkspaceId
    );

    setLocalAgent({ ...localAgent, workspaces: updatedWorkspaces });

    if (updatedWorkspaces.length > 0) {
      setSelectedWorkspaceId(updatedWorkspaces[0]?.id);
    } else {
      setSelectedWorkspaceId(null);
    }
  };

  const handleAddAutomationToWorkspace = (automation) => {
    const filteredAutomation = data.find((a) => a?.type === automation?.type);

    const currentWorkspace = localAgent.workspaces?.find(ws => ws._id === selectedWorkspaceId);
    const automationExists = currentWorkspace?.automations?.some(
      existingAutomation => existingAutomation.id === automation.id
    );

    if (automationExists) {
      setSearchAutomation("");
      setShowAutomationDropdown(false);
      return;
    }

    const newAutomation = {
      id: automation.id,
      type: automation.type,
      inputValue: automation.inputValue || null,
    };

    const updatedWorkspaces = localAgent.workspaces?.map((ws) =>
      ws._id === selectedWorkspaceId
        ? {
            ...ws,
            automations: [...(ws.automations || []), newAutomation]
          }
        : ws
    ) || [];

    setLocalAgent({
      ...localAgent,
      workspaces: updatedWorkspaces
    });
    
    setSearchAutomation("");
    setShowAutomationDropdown(false);
  };
  const handleRemoveAutomationFromWorkspace = (automationId) => {
    const updatedWorkspaces = localAgent.workspaces?.map((ws) =>
      ws._id === selectedWorkspaceId
        ? {
            ...ws,
            automations: (ws.automations || []).filter((a) => a?.id !== automationId)
          }
        : ws
    ) || [];

    setLocalAgent({
      ...localAgent,
      workspaces: updatedWorkspaces
    });
  };

  const handleAddTableToWorkspace = (table) => {
    const currentWorkspace = localAgent.workspaces?.find(ws => ws._id === selectedWorkspaceId);
    const tableId = table.id || table._id;
    const tableExists = currentWorkspace?.tables?.some(
      existingTable => existingTable.id === tableId
    );

    if (tableExists) {
      setSearchTable("");
      setShowTableDropdown(false);
      return;
    }

    const newTable = {
      id: tableId,
      name: table.name || table.title,
      type: table.type || 'table',
      description: table.description || null,
      color: table.color || null,
    };

    const updatedWorkspaces = localAgent.workspaces?.map((ws) =>
      ws._id === selectedWorkspaceId
        ? {
            ...ws,
            tables: [...(ws.tables || []), newTable]
          }
        : ws
    ) || [];

    setLocalAgent({
      ...localAgent,
      workspaces: updatedWorkspaces
    });
    
    setSearchTable("");
    setShowTableDropdown(false);
  };
 
  const typeIcons = {
    contacts: <ContactIconColor />,
    docs: <DocIconColor />,
    assets: <AssetIconColor />,
    blank: <TableIconColor />,
};

  const handleRemoveTableFromWorkspace = (tableId) => {
    const updatedWorkspaces = localAgent.workspaces?.map((ws) =>
      ws._id === selectedWorkspaceId
        ? {
            ...ws,
            tables: (ws.tables || []).filter((t) => t?.id !== tableId)
          }
        : ws
    ) || [];

    setLocalAgent({
      ...localAgent,
      workspaces: updatedWorkspaces
    });
  };

  useEffect(() => {
    const getTotalContactsAssetsDocumentsFn = async () => {
      const res = await dispatch(getTotalContactsAssetsDocuments({ type: 'all' }))
      if (res && res.payload) {
        setTotalAssets(res.payload?.counts?.assets)
        setTotalContacts(res.payload?.counts?.contacts)
        setTotalDocuments(res.payload?.counts?.docs)
      }

    }
    getTotalContactsAssetsDocumentsFn()
  }, [])

  useEffect(() => {
    if (localAgent.selectedWorkspaceId && localAgent.selectedWorkspaceId !== selectedWorkspaceId) {
      setSelectedWorkspaceId(localAgent.selectedWorkspaceId);
    }
  }, [localAgent.selectedWorkspaceId, selectedWorkspaceId]);

  useEffect(() => {
    if (localAgent.selectedWorkspaceId && workspaces.length > 0) {
      const workspaceExists = workspaces.find(ws => ws._id === localAgent.selectedWorkspaceId);
      if (workspaceExists) {
        const existingWorkspace = localAgent.workspaces?.find(ws => ws._id === localAgent.selectedWorkspaceId);
        
        if (!existingWorkspace) {
          const newWorkspace = {
            _id: workspaceExists._id,
            title: workspaceExists.title,
            description: workspaceExists.description,
            createdAt: workspaceExists.createdAt,
            image: workspaceExists.image,
            currentMember: workspaceExists.currentMember,
            switches: { ...initialSwitchStates },
            automations: [],
            tables: []
          };
          
          setLocalAgent({
            ...localAgent,
            workspaces: [...(localAgent.workspaces || []), newWorkspace]
          });
        }
        
        setSelectedWorkspaceId(localAgent.selectedWorkspaceId);
      }
    }
  }, [localAgent.selectedWorkspaceId, workspaces.length]);

  useEffect(() => {
    if (workspaces.length > 0 && localAgent.workspaces?.length > 0) {
      const updatedWorkspaces = localAgent.workspaces.map(localWs => {
        const globalWs = workspaces.find(ws => ws._id === localWs._id);
        if (globalWs) {
          return {
            ...localWs,
            title: globalWs.title,
            description: globalWs.description,
            createdAt: globalWs.createdAt,
            image: globalWs.image,
            currentMember: globalWs.currentMember
          };
        }
        return localWs;
      });
      
      const hasChanges = updatedWorkspaces.some((ws, index) => 
        JSON.stringify(ws) !== JSON.stringify(localAgent.workspaces[index])
      );
      
      if (hasChanges) {
        setLocalAgent({
          ...localAgent,
          workspaces: updatedWorkspaces
        });
      }
    }
  }, [workspaces]);


  const handleCapacityItemClick = (item) => {
    console.log("Capacity item clicked:", item);
    
    // Verificar si la capacidad ya existe en el agente
    const capacityExists = localAgent.capabilities?.some(
      existingCapacity => existingCapacity.id === item.id
    );
    
    if (!capacityExists) {
      // Agregar la capacidad al agente
      const updatedCapabilities = [...(localAgent.capabilities || []), item];
      
      setLocalAgent({
        ...localAgent,
        capabilities: updatedCapabilities
      });
      
      console.log("Capacidad agregada al agente:", item.label);
    } else {
      console.log("La capacidad ya existe en el agente:", item.label);
    }
  };

  const handleRemoveCapacity = (capacityId) => {
    const updatedCapabilities = localAgent.capabilities?.filter(
      capacity => capacity.id !== capacityId
    ) || [];
    
    setLocalAgent({
      ...localAgent,
      capabilities: updatedCapabilities
    });
    
    console.log("Capacidad removida del agente:", capacityId);
  };

  
  return (
    <div className={styles.newAgentSection}>

      {Object.keys(initialSwitchStates2).map((key) => (
        <div key={key} className={styles.agentWorkspaceSection}>
          <p>{t(key)}</p>
          <OptionsSwitchComponent
            marginLeft="auto"
            isChecked={
              agentLevelSwitchKeys.includes(key)
                ? localAgent[key]
                : selectedWorkspace.switches[key]
            }
            blackBg={true}
            setIsChecked={(val) => handleToggleSwitch(key, val)}
          />
        </div>
      ))}



      <div className={`${styles.workspaceHeader} ${styles.toolsHeader}`}>
        <p>Herramientas</p>
        

        <ArrowDown onClick={() => setShowToolsDropdown(!showToolsDropdown)} style={{transform: showToolsDropdown ? 'rotate(180deg)' : 'rotate(0deg)', cursor: 'pointer', transition: 'transform 0.2s', height: '20px', width: '20px'}} />
      </div>

   <div className={`${showToolsDropdown ? styles.toolsSearch : ''} ${styles.toolsSearchContainer}`}>
   <div className={`${styles.workspacesSearch}`}>
          <SearchGray />
          <input
            type="text"
            placeholder={t("selectCapabilities")}
            value={searchTermCapabilities}
            onChange={(e) => setSearchTermCapabilities(e.target.value)}
            onFocus={() => setShowDropdownCapabilities(true)}
            onBlur={() => setShowDropdownCapabilities(false)}
          />
          <ArrowDown />
          {showDropdownCapabilities && (
            <div 
              className={styles.dropdown} 
              // style={{minHeight: "250px"}}
              onMouseDown={(e) => e.preventDefault()}
            >
             <ChatMenuCapacities 
               searchIncluded={false}
               searchValue={searchTermCapabilities}
               onCapacityItemClick={handleCapacityItemClick}
             />
            </div>
          )}
        </div>

        {/* Sección de capacidades seleccionadas */}
        {localAgent.capabilities && localAgent.capabilities.length > 0 && (
            <div className={`${styles.capabilitiesList} `}>
              {localAgent.capabilities.map((capacity) => {
                const IconComponent = iconMap[capacity.id];
                return (
                  <div key={capacity.id} className={styles.capacityItem}>
                  <div className={styles.capacityItemContent}>
                  <div className={styles.capacityIcon}>
                      {IconComponent && <IconComponent />}
                    </div>
                    <div className={styles.capacityInfo}>
                      <div className={styles.capacityLabel}>{capacity.label}</div>
                      <div className={styles.capacityDescription}>{capacity.description}</div>
                    </div>
                  </div>
                    <DeleteButton
                      action={() => handleRemoveCapacity(capacity.id)}
                    />
                    {/* <button 
                      className={styles.removeCapacity}
                      onClick={() => handleRemoveCapacity(capacity.id)}
                    >
                      ×
                    </button> */}
                  </div>
                );
              })}
            </div>
        )}
   </div>

      <div className={styles.workspaceHeader}>
        <p>Workspaces</p>


      </div>
      <>
        <div className={styles.workspacesSearch}>
          <SearchGray />
          <input
            type="text"
            placeholder={selectedWorkspace?.title || t("selectWorkspace")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setShowDropdown(true)}
            onBlur={() => setShowDropdown(false)}
          />
          <ArrowDown />
          {showDropdown && (
            <div className={styles.dropdown}>
              {workspaces.length > 0 ? (
                workspaces.map((ws) => (
                  <div
                    key={ws._id}
                    className={styles.dropdownItem}
                    onMouseDown={() => handleSelectWorkspace(ws._id)}
                  >
                    {ws.title}
                  </div>
                ))
              ) : (
                <div className={styles.dropdownItem}>{t("noResults")}</div>
              )}
            </div>
          )}
        </div>

        {selectedWorkspace && (
          <>
            <div className={styles.agentWorkspaceSection}>
              <div>
                <img src={selectedWorkspace.image || ImageEmpty} alt="" />
                <div className={styles.infoWorkspace}>
                  <div>
                    <p>{selectedWorkspace.title} {(selectedWorkspace?.currentMember?.role?.type === 'admin' || selectedWorkspace?.currentMember?.role?.type === 'owner' || selectedWorkspace?.currentMember?.role?.permissions === '7777') ? <span style={{color:"#10A37F"}}>Acceso completo</span> : <span>Acceso Restringido</span>}</p>
                    <div className={styles.quantityContactsAssets}>
                  <span>00 Accessos</span>
                  <span>{tables.length} Tablas</span>
                  <span>99 Registros</span>
                  <span>{userAutomations.length} Automatizaciones</span>
                      
                    </div>
                  </div>
                 
                </div>
              </div>
            </div>
            {Object.keys(initialSwitchStates).map((key) => (
               <div key={key} className={`${styles.agentWorkspaceSection} ${styles.workspaceColumn}`}>
               <p>{t(key)}</p>
               <OptionsSwitchComponent
                 marginLeft="auto"
                  isChecked={
                    agentLevelSwitchKeys.includes(key)
                      ? localAgent?.[key]
                      : currentAgentWorkspace?.switches?.[key]
                  }
                 blackBg={true}
                 setIsChecked={(val) => handleToggleSwitch(key, val)}
               />
             </div>
            ))}

<div
              className={`${styles.agentWorkspaceSection} ${styles.workspaceColumn}`}
            >
              <div>
                <p>Tablas</p>
                <div className={styles.workspacesSearch}>
                  <SearchGray />
                  <input
                    type="text"
                    placeholder="Seleccionar tabla"
                    value={searchTable}
                    onChange={(e) => setSearchTable(e.target.value)}
                    onFocus={() => setShowTableDropdown(true)}
                    onBlur={() =>
                      setTimeout(() => setShowTableDropdown(false), 100)
                    }
                  />
                  <ArrowDown />

                  {showTableDropdown && (
                    <div
                      className={`${styles.dropdown} ${styles.dropdownAutomate}`}
                    >
                      {mainTables
                        .filter((table) =>
                          (table?.name || table?.title || "")
                            .toLowerCase()
                            .includes(searchTable.toLowerCase())
                        )
                        .map((table) => {
                          return (
                            <div
                              key={table.id || table._id}
                              className={styles.dropdownItem}
                              onMouseDown={() =>
                                handleAddTableToWorkspace(table)
                              }
                            >
                              <span>
                                {table?.name || table?.title || "Sin nombre"}
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {(currentAgentWorkspace?.tables || []).map((table) => {
              return (
                <div
                  key={table.id}
                  className={`${styles.agentWorkspaceSection} `}
                >
                  <div className={styles.automatesContent}>
                    <div style={{color: table.color}}>
                    {typeIcons[table.type]}
                    </div>
                    <div>
                      <p>{table.name}</p>
                      <span>{table.type}</span>
                      {table.description && (
                        <span className={styles.tableDescription}>
                          {table.description}
                        </span>
                      )}
                    </div>
                  </div>
                  <DeleteButton
                    action={() =>
                      handleRemoveTableFromWorkspace(table?.id)
                    }
                  />
                </div>
              );
            })}
            <div
              className={`${styles.agentWorkspaceSection} ${styles.workspaceColumn}`}
            >
              <div>
                <p>{t("automates")}</p>
                <div className={styles.workspacesSearch}>
                  <SearchGray />
                  <input
                    type="text"
                    placeholder={t("selectAutomation")}
                    value={searchAutomation}
                    onChange={(e) => setSearchAutomation(e.target.value)}
                    onFocus={() => setShowAutomationDropdown(true)}
                    onBlur={() =>
                      setTimeout(() => setShowAutomationDropdown(false), 100)
                    }
                  />
                  <ArrowDown />

                  {showAutomationDropdown && (
                    <div
                      className={`${styles.dropdown} ${styles.dropdownAutomate}`}
                    >
                      {userAutomations
                        .filter((automation) =>
                          (automation?.inputValue || automation?.type || "")
                            .toLowerCase()
                            .includes(searchAutomation.toLowerCase())
                        )
                        .map((automation) => {
                          const filteredAutomation = data.find(
                            (a) => a?.type === automation?.type
                          );

                          return (
                            <div
                              key={automation.id}
                              className={styles.dropdownItem}
                              onMouseDown={() =>
                                handleAddAutomationToWorkspace(automation)
                              }
                            >
                              {filteredAutomation?.image}
                              <span>
                                {automation?.inputValue ||
                                  `${t("withoutNameIn")} ${filteredAutomation?.type}`}
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              </div>
            </div>

             {(currentAgentWorkspace?.automations || []).map((automation) => {
              const filteredAutomation = data.find(
                (a) => a?.type === automation?.type
              );

              return (
                <div
                  key={automation.id}
                  className={`${styles.agentWorkspaceSection} `}
                >
                  <div className={styles.automatesContent}>
                    {filteredAutomation.image}
                    <div>
                      <p>
                        {automation.inputValue ||
                          `${t("withoutNameIn")} ${automation.type}`}
                      </p>
                      <span>
                        {filteredAutomation?.automateName || t("noName")}
                      </span>
                    </div>
                  </div>
                  <DeleteButton
                    action={() =>
                      handleRemoveAutomationFromWorkspace(automation?.id)
                    }
                  />
                </div>
              );
            })}

          </>
        )}
      </>
    </div>
  );
};

export default KnowledgeAndSkills;
