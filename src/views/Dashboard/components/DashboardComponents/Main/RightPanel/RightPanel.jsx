import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import styles from './RightPanel.module.css';
// import { Pause, Play, StopCircle } from 'lucide-react';
// import { BsChatDots } from "react-icons/bs";

import { ReactComponent as IconOpenAi } from '../assets/icon-openai.svg';
import { ReactComponent as IconChat } from '../assets/icon-chat.svg';
import { ReactComponent as IconPlay } from '../assets/icon-play.svg';
import { ReactComponent as IconPause } from '../assets/icon-pause.svg';
import { ReactComponent as IconStop } from '../assets/icon-stop.svg';
// import { ReactComponent as IconPlus } from '../assets/icon-plus.svg';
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
                <button className={styles.newPanelBtn}>
                    {/* <IconPlus /> */}+
                     Nuevo panel
                </button>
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
                {/* <BsChatDots color="#676767" size={32} /> */}
                <IconChat />
                <div className={styles.chatDescription}>
                    Más Datos y Analíticas en el Chat
                </div>
            </div>
            <button className={styles.chatButton} onClick={() => {
                navigate("/admin/chat")
            }}>
                <IconOpenAi />
                <span>Habla con FacturaGPT</span>
            </button>
        </div>
    );
};

// Componente de Controles Multimedia
const MediaControls = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);
    const [intervalId, setIntervalId] = useState(null);
    const [isStopped, setIsStopped] = useState(false);

    // Format time from seconds to HH:MM:SS
    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        
        if (hours > 0) {
            return `${hours}h${minutes.toString().padStart(2, '0')}m`;
        } else if (minutes > 0) {
            return `${minutes}m${secs.toString().padStart(2, '0')}s`;
        } else {
            return `${secs}s`;
        }
    };

    const calculateElapsedTime = () => {
        const startTime = localStorage.getItem('startTime');
        const baseTime = parseInt(localStorage.getItem('baseTime') || '0');
        
        if (!startTime) return baseTime;
        
        const now = Date.now();
        const currentSessionTime = Math.floor((now - parseInt(startTime)) / 1000);
        return baseTime + currentSessionTime;
    };

    const handlePlay = () => {
        if (isStopped) {
            setIsStopped(false);
            localStorage.setItem('isStopped', 'false');
            setElapsedTime(0);
            localStorage.setItem('mediaTimer', '0');
            localStorage.setItem('baseTime', '0');
        }
        
        if (!isPlaying) {
            const startTime = Date.now();
            localStorage.setItem('startTime', startTime.toString());
            
            const id = setInterval(() => {
                const currentElapsed = calculateElapsedTime();
                setElapsedTime(currentElapsed);
                localStorage.setItem('mediaTimer', currentElapsed.toString());
            }, 1000);
            setIntervalId(id);
        } else {
            clearInterval(intervalId);
            setIntervalId(null);
        }
        setIsPlaying(!isPlaying);
    };

    const handlePause = () => {
        if (isStopped || !isPlaying) return;
        
        clearInterval(intervalId);
        setIntervalId(null);
        setIsPlaying(false);
        
        // Guardar el tiempo actual como base para la próxima sesión
        const currentElapsed = calculateElapsedTime();
        localStorage.setItem('baseTime', currentElapsed.toString());
        localStorage.removeItem('startTime');
    };

    const handleStop = () => {
        if (isStopped) return;
        
        clearInterval(intervalId);
        setIntervalId(null);
        setIsPlaying(false);
        setIsStopped(true);
        localStorage.setItem('isStopped', 'true');
        localStorage.removeItem('startTime');
        localStorage.removeItem('baseTime');
        alert(`Tiempo total: ${formatTime(elapsedTime)}`);
        setElapsedTime(0);
        localStorage.setItem('mediaTimer', '0');
    };

    // Load saved time and state from localStorage on component mount
    useEffect(() => {
        const savedStoppedState = localStorage.getItem('isStopped');
        const startTime = localStorage.getItem('startTime');
        const baseTime = parseInt(localStorage.getItem('baseTime') || '0');
        
        if (savedStoppedState === 'true') {
            setIsStopped(true);
            setIsPlaying(false);
            setElapsedTime(0);
        } else if (!startTime && baseTime > 0) {
            // Si está pausado, mostrar el tiempo base
            setElapsedTime(baseTime);
            setIsPlaying(false);
        } else if (startTime) {
            // Si hay un tiempo de inicio guardado, calcular el tiempo transcurrido
            const currentElapsed = calculateElapsedTime();
            setElapsedTime(currentElapsed);
            // Iniciar el contador automáticamente
            const id = setInterval(() => {
                const newElapsed = calculateElapsedTime();
                setElapsedTime(newElapsed);
                localStorage.setItem('mediaTimer', newElapsed.toString());
            }, 1000);
            setIntervalId(id);
            setIsPlaying(true);
        }
    }, []);

    return (
        <div className={styles.mediaControls}>
            <div className={`${styles.timerDisplay} ${isPlaying ? styles.playing : styles.paused}`}>
                <span className={styles.timeHour}>{formatTime(elapsedTime)}</span>
            </div>
            <button
                className={`${styles.mediaBtn} ${styles.play}`}
                onClick={handlePlay}
                title="Play"
                style={{ opacity: isStopped ? 0.5 : 1 }}
            >
                <IconPlay />
            </button>
            <button
                className={`${styles.mediaBtn} ${styles.pause}`}
                onClick={handlePause}
                title="Pause"
                style={{ opacity: (!isPlaying || isStopped) ? 0.5 : 1 }}
            >
                <IconPause />
            </button>
            <button
                className={`${styles.mediaBtn} ${styles.stop}`}
                onClick={handleStop}
                title="Stop"
                style={{ opacity: isStopped ? 0.5 : 1 }}
            >
                <IconStop />
            </button>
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
