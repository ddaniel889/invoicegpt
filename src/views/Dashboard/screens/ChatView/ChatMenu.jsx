import React, { useEffect, useMemo, useRef, useState } from "react";

import styles from "./ChatMenu.module.css";

import { ReactComponent as IconAddApp } from "./assets/menu/icon-add-app.svg";
import { ReactComponent as IconAddAsset } from "./assets/menu/icon-add-asset.svg";
import { ReactComponent as IconAddAutomate } from "./assets/menu/icon-add-automate.svg";
import { ReactComponent as IconAddContact } from "./assets/menu/icon-add-contact.svg";
import { ReactComponent as IconAddDoc } from "./assets/menu/icon-add-doc.svg";
import { ReactComponent as IconAddFolder } from "./assets/menu/icon-add-folder.svg";
import { ReactComponent as IconAddGraph } from "./assets/menu/icon-add-graph.svg";
import { ReactComponent as IconApp } from "./assets/menu/icon-app.svg";
import { ReactComponent as IconAsset } from "./assets/menu/icon-asset.svg";
import { ReactComponent as IconAutomate } from "./assets/menu/icon-automate.svg";
import { ReactComponent as IconBluetooth } from "./assets/menu/icon-bluetooth.svg";
import { ReactComponent as IconContact } from "./assets/menu/icon-contact.svg";
import { ReactComponent as IconData } from "./assets/menu/icon-data.svg";
import { ReactComponent as IconDocument } from "./assets/menu/icon-document.svg";
import { ReactComponent as IconMore } from "./assets/menu/icon-more.svg";
import { ReactComponent as IconGraph } from "./assets/menu/icon-graph.svg";
import { ReactComponent as IconImage } from "./assets/menu/icon-image.svg";
import { ReactComponent as IconPeriodico } from "./assets/menu/icon-periodico.svg";
import { ReactComponent as IconScrap } from "./assets/menu/icon-scrap.svg";
import { ReactComponent as IconSearch } from "./assets/menu/icon-search.svg";
import { ReactComponent as IconTable } from "./assets/menu/icon-table.svg";
import { ReactComponent as IconWeb } from "./assets/menu/icon-web.svg";
import { ReactComponent as ImageDefault } from "./assets/menu/image-default.svg";
import { ReactComponent as IconGraphArea } from "./assets/menu/icon-graph-area.svg";
import { ReactComponent as IconGraphCircle } from "./assets/menu/icon-graph-circle.svg";
import { ReactComponent as IconGraphDispersion } from "./assets/menu/icon-graph-dispersion.svg";
import { ReactComponent as IconGraphDona } from "./assets/menu/icon-graph-dona.svg";
import { ReactComponent as IconGraphLineal } from "./assets/menu/icon-graph-lineal.svg";
import { ReactComponent as IconGraphRadar } from "./assets/menu/icon-graph-radar.svg";
import { ReactComponent as IconAdd } from "./assets/menu/icon-add.svg";
import { ReactComponent as IconAddTable } from "./assets/menu/icon-add-table.svg";

import { ReactComponent as IconAgent } from "./assets/menu/icon-agent.svg";
import { ReactComponent as IconOrchestrator } from "./assets/menu/icon-orchestrator.svg";
import { ReactComponent as ContactIconColor } from "../../assets/contactIconColor.svg";
import { ReactComponent as AssetIconColor } from "../../assets/assetIconColor.svg";
import { ReactComponent as DocIconColor } from "../../assets/docIconColor.svg";
import { ReactComponent as TableIconColor } from "../../assets/tableIconColor.svg";
import { ReactComponent as IconEditAgent } from "./assets/menu/icon-edit-agent.svg";
import { useVariableTablesSelector } from "../../../../hooks/useVariableTablesSelector";
import { useDispatch, useSelector } from "react-redux";
import AutomateDataComponent from "../../components/Automate/utils/automatesJson";
import { useNavigate, useParams } from "react-router-dom";
import { updateAgent } from "../../../../actions/chat";
import { setSelectedAgent } from "../../../../slices/chatSlices";
import { v4 as uuidv4 } from "uuid";
import SelectAgentModal from "./SelectAgentModal/SelectAgentModal";


const ChatMenu = ({ setOpen, setIsOpen }) => {

    const [state, setState] = useState('');
    const [showSelectAgentModal, setShowSelectAgentModal] = useState(false);
    const [messageToSend, setMessageToSend] = useState('');
    const menuRef = useRef(null);
    const { selectedAgent } = useSelector((state) => state.chat);
    const { agentId, chatId } = useParams();
    const navigate = useNavigate();

    // Función para cerrar el menú
    const closeMenu = () => {
        const closeSetter = setOpen || setIsOpen;
        if (typeof closeSetter === 'function') {
            closeSetter(false);
        }
    };

    // Función para verificar si hay agente seleccionado y manejar la navegación
    const handleNavigationWithAgent = (message, additionalState = {}) => {
        if (!selectedAgent || !selectedAgent._id) {
            // No hay agente seleccionado, mostrar modal
            setMessageToSend(message);
            setShowSelectAgentModal(true);
            // No llamamos closeMenu() aquí para mantener el componente renderizado
        } else {
            // Hay agente seleccionado, navegar directamente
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
                <ChatMenuHome setState={setState} />
                {state == 'create' && <ChatMenuCreate setState={setState} closeMenu={closeMenu} handleNavigationWithAgent={handleNavigationWithAgent} />}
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
            </div>
            
            {showSelectAgentModal && (
                <SelectAgentModal
                    close={() => {
                        setShowSelectAgentModal(false);
                        closeMenu(); // Cerrar el menú principal cuando se cierra el modal
                    }}
                    setState={() => {
                        setShowSelectAgentModal(false);
                        closeMenu(); // Cerrar el menú principal cuando se cierra el modal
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

const ChatMenuHome = ({ setState }) => {
    const { agentId, chatId } = useParams();
    console.log('agentId', agentId)
    const { userAutomations } = useSelector((state) => state.automate);
    const data = AutomateDataComponent();
    const { selectedAgent } = useSelector((state) => state.chat);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const filteredData = useMemo(() => {
      if (!userAutomations || userAutomations.length === 0) {
        return [];
      }
  
      let result = [...userAutomations];
      
      // Filtrar solo los elementos que tienen role "workflow"
      result = result.filter(item => item.role === "workflow");
  
      return result;
    }, [userAutomations]);
    return (
        <ul className={styles.menu}>
            <li onClick={() => setState('create')}>
                <div className={styles.icon}>
                    <IconAdd />
                </div>
                Crear
            </li>
            <li onClick={() => setState('table')}>
                <div className={styles.icon}>
                    <IconTable />
                </div>
                Tablas
            </li>
            <li onClick={() => setState('automate')}>
                <div className={styles.icon}>
                    <IconAutomate />
                </div>
                Automatizaciones
                {filteredData.length > 0 && (
                    <label className={styles.label}>
                        {filteredData.length}
                    </label>
                )}
            </li>
            <li onClick={() => setState('graph')}>
                <div className={styles.icon}>
                    <IconImage />
                </div>
                Galeria
            </li>
            <li onClick={() => setState('graph')}>
                <div className={styles.icon}>
                    <IconGraph />
                </div>
                Gráficas
            </li>
            <li onClick={() => false && setState('scrap')} className={styles.disabled}>
                <div className={styles.icon}>
                    <IconWeb />
                </div>
                Extracción Web
            </li>
            <li onClick={() => false && setState('app')} className={styles.disabled}>
                <div className={styles.icon}>
                    <IconApp />
                </div>
                Apps
            </li>
            {agentId && (
                <li onClick={() => setState('agent')}>
                <div className={styles.icon}>
                    <IconAgent />
                </div>
                Agente
            </li>
            )}
        </ul>
    )
}


const ChatMenuCreate = ({ setState, closeMenu, handleNavigationWithAgent }) => {
    // Configuración de elementos de creación optimizada
    const createItems = [
        {
            id: 'contact',
            icon: IconAddContact,
            label: 'Nuevo Contacto',
            prompt: 'crea un nuevo contacto'
        },
        {
            id: 'document',
            icon: IconAddDoc,
            label: 'Nuevo Documento',
            prompt: 'crea un nuevo documento'
        },
        {
            id: 'asset',
            icon: IconAddAsset,
            label: 'Nuevo Activo',
            prompt: 'crea un nuevo activo'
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
            prompt: 'crea una nueva automatización'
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
                        onClick={() => handleCreateItem(item)}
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


const ChatMenuAgent = ({ setState, closeMenu }) => {
 const navigate = useNavigate();
 const { agentId, chatId } = useParams();
 const dispatch = useDispatch();
 const { selectedAgent } = useSelector((state) => state.chat);
 const [localSelectedAgent, setLocalSelectedAgent] = useState(selectedAgent);

 // Función para manejar el cambio de configuración del agente
 const handleAgentConfigChange = async (field, value) => {
   if (!localSelectedAgent || !agentId) return;
   
   const updatedAgentData = {
     ...localSelectedAgent,
     [field]: value
   };
   setLocalSelectedAgent(updatedAgentData);
   try {
     const result = await dispatch(updateAgent({ agentId: agentId, agentData: updatedAgentData }));
     
     console.log('result',result)
     if(result.payload.success){
        
     }
 
   } catch (error) {
     console.error('Error updating agent:', error);
   }
 };

 // Función para manejar el toggle de los switches
 const handleToggle = (field) => {
   const currentValue = localSelectedAgent?.[field] || false;
   handleAgentConfigChange(field, !currentValue);
 };

    return (
        <ul className={`${styles.menu} ${styles.agent}`}>

            <li>
                <div className={styles.icon}>
                    <IconOrchestrator />
                </div>
                Orquestador
                <label className={styles.switch} onClick={() => handleToggle('orchestrator')}>
                    <input 
                        type="checkbox" 
                        checked={localSelectedAgent?.orchestrator || false}
                        onChange={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                    />
                    <span className={styles.slider}></span>
                </label>
            </li>
            <li >
                <div className={styles.icon}>
                    <IconImage />
                </div>
                Generacion de imagenes
                <label className={styles.switch} onClick={() => handleToggle('imageGeneration')}>
                    <input 
                        type="checkbox" 
                        checked={localSelectedAgent?.imageGeneration || false}
                        onChange={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                    />
                    <span className={styles.slider}></span>
                </label>
            </li>
            <li >
                <div className={styles.icon}>
                    <IconWeb />
                </div>
                Navegacion Web
                <label className={styles.switch} onClick={() => handleToggle('webNavigation')}>
                    <input 
                        type="checkbox" 
                        checked={localSelectedAgent?.webNavigation || false}
                        onChange={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                    />
                    <span className={styles.slider}></span>
                </label>
            </li>
            <li >
                <div className={styles.icon}>
                    <IconBluetooth />
                </div>
                Conexión Bluetooth
                <label className={styles.switch} onClick={() => handleToggle('bluetoothConnection')}>
                    <input 
                        type="checkbox" 
                        checked={localSelectedAgent?.bluetoothConnection || false}
                        onChange={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                    />
                    <span className={styles.slider}></span>
                </label>
            </li>
            <li onClick={() => { navigate(`/admin/bot/${agentId}`); closeMenu(); }}>
                <div className={styles.icon}>
                    <IconEditAgent />
                </div>
                Editar agente
            </li>
        </ul>
    )
}


const ChatMenuContact = ({ setState, closeMenu, handleNavigationWithAgent }) => {
    const [searchTerm, setSearchTerm] = useState('');
    // Datos de ejemplo para contactos (en un proyecto real vendrían de una API o estado global)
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

    // Filtrar contactos basado en el término de búsqueda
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
    // Datos de ejemplo para activos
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

    // Filtrar activos basado en el término de búsqueda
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
    console.log('mainTables desde el chat', mainTables);
    const typeIcons = {
        contacts: <ContactIconColor />,
        docs: <DocIconColor />,
        assets: <AssetIconColor />,
        blank: <TableIconColor />,
    };

    // Filtrar tablas basado en el término de búsqueda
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

    // Datos de gráficos optimizados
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

    // Filtrar gráficos basado en el término de búsqueda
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
    // Datos de ejemplo para documentos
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

    // Filtrar documentos basado en el término de búsqueda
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
      
      // Filtrar solo los elementos que tienen role "workflow"
      result = result.filter(item => item.role === "workflow");
  
      return result;
    }, [userAutomations]);

    // Filtrar automatizaciones basado en el término de búsqueda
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
                                {/* <img
                                    src={}
                                    alt="automation icon"
                                    style={{ 
                                        width: "34px", 
                                        height: "34px", 
                                        borderRadius: "100%",
                                        border: "1px solid var(--f0-border)"
                                    }}
                                /> */}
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
    
    // Datos de ejemplo para apps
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

    // Filtrar apps basado en el término de búsqueda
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
    
    // Datos de ejemplo para scraping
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

    // Filtrar trabajos de scraping basado en el término de búsqueda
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
