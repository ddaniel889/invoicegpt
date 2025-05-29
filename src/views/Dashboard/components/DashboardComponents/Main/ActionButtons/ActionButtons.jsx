import styles from './ActionButtons.module.css';

const ActionButtons = () => {
    const actions = [
        { label: '🧾 Nueva Factura', primary: true },
        { label: '👤 Nuevo Contacto', primary: false },
        { label: '📎 Subir Documento', primary: false },
        { label: '⚡ Automatiza', primary: false }
    ];

    return (
        <div className={styles.actionButtons}>
            {actions.map((action, index) => (
                <button
                    key={index}
                    className={`${styles.actionBtn} ${action.primary ? styles.primary : ''}`}
                >
                    {action.label}
                </button>
            ))}
        </div>
    );
};

export default ActionButtons;