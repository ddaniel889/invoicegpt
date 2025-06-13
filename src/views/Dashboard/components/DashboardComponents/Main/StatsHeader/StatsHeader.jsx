// Componente de Estadísticas del Header

import styles from './StatsHeader.module.css';

import { ReactComponent as IconArrowUp } from '../assets/icon-arrow-up.svg';
import { ReactComponent as IconArrowDown } from '../assets/icon-arrow-down.svg';
import { ReactComponent as IconInfo } from '../assets/icon-info.svg';

// Componente de Tarjeta de Estadística
    const StatCard = ({ id, title, value, subtitle, color, border }) => {
        return (

        <div className={`${styles.statCard} ${color} ${border && styles.border} ${container && styles.container}`}>
            <h3>{title}</h3>
            <div className={`${styles.statValue} ${border && styles.border}`}>
                {id === 'total-facturado' && <IconArrowUp />}
                {id === 'total-gastos' && <IconArrowDown />}
                {id === 'balance-total' && <IconInfo />}
                {value}
            </div>
            <div className={styles.statSubtitle}>{subtitle}</div>
        </div>
    );
};

// Componente de Header de Estadísticas
const StatsHeader = () => {
    const stats = [
        { id: 'storage', title: 'Almacenamiento', value: '0,00GB', subtitle: '100GB libres', color: 'default', border: true, container: false },
        { id: 'total-facturado', title: 'Total Facturado', value: '0,00€', subtitle: '0,00 € Cobrado', color: 'green', border: true, container: false },
        { id: 'total-gastos', title: 'Total Gastos', value: '0,00€', subtitle: '.', color: 'default', border: true, container: false },
        { id: 'balance-total', title: 'Balance total', value: '0,00€', subtitle: '', color: 'green-bg', border: false, container: true },
        { id: 'estimacion-iva', title: 'Estimación IVA a liquidar', value: '0,00€', subtitle: '', color: 'default', border: false, container: true },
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