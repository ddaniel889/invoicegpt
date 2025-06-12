import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import styles from './RightPanel.module.css';
import { Pause, Play, StopCircle } from 'lucide-react';
import { BsChatDots } from "react-icons/bs";

// Componente de Gráfico
const ChartCard = () => {
    const [showIncome, setShowIncome] = useState(true);

    const incomeData = [60, 80, 40, 90, 70, 85, 55, 75, 95, 65, 85];
    const expenseData = [50, 70, 30, 80, 60, 75, 45, 65, 85, 55, 75];
    const labels = ['May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic', 'Ene', 'Feb', 'Mar'];

    return (
        <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
                <div>
                    <h3 className={styles.chartTitle}>Tu Evolución</h3>
                    <div className={styles.chartSubtitle}>
                        <button
                            className={showIncome ? styles.active : ''}
                            onClick={() => setShowIncome(true)}
                        >
                            Ingresos
                        </button>
                        /
                        <button
                            className={!showIncome ? styles.active : ''}
                            onClick={() => setShowIncome(false)}
                        >
                            Gastos
                        </button>
                    </div>
                </div>
                <div className={styles.chartControls}>
                    🗓 Año completo ▼ 2025 ▼
                </div>
            </div>
            <div className={styles.chartValue}>0,00€</div>
            <BarChart data={showIncome ? incomeData : expenseData} labels={labels} />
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
            <div>
                <BsChatDots color="#676767" size={32} />
                <div className={styles.chatDescription}>
                    Más Datos y Analíticas en el Chat
                </div>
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
                className={`${styles.mediaBtn} ${styles.play}`}
                onClick={() => setIsPlaying(!isPlaying)}
                title="Play"
            >
                <Play color="white" size={24} />
            </button>
            <button
                className={`${styles.mediaBtn} ${styles.pause}`}
                title="Pause">
                <Pause color="white" size={24} />
            </button>
            <button
                className={`${styles.mediaBtn} ${styles.stop}`}
                title="Stop">
                <StopCircle color="white" size={24} />
            </button>
            <span className={styles.timeDisplay}>{currentTime}</span>
        </div>
    );
};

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

export default RightPanel;
