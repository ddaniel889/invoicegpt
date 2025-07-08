import { useState, useEffect, useMemo } from "react";
import style from "./LeftPanel.module.css";
import ActionButtons from "../ActionButtons/ActionButtons";
import { useTranslation } from "react-i18next";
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
import PaginationTables from "../../..//PaginationTables/PaginationTables";
import FiltersDropdownContainer from "../../../FiltersDropdownContainer/FiltersDropdownContainer";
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

const NavigationTabs = ({ tabs, activeTab, onTabChange, totalPagination,limit,page,setPage,setLimit }) => {
    console.log('esto es totalPagination',totalPagination)
    console.log('esto es limit',limit)
    return (
        <div className={style.navTabs}>
            <div className={style.buttonsContainer}>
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
            <div>
                            <PaginationTables
                                totalData={totalPagination}
                                limit={limit}
                                page={page}
                                setPage={setPage}
                                setLimit={setLimit}
                                father={""}
                              />
                              </div>
        </div>
    );
};


const SearchBar = ({ searchQuery, onSearchChange, setSelectedOption, selectedOption,options }) => {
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
                <FiltersDropdownContainer
                                  setSelectedFilters={setSelectedOption}
                                  selectedFilters={selectedOption}
                                  options={options}
                                />
                <span className={style.searchIcon}>
                    K
                </span>
            </div>
            {/* <button className={style.filterButton}>
                <IconFilter />
            </button> */}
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



const IncomeItem = ({ income }) => {
    return (
        <div className={style.documentItem}>
            <button>
                <IconDots />
            </button>
            <input type="checkbox" className={style.checkbox} />
            <div className={style.documentIcon}>
                <IconDocument />
            </div>
            <div className={style.documentInfo}>
                <span className={style.documentId}>{income.id}</span>
                <span className={`${style.statusBadge} ${style[`status-${income.statusColor}`]}`}>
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


const DocumentItem = ({ document }) => {
    return (
        <div className={style.documentItem}>
            <button>
                <IconDots />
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


const ContactsSection = ({ contacts, t, handleSelectCard,tabs, activeTab, onTabChange, totalContacts }) => {
const dispatch = useDispatch()
// dispatch(getAllContacts({  search: searchQuery,statusFilter:"Todos" })); 


const [searchQuery, setSearchQuery] = useState('');
const [limit, setLimit] = useState(2);
  const [page, setPage] = useState(0);
    console.log('esto es pagination', totalContacts)

     const [selectedOption, setSelectedOption] = useState({
    "Orden Alfabético": "A-Z", 
    Estado: "Todos", 
    "Moneda Preferida": "USD", 
    "# Transacciones": "Mayor a menos", 
    "Ingresos/Costes": "Ingresos de mayor a menor", 
  });

  const options = [
    {
      name: "Orden Alfabético",
      label: t("alphabeticOrder"),
      subOptions: [
        { display: "A-Z", value: "A-Z" },
        { display: "Z-A", value: "Z-A" },
      ],
    },
    {
      name: "Estado",
      label: t("status"),
      subOptions: [
        { display: t("all"), value: "Todos" },
        { display: t("approved"), value: "Aprobados" },
        { display: t("notApproved"), value: "No aprobados" },
        { display: t("paid"), value: "Pagados" },
        { display: t("pending"), value: "Pendiente" },
        { display: t("defaulted"), value: "Incumplidos" },
        { display: t("expired"), value: "Vencido" },
        { display: t("cancelled"), value: "Anulados" },
      ],
    },
    {
      name: "Moneda Preferida",
      label: t("preferredCurrency"),
      subOptions: "currencies",
    },
    {
      name: "# Transacciones",
      label: t("transactions"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menos" },
        { display: t("lowerToHigher"), value: "Menor a mayor" },
      ],
    },
    {
      name: "Ingresos/Costes",
      label: t("incomeCosts"),
      subOptions: [
        {
          display: t("incomeHigherToLower"),
          value: "Ingresos de mayor a menor",
        },
        {
          display: t("incomeLowerToHigher"),
          value: "Ingresos de menor a mayor",
        },
        { display: t("costsHigherToLower"), value: "Costes de mayor a menor" },
        { display: t("costsLowerToHigher"), value: "Costes de menor a mayor" },
      ],
    },
    {
      name: "dateFilter",
      label: t("dateFilter"),
      subOptions: [
        { display: t('1month'), value: "1month" },
        { display: t('3month'), value: "3month" },
        { display: t('6month'), value: "6month" },
        { display: t('1year'), value: "1year" },

      ],
    },
    {
      name: "dateOrder",
      label: t("dateOrder"),
      subOptions: [
        { display: t('ascendant'), value: "ascendant" },
        { display: t('falling'), value: "falling" },
      ],
    },
  ];

  useEffect(() => {
      dispatch(
            getAllContacts({
              search: searchQuery,
              limit,
              skip: page * limit,
              sortAlpha: selectedOption["Orden Alfabético"], 
              statusFilter: selectedOption.Estado,
              sortDate: selectedOption.dateFilter,
              sortQuantity: selectedOption.Generado,
              dateOrder: selectedOption.dateOrder
            })
          );
  },[searchQuery,limit, page, selectedOption])

      console.log('esto es contacts',contacts)

    return (
        <div className={style.contentSection}>
            <div className={style.sectionHeaderContainer}>
                <NavigationTabs tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} totalPagination={totalContacts}
                limit={limit} setLimit={setLimit} page={page} setPage={setPage}    />
                <div className={style.searchContainer}>
                <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} options={options} selectedOption={selectedOption} setSelectedOption={setSelectedOption}     />
                </div>
                </div>
            <div className={style.sectionHeader}>
                <span className={style.sectionTitle}>Contacto</span>
                <span className={style.sectionTitle}>Importe</span>
            </div>
            {contacts?.length > 0 ? contacts.map((contact, index) => (
                <ContactItem key={index} contact={contact} t={t} handleSelectCard={handleSelectCard} />
            )) : null}
        </div>
    );
};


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
            </div>
            <div className={style.contactInfo}>
                <div className={style.contactName}>{contact.contactName}</div>
                <div className={style.contactStats}>
                    {"# Transacciones "}    <div style={{ marginLeft: "5px", marginRight: "5px" }}><AmountTransaction row={contact} /></div> {` Total 0  (${formatAgoDate({ dateString: contact.createdAt, t })}) `}
                </div>
            </div>
            <div className={style.contactAmount}>
                {'0,00€ ~ 0,00€ (0%)'}
            </div>
        </div>
    );
};


const AssetsSection = ({ assets, t, handleSelectCard }) => {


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
            </div>
        </div>
    );
};

const LeftPanel = () => {
    const { user } = useSelector((state) => state.user);
    const { contacts, totalContacts } = useSelector((state) => state.contacts);
    const { assets,totalAssetsSlice } = useSelector((state) => state.assets);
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
    const { t } = useTranslation(["dashboard","Preview"]);

    const handleSelectCard = (team, type) => {
        if (type === 'asset') {
            // sessionStorage.setItem("internalNavigation", "true");
            dispatch(setFatherNewAsset('home'))
            dispatch(setAsset(team));
            dispatch(setTab(t('assets')))
            navigate(`/admin/assets/${team._id}`, { state: { backgroundLocation: location } })

        } else if (type === 'contact') {
            // sessionStorage.setItem("internalNavigation", "true");
            dispatch(setContact(team));
            dispatch(setTab(t('contacts')))
            dispatch(setFatherNewContact('home'))
            navigate(`/admin/contacts/${team._id}`, { state: { backgroundLocation: location } })
        } else if (type === "agent") {
            navigate(`/admin/chat/${team._id}`)
        } else if (type === "chat") {
            const agentId = agents.agents.filter(agent => agent.name === team.agent)[0]._id
            navigate(`/admin/chat/${agentId}/${team.id}`)
        }
    };


    useEffect(() => {
        dispatch(fetchByMenu({ query: searchQuery }));
        dispatch(getAgents({ search: searchQuery }))
        
        dispatch(getAllAssets({ search: searchQuery }));
    }, [user, searchQuery]);

    const filteredContacts = useMemo(() => {
        return contacts || [];
    }, [contacts]);

    const filteredAssets = useMemo(() => {
        return assets || [];
    }, [assets]);

    const agentsChats = useMemo(() => {
        const filteredAgents = agents?.agents || [];
        const filteredChats = chatList || [];

         return [
            ...filteredAgents.map(agent => ({ ...agent, type: 'agent' })).slice(0,1),
            ...filteredChats.map(chat => ({ ...chat, type: 'chat' })).slice(0,1)
        ];
    }, [agents, chatList]);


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
            return [];
        }
    }, [searchQuery]);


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
            return [];
        }
    }, [searchQuery, t]);

    const getTabsWithData = () => {
        const tabsWithData = [];

        if (filteredDocuments.length > 0) {
            tabsWithData.push({
                title: t('documents'),
                value: 'documents'
            });
        }

        if (filteredIncomes.length > 0) {
            tabsWithData.push({
                title: t('incomeAndExpenses'),
                value: 'incomeAndExpenses'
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

        // if (agentsChats.length > 0) {
        //     tabsWithData.push({
        //         title: 'Chats',
        //         value: 'chat'
        //     });
              if (agentsChats.length > 0) {
            tabsWithData.push({
                title: t('team'),
                value: 'team'
            });
        }

        return tabsWithData;
    };

    const tabs = getTabsWithData();

    const totalPagination = {
        documents:5,
        incomeAndExpenses:5,
        transactions:5,
        contacts:totalContacts,
        assets:totalAssetsSlice,
        team:5
    }
    console.log('esto es totalContacts',contacts)
    console.log('esto es totalContacts',totalContacts)
    console.log('esto es totalAssetsSlice',totalAssetsSlice)

  const [limit, setLimit] = useState(2);
  const [page, setPage] = useState(0);



    useEffect(() => {
        if (tabs.length > 0 && !tabs.find(tab => tab.value === activeTab)) {
            setActiveTab(tabs[0].value);
        }
    }, [tabs, activeTab]);

    const getOrderedSections = () => {
        const sections = [
            { id: 'income', component: <IncomeSection incomes={filteredIncomes} t={t} />, hasData: filteredIncomes.length > 0 },
            { id: 'transactions', component: <DocumentsSection documents={filteredDocuments} t={t} />, hasData: filteredDocuments.length > 0 },
            { id: 'contacts', component: <ContactsSection tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} totalContacts={totalContacts}
             searchQuery={searchQuery} onSearchChange={setSearchQuery} contacts={filteredContacts} t={t} handleSelectCard={handleSelectCard} />, hasData: filteredContacts.length > 0 },
            { id: 'assets', component: <AssetsSection assets={filteredAssets} t={t} handleSelectCard={handleSelectCard} />, hasData: filteredAssets.length > 0 },
            { id: 'chat', component: <ChatSection t={t} handleSelectCard={handleSelectCard} agentsChats={agentsChats} />, hasData: agentsChats.length > 0 }
        ];


        const sectionsWithData = sections.filter(section => section.hasData);


        if (sectionsWithData.length === 0) {
            return [];
        }


        const activeIndex = sectionsWithData.findIndex(section => section.id === activeTab);


        if (activeIndex === -1) {
            return sectionsWithData.map(section => section.component);
        }


        const reorderedSections = [
            sectionsWithData[activeIndex],
            ...sectionsWithData.slice(0, activeIndex),
            ...sectionsWithData.slice(activeIndex + 1)
        ];

        return reorderedSections.map(section => section.component);
    };


    const hasAnyData = () => {

        const hasIncomeData = filteredIncomes.length > 0;

        const hasDocumentData = filteredDocuments.length > 0;

        const hasContactData = filteredContacts.length > 0;

        const hasAssetData = filteredAssets.length > 0;

        const hasChatData = agentsChats.length > 0;


        return hasIncomeData || hasDocumentData || hasContactData || hasAssetData || hasChatData;
    };

    return (
        <div className={style.LeftPanelContainer}>
            <div className={style.leftPanel}>
                {/* <div>
                <NavigationTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} totalPagination={totalPagination[activeTab]}
                limit={limit} setLimit={setLimit} page={page} setPage={setPage}    />
                <div className={style.searchContainer}>
                <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
                </div>
                </div> */}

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
        </div>
    );
};

export default LeftPanel;