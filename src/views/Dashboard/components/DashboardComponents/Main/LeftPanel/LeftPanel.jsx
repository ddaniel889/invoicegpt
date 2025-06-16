import { useState } from "react";
import style from "./LeftPanel.module.css";
import ActionButtons from "../ActionButtons/ActionButtons";
// import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
// import { CiMenuKebab } from "react-icons/ci";

import { ReactComponent as IconSearch } from '../assets/icon-search.svg';
import { ReactComponent as IconDots } from '../assets/icon-dots.svg';
import { ReactComponent as IconImage } from '../assets/icon-avatar.svg';
import { ReactComponent as IconFilter } from '../assets/icon-filter.svg';
import { ReactComponent as IconDocument } from '../assets/icon-doc.svg';
import { ReactComponent as IconPending } from '../assets/icon-status-pendent.svg';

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


const IncomeSection = () => {
    const { t } = useTranslation();

    let incomes = [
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

    return (
        <div className={style.contentSection}>
            <div className={style.sectionHeader}>
                <span className={style.sectionTitle}>
                    Ingresos y Gastos

                    tengo que recuperarlo todo :

                </span>
            </div>
            {incomes.map((income) => (
                <IncomeItem key={income.id} income={income} />
            ))}
        </div>
    )
}


// Componente de Sección de Documentos
const DocumentsSection = () => {
    const documents = [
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

    return (
        <div className={style.contentSection}>
            <div className={style.sectionHeader}>
                <span className={style.sectionTitle}>Documento</span>
                <span className={style.sectionTitle}>Importe</span>
            </div>
            {documents.map((doc) => (
                <DocumentItem key={doc.id} document={doc} />
            ))}
        </div>
    );
};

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
const ContactsSection = () => {
    const contacts = [
        { name: 'Nombre Contacto', transactions: 0, total: 0, amount: '0,00€ ~ 0,00€ (0%)' },
        { name: 'Nombre Contacto', transactions: 0, total: 0, amount: '0,00€ ~ 0,00€ (0%)' }
    ];

    return (
        <div className={style.contentSection}>
            <div className={style.sectionHeader}>
                <span className={style.sectionTitle}>Contacto</span>
                <span className={style.sectionTitle}>Importe</span>
            </div>
            {contacts.map((contact, index) => (
                <ContactItem key={index} contact={contact} />
            ))}
        </div>
    );
};

// Componente de Item de Contacto
const ContactItem = ({ contact }) => {
    return (
        <div className={style.contactItem}>
            <div className={style.contactAvatar}>
                <IconImage />
            </div>
            <div className={style.contactInfo}>
                <div className={style.contactName}>{contact.name}</div>
                <div className={style.contactStats}>
                    # Transacciones <b>{contact.transactions}</b> Total <b>{contact.total}</b> (Últimos 30 días)
                </div>
            </div>
            <div className={style.contactAmount}>{contact.amount}</div>
        </div>
    );
};

// Componente de Sección de Activos
const AssetsSection = () => {
    const assets = [
        { name: 'Servicio', icon: '⚙️', transactions: 0, total: 0, amount: '0,00€ ~ 0,00€ (0%)' },
        { name: 'Artículo', icon: '📦', transactions: 0, total: 0, amount: '0,00€ ~ 0,00€ (0%)' }
    ];

    return (
        <div className={style.contentSection}>
            <div className={style.sectionHeader}>
                <span className={style.sectionTitle}>Activos</span>
                <span className={style.sectionTitle}>Importe</span>
            </div>
            {assets.map((asset, index) => (
                <AssetItem key={index} asset={asset} />
            ))}
        </div>
    );
};

// Componente de Item de Activo
const AssetItem = ({ asset }) => {
    return (
        <div className={style.contactItem}>
            <div className={style.contactAvatar}>
                <IconImage />
            </div>
            <div className={style.contactInfo}>
                <div className={style.contactName}>{asset.name}</div>
                <div className={style.contactStats}>
                    # Transacciones {asset.transactions} Total {asset.total} (Últimos 30 días)
                </div>
            </div>
            <div className={style.contactAmount}>{asset.amount}</div>
        </div>
    );
};

const LeftPanel = () => {
    const [activeTab, setActiveTab] = useState('transactions');
    const [searchQuery, setSearchQuery] = useState('');

    const tabs = [{
        title: 'Ingresos y Gastos',
        value: 'income'
    }, {
        title: 'Transacciones',
        value: 'transactions'
    }, {
        title: 'Contactos',
        value: 'contacts'
    }, {
        title: 'Activos',
        value: 'assets'
    }];

    const getOrderedSections = () => {
        const sections = [
            { id: 'income', component: <IncomeSection /> },
            { id: 'transactions', component: <DocumentsSection /> },
            { id: 'contacts', component: <ContactsSection /> },
            { id: 'assets', component: <AssetsSection /> }
        ];

        // Encontrar el índice de la sección activa
        const activeIndex = sections.findIndex(section => section.id === activeTab);

        // Si no se encuentra la sección activa, usar la primera sección
        if (activeIndex === -1) {
            return sections.map(section => section.component);
        }

        // Reordenar las secciones
        const reorderedSections = [
            sections[activeIndex],
            ...sections.slice(0, activeIndex),
            ...sections.slice(activeIndex + 1)
        ];

        return reorderedSections.map(section => section.component);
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
        </div>
    );
};

export default LeftPanel;