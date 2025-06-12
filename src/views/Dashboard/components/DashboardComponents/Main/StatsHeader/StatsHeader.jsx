// Componente de Estadísticas del Header

import styles from './StatsHeader.module.css';

// Componente de Tarjeta de Estadística
const StatCard = ({ title, value, subtitle, color, border, rounded }) => {
    return (

        <div className={`${styles.statCard} ${color} ${rounded && styles.rounded}`}>
            <h3>{title}</h3>
            <div className={`${styles.statValue} ${border && styles.border}`}>{value}</div>
            <div className={styles.statSubtitle}>{subtitle}</div>
        </div>
    );
};

// Componente de Header de Estadísticas
const StatsHeader = () => {
    const stats = [
        { title: 'Almacenamiento', value: '0,00GB', subtitle: '100GB libres', color: 'default', border: true , rounded: false },
        { title: 'Total Facturado', value: '↗ 0,00€', subtitle: '0,00 € Cobrado', color: 'green', border: true, rounded: false },
        { title: 'Total Gastos', value: '↙ 0,00€', subtitle: '.', color: 'default', border: true, rounded: false },
        { title: 'Balance total', value: '⊕ 0,00€', subtitle: '', color: 'green-bg', border: false, rounded: true },
        { title: 'Estimación IVA a liquidar', value: '0,00€', subtitle: '', color: 'default', border: false, rounded: true },
    ];

    return (
        <div className={styles.statsHeader}>
            {stats.map((stat, index) => (
                <StatCard key={index} {...stat} />
            ))}
        </div>
    );
};


export default StatsHeader;