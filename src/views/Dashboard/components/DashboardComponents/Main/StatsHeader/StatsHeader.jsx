// Componente de Estadísticas del Header

import styles from './StatsHeader.module.css';

const StatsHeader = () => {
    const stats = [
        { title: 'Almacenamiento', value: '0,00GB', subtitle: '100GB libres', color: 'default' },
        { title: 'Total Facturado', value: '↗ 0,00€', subtitle: '0,00 € Cobrado', color: 'green' },
        { title: 'Total Gastos', value: '↙ 0,00€', subtitle: '', color: 'default' },
        { title: 'Balance total', value: '⊕ 0,00€', subtitle: '', color: 'green-bg' },
        { title: 'Estimación IVA a liquidar', value: '0,00€', subtitle: '', color: 'default' }
    ];

    return (
        <div className={styles.statsHeader}>
            {stats.map((stat, index) => (
                <StatCard key={index} {...stat} />
            ))}
        </div>
    );
};

// Componente de Tarjeta de Estadística
const StatCard = ({ title, value, subtitle, color }) => {
    return (

        <div className={`${styles.statCard} ${color}`}>
            <h3>{title}</h3>
            <div className={styles.statValue}>{value}</div>
            {subtitle && <div className={styles.statSubtitle}>{subtitle}</div>}
        </div>
    );
};

export default StatsHeader;