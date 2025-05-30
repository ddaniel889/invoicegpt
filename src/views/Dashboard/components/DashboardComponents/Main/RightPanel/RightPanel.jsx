import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import styles from './RightPanel.module.css';

const RightPanel = () => {
    return (
        <div className={styles.rightPanel}>
            <ChartCard />
            <PanelsSection />
            <ChatPanel />
            <MediaControls />
        </div>
    );
};

// Componente de Gráfico
const ChartCard = () => {
    const chartData = [60, 80, 40, 90, 70, 85, 55, 75, 95, 65, 85];
    const labels = ['May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic', 'Ene', 'Feb', 'Mar'];

    return (
        <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
                <div>
                    <h3 className={styles.chartTitle}>Tu Evolución</h3>
                    <div className={styles.chartSubtitle}>Ingresos/Gastos</div>
                </div>
                <div className={styles.chartControls}>
                    🗓 Año completo ▼ 2025 ▼
                </div>
            </div>
            <div className={styles.chartValue}>0,00€</div>
            <BarChart data={chartData} labels={labels} />
        </div>
    );
};


// Componente de Gráfico de Barras
const BarChart = ({ data, labels }) => {
    return (
        <>
            <div className={styles.barChart}>
                {data.map((value, index) => (
                    <div
                        key={index}
                        className={styles.bar}
                        style={{ height: `${value}%` }}
                    />
                ))}
            </div>
            <div className={styles.chartLabels}>
                {labels.map((label, index) => (
                    <span key={index}>{label}</span>
                ))}
            </div>
        </>
    );
};


// Componente de Sección de Paneles
const PanelsSection = () => {
    return (
        <div className={styles.chartCard}>
            <div className={styles.sectionHeader}>
                <h3 className={styles.chartTitle}>Tus Paneles</h3>
                <button className={styles.newPanelBtn}>+ Nuevo panel</button>
            </div>
        </div>
    );
};

// Componente de Panel de Chat
const ChatPanel = () => {
    const navigate = useNavigate();
      
    return (
        <div className={styles.chatPanel}>
            <div className={styles.chatIcon}>💬</div>
            <div className={styles.chatDescription}>
                Más Datos y Analíticas en el Chat
            </div>
            <button className={styles.chatButton} onClick={() => {
                navigate("/admin/chat")
            }}>
                🤖 Habla con FacturaGPT
            </button>
        </div>
    );
};

// Componente de Controles Multimedia
const MediaControls = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState('02:02:02');

    return (
        <div className={styles.mediaControls}>
            <button
                className={styles.mediaBtn}
                onClick={() => setIsPlaying(!isPlaying)}
                title="Play"
            >
                ▶
            </button>
            <button className={styles.mediaBtn} title="Pause">⏸</button>
            <button className={styles.mediaBtn} title="Stop">⏹</button>
            <span className={styles.timeDisplay}>{currentTime}</span>
        </div>
    );
};

export default RightPanel;