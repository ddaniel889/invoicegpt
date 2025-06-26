import { useState, useEffect, useMemo } from "react";
import style from "./LeftPanel.module.css";
import ActionButtons from "../ActionButtons/ActionButtons";
// import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
// import { CiMenuKebab } from "react-icons/ci";
import { getAllContacts } from "@src/actions/contacts"
import { getAllAssets } from "@src/actions/assets"
import { formatAgoDate } from "../../../../../../utils/agoDateUtil"
import { ReactComponent as IconSearch } from '../assets/icon-search.svg';
import { ReactComponent as IconDots } from '../assets/icon-dots.svg';
import { ReactComponent as IconImage } from '../assets/icon-avatar.svg';
import { ReactComponent as IconFilter } from '../assets/icon-filter.svg';
import { ReactComponent as IconDocument } from '../assets/icon-doc.svg';
import { ReactComponent as IconPending } from '../assets/icon-status-pendent.svg';
import { ReactComponent as NoData } from '../../../../assets/noData.svg';
import imageEmpty from "../../../../assets/ImageEmpty.svg";
import { useSelector, useDispatch } from "react-redux";
import AmountTransaction from "../../../AmountTransaction/AmountTransaction";
import { useLocation, useNavigate } from "react-router-dom";
import { setAsset, setFatherNewAsset } from "../../../../../../slices/assetsSlices";
import { setTab } from "../../../../../../slices/dashboardSlices";
import { setContact, setFatherNewContact } from "../../../../../../slices/contactsSlices";
import { getAgents } from "../../../../../../actions/agents.js";
import { clearCurrentChat } from "@src/slices/chatSlices";
import {
    deleteAgent,
    getAgentById,
    getImagesAgents,
    getPublicAgents,
    restartLastMessage,
    searchInWebAction,
} from "../../../../../../actions/chat.js";

import {
    fetchByMenu,
    fetchByChat,
    deleteChat,
    validateTokenGPT,
} from "@src/actions/chat";

// Componente de Pestañas de Navegación
const NavigationTabs = ({ tabs, activeTab, onTabChange }) => {
    return (
        <div className={style.navTabs}>
            {tabs.map((tab) => (
                <button
                    key={tab.value}
                    className={`${style.navTab} ${activeTab === tab.value ? style.active : ''}`}
                    onClick={() => onTabChange(tab.value)}
                >
                    {tab.title}
                </button>
            ))}
        </div>
    );
};

// Componente de Barra de Búsqueda
const SearchBar = ({ searchQuery, onSearchChange }) => {
    return (
        <div className={style.searchSection}>
            <div className={style.searchBar}>
                <IconSearch />
                <input
                    type="text"
                    className={style.searchInput}
                    placeholder="Buscar por nombre, número fiscal, número de factura o referencia"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
                <span className={style.searchIcon}>
                    K
                </span>
            </div>
            <button className={style.filterButton}>
                <IconFilter />
            </button>
        </div>
    );
};


const IncomeSection = ({ incomes, t }) => {
    // const [t] = useTranslation("Contacts");




    return (
        <div className={style.contentSection}>
            <div className={style.sectionHeader}>
                <span className={style.sectionTitle}>
                    Ingresos y Gastos

                    tengo que recuperarlo todo :

                </span>
            </div>
            {incomes?.length > 0 ? incomes?.map((income) => (
                <IncomeItem key={income.id} income={income} />
            )) : null }
        </div>
    )
}


// Componente de Sección de Documentos
const DocumentsSection = ({  documents, t }) => {
   
    return (
        <div className={style.contentSection}>
            <div className={style.sectionHeader}>
                <span className={style.sectionTitle}>Documento</span>
                <span className={style.sectionTitle}>Importe</span>
            </div>
            {documents?.length > 0 ? documents?.map((doc) => (
                <DocumentItem key={doc.id} document={doc} />
            )) : null}
        </div>
    );
};

{/* <div className={style.messageDafault}>
                <NoData/>
                <p className={style.titleMessage}>{t('noDataInTheSelectedRange')}</p>
                <p className={style.descriptionMessage} >{t('NoResultsHaveBeenFoundWithTheseSpecifications')}</p>
              </div> */}

// Componente de Item de Documento
const IncomeItem = ({ income }) => {
    return (
        <div className={style.documentItem}>
            <button>
                <IconDots />
                {/* <CiMenuKebab /> */}
            </button>
            <input type="checkbox" className={style.checkbox} />
            <div className={style.documentIcon}>
                <IconDocument />
            </div>
            <div className={style.documentInfo}>
                <span className={style.documentId}>{income.id}</span>
                <span className={`${style.statusBadge} status-${income.statusColor}`}>
                    {income.status}
                </span>
                <div className={style.statusDots}>
                    {[1, 2, 3, 4, 5].map((item, index) => (
                        <div key={index} className={style.statusDot} />
                    ))}
                </div>
            </div>
        </div>
    );
};

// Componente de Item de Documento
const DocumentItem = ({ document }) => {
    return (
        <div className={style.documentItem}>
            <button>
                <IconDots />
                {/* <CiMenuKebab /> */}
            </button>
            <input type="checkbox" className={style.checkbox} />
            <div className={style.documentIcon}>
                <IconDocument />
            </div>
            <div className={style.documentInfo}>
                <span className={style.documentId}>{document.id}</span>
                <span className={`${style.statusBadge} status-${document.statusColor}`}>
                    {document.status}
                </span>
                <div className={style.statusDots}>
                    {[1, 2, 3, 4, 5].map((item, index) => (
                        <div key={index} className={style.statusDot} />
                    ))}
                </div>
            </div>
            <div className={style.documentMeta}>
                <div className={style.documentMetaTop}>
                    <span className={style.pendingDot}>
                        <IconPending />
                        {document.pendingStatus}
                    </span>
                    <span className={document.isOverdue ? style.overdueText : ''}>
                        {document.isOverdue ? 'Vencida' : 'Vencimiento'}
                    </span>
                    <span>
                        {document.dueDate}
                    </span>
                    <span>
                        {document.amount}
                    </span>
                </div>
                <div className={style.documentMetaBottom}>
                    <span>
                        {document.type}
                    </span>
                    <span>
                        {document.category}
                    </span>
                    <span>
                        {document.time}
                    </span>
                </div>
            </div>
        </div>
    );
};

// Componente de Sección de Contactos
const ContactsSection = ({ contacts, t, handleSelectCard }) => {
    // const contacts = [
    //     { name: 'Nombre Contacto', transactions: 0, total: 0, amount: '0,00€ ~ 0,00€ (0%)' },
    //     { name: 'Nombre Contacto', transactions: 0, total: 0, amount: '0,00€ ~ 0,00€ (0%)' }
    // ];

    return (
        <div className={style.contentSection}>
            <div className={style.sectionHeader}>
                <span className={style.sectionTitle}>Contacto</span>
                <span className={style.sectionTitle}>Importe</span>
            </div>
            {contacts?.length > 0 ? contacts.slice(0, 2).map((contact, index) => (
                <ContactItem key={index} contact={contact} t={t} handleSelectCard={handleSelectCard} />
            )) : null}
        </div>
    );
};

// Componente de Item de Contacto
const ContactItem = ({ contact, t, handleSelectCard }) => {
    return (
        <div className={style.contactItem} onClick={() => handleSelectCard(contact, "contact")}>
            <div className={style.contactAvatar}>
                <img onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = imageEmpty;
                }}
                    src={contact.image || <IconImage />}
                    alt="Asset"
                    width="30"
                    height="30"
                />
                {/* <IconImage /> */}
            </div>
            <div className={style.contactInfo}>
                <div className={style.contactName}>{contact.contactName}</div>
                <div className={style.contactStats}>
                    {/* {${<b>{contact.total}</b>}} */}

                    {"# Transacciones "}    <div style={{ marginLeft: "5px", marginRight: "5px" }}><AmountTransaction row={contact} /></div> {` Total 0  (${formatAgoDate({ dateString: contact.createdAt, t })}) `}
                </div>
            </div>
            <div className={style.contactAmount}>
                {'0,00€ ~ 0,00€ (0%)'}
                {/* {contact.amount} */}
            </div>
        </div>
    );
};

// Componente de Sección de Activos
const AssetsSection = ({ assets, t, handleSelectCard }) => {
    // const assets = [
    //     { name: 'Servicio', icon: '⚙️', transactions: 0, total: 0, amount: '0,00€ ~ 0,00€ (0%)' },
    //     { name: 'Artículo', icon: '📦', transactions: 0, total: 0, amount: '0,00€ ~ 0,00€ (0%)' }
    // ];

    return (
        <div className={style.contentSection}>
            <div className={style.sectionHeader}>
                <span className={style.sectionTitle}>Activos</span>
                <span className={style.sectionTitle}>Importe</span>
            </div>
            {assets?.length > 0 ? assets?.slice(0, 2).map((asset, index) => (
                <AssetItem key={index} asset={asset} t={t} handleSelectCard={handleSelectCard} />
            )) : null}
        </div>
    );
};

// Componente de Item de Activo
const AssetItem = ({ asset, t, handleSelectCard }) => {

    return (
        <div className={style.contactItem} onClick={() => handleSelectCard(asset, "asset")}>
            <div className={style.contactAvatar}>
                <img onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = imageEmpty;
                }}
                    src={asset.image || <IconImage />}
                    alt="Asset"
                />

            </div>
            <div className={style.contactInfo}>
                <div className={style.contactName}>{asset.name}</div>
                <div className={style.contactStats}>
                    {"# Transacciones "}    <div style={{ marginLeft: "5px", marginRight: "5px" }}><AmountTransaction row={asset} /></div> {` Total 0  (${formatAgoDate({ dateString: asset.createdAt, t })}) `}
                    {/* # Transacciones {asset.transactions} Total {asset.total} (Últimos 30 días) */}
                </div>
            </div>
            <div className={style.contactAmount}>
                {asset.baseImport ? asset.baseImport : '0,00€ ~ 0,00€ (0%)'}
            </div>
        </div>
    );
};

const ChatSection = ({ agentsChats, handleSelectCard, t }) => {
    return (
        <div className={style.contentSection}>
            <div className={style.sectionHeader}>
                <span className={style.sectionTitle}>Agentes y Chats</span>
                <span className={style.sectionTitle}></span>
            </div>
            {agentsChats?.length > 0 ? agentsChats.slice(0, 2).map((agent, index) => (
                <ChatItem key={index} agent={agent} handleSelectCard={handleSelectCard} />
            )) : null}
        </div>
    );
};

// Componente de Item de Activo
const ChatItem = ({ agent, t, handleSelectCard }) => {
    return (
        <div className={style.contactItem} onClick={() => handleSelectCard(agent, agent?.type || "agent")}>
            <div className={style.contactAvatar}>
                <IconImage />
            </div>
            <div className={style.contactInfo}>
                <div className={style.contactName}>{agent?.name || agent?.agent}</div>
                <div className={style.contactStats}>
                    {agent?.type === 'chat' ? <span>{`Chat del agente: ${agent?.agent}`}</span> :
                        <span>{`Agente`}</span>}
                </div>
            </div>
            <div className={style?.contactAmount}>
                {/* {agent.baseImport ? agent.baseImport:'0,00€ ~ 0,00€ (0%)'} */}
            </div>
        </div>
    );
};

const LeftPanel = () => {
    const { user } = useSelector((state) => state.user);
    const { contacts } = useSelector((state) => state.contacts);
    const { assets } = useSelector((state) => state.assets);
    const [activeTab, setActiveTab] = useState('transactions');
    const [searchQuery, setSearchQuery] = useState('');
    const {
        agents,
        loading: loadingAgent,
        error,
        selectedAgentSlice,
    } = useSelector((state) => state.agents);

    const { chatList, searchTerm: searchTermState } = useSelector(
        (state) => state.chat
    );

    const location = useLocation();
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { t } = useTranslation("dashboard");

    const handleSelectCard = (team, type) => {
        if (type === 'asset') {
            dispatch(setFatherNewAsset('home'))
            dispatch(setAsset(team));
            dispatch(setTab(t('assets')))
            navigate(`/admin/assets/${team._id}`, { state: { backgroundLocation: location } })

        } else if (type === 'contact') {
            dispatch(setContact(team));
            dispatch(setTab(t('contacts')))
            dispatch(setFatherNewContact('home'))
            navigate(`/admin/contacts/${team._id}`, { state: { backgroundLocation: location } })
        } else if (type === "agent") {
            navigate(`/admin/chat/${team._id}`)
        } else if (type === "chat") {
            navigate(`/admin/chat/${agents.agents.filter(agent => agent.name === team.agent)[0]._id}/${team.id}`)
        }
    };

    // useEffect(() => {
    // }, [])
    
    useEffect(() => {
        dispatch(fetchByMenu({ query: "" }));
        dispatch(getAgents({ search: searchQuery }))
        dispatch(getAllContacts({ userId: user?.id, search: searchQuery }));
        dispatch(getAllAssets({ search: searchQuery }));
    }, [user, searchQuery]);

    // Filter contacts based on search query - now using useMemo to update when contacts change
    const filteredContacts = useMemo(() => {
        return contacts || [];
    }, [contacts]);

    // Filter assets based on search query - now using useMemo to update when assets change
    const filteredAssets = useMemo(() => {
        return assets || [];
    }, [assets]);

    // Filter agents and chats based on search query - now using useMemo to update when agents or chatList change
    const agentsChats = useMemo(() => {
        const filteredAgents = agents?.agents || [];
        const filteredChats = chatList || [];
        
        return [
            ...filteredAgents.map(agent => ({ ...agent, type: 'agent' })),
            ...filteredChats.map(chat => ({ ...chat, type: 'chat' }))
        ];
    }, [agents, chatList]);

    // Filter documents based on search query
    const filteredDocuments = useMemo(() => {
        if (searchQuery.length === 0) {
            return [
                {
                    id: 'T001',
                    status: 'Aprobado',
                    statusColor: 'approved',
                    pendingStatus: 'Pendiente',
                    dueDate: '25 Dic 2025',
                    type: 'Factura',
                    category: 'Gastos Operativos',
                    time: 'Hace una hora',
                    amount: '0,00€',
                    isOverdue: false
                },
                {
                    id: 'T002',
                    status: 'Aprobado',
                    statusColor: 'approved',
                    pendingStatus: 'Pendiente',
                    dueDate: '25 Dic 2025',
                    type: 'Presupuesto',
                    category: 'Gastos Operativos',
                    time: 'Hace una hora',
                    amount: '0,00€',
                    isOverdue: true
                }
            ];
        } else {
            // Aquí podrías implementar la lógica de búsqueda para documentos
            // Por ahora, devolvemos un array vacío cuando hay búsqueda
            return [];
        }
    }, [searchQuery]);

    // Filter incomes based on search query
    const filteredIncomes = useMemo(() => {
        if (searchQuery.length === 0) {
            return [
                {
                    title: t('exceptionalExpenses'),
                    amount: "0,00€",
                    percentage: "0%",
                    subCategory: "expense",
                    type: "pay",
                    category: "expense"
                },
                {
                    title: t('otherLosses'),
                    amount: "0,00€",
                    percentage: "0%",
                    subCategory: "other_management_losses",
                    type: "pay",
                    category: "expense"
                },
                {
                    title: t('socialSecurity'),
                    amount: "0,00€",
                    percentage: "0%",
                    subCategory: "company_social_security",
                    type: "pay",
                    category: "expense"
                },
                {
                    title: t('compensations'),
                    amount: "0,00€",
                    percentage: "0%",
                    subCategory: "compensations",
                    type: "pay",
                    category: "expense"
                },
                {
                    title: t('salareisAndWages'),
                    amount: "0,00€",
                    percentage: "0%",
                    subCategory: "wages_and_salaries",
                    type: "pay",
                    category: "expense"
                },
                {
                    title: t('otherServices'),
                    amount: "0,00€",
                    percentage: "0%",
                    subCategory: "other_services",
                    type: "pay",
                    category: "expense"
                },
                {
                    title: t('supplies'),
                    amount: "0,00€",
                    percentage: "0%",
                    subCategory: "utilities",
                    type: "pay",
                    category: "expense"
                },
                {
                    title: t('publicRelations'),
                    amount: "0,00€",
                    percentage: "0%",
                    subCategory: "advertising_and_pr",
                    type: "pay",
                    category: "expense"
                },
                {
                    title: t('bankingAndSimilarServices'),
                    amount: "0,00€",
                    percentage: "0%",
                    subCategory: "banking_services",
                    type: "pay",
                    category: "expense"
                },
                {
                    title: t('productSales'),
                    amount: "0,00€",
                    percentage: "0%",
                    subCategory: "product_sales",
                    type: "pay",
                    category: "expense"
                },
                {
                    title: t('incomeFromServices'),
                    amount: "0,00€",
                    percentage: "0%",
                    subCategory: "service_income",
                    type: "pay",
                    category: "expense"
                },
                {
                    title: t('bankInterest'),
                    amount: "0,00€",
                    percentage: "0%",
                    subCategory: "bank_interest",
                    type: "pay",
                    category: "expense"
                },
            ];
        } else {
            // Aquí podrías implementar la lógica de búsqueda para ingresos
            // Por ahora, devolvemos un array vacío cuando hay búsqueda
            return [];
        }
    }, [searchQuery, t]);

    // Crear pestañas dinámicamente basadas en los datos disponibles
    const getTabsWithData = () => {
        const tabsWithData = [];
        
        if (filteredIncomes.length > 0) {
            tabsWithData.push({
                title: 'Ingresos y Gastos',
                value: 'income'
            });
        }
        
        if (filteredDocuments.length > 0) {
            tabsWithData.push({
                title: 'Transacciones',
                value: 'transactions'
            });
        }
        
        if (filteredContacts.length > 0) {
            tabsWithData.push({
                title: 'Contactos',
                value: 'contacts'
            });
        }
        
        if (filteredAssets.length > 0) {
            tabsWithData.push({
                title: 'Activos',
                value: 'assets'
            });
        }
        
        if (agentsChats.length > 0) {
            tabsWithData.push({
                title: 'Agentes y Chats',
                value: 'chat'
            });
        }
        
        return tabsWithData;
    };

    const tabs = getTabsWithData();

    // Si la pestaña activa no tiene datos, cambiar a la primera pestaña disponible
    useEffect(() => {
        if (tabs.length > 0 && !tabs.find(tab => tab.value === activeTab)) {
            setActiveTab(tabs[0].value);
        }
    }, [tabs, activeTab]);

    const getOrderedSections = () => {
        const sections = [
            { id: 'income', component: <IncomeSection incomes={filteredIncomes} t={t} />, hasData: filteredIncomes.length > 0 },
            { id: 'transactions', component: <DocumentsSection documents={filteredDocuments} t={t} />, hasData: filteredDocuments.length > 0 },
            { id: 'contacts', component: <ContactsSection contacts={filteredContacts} t={t} handleSelectCard={handleSelectCard} />, hasData: filteredContacts.length > 0 },
            { id: 'assets', component: <AssetsSection assets={filteredAssets} t={t} handleSelectCard={handleSelectCard} />, hasData: filteredAssets.length > 0 },
            { id: 'chat', component: <ChatSection t={t} handleSelectCard={handleSelectCard} agentsChats={agentsChats} />, hasData: agentsChats.length > 0 }
        ];

        // Filtrar solo las secciones que tienen datos
        const sectionsWithData = sections.filter(section => section.hasData);

        // Si no hay secciones con datos, retornar array vacío
        if (sectionsWithData.length === 0) {
            return [];
        }

        // Encontrar el índice de la sección activa en las secciones con datos
        const activeIndex = sectionsWithData.findIndex(section => section.id === activeTab);

        // Si no se encuentra la sección activa o no tiene datos, usar la primera sección con datos
        if (activeIndex === -1) {
            return sectionsWithData.map(section => section.component);
        }

        // Reordenar las secciones con datos
        const reorderedSections = [
            sectionsWithData[activeIndex],
            ...sectionsWithData.slice(0, activeIndex),
            ...sectionsWithData.slice(activeIndex + 1)
        ];

        return reorderedSections.map(section => section.component);
    };

    // Función para verificar si hay datos en alguna sección
    const hasAnyData = () => {
        // Verificar ingresos (solo si no hay búsqueda)
        const hasIncomeData = filteredIncomes.length > 0;
        
        // Verificar documentos (solo si no hay búsqueda)
        const hasDocumentData = filteredDocuments.length > 0;
        
        // Verificar contactos
        const hasContactData = filteredContacts.length > 0;
        
        // Verificar activos
        const hasAssetData = filteredAssets.length > 0;
        
        // Verificar agentes y chats
        const hasChatData = agentsChats.length > 0;
        

        return hasIncomeData || hasDocumentData || hasContactData || hasAssetData || hasChatData;
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
        }}>
            <div className={style.leftPanel}>
                <NavigationTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
                <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {getOrderedSections()}
                </div>
            </div>
            <ActionButtons />

            {!hasAnyData() && (
                <div className={style.messageDafault}>
                    <NoData />
                    <p className={style.titleMessage}>{t('noDataInTheSelectedRange')}</p>
                    <p className={style.descriptionMessage} >{t('NoResultsHaveBeenFoundWithTheseSpecifications')}</p>
                </div>
            )}
            {/* {showNewAsset && <NewAsset 
             setShowNewAsset={setShowNewAsset} 
             fn={getAssets}
             showNewContact={false}
                          />} */}
        </div>
    );
};

export default LeftPanel;