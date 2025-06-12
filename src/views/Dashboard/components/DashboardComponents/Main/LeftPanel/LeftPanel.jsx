import { useState } from "react";
import style from "./LeftPanel.module.css";
import ActionButtons from "../ActionButtons/ActionButtons";
import { Search } from "lucide-react";
import { CiMenuKebab } from "react-icons/ci";

// Componente de Pestañas de Navegación
const NavigationTabs = ({ tabs, activeTab, onTabChange }) => {
    return (
        <div className={style.navTabs}>
            {tabs.map((tab) => (
                <button
                    key={tab}
                    className={`${style.navTab} ${activeTab === tab ? style.active : ''}`}
                    onClick={() => onTabChange(tab)}
                >
                    {tab}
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
                <Search color="#10A37F" size={20} />
                <input
                    type="text"
                    className={style.searchInput}
                    placeholder="Buscar por nombre, número fiscal, número de factura o referencia"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
                <span className={style.searchIcon}>⌘ K</span>
            </div>
        </div>
    );
};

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
const DocumentItem = ({ document }) => {
    return (
        <div className={style.documentItem}>
            <button>
                <CiMenuKebab />
            </button>
            <input type="checkbox" className={style.checkbox} />
            <div className={style.documentIcon}>📄</div>
            <div className={style.documentInfo}>
                <div>
                    <span className={style.documentId}>{document.id}</span>
                    <span className={`${style.statusBadge} status-${document.statusColor}`}>
                        {document.status}
                    </span>
                    <span style={{ color: '#cbd5e1', fontSize: '12px' }}>○○○○○○○○</span>
                </div>
            </div>
            <div className={style.documentMeta}>
                <span className={style.pendingDot}>● {document.pendingStatus}</span>
                <span className={document.isOverdue ? style.overdueText : ''}>
                    {document.isOverdue ? 'Vencida' : 'Vencimiento'} {document.dueDate} {document.amount}
                </span>
                <br />
                {document.type} {document.category} {document.time}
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
            <div className={style.contactAvatar}>👤</div>
            <div className={style.contactInfo}>
                <div className={style.contactName}>{contact.name}</div>
                <div className={style.contactStats}>
                    # Transacciones {contact.transactions} Total {contact.total} (Últimos 30 días)
                </div>
            </div>
            <div className="contactAmount">{contact.amount}</div>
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
            <div className={style.contactAvatar}>{asset.icon}</div>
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
    const [activeTab, setActiveTab] = useState('Transacciones');
    const [searchQuery, setSearchQuery] = useState('');

    const tabs = ['Ingresos y Gastos', 'Transacciones', 'Contactos', 'Activos', 'Equipo'];

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
        }}>
            <div className={style.leftPanel}>
                <NavigationTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
                <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

                {activeTab === 'Ingresos y Gastos' && <DocumentsSection />}
                {activeTab === 'Transacciones' && <DocumentsSection />}
                {activeTab === 'Contactos' && <ContactsSection />}
                {activeTab === 'Activos' && <AssetsSection />}
                {activeTab === 'Equipo' && <div style={{ padding: '20px', color: '#64748b' }}>Contenido del equipo aquí...</div>}

            </div>
            <ActionButtons />
        </div>
    );
};

export default LeftPanel;