
import styles from './StatsHeader.module.css';

import { ReactComponent as IconArrowUp } from '../assets/icon-arrow-up.svg';
import { ReactComponent as IconArrowDown } from '../assets/icon-arrow-down.svg';
import { ReactComponent as IconInfo } from '../assets/icon-info.svg';

const StatCard = ({ id, title, value, subtitle, color, border, container }) => {
    return (

        <div className={`${styles.statCard} ${color} ${border && styles.border} ${container && styles.container}`}>
            <h3>{title}</h3>
            <div className={`${styles.statValue} ${border && styles.border}`}>
                {id === 'total-facturado' && <IconArrowUp />}
                {id === 'total-gastos' && <IconArrowDown />}
                {id === 'balance-total' && <IconInfo />}
                {value}
            </div>
            {subtitle && <div className={styles.statSubtitle}>
                {subtitle.value && <span className={styles.statSubtitleValue}>{subtitle.value}</span>}
                {subtitle.text && <span className={styles.statSubtitleText}>{subtitle.text}</span>}
            </div>}
        </div>
    );
};


const StatsHeader = ({ statistics }) => {
    console.log("statistics 11235", statistics);
    const stats = [
        {
            id: 'storage',
            title: 'Almacenamiento',
            value: statistics.find(stat => stat.key === 's3_usage_gb')?.total + 'GB' || '0,00GB',
            subtitle: { value: '100GB', text: 'libres' },
            color: 'default',
            border: true,
            container: false
        },
        {
            id: 'total-facturado',
            title: 'Total Facturado',
            value: statistics.find(stat => stat.key === 'sales')?.total || '0,00€',
            subtitle: { value: '0,0€', text: 'cobrado' },
            color: 'green',
            border: true,
            container: false
        },
        {
            id: 'total-gastos',
            title: 'Total Gastos',
            value: statistics.find(stat => stat.key === 'bills')?.total || '0,00€',
            subtitle: '.',
            color: 'default',
            border: true,
            container: false
        },
        {
            id: 'balance-total',
            title: 'Balance total',
            value: statistics.find(stat => stat.key === 'benefits')?.total || '0,00€',
            subtitle: '',
            color: 'green-bg',
            border: false,
            container: true
        },
        {
            id: 'estimacion-iva',
            title: 'Estimación IVA a liquidar',
            value: statistics.find(stat => stat.key === 'benefits')?.total || '0,00€',
            subtitle: '',
            color: 'default',
            border: false,
            container: true
        },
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