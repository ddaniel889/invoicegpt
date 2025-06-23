import React, { useState, useEffect } from 'react';
import styles from './DonutTimer.module.css';

const DonutTimer = ({ 
  size = 120, // tamaño del donut en px
  strokeWidth = 8, // grosor del trazo
  color = '#16c098', // color del progreso
  backgroundColor = '#f0f0f0', // color de fondo
  showSeconds = true, // mostrar contador de segundos
  autoStart = true, // iniciar automáticamente
  isPaused = false, // si está pausado
  endTime = 45 // tiempo final en segundos
}) => {
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isActive, setIsActive] = useState(autoStart);
  const [isLoading, setIsLoading] = useState(false);
  const [previousEndTime, setPreviousEndTime] = useState(endTime);

  // Calcular el radio y circunferencia del donut
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  // Para un contador que se ajusta dinámicamente
  const progress = (timeElapsed / endTime) * circumference;
  const strokeDashoffset = circumference - progress;

  // Determinar si hemos llegado al final
  const isCompleted = timeElapsed >= endTime;

  // Efecto para manejar cambios en endTime - ajustar timeElapsed proporcionalmente
  useEffect(() => {
    if (endTime !== previousEndTime) {
      // Si el nuevo endTime es menor, ajustar timeElapsed proporcionalmente
      if (endTime < previousEndTime && previousEndTime > 0) {
        const ratio = endTime / previousEndTime;
        setTimeElapsed(prev => Math.min(prev * ratio, endTime));
      }
      // Si el nuevo endTime es mayor, mantener el timeElapsed actual
      else if (endTime > previousEndTime) {
        setTimeElapsed(prev => Math.min(prev, endTime));
      }
      setPreviousEndTime(endTime);
    }
  }, [endTime, previousEndTime]);

  useEffect(() => {
    let interval = null;

    if (isActive && !isPaused) {
      setIsLoading(true);
      interval = setInterval(() => {
        setTimeElapsed(timeElapsed => {
          const newTime = timeElapsed + 0.1; // Incrementar en 0.1 segundos
          // Si llegamos al tiempo final, mantener el valor final
          if (newTime >= endTime) {
            return endTime + 0.2;
          }
          return newTime;
        });
      }, 100); // Actualizar cada 100ms para mostrar decimales
    } else {
      setIsLoading(false);
    }

    return () => clearInterval(interval);
  }, [isActive, isPaused, endTime]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div 
    className={`${styles.donutContainer} ${isCompleted ? styles.endTime : ''}`} 
    style={{ width: size, height: size }}>
      <svg
        className={styles.donutSvg}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        {/* Fondo del donut */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="none"
          className={styles.backgroundCircle}
        />
        
        {/* Progreso del donut */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className={`${styles.progressCircle} ${isLoading ? styles.loading : ''}`}
          style={{
            transition: 'stroke-dashoffset 0.3s ease-in-out'
          }}
        />
      </svg>

      {/* Contador de segundos */}
      {showSeconds && (
        <div className={styles.timerText}>
          <span className={styles.seconds}>{timeElapsed.toFixed(1)}</span>
          <span className={styles.unit}>s</span>
        </div>
      )}
    </div>
  );
};

export default DonutTimer;