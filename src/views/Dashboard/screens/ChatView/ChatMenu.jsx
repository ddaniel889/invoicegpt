import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./ChatMenu.module.css";
import { ReactComponent as AssetIconColor } from "../../assets/assetIconColor.svg";
import { ReactComponent as ContactIconColor } from "../../assets/contactIconColor.svg";
import { ReactComponent as DocIconColor } from "../../assets/docIconColor.svg";
import { ReactComponent as IconAdd } from "./assets/menu/icon-add.svg";
import { ReactComponent as IconAddApp } from "./assets/menu/icon-add-app.svg";
import { ReactComponent as IconAddAsset } from "./assets/menu/icon-add-asset.svg";
import { ReactComponent as IconAddAutomate } from "./assets/menu/icon-add-automate.svg";
import { ReactComponent as IconAddContact } from "./assets/menu/icon-add-contact.svg";
import { ReactComponent as IconAddDoc } from "./assets/menu/icon-add-doc.svg";
import { ReactComponent as IconAddGraph } from "./assets/menu/icon-add-graph.svg";
import { ReactComponent as IconAddTable } from "./assets/menu/icon-add-table.svg";
import { ReactComponent as IconAgent } from "./assets/menu/icon-agent.svg";
import { ReactComponent as IconApp } from "./assets/menu/icon-app.svg";
import { ReactComponent as IconAutomate } from "./assets/menu/icon-automate.svg";
import { ReactComponent as IconBluetooth } from "./assets/menu/icon-bluetooth.svg";
import { ReactComponent as IconEditAgent } from "./assets/menu/icon-edit-agent.svg";
import { ReactComponent as IconGraph } from "./assets/menu/icon-graph.svg";
import { ReactComponent as IconGraphArea } from "./assets/menu/icon-graph-area.svg";
import { ReactComponent as IconGraphCircle } from "./assets/menu/icon-graph-circle.svg";
import { ReactComponent as IconGraphDispersion } from "./assets/menu/icon-graph-dispersion.svg";
import { ReactComponent as IconGraphDona } from "./assets/menu/icon-graph-dona.svg";
import { ReactComponent as IconGraphLineal } from "./assets/menu/icon-graph-lineal.svg";
import { ReactComponent as IconGraphRadar } from "./assets/menu/icon-graph-radar.svg";
import { ReactComponent as IconImage } from "./assets/menu/icon-image.svg";
import { ReactComponent as IconOrchestrator } from "./assets/menu/icon-orchestrator.svg";
import { ReactComponent as IconSearch } from "./assets/menu/icon-search.svg";
import { ReactComponent as IconTable } from "./assets/menu/icon-table.svg";
import { ReactComponent as IconWeb } from "./assets/menu/icon-web.svg";
import { ReactComponent as ImageDefault } from "./assets/menu/image-default.svg";
import { ReactComponent as CapacitiesIcon } from "./assets/capacities-icon.svg";
import { ReactComponent as DocumentsIcon } from "./assets/documents-icon.svg";
import { ReactComponent as UploadDocumentChatIcon } from "./assets/upload-document-chat-icon.svg";
import { ReactComponent as TablesIcon } from "./assets/tables-icon.svg";
import { ReactComponent as GalleryIcon } from "./assets/gallery-icon.svg";
import { ReactComponent as YourPromptsIcon } from "./assets/your-prompts-icon.svg";
import { ReactComponent as ConnectionBluetoothIcon } from "./assets/connection-bluetooth-icon.svg";
import { ReactComponent as WebExtractionIcon } from "./assets/web-extraction-icon.svg";
import { ReactComponent as AppsIcon } from "./assets/apps-icon.svg";
import { ReactComponent as IntegrationsIcon } from "./assets/integrations-icon.svg";
import { ReactComponent as TasksCalendarIcon } from "./assets/tasks-calendar-icon.svg";
import { ReactComponent as ActivityIcon } from "./assets/activity-icon.svg";
import { ReactComponent as HelpIcon } from "./assets/help-icon.svg";
import { ReactComponent as NewFolderIcon } from "./assets/menu/new-folder-icon.svg";
import { ReactComponent as NewChatIcon } from "./assets/menu/new-chat-icon.svg";
import { ReactComponent as IconGenerateCode } from "./assets/generate-code-icon.svg";
import { ReactComponent as ImageGenerationIcon } from "./assets/image-generation.svg";
import { ReactComponent as TableIconColor } from "../../assets/tableIconColor.svg";
import SelectAgentModal from "./SelectAgentModal/SelectAgentModal";
import { updateAgent } from "../../../../actions/chat";
import { useVariableTablesSelector } from "../../../../hooks/useVariableTablesSelector";
import AutomateDataComponent from "../Automate/utils/automatesJson";
import ChatMenuCapacities from "./CapabilitiesMenu/CapabilitiesMenu";
import { setIsEditingAutomation, setRoleAutomateSlice, setSelectedAutomationDataSlice, setShowModal, setTypeContentAutomateSlice } from "../../../../slices/userSlices";
import ChatMenuPrompts from "./ChatMenuPrompts/ChatMenuPrompts";

const ChatMenu = ({ setOpen, setIsOpen, handleButtonClick }) => {

    const [state, setState] = useState('');
    const [showSelectAgentModal, setShowSelectAgentModal] = useState(false);
    const [messageToSend, setMessageToSend] = useState('');
    const menuRef = useRef(null);
    const { selectedAgent } = useSelector((state) => state.chat);
    const { agentId, chatId } = useParams();
    const navigate = useNavigate();

    const closeMenu = () => {
        const closeSetter = setOpen || setIsOpen;
        if (typeof closeSetter === 'function') {
            closeSetter(false);
        }
    };

    const handleNavigationWithAgent = (message, additionalState = {}) => {
        if (!selectedAgent || !selectedAgent._id) {
            setMessageToSend(message);
            setShowSelectAgentModal(true);
        } else {
            navigate(`/admin/chat/${agentId}/${chatId || uuidv4()}`, {
                state: {
                    rowId: message,
                    useDefaultAgent: false,
                    ...additionalState
                },
            });
            closeMenu();
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                closeMenu();
            }
        };
        document.addEventListener('mousedown', handleClickOutside, true);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside, true);
        };
    }, [setOpen, setIsOpen]);

    return (
        <div ref={menuRef} style={{ position: 'relative' }}>
            <div style={{ display: showSelectAgentModal ? 'none' : 'block' }}>
                <ChatMenuHome setState={setState} handleButtonClick={handleButtonClick} closeMenu={closeMenu}/>
                {state == 'create' && <ChatMenuCreate setState={setState} closeMenu={closeMenu} handleNavigationWithAgent={handleNavigationWithAgent} />}
                {state == 'capacities' && <ChatMenuCapacities setState={setState} closeMenu={closeMenu} handleNavigationWithAgent={handleNavigationWithAgent} selectedAgent={selectedAgent} />}
                {state == 'agent' && <ChatMenuAgent setState={setState} closeMenu={closeMenu} />}
                {state == 'contact' && <ChatMenuContact setState={setState} closeMenu={closeMenu} handleNavigationWithAgent={handleNavigationWithAgent} />}
                {state == 'asset' && <ChatMenuAsset setState={setState} closeMenu={closeMenu} handleNavigationWithAgent={handleNavigationWithAgent} />}
                {state == 'table' && <ChatMenuTable setState={setState} closeMenu={closeMenu} handleNavigationWithAgent={handleNavigationWithAgent} />}
                {state == 'graph' && <ChatMenuGraph setState={setState} closeMenu={closeMenu} handleNavigationWithAgent={handleNavigationWithAgent} />}
                {state == 'automate' && <ChatMenuAutomate setState={setState} closeMenu={closeMenu} handleNavigationWithAgent={handleNavigationWithAgent} />}
                {state == 'document' && <ChatMenuDocument setState={setState} closeMenu={closeMenu} handleNavigationWithAgent={handleNavigationWithAgent} />}
                {state == 'app' && <ChatMenuApp setState={setState} closeMenu={closeMenu} />}
                {state == 'image' && <ChatMenuImage setState={setState} closeMenu={closeMenu} />}
                {state == 'scrap' && <ChatMenuScrap setState={setState} closeMenu={closeMenu} />}
                {state == 'prompts' && <ChatMenuPrompts setState={setState} closeMenu={closeMenu} handleNavigationWithAgent={handleNavigationWithAgent} selectedAgent={selectedAgent}  />}
            </div>
            
            {showSelectAgentModal && (
                <SelectAgentModal
                    close={() => {
                        setShowSelectAgentModal(false);
                        closeMenu(); 
                    }}
                    setState={() => {
                        setShowSelectAgentModal(false);
                        closeMenu(); 
                    }}
                    finalTranscript={messageToSend}
                    globalSearch={messageToSend}
                    globalSearchValidate={true}
                />
            )}
        </div>
    )
}

export default ChatMenu;

// Componente optimizado para cada elemento del menú
const MenuItem = React.memo(({ icon: Icon, label, onClick, className, badge }) => (
    <li onClick={onClick} className={className}>
        <div className={styles.icon}>
            <Icon />
        </div>
        {label}
        {badge && (
            <label className={styles.label}>
                {badge}
            </label>
        )}
    </li>
));

const ChatMenuHome = ({ setState,handleButtonClick,closeMenu }) => {
    const { agentId } = useParams();
    const { userAutomations } = useSelector((state) => state.automate);
    
    // Memoizar el conteo de automatizaciones
    const automationCount = useMemo(() => {
        if (!userAutomations || userAutomations.length === 0) {
            return 0;
        }
        return userAutomations.filter(item => item.role === "workflow").length;
    }, [userAutomations]);

    // Memoizar los callbacks para evitar re-renderizados innecesarios
    const handleCreate = useCallback(() => setState('create'), [setState]);
    const handleCapacities = useCallback(() => setState('capacities'), [setState]);
    const handleTable = useCallback(() => setState('table'), [setState]);
    const handleAutomate = useCallback(() => setState('automate'), [setState]);
    const handleGallery = useCallback(() => setState('graph'), [setState]);
    const handleGraph = useCallback(() => setState('graph'), [setState]);
    const handleAgent = useCallback(() => setState('agent'), [setState]);
    const handlePrompts = useCallback(() => setState('prompts'), [setState]);

    const uploadDocument = () => {
        handleButtonClick()
        closeMenu()
    }

    // Memoizar la lista de elementos del menú
    const menuItems = useMemo(() => {
        const items = [
            {
                id: 'create',
                icon: IconAdd,
                label: 'Crear',
                onClick: handleCreate
            },
            {
                id: 'capacities',
                icon: CapacitiesIcon,
                label: 'Capacidades',
                onClick: handleCapacities
            },
            {
                id: 'documents',
                icon: DocumentsIcon,
                label: 'Documentos',
                onClick: null
            },
            {
                id: 'uploadDocumentChat',
                icon: UploadDocumentChatIcon,
                label: 'Subir documento',
                onClick: uploadDocument
            },
            {
                id: 'yourPrompts',
                icon: YourPromptsIcon,
                label: 'Tus prompts',
                onClick: handlePrompts
            },
            {
                id: 'table',
                icon: IconTable,
                label: 'Tablas',
                onClick: handleTable
            },
            {
                id: 'automate',
                icon: IconAutomate,
                label: 'Automatizaciones',
                onClick: handleAutomate,
                badge: automationCount > 0 ? automationCount : null
            },
            {
                id: 'gallery',
                icon: GalleryIcon,
                label: 'Galeria',
                onClick: handleGallery
            },
            {
                id: 'graph',
                icon: IconGraph,
                label: 'Gráficas',
                onClick: handleGraph
            },
            // {
            //     id: 'bluetoothConnection',
            //     icon: ConnectionBluetoothIcon,
            //     label: 'Conexión Bluetooth',
            //     onClick: null
            // },
      
            // {
            //     id: 'scrap',
            //     icon: WebExtractionIcon,
            //     label: 'Extracción Web',
            //     onClick: () => false,
            //     className: styles.disabled
            // },
            // {
            //     id: 'app',
            //     icon: AppsIcon,
            //     label: 'Apps',
            //     onClick: () => false,
            //     className: styles.disabled
            // },
            // {
            //     id: 'integrations',
            //     icon: IntegrationsIcon,
            //     label: 'Integraciones',
            //     onClick: () => false,
            // },
            // {
            //     id: 'taksCalendar',
            //     icon: TasksCalendarIcon,
            //     label: 'Tareas y Calendario',
            //     onClick: () => false,
            // },
            // {
            //     id: 'activity',
            //     icon: ActivityIcon,
            //     label: 'Actividad',
            //     onClick: () => false,
            // },
            // {
            //     id: 'help',
            //     icon: HelpIcon,
            //     label: 'Ayuda',
            //     onClick: () => false,
            // },
        ];

        // Agregar elemento de agente condicionalmente
        if (agentId) {
            items.push({
                id: 'agent',
                icon: IconAgent,
                label: 'Agente',
                onClick: handleAgent
            });
        }

        return items;
    }, [agentId, automationCount, handleCreate, handleCapacities, handleTable, handleAutomate, handleGallery, handleGraph, handleAgent, handlePrompts]);

    return (
        <ul className={styles.menu}>
            {menuItems.map((item) => (
                <MenuItem
                    key={item.id}
                    icon={item.icon}
                    label={item.label}
                    onClick={item.onClick}
                    className={item.className}
                    badge={item.badge}
                />
            ))}
        </ul>
    );
};


const ChatMenuCreate = ({ setState, closeMenu, handleNavigationWithAgent }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const handleShowContentAutomate = (
        type,
        automationData,
        fromSelectedAutomation
      ) => {
        if (fromSelectedAutomation) {
          dispatch(setTypeContentAutomateSlice(""))
          setTimeout(() => {
            dispatch(setTypeContentAutomateSlice(type))
            dispatch(setSelectedAutomationDataSlice(automationData))
          }, 300);
        } else {
          dispatch(setTypeContentAutomateSlice(""))
          dispatch(setSelectedAutomationDataSlice(''))
          setTimeout(() => {
            dispatch(setTypeContentAutomateSlice(type))
            dispatch(setSelectedAutomationDataSlice(automationData))
          }, 300);
        }
      };
    

    const createItems = [
        {
            id: 'folder',
            icon: NewFolderIcon,
            label: 'Nueva Carpeta',
            prompt: 'crea una nueva carpeta',
            action: () => { dispatch(setShowModal('createFolder'))}
        },
        {
            id: 'contact',
            icon: IconAddContact,
            label: 'Nuevo Contacto',
            prompt: 'crea un nuevo contacto',
            action: () => { dispatch(setShowModal('newContact'))}
        },
        {
            id: 'table',
            icon: IconTable,
            label: 'Nueva Tabla',
            prompt: 'crea un nuevo tabla'
        },
        {
            id: 'asset',
            icon: IconAddAsset,
            label: 'Nuevo Activo',
            prompt: 'crea un nuevo activo',
            action: () => { dispatch(setShowModal('newAsset'))}
        },
        {
            id: 'graph',
            icon: IconAddGraph,
            label: 'Nueva Gráfica',
            prompt: 'crea una nueva gráfica'
        },
        {
            id: 'automate',
            icon: IconAddAutomate,
            label: 'Nueva Automatización',
            prompt: 'crea una nueva automatización',
            action: () => {
                const uuid = uuidv4();
                const params = new URLSearchParams(location.search);
                uuid ? params.set("automation", uuid) : params.delete("automation");
            
                navigate({
                  pathname: '/admin/workflow',
                  search: params.toString() ? `?${params.toString()}` : "",
                });
            
            
                dispatch(setShowModal('automate'))
                handleShowContentAutomate("workflow", {
                    labels: [
                      {
                        name: "",
                        conditions: [
                          {
                            title: "",
                            description: "",
                          },
                        ],
                        newCondition: {
                          title: "",
                          description: "",
                        },
                        filters: [
                          {
                            id: Date.now(),
                            conditionCurrency: {
                              title: "",
                              description: "",
                            },
                            conditionOperator: "CONTAINS",
                            conditionValue: "",
                            type: "Condition",
                          },
                        ],
                      },
                    ],
      
                  })
                dispatch(setRoleAutomateSlice("workflow"))
                dispatch(setIsEditingAutomation('setting'))
            }
        },
        {
            id: 'document',
            icon: IconAddDoc,
            label: 'Nuevo Documento',
            prompt: 'crea un nuevo documento',
            action: () => { dispatch(setShowModal('newBill'))}
        },
        {
            id: 'chat',
            icon: NewChatIcon,
            label: 'Nuevo chat',
            prompt: 'crea un nuevo chat'
        },
        {
            id: 'app',
            icon: IconAddApp,
            label: 'Nueva App',
            prompt: 'crea una nueva app'
        }
    ];

    const handleCreateItem = (item) => {
        handleNavigationWithAgent(item.prompt, {
            action: 'create',
            itemType: item.id
        });
    };

    return (
        <ul className={`${styles.menu} ${styles.create}`}>
            {createItems.map((item) => {
                const IconComponent = item.icon;
                return (
                    <li 
                        key={item.id}
                        onClick={() => {
                            item.action? item.action() : handleCreateItem(item)
                        }}
                        style={{ cursor: 'pointer' }}
                    >
                        <IconComponent />
                        {item.label}
                    </li>
                );
            })}
        </ul>
    );
};


// Componente optimizado para elementos del menú de agente con switch
const AgentMenuItem = React.memo(({ icon: Icon, label, field, checked, onToggle }) => (
    <li>
        <div className={styles.icon}>
            <Icon />
        </div>
        {label}
        <label className={styles.switch} onClick={() => onToggle(field)}>
            <input 
                type="checkbox" 
                checked={checked}
                onChange={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
            />
            <span className={styles.slider}></span>
        </label>
    </li>
));

// Componente optimizado para elementos del menú de agente sin switch
const AgentActionItem = React.memo(({ icon: Icon, label, onClick }) => (
    <li onClick={onClick}>
        <div className={styles.icon}>
            <Icon />
        </div>
        {label}
    </li>
));



const ChatMenuAgent = ({ setState, closeMenu }) => {
    const navigate = useNavigate();
    const { agentId } = useParams();
    const dispatch = useDispatch();
    const { selectedAgent } = useSelector((state) => state.chat);
    const [localSelectedAgent, setLocalSelectedAgent] = useState(selectedAgent);

    // Sincronizar estado local con el estado global cuando cambie
    useEffect(() => {
        setLocalSelectedAgent(selectedAgent);
    }, [selectedAgent]);

    // Memoizar la función de actualización del agente
    const handleAgentConfigChange = useCallback(async (field, value) => {
        if (!localSelectedAgent || !agentId) return;
        
        const updatedAgentData = {
            ...localSelectedAgent,
            [field]: value
        };
        setLocalSelectedAgent(updatedAgentData);
        
        try {
            const result = await dispatch(updateAgent({ agentId: agentId, agentData: updatedAgentData }));
            
            if(result.payload.success){
                // Manejar éxito si es necesario
            }
        } catch (error) {
            console.error('Error updating agent:', error);
        }
    }, [localSelectedAgent, agentId, dispatch]);

    // Memoizar la función de toggle
    const handleToggle = useCallback((field) => {
        console.log('field', field);
        const currentValue = localSelectedAgent?.[field] || false;
        handleAgentConfigChange(field, !currentValue);
    }, [localSelectedAgent, handleAgentConfigChange]);

    // Memoizar la función de navegación
    const handleEditAgent = useCallback(() => {
        navigate(`/admin/bot/${agentId}`);
        closeMenu();
    }, [navigate, agentId, closeMenu]);

    // Memoizar los elementos del menú
    const agentMenuItems = useMemo(() => [
        {
            id: 'orchestrator',
            icon: IconOrchestrator,
            label: 'Orquestador',
            field: 'orchestrator',
            checked: localSelectedAgent?.orchestrator || false,
            onToggle: handleToggle
        },
        {
            id: 'imageGeneration',
            icon: ImageGenerationIcon,
            label: 'Generacion de imagenes',
            field: 'imageGeneration',
            checked: localSelectedAgent?.imageGeneration || false,
            onToggle: handleToggle
        },
        {
            id: 'webNavigation',
            icon: IconWeb,
            label: 'Navegacion Web',
            field: 'webNavigation',
            checked: localSelectedAgent?.webNavigation || false,
            onToggle: handleToggle
        },
        {
            id: 'bluetoothConnection',
            icon: IconBluetooth,
            label: 'Conexión Bluetooth',
            field: 'bluetoothConnection',
            checked: localSelectedAgent?.bluetoothConnection || false,
            onToggle: handleToggle
        },
        {
            id: 'apps',
            icon: AppsIcon,
            label: 'Apps',
            field: 'apps',
            checked: localSelectedAgent?.apps || false,
            onToggle: handleToggle
        },
        {
            id: 'generateCode',
            icon: IconGenerateCode,
            label: 'Generar código',
            field: 'generateCode',
            checked: localSelectedAgent?.generateCode || false,
            onToggle: handleToggle
        }
    ], [localSelectedAgent, handleToggle]);

    const agentActionItems = useMemo(() => [
        {
            id: 'editAgent',
            icon: IconEditAgent,
            label: 'Editar agente',
            onClick: handleEditAgent
        }
    ], [handleEditAgent]);

    return (
        <ul className={`${styles.menu} ${styles.agent}`}>
            {agentMenuItems.map((item) => (
                <AgentMenuItem
                    key={item.id}
                    icon={item.icon}
                    label={item.label}
                    field={item.field}
                    checked={item.checked}
                    onToggle={item.onToggle}
                />
            ))}
            {agentActionItems.map((item) => (
                <AgentActionItem
                    key={item.id}
                    icon={item.icon}
                    label={item.label}
                    onClick={item.onClick}
                />
            ))}
        </ul>
    );
};


const ChatMenuContact = ({ setState, closeMenu, handleNavigationWithAgent }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [contacts] = useState([
        {
            id: 1,
            name: 'Juan Pérez',
            email: 'juan.perez@email.com',
            address: 'Calle Mayor 123, Madrid, 28001, España',
            phone: '+34 600 123 456'
        },
        {
            id: 2,
            name: 'María García',
            email: 'maria.garcia@email.com',
            address: 'Avenida de la Paz 45, Barcelona, 08001, España',
            phone: '+34 600 789 012'
        },
        {
            id: 3,
            name: 'Carlos López',
            email: 'carlos.lopez@email.com',
            address: 'Plaza España 78, Sevilla, 41001, España',
            phone: '+34 600 345 678'
        }
    ]);

    const filteredContacts = contacts.filter(contact => 
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.phone.includes(searchTerm)
    );

    return (
        <div className={styles.list}>
            <div className={styles.search}>
                <div className={styles.icon}>
                    <IconSearch />
                </div>
                <input 
                    type="text" 
                    placeholder="Buscar contactos..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className={styles.label}>
                    {filteredContacts.length}
                </div>
                <ul>
                    {filteredContacts.map(contact => (
                        <li key={contact.id} onClick={() => closeMenu()}>
                            <div className={styles.image}>
                                <ImageDefault />
                            </div>
                            <div className={styles.info}>
                                <b>{contact.name}</b>
                                <span>{contact.email}, {contact.address}</span>
                            </div>
                        </li>
                    ))}
                    {filteredContacts.length === 0 && searchTerm && (
                        <li className={styles.noResults}>
                            <span>No se encontraron contactos</span>
                        </li>
                    )}
                </ul>
                <button onClick={() => {
                    handleNavigationWithAgent('crea un nuevo contacto');
                }}>
                    <IconAddContact />
                    Nuevo Contacto
                </button>
            </div>
        </div>
    )
}


const ChatMenuAsset = ({ setState, closeMenu, handleNavigationWithAgent }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [assets] = useState([
        {
            id: 1,
            name: 'Laptop Dell XPS 13',
            description: 'Portátil de alta gama para desarrollo',
            category: 'Hardware',
            status: 'Activo'
        },
        {
            id: 2,
            name: 'Monitor Samsung 27"',
            description: 'Monitor 4K para diseño gráfico',
            category: 'Hardware',
            status: 'Activo'
        },
        {
            id: 3,
            name: 'Licencia Adobe Creative Suite',
            description: 'Suite completa de diseño',
            category: 'Software',
            status: 'Activo'
        },
        {
            id: 4,
            name: 'Mesa de trabajo ergonómica',
            description: 'Mesa ajustable para oficina',
            category: 'Mobiliario',
            status: 'Activo'
        }
    ]);

    const filteredAssets = assets.filter(asset => 
        asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={styles.list}>
            <div className={styles.search}>
                <div className={styles.icon}>
                    <IconSearch />
                </div>
                <input 
                    type="text" 
                    placeholder="Buscar activos..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className={styles.label}>
                    {filteredAssets.length}
                </div>
            </div>
            <ul>
                {filteredAssets.map(asset => (
                    <li key={asset.id} onClick={() => closeMenu()}>
                        <div className={styles.image}>
                            <ImageDefault />
                        </div>
                        <div className={styles.info}>
                            <b>{asset.name}</b>
                            <span>{asset.description} - {asset.category}</span>
                        </div>
                    </li>
                ))}
                {filteredAssets.length === 0 && searchTerm && (
                    <li className={styles.noResults}>
                        <span>No se encontraron activos</span>
                    </li>
                )}
            </ul>
            <button onClick={() => {
                handleNavigationWithAgent('crea un nuevo activo');
            }}>
                <IconAddAsset />
                Nuevo Activo
            </button>
        </div>
    )
}





const ChatMenuTable = ({ setState, closeMenu, handleNavigationWithAgent }) => {
    const { mainTables, currentVariables } = useVariableTablesSelector();
    const {selectedAgent} = useSelector((state) => state.chat);
    const [searchTerm, setSearchTerm] = useState('');

    const typeIcons = {
        contacts: <ContactIconColor />,
        docs: <DocIconColor />,
        assets: <AssetIconColor />,
        blank: <TableIconColor />,
    };

    const filteredTables = mainTables.filter(table => 
        table.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        table.type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={styles.list}>
            <div className={styles.search}>
                <div className={styles.icon}>
                    <IconSearch />
                </div>
                <input 
                    type="text" 
                    placeholder="Buscar tablas..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className={styles.label}>
                    {filteredTables.length}
                </div>
            </div>
            <ul>
                {filteredTables.map((table) => (
                <li key={table._id || table.id} onClick={() => {
                    handleNavigationWithAgent('dame informacion de esta tabla: ' + table.name);
                }}>
                    <div className={styles.image} style={{ color: table.color }}>
                        {typeIcons[table.type]}
                    </div>
                    <div className={styles.info}>
                        <b>
                            {table.name}
                        </b>
                        <span>
                            Privada
                        </span>
                    </div>
                </li>
                ))}
                {filteredTables.length === 0 && searchTerm && (
                    <li className={styles.noResults}>
                        <span>No se encontraron tablas</span>
                    </li>
                )}
            </ul>
            <button onClick={() => {
                handleNavigationWithAgent('crea una nueva tabla');
            }}>
                <IconAddTable />
                Nueva Tabla
            </button>
        </div>
    )
}


const ChatMenuGraph = ({ setState, closeMenu, handleNavigationWithAgent }) => {
    const { selectedAgent } = useSelector(state => state.chat);
    const [searchTerm, setSearchTerm] = useState('');

    const graphTypes = [
        {
            id: 'circular',
            name: 'Gráfico Circular',
            description: 'Visualización de datos en formato circular',
            icon: IconGraphCircle,
            prompt: 'crea un gráfico circular con los siguientes datos'
        },
        {
            id: 'area',
            name: 'Gráfico de Área',
            description: 'Visualización de tendencias en área',
            icon: IconGraphArea,
            prompt: 'crea un gráfico de área con los siguientes datos'
        },
        {
            id: 'radar',
            name: 'Gráfico de Radar',
            description: 'Visualización multidimensional en radar',
            icon: IconGraphRadar,
            prompt: 'crea un gráfico de radar con los siguientes datos'
        },
        {
            id: 'lineal',
            name: 'Gráfico Lineal',
            description: 'Visualización de tendencias lineales',
            icon: IconGraphLineal,
            prompt: 'crea un gráfico lineal con los siguientes datos'
        },
        {
            id: 'dispersion',
            name: 'Gráfico de Dispersión',
            description: 'Visualización de correlaciones',
            icon: IconGraphDispersion,
            prompt: 'crea un gráfico de dispersión con los siguientes datos'
        },
        {
            id: 'dona',
            name: 'Gráfico de Dona',
            description: 'Visualización circular con centro vacío',
            icon: IconGraphDona,
            prompt: 'crea un gráfico de dona con los siguientes datos'
        }
    ];

    const filteredGraphs = graphTypes.filter(graph => 
        graph.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        graph.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleGraphClick = (graphType) => {
        handleNavigationWithAgent(graphType.prompt, {
            graphType: graphType.id
        });
    };

    const handleNewGraph = () => {
        handleNavigationWithAgent('ayúdame a crear un nuevo gráfico personalizado', {
            action: 'createGraph'
        });
    };

    return (
        <div className={styles.list}>
            <div className={styles.search}>
                <div className={styles.icon}>
                    <IconSearch />
                </div>
                <input 
                    type="text" 
                    placeholder="Buscar gráficos..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className={styles.label}>
                    {filteredGraphs.length}
                </div>
            </div>
            <ul className={styles.listGraph}>
                {filteredGraphs.map((graph) => {
                    const IconComponent = graph.icon;
                    return (
                        <li 
                            key={graph.id}
                            onClick={() => handleGraphClick(graph)}
                            style={{ cursor: 'pointer' }}
                        >
                            <div className={styles.image}>
                                <IconComponent />
                            </div>
                            <div className={styles.info}>
                                <b>{graph.name}</b>
                                <span>{graph.description}</span>
                            </div>
                        </li>
                    );
                })}
                {filteredGraphs.length === 0 && searchTerm && (
                    <li className={styles.noResults}>
                        <span>No se encontraron gráficos</span>
                    </li>
                )}
            </ul>
            <button onClick={handleNewGraph}>
                <IconAddGraph />
                Nueva Gráfica
            </button>
        </div>
    );
};





const ChatMenuDocument = ({ setState, closeMenu, handleNavigationWithAgent }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [documents] = useState([
        {
            id: 1,
            name: 'Manual de Usuario',
            location: '/documentos/manual',
            pages: 25,
            lastModified: 'Hace 1 hora',
            type: 'PDF'
        },
        {
            id: 2,
            name: 'Especificaciones Técnicas',
            location: '/docs/especificaciones',
            pages: 12,
            lastModified: 'Hace 3 horas',
            type: 'DOCX'
        },
        {
            id: 3,
            name: 'Contrato de Servicio',
            location: '/contratos/servicio',
            pages: 8,
            lastModified: 'Ayer',
            type: 'PDF'
        },
        {
            id: 4,
            name: 'Presentación Proyecto',
            location: '/presentaciones/proyecto',
            pages: 15,
            lastModified: 'Hace 2 días',
            type: 'PPTX'
        }
    ]);

    const filteredDocuments = documents.filter(doc => 
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={styles.list}>
            <div className={styles.search}>
                <div className={styles.icon}>
                    <IconSearch />
                </div>
                <input 
                    type="text" 
                    placeholder="Buscar documentos..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className={styles.label}>
                    {filteredDocuments.length}
                </div>
            </div>
            <ul>
                {filteredDocuments.map(doc => (
                    <li key={doc.id} onClick={() => closeMenu()}>
                        <div className={styles.image}>
                            <ImageDefault />
                        </div>
                        <div className={styles.info}>
                            <b>{doc.name}</b>
                            <div>
                                <label>{doc.location}</label>
                                <span>{doc.pages} páginas</span>
                                <span>{doc.lastModified}</span>
                            </div>
                        </div>
                    </li>
                ))}
                {filteredDocuments.length === 0 && searchTerm && (
                    <li className={styles.noResults}>
                        <span>No se encontraron documentos</span>
                    </li>
                )}
            </ul>
            <button onClick={() => {
                handleNavigationWithAgent('crea un nuevo documento');
            }}>
                <IconAddDoc />
                Nuevo Documento
            </button>
        </div>
    )
}


const ChatMenuAutomate = ({ setState, closeMenu, handleNavigationWithAgent }) => {
    const { userAutomations } = useSelector((state) => state.automate);
    const data = AutomateDataComponent();
    const { selectedAgent } = useSelector((state) => state.chat);
    const [searchTerm, setSearchTerm] = useState('');
    
    const filteredData = useMemo(() => {
      if (!userAutomations || userAutomations.length === 0) {
        return [];
      }
  
      let result = [...userAutomations];
      
      result = result.filter(item => item.role === "workflow");
  
      return result;
    }, [userAutomations]);

    const filteredAutomations = useMemo(() => {
        if (!filteredData || filteredData.length === 0) {
            return [];
        }

        return filteredData.filter(card => {
            const filteredAutomation = data.find(
                (automation) => automation?.type === card?.type
            );
            const name = card.inputValue || filteredAutomation?.automateName || 'Sin nombre';
            const description = filteredAutomation?.description || 'Descripción';
            
            return name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                   description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                   card.type.toLowerCase().includes(searchTerm.toLowerCase());
        });
    }, [filteredData, searchTerm, data]);

    return (
        <div className={styles.list}>
            <div className={styles.search}>
                <div className={styles.icon}>
                    <IconSearch />
                </div>
                <input 
                    type="text" 
                    placeholder="Buscar automatizaciones..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className={styles.label}>
                    {filteredAutomations.length}
                </div>
            </div>
            <ul>
                {filteredAutomations.map((card, i) => {
                    const filteredAutomation = data.find(
                        (automation) => automation?.type === card?.type
                    );
                    return (
                        <li key={card._id || i} onClick={() => {
                            handleNavigationWithAgent('dame informacion de esta automatizacion: ' + card.inputValue);
                        }}>
                            <div className={styles.image}>
                                {filteredAutomation?.image}
                              
                            </div>
                            <div className={styles.info}>
                                <b>
                                    {card.inputValue || filteredAutomation?.automateName || 'Sin nombre'}
                                </b>
                                <span>
                                    {filteredAutomation?.description || 'Descripción'}
                                </span>
                            </div>
                        </li>
                    );
                })}
                {filteredAutomations.length === 0 && searchTerm && (
                    <li className={styles.noResults}>
                        <span>No se encontraron automatizaciones</span>
                    </li>
                )}
            </ul>
            <button onClick={() => {
                handleNavigationWithAgent('crea una nueva automatizacion');
            }}>
                <IconAddAutomate />
                Nueva Automatización
            </button>
        </div>
    )
}






const ChatMenuApp = ({ setState }) => {
    const [searchTerm, setSearchTerm] = useState('');
    
    const [apps] = useState([
        {
            id: 1,
            name: 'Gestor de Tareas',
            category: 'Productividad',
            pages: 15,
            lastModified: 'Hace 2 horas',
            description: 'Aplicación para gestionar tareas y proyectos'
        },
        {
            id: 2,
            name: 'Calculadora Financiera',
            category: 'Finanzas',
            pages: 8,
            lastModified: 'Ayer',
            description: 'Herramienta para cálculos financieros'
        },
        {
            id: 3,
            name: 'Editor de Imágenes',
            category: 'Diseño',
            pages: 22,
            lastModified: 'Hace 3 días',
            description: 'Editor básico de imágenes y fotos'
        },
        {
            id: 4,
            name: 'Cliente de Email',
            category: 'Comunicación',
            pages: 12,
            lastModified: 'Hace 1 semana',
            description: 'Cliente de correo electrónico integrado'
        }
    ]);

    const filteredApps = apps.filter(app => 
        app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={styles.list}>
            <div className={styles.search}>
                <div className={styles.icon}>
                    <IconSearch />
                </div>
                <input 
                    type="text" 
                    placeholder="Buscar apps..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className={styles.label}>
                    {filteredApps.length}
                </div>
            </div>
            <ul>
                {filteredApps.map(app => (
                    <li key={app.id}>
                        <div className={styles.image}>
                            <ImageDefault />
                        </div>
                        <div className={styles.info}>
                            <b>{app.name}</b>
                            <div>
                                <label>{app.category}</label>
                                <span>{app.pages} páginas</span>
                                <span>{app.lastModified}</span>
                            </div>
                        </div>
                    </li>
                ))}
                {filteredApps.length === 0 && searchTerm && (
                    <li className={styles.noResults}>
                        <span>No se encontraron apps</span>
                    </li>
                )}
            </ul>
            <button>
                <IconAddApp />
                Nueva App
            </button>
        </div>
    )
}





const ChatMenuScrap = ({ setState }) => {
    const [searchTerm, setSearchTerm] = useState('');
    
    const [scrapingJobs] = useState([
        {
            id: 1,
            name: 'Noticias El Periódico',
            website: 'elperiodico.es',
            lastRun: 'Hace 2 horas',
            status: 'Activo',
            description: 'Extracción de noticias principales'
        },
        {
            id: 2,
            name: 'Productos Amazon',
            website: 'amazon.es',
            lastRun: 'Ayer',
            status: 'Pausado',
            description: 'Monitoreo de precios de productos'
        },
        {
            id: 3,
            name: 'Ofertas de Trabajo',
            website: 'infojobs.net',
            lastRun: 'Hace 3 días',
            status: 'Activo',
            description: 'Extracción de ofertas laborales'
        },
        {
            id: 4,
            name: 'Precios de Viviendas',
            website: 'idealista.com',
            lastRun: 'Hace 1 semana',
            status: 'Error',
            description: 'Monitoreo de precios inmobiliarios'
        }
    ]);

    const filteredScrapingJobs = scrapingJobs.filter(job => 
        job.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.website.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={styles.list}>
            <div className={styles.search}>
                <div className={styles.icon}>
                    <IconSearch />
                </div>
                <input 
                    type="text" 
                    placeholder="Buscar scraping..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className={styles.label}>
                    {filteredScrapingJobs.length}
                </div>
            </div>
            <ul>
                {filteredScrapingJobs.map(job => (
                    <li key={job.id}>
                        <div className={styles.image}>
                            <ImageDefault />
                        </div>
                        <div className={styles.info}>
                            <b>{job.name}</b>
                            <div>
                                <label>{job.website}</label>
                                <span>{job.lastRun}</span>
                                <span className={styles[`status-${job.status.toLowerCase()}`]}>
                                    {job.status}
                                </span>
                            </div>
                        </div>
                    </li>
                ))}
                {filteredScrapingJobs.length === 0 && searchTerm && (
                    <li className={styles.noResults}>
                        <span>No se encontraron trabajos de scraping</span>
                    </li>
                )}
            </ul>
            <button>
                <IconAddDoc />
                Nuevo Documento
            </button>
        </div>
    )
}
