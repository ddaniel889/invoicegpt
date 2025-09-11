import React, { useEffect, useMemo, useState } from "react";
import styles from "../NewAgentComponent.module.css";
import ImageEmpty from "../../../assets/ImageEmpty.svg";
import Button from "../../Button/Button";
import { ReactComponent as SearchGray } from "../../../assets/searchGray.svg";
import { ReactComponent as ArrowDown } from "../../../assets/arrowDownBold.svg";
import OptionsSwitchComponent from "../../OptionsSwichComponent/OptionsSwitchComponent";
import DeleteButton from "../../DeleteButton/DeleteButton";
import { useTranslation } from "react-i18next";
import AutomateDataComponent from "../../Automate/utils/automatesJson";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { getTotalContactsAssetsDocuments } from "../../../../../actions/user";
import useTables from "../../../../../hooks/useTables";
import { useParams } from "react-router-dom";
import { ReactComponent as ContactIconColor } from "../../../assets/contactIconColor.svg";
import { ReactComponent as AssetIconColor } from "../../../assets/assetIconColor.svg";
import { ReactComponent as DocIconColor } from "../../../assets/docIconColor.svg";
import { ReactComponent as TableIconColor } from "../../../assets/tableIconColor.svg";
import { useVariableTablesSelector } from '../../../../../hooks/useVariableTablesSelector';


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
  const [searchTerm, setSearchTerm] = useState("");
  const [searchTermAutomate, setSearchTermAutomate] = useState("");
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState(null);
  const [searchAutomation, setSearchAutomation] = useState("");
  const [showAutomationDropdown, setShowAutomationDropdown] = useState(false);
  const [searchTable, setSearchTable] = useState("");
  const [showTableDropdown, setShowTableDropdown] = useState(false);
  const { mainTables } = useVariableTablesSelector();


  const { workspaces } = useSelector(
    (state) => ({
      workspaces: state.workspace.workspaces,
    }),
    shallowEqual
  );
  const { id } = useParams();
console.log('workspaces',workspaces)
  const {
    tables,


  } = useTables({ id, styles });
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
    
    // Buscar el workspace en workspaces globales
    const selectedWs = workspaces.find(ws => ws._id === id);
    if (selectedWs) {
      const existingWorkspace = localAgent.workspaces?.find(ws => ws._id === id);
      
      if (existingWorkspace) {
        // El workspace ya existe en localAgent, actualizar con la información más reciente del workspace global
        const updatedWorkspace = {
          ...existingWorkspace,
          title: selectedWs.title,
          description: selectedWs.description,
          createdAt: selectedWs.createdAt,
          image: selectedWs.image,
          currentMember: selectedWs.currentMember,
          // Mantener las configuraciones específicas del agente (switches, automations, tables)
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
        // Crear nuevo workspace en localAgent.workspaces con toda la información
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
    // Primero buscar en localAgent.workspaces (información específica del agente)
    const localWorkspace = localAgent.workspaces?.find((ws) => ws._id === selectedWorkspaceId);
    if (localWorkspace) {
      console.log('selectedWorkspace desde localAgent:', localWorkspace);
      console.log('currentMember:', localWorkspace.currentMember);
      return localWorkspace;
    }
    // Si no existe en localAgent, buscar en workspaces globales
    const globalWorkspace = workspaces?.find((ws) => ws._id === selectedWorkspaceId);
    console.log('selectedWorkspace desde workspaces globales:', globalWorkspace);
    console.log('currentMember global:', globalWorkspace?.currentMember);
    return globalWorkspace;
  }, [localAgent.workspaces, workspaces, selectedWorkspaceId]);

  // Obtener el workspace actual del agente (con toda su información)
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
      // Actualizar switches del workspace actual en localAgent.workspaces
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

    // Verificar si la automatización ya existe en el workspace actual
    const currentWorkspace = localAgent.workspaces?.find(ws => ws._id === selectedWorkspaceId);
    const automationExists = currentWorkspace?.automations?.some(
      existingAutomation => existingAutomation.id === automation.id
    );

    if (automationExists) {
      console.log('La automatización ya existe en este workspace');
      setSearchAutomation("");
      setShowAutomationDropdown(false);
      return;
    }

    // Agregar automatización al workspace actual en localAgent.workspaces
    const newAutomation = {
      id: automation.id,
      type: automation.type,
      inputValue: automation.inputValue || null,
      // image: filteredAutomation?.image || null,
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
    // Verificar si la tabla ya existe en el workspace actual
    const currentWorkspace = localAgent.workspaces?.find(ws => ws._id === selectedWorkspaceId);
    const tableId = table.id || table._id;
    const tableExists = currentWorkspace?.tables?.some(
      existingTable => existingTable.id === tableId
    );

    if (tableExists) {
      console.log('La tabla ya existe en este workspace');
      setSearchTable("");
      setShowTableDropdown(false);
      return;
    }

    // Agregar tabla al workspace actual en localAgent.workspaces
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

  // Sincronizar selectedWorkspaceId con localAgent.selectedWorkspaceId
  useEffect(() => {
    if (localAgent.selectedWorkspaceId && localAgent.selectedWorkspaceId !== selectedWorkspaceId) {
      setSelectedWorkspaceId(localAgent.selectedWorkspaceId);
    }
  }, [localAgent.selectedWorkspaceId, selectedWorkspaceId]);

  // Cargar automáticamente el workspace si localAgent ya tiene selectedWorkspaceId
  useEffect(() => {
    if (localAgent.selectedWorkspaceId && workspaces.length > 0) {
      const workspaceExists = workspaces.find(ws => ws._id === localAgent.selectedWorkspaceId);
      if (workspaceExists) {
        // Verificar si el workspace ya existe en localAgent.workspaces
        const existingWorkspace = localAgent.workspaces?.find(ws => ws._id === localAgent.selectedWorkspaceId);
        
        if (!existingWorkspace) {
          // Si no existe en localAgent.workspaces, crearlo con la información del workspace global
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
        
        // Establecer el workspace como seleccionado
        setSelectedWorkspaceId(localAgent.selectedWorkspaceId);
      }
    }
  }, [localAgent.selectedWorkspaceId, workspaces.length]);

  // Sincronizar información de workspaces cuando cambien los workspaces globales
  useEffect(() => {
    if (workspaces.length > 0 && localAgent.workspaces?.length > 0) {
      const updatedWorkspaces = localAgent.workspaces.map(localWs => {
        const globalWs = workspaces.find(ws => ws._id === localWs._id);
        if (globalWs) {
          // Actualizar información básica del workspace global, manteniendo configuraciones específicas del agente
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
      
      // Solo actualizar si hay cambios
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

  return (
    <div className={styles.newAgentSection}>

      {Object.keys(initialSwitchStates2).map((key) => (
        <div key={key} className={styles.agentWorkspaceSection}>
          <p>{t(key)}</p>
          <OptionsSwitchComponent
            border="none"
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
                 border="none"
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
