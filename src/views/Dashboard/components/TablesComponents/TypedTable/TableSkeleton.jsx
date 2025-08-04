import React, { useState, useEffect } from 'react';
// import './TableSkeleton.module.css';
import './TableSkeleton.css';

import fn from './fn';

const TableSkeleton = ({
  skeletonConfig,
  onCellClick,
  onFormulaApply,
  isAnimating = true
}) => {
  const [animationPhase, setAnimationPhase] = useState(0);
  const [selectedCell, setSelectedCell] = useState(null);
  const [formulaMode, setFormulaMode] = useState(false);
  const [hoveredCell, setHoveredCell] = useState(null);
  const [loadingState, setLoadingState] = useState('loading');
  const [selectedOperation, setSelectedOperation] = useState('sum'); // 'sum', 'subtract', 'average', 'multiply'
  const [showOperationPopup, setShowOperationPopup] = useState(false);

  // Nuevos estados para columnas dinámicas
  const [columnMapping, setColumnMapping] = useState({
    sourceA: 'A', // Primera columna de origen
    sourceB: 'B', // Segunda columna de origen
    target: 'C'   // Columna de destino
  });
  const [showColumnInputs, setShowColumnInputs] = useState(false);

  // Función para convertir letra de columna a índice
  const columnLetterToIndex = (letter) => {
    return letter.toUpperCase().charCodeAt(0) - 65; // A=0, B=1, C=2, etc.
  };

  // Función para convertir índice a letra de columna
  const indexToColumnLetter = (index) => {
    return String.fromCharCode(65 + index); // 0=A, 1=B, 2=C, etc.
  };

  // Función para validar si una letra de columna es válida
  const isValidColumnLetter = (letter) => {
    const index = columnLetterToIndex(letter);
    return index >= 0 && index < 6; // Asumiendo 6 columnas máximo
  };

  // Función para obtener los índices de las columnas actuales
  const getCurrentColumnIndices = () => {
    return {
      sourceA: columnLetterToIndex(columnMapping.sourceA),
      sourceB: columnLetterToIndex(columnMapping.sourceB),
      target: columnLetterToIndex(columnMapping.target)
    };
  };

  // Función para actualizar el mapeo de columnas
  const updateColumnMapping = (field, value) => {
    // Permitir escribir cualquier cosa, pero solo aceptar letras válidas
    const upperValue = value.toUpperCase();
    if (upperValue === '' || /^[A-F]$/.test(upperValue)) {
      setColumnMapping(prev => ({
        ...prev,
        [field]: upperValue
      }));
    }
  };

  // Función para obtener el símbolo de la operación
  const getOperationSymbol = () => {
    switch (selectedOperation) {
      case 'sum': return '+';
      case 'subtract': return '-';
      case 'multiply': return '×';
      case 'average': return 'avg';
      case 'percentage': return '%';
      case 'difference': return '|diff|';
      case 'min': return 'min';
      case 'max': return 'max';
      case 'median': return 'med';
      case 'mode': return 'mode';
      case 'stddev': return 'σ';
      case 'variance': return 'σ²';
      case 'concat': return '&';
      case 'matching': return '=';
      default: return '+';
    }
  };

  // Configuración por defecto si no se proporciona
  const config = skeletonConfig || {
    rows: 8,
    columns: 6,
    headers: ['Tabla 1', 'Tabla 2', 'Operación', 'Resultado', 'Skeleton 2', 'Skeleton 3'],
    formulas: {
      '0,3': { type: 'sum', source: ['0,0', '0,1'], color: '#ff6b6b', description: 'Suma Tabla 1 + Tabla 2' },
      '1,3': { type: 'sum', source: ['1,0', '1,1'], color: '#ff6b6b', description: 'Suma Tabla 1 + Tabla 2' },
      '2,3': { type: 'sum', source: ['2,0', '2,1'], color: '#ff6b6b', description: 'Suma Tabla 1 + Tabla 2' },
      '3,3': { type: 'sum', source: ['3,0', '3,1'], color: '#ff6b6b', description: 'Suma Tabla 1 + Tabla 2' },
      '4,3': { type: 'sum', source: ['4,0', '4,1'], color: '#ff6b6b', description: 'Suma Tabla 1 + Tabla 2' },
      '5,3': { type: 'sum', source: ['5,0', '5,1'], color: '#ff6b6b', description: 'Suma Tabla 1 + Tabla 2' },
      '6,3': { type: 'sum', source: ['6,0', '6,1'], color: '#ff6b6b', description: 'Suma Tabla 1 + Tabla 2' },
      '7,3': { type: 'sum', source: ['7,0', '7,1'], color: '#ff6b6b', description: 'Suma Tabla 1 + Tabla 2' },
      '7,4': { type: 'average', source: ['0,3', '1,3', '2,3', '3,3', '4,3', '5,3', '6,3', '7,3'], color: '#4ecdc4', description: 'Promedio de Resultados' }
    },
    connections: [
      { from: '0,0', to: '0,3', type: 'sum' },
      { from: '0,1', to: '0,3', type: 'sum' },
      { from: '1,0', to: '1,3', type: 'sum' },
      { from: '1,1', to: '1,3', type: 'sum' },
      { from: '2,0', to: '2,3', type: 'sum' },
      { from: '2,1', to: '2,3', type: 'sum' },
      { from: '3,0', to: '3,3', type: 'sum' },
      { from: '3,1', to: '3,3', type: 'sum' },
      { from: '4,0', to: '4,3', type: 'sum' },
      { from: '4,1', to: '4,3', type: 'sum' },
      { from: '5,0', to: '5,3', type: 'sum' },
      { from: '5,1', to: '5,3', type: 'sum' },
      { from: '6,0', to: '6,3', type: 'sum' },
      { from: '6,1', to: '6,3', type: 'sum' },
      { from: '7,0', to: '7,3', type: 'sum' },
      { from: '7,1', to: '7,3', type: 'sum' },
      { from: '0,3', to: '7,4', type: 'average' },
      { from: '1,3', to: '7,4', type: 'average' },
      { from: '2,3', to: '7,4', type: 'average' },
      { from: '3,3', to: '7,4', type: 'average' },
      { from: '4,3', to: '7,4', type: 'average' },
      { from: '5,3', to: '7,4', type: 'average' },
      { from: '6,3', to: '7,4', type: 'average' },
      { from: '7,3', to: '7,4', type: 'average' }
    ]
  };

  // Efecto de animación del gradiente
  useEffect(() => {
    if (!isAnimating) return;

    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 360);
    }, 50);

    return () => clearInterval(interval);
  }, [isAnimating]);

  // Efecto de simulación de carga
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingState('loaded');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleCellClick = (rowIndex, colIndex) => {
    const cellKey = `${rowIndex},${colIndex}`;
    setSelectedCell(cellKey);

    if (onCellClick) {
      onCellClick(rowIndex, colIndex, cellKey);
    }
  };

  const handleFormulaClick = (formula) => {
    setFormulaMode(true);
    if (onFormulaApply) {
      onFormulaApply(formula);
    }
  };

  const getCellStyle = (rowIndex, colIndex) => {
    const cellKey = `${rowIndex},${colIndex}`;
    const formula = config.formulas[cellKey];
    const isSelected = selectedCell === cellKey;
    const isHovered = hoveredCell === cellKey;

    let baseStyle = {
      position: 'relative',
      // borderBottom: '1px solid #e0e0e0',
      width: '100%',
      minWidth: '100px',
      padding: '0px 12px',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      height: '34px',
      minHeight: '34px',
      display: 'flex !important',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'white',
      overflow: 'hidden'
    };

    // Obtener índices de columnas actuales para estilos dinámicos
    const columnIndices = getCurrentColumnIndices();

    // Estilos específicos por columna (tabla)
    if (colIndex === 0) {
      // Primera columna de origen - Azul
      baseStyle = {
        ...baseStyle,
        background: loadingState === 'loading'
          ? `linear-gradient(90deg, #e3f2fd 25%, #bbdefb 50%, #e3f2fd 75%)`
          : 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
        backgroundSize: loadingState === 'loading' ? '200% 100%' : '100% 100%',
        animation: loadingState === 'loading' ? 'skeletonShimmer 1.5s infinite' : 'none',
        borderLeft: '4px solid #2196f3',
        position: 'relative'
      };

      // Indicador de columna activa
      if (loadingState !== 'loading') {
        baseStyle = {
          ...baseStyle,
          '&::before': {
            content: `"${columnMapping.sourceA}"`,
            position: 'absolute',
            top: '2px',
            right: '4px',
            fontSize: '10px',
            fontWeight: 'bold',
            color: '#2196f3',
            background: 'white',
            padding: '1px 3px',
            borderRadius: '3px',
            border: '1px solid #2196f3'
          }
        };
      }
    } else if (colIndex === 1) {
      // Segunda columna de origen - Verde
      baseStyle = {
        ...baseStyle,
        background: loadingState === 'loading'
          ? `linear-gradient(90deg, #e8f5e8 25%, #c8e6c9 50%, #e8f5e8 75%)`
          : 'linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)',
        backgroundSize: loadingState === 'loading' ? '200% 100%' : '100% 100%',
        animation: loadingState === 'loading' ? 'skeletonShimmer 1.5s infinite' : 'none',
        borderLeft: '4px solid #4caf50',
        position: 'relative'
      };

      // Indicador de columna activa
      if (loadingState !== 'loading') {
        baseStyle = {
          ...baseStyle,
          '&::before': {
            content: `"${columnMapping.sourceB}"`,
            position: 'absolute',
            top: '2px',
            right: '4px',
            fontSize: '10px',
            fontWeight: 'bold',
            color: '#4caf50',
            background: 'white',
            padding: '1px 3px',
            borderRadius: '3px',
            border: '1px solid #4caf50'
          }
        };
      }
    } else if (colIndex === 2) {
      // Resultado - Color dinámico según operación
      const getResultColor = () => {
        switch (selectedOperation) {
          case 'sum': return { bg: '#ffe6e6', border: '#ff6b6b' };
          case 'subtract': return { bg: '#e0f2f1', border: '#4ecdc4' };
          case 'multiply': return { bg: '#e3f2fd', border: '#45b7d1' };
          case 'average': return { bg: '#e8f5e8', border: '#96ceb4' };
          case 'percentage': return { bg: '#fff3e0', border: '#feca57' };
          case 'difference': return { bg: '#fce4ec', border: '#ff9ff3' };
          case 'min': return { bg: '#f3e5f5', border: '#ab47bc' };
          case 'max': return { bg: '#e8eaf6', border: '#3f51b5' };
          case 'median': return { bg: '#e0f7fa', border: '#00acc1' };
          case 'mode': return { bg: '#f1f8e9', border: '#8bc34a' };
          case 'stddev': return { bg: '#fff8e1', border: '#ffc107' };
          case 'variance': return { bg: '#fce4ec', border: '#e91e63' };
          case 'concat': return { bg: '#e8f5e8', border: '#4caf50' };
          case 'matching': return { bg: '#e3f2fd', border: '#2196f3' };
          default: return { bg: '#fff3e0', border: '#10a37f' };
        }
      };
      const colors = getResultColor();
      baseStyle = {
        ...baseStyle,
        background: 'linear-gradient(45deg, #10a37f, #2ecda6, #7cdec6, #22c69e42)',
        // background: loadingState === 'loading' 
        //   ? `linear-gradient(90deg, ${colors.bg} 25%, ${colors.border} 50%, ${colors.bg} 75%)`
        //   : `linear-gradient(135deg, ${colors.bg} 0%, ${colors.border} 100%)`,
        backgroundSize: loadingState === 'loading' ? '200% 100%' : '100% 100%',
        animation: loadingState === 'loading' ? 'skeletonShimmer 1.5s infinite' : 'none',
        // borderColor: colors.border,
        boxShadow: `0 2px 8px ${colors.border}30`
      };
    } else if (colIndex === 3) {
      baseStyle = {
        ...baseStyle,
        // background: 'linear-gradient(45deg, #10a37f, #2ecda6, #7cdec6, #22c69e42)',
        background: 'red',
        backgroundSize: loadingState === 'loading' ? '200% 100%' : '100% 100%',
        animation: loadingState === 'loading' ? 'skeletonShimmer 1.5s infinite' : 'none',
      };
    } else {
      // Skeleton columns - Gris
      baseStyle = {
        ...baseStyle,
        background: loadingState === 'loading'
          ? `linear-gradient(92deg, rgb(232 232 232) 0%, rgb(255 255 255) 100%) 0% 0% / 100% 100%`
          : 'linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)',
        backgroundSize: loadingState === 'loading' ? '200% 100%' : '100% 100%',
        animation: loadingState === 'loading' ? 'skeletonShimmer 1.5s infinite' : 'none',
        // borderColor: '#dedede'
      };
    }

    if (formula) {
      baseStyle = {
        ...baseStyle,
        // background: `red`,
        // background: `linear-gradient(135deg, ${formula.color}15, ${formula.color}25, ${formula.color}15)`,
        // border: `2px solid ${formula.color}`,
        // fontWeight: '600',
        boxShadow: `0 4px 20px ${formula.color}30`
      };
    } else if (isSelected) {
      baseStyle = {
        ...baseStyle,
        // background: 'linear-gradient(135deg, #667eea, #764ba2)',
        color: 'white',
        transform: 'scale(1.02)',
        boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
        zIndex: 10
      };
    } else if (isHovered) {
      baseStyle = {
        ...baseStyle,
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
        zIndex: 5
      };
    }

    return baseStyle;
  };

  const renderConnectionLines = () => {
    if (!config.connections || config.connections.length === 0) return null;

    return (
      <svg
        style={{
          position: 'absolute',
          right: -205,
          width: '540px',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 10,
          // width: '100%',
          // top: -32,
          // overflow: 'visible'
        }}
      >
        <defs>
          {config.connections.map((connection, index) => (
            <linearGradient key={`gradient-${index}`} id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#667eea" stopOpacity="0.6">
                <animate
                  attributeName="stop-opacity"
                  values="0.6;1;0.6"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </stop>
              <stop offset="100%" stopColor="#764ba2" stopOpacity="0.6">
                <animate
                  attributeName="stop-opacity"
                  values="0.6;1;0.6"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </stop>
            </linearGradient>
          ))}
        </defs>
        {config.connections.map((connection, index) => {
          const [fromRow, fromCol] = connection.from.split(',').map(Number);
          const [toRow, toCol] = connection.to.split(',').map(Number);

          // Calculate cell dimensions
          const cellWidth = 100 / config.columns;
          const cellHeight = 100 / (config.rows + 1); // +1 for header row

          // Calculate center points of cells (add 1 to row for header offset)
          const fromX = (fromCol * cellWidth) + (cellWidth / 2);
          const fromY = ((fromRow + 1) * cellHeight) + (cellHeight / 2);
          const toX = (toCol * cellWidth) + (cellWidth / 2);
          const toY = ((toRow + 1) * cellHeight) + (cellHeight / 2);

          // Calculate midpoint for image placement
          const midX = (fromX + toX) / 2;
          const midY = (fromY + toY) / 2;

          // Calculate position for image at bottom right of connection
          const imageX = toX + (cellWidth / 2) - 2; // Esquina derecha de la celda destino
          const imageY = toY + (cellHeight / 2) - 2; // Esquina inferior de la celda destino

          // Para la celda de promedio (7,4), posicionar en esquina inferior derecha
          const isAverageCell = connection.to === '7,4';
          const finalImageX = isAverageCell ? toX + (cellWidth / 2) + 5 : imageX; // Más a la derecha
          const finalImageY = isAverageCell ? toY + (cellHeight / 2) + 5 : imageY; // Más abajo

          // Add some offset to make lines more visible
          const offset = 2;

          return (
            <g key={index}>
              {/* Main connection line */}
              <line
                x1={`${fromX}%`}
                y1={`${fromY}%`}
                x2={`${toX}%`}
                y2={`${toY}%`}
                stroke={`url(#gradient-${index})`}
                strokeWidth="4"
                strokeDasharray="10,6"
                opacity="0.9"
                filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="0;-16"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </line>

              {/* Connection points - BOLAS instead of arrows */}
              <circle
                cx={`${fromX}%`}
                cy={`${fromY}%`}
                r="6"
                fill="#667eea"
                opacity="0.9"
                filter="drop-shadow(0 1px 2px rgba(0,0,0,0.3))"
                className="connection-ball"
              >
                <animate
                  attributeName="r"
                  values="6;8;6"
                  dur="1.5s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.9;1;0.9"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* <image
                href="/logoGPTGmail.png"
                x={`${toX - 6}%`} 
                y={`${toY - 6}%`}
                width="12"
                height="12"
                opacity="0.9"
                filter="drop-shadow(0 1px 2px rgba(0,0,0,0.3))"
                className="connection-ball"
             /> */}
              {/* <animate
                  attributeName="width" 
                  values="12;16;12"
                  dur="1.5s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="height"
                  values="12;16;12" 
                  dur="1.5s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.9;1;0.9"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle> */}

              {/* IMAGEN solo para operaciones de promedio - en esquina inferior derecha */}
              {connection.type === 'average' && connection.to === '7,4' && (
                <g transform={`translate(${finalImageX}%, ${finalImageY}%)`} className="union-image">
                  {/* Círculo de fondo para la imagen */}
                  <image
                    href="/logoGPTGmail.png"
                    x={`${toX - 6}%`}
                    y={`${toY - 6}%`}
                    width="12"
                    height="12"
                    opacity="0.9"
                    filter="drop-shadow(0 1px 2px rgba(0,0,0,0.3))"
                    className="connection-ball"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="12"
                    fill="white"
                    stroke="#667eea"
                    strokeWidth="2"
                    opacity="0.95"
                    filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))"
                  />

                  {/* Ícono SVG de unión en lugar de imagen externa */}
                  {/* <g transform="scale(0.6)">
                    <path
                      d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM12 8C13.1 8 14 8.9 14 10C14 11.1 13.1 12 12 12C10.9 12 10 11.1 10 10C10 8.9 10.9 8 12 8ZM12 14C13.1 14 14 14.9 14 16C14 17.1 13.1 18 12 18C10.9 18 10 17.1 10 16C10 14.9 10.9 14 12 14Z"
                      fill="#667eea"
                      opacity="0.9"
                    />
                    <text
                      x="24"
                      y="12" 
                      fill="#667eea"
                      fontSize="8"
                      textAnchor="middle"
                    >
                      Promedio
                    </text>
                  </g> */}

                  {/* Animación de pulso para la imagen */}
                  <animate
                    attributeName="r"
                    values="12;14;12"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.95;1;0.95"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </g>
              )}

              {/* Línea discontinua adicional para conexiones de promedio */}
              {connection.type === 'average' && (
                <line
                  x1={`${fromX}%`}
                  y1={`${fromY}%`}
                  x2={`${toX}%`}
                  y2={`${toY}%`}
                  stroke="#667eea"
                  strokeWidth="2"
                  strokeDasharray="5,3"
                  opacity="0.6"
                  filter="drop-shadow(0 1px 2px rgba(0,0,0,0.2))"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="0;-8"
                    dur="1.5s"
                    repeatCount="indefinite"
                  />
                </line>
              )}
            </g>
          );
        })}
      </svg>
    );
  };



  // Función para obtener el nombre de la operación
  const getOperationName = () => {
    switch (selectedOperation) {
      case 'sum': return 'Suma';
      case 'subtract': return 'Resta';
      case 'multiply': return 'Multiplicación';
      case 'average': return 'Promedio';
      case 'percentage': return 'Porcentaje';
      case 'difference': return 'Diferencia';


      case 'min': return 'Mínimo';
      case 'max': return 'Máximo';
      case 'median': return 'Mediana';
      case 'mode': return 'Moda';
      case 'stddev': return 'Desviación estándar';
      case 'variance': return 'Varianza';
      case 'concat': return 'Concatenación';
      case 'matching': return 'Coincidencia de datos'; // Comparar valores comunes entre tablas

      default: return 'Suma';
    }
  };

  // Función para obtener la descripción detallada de la operación
  const getOperationDescription = () => {
    switch (selectedOperation) {
      case 'sum':
        return fn.sum
      case 'subtract':
        return fn.subtract
      case 'multiply':
        return fn.multiply
      case 'average':
        return fn.average
      case 'percentage':
        return fn.percentage
      case 'difference':
        return fn.difference
      case 'min':
        return fn.min
      case 'max':
        return fn.max
      case 'median':
        return fn.median
      case 'mode':
        return fn.mode
      case 'stddev':
        return fn.stddev
      case 'variance':
        return fn.variance
      case 'concat':
        return fn.concat
      case 'matching':
        return fn.matching
      default:
        return fn.sum
    }
  };

  // Datos simulados para mostrar en la tabla
  const getSimulatedData = (rowIndex, colIndex) => {
    // Datos para todas las columnas
    const allColumnData = [
      [150, 230, 180, 320, 190, 280, 210, 350], // Columna A - Productos
      [120, 200, 160, 280, 170, 250, 190, 310], // Columna B - Servicios
      [80, 150, 120, 200, 140, 180, 160, 220],  // Columna C - Gastos
      [200, 300, 250, 400, 280, 350, 320, 450], // Columna D - Ingresos
      [90, 180, 140, 250, 160, 220, 190, 280],  // Columna E - Costos
      [110, 220, 170, 290, 200, 270, 240, 330]  // Columna F - Utilidades
    ];

    // Obtener índices de columnas actuales
    const columnIndices = getCurrentColumnIndices();

    // Obtener datos de las columnas de origen
    const sourceAData = allColumnData[columnIndices.sourceA] || allColumnData[0];
    const sourceBData = allColumnData[columnIndices.sourceB] || allColumnData[1];

    // Calcular resultado según la operación seleccionada
    const calculateResult = (val1, val2, operation) => {
      switch (operation) {
        case 'sum':
          return val1 + val2;
        case 'subtract':
          return val1 - val2;
        case 'multiply':
          return val1 * val2;
        case 'average':
          return Math.round((val1 + val2) / 2);
        case 'percentage':
          return Math.round((val2 / val1) * 100);
        case 'difference':
          return Math.abs(val1 - val2);
        case 'min':
          return Math.min(val1, val2);
        case 'max':
          return Math.max(val1, val2);
        case 'median':
          return Math.round((val1 + val2) / 2);
        case 'mode':
          return val1 === val2 ? val1 : 'N/A';
        case 'stddev':
          const mean = (val1 + val2) / 2;
          return Math.round(Math.sqrt(((val1 - mean) ** 2 + (val2 - mean) ** 2) / 2));
        case 'variance':
          const avg = (val1 + val2) / 2;
          return Math.round(((val1 - avg) ** 2 + (val2 - avg) ** 2) / 2);
        case 'concat':
          return `${val1}-${val2}`;
        case 'matching':
          return val1 === val2 ? 1 : 0;
        default:
          return val1 + val2;
      }
    };

    // Calcular resultados usando las columnas dinámicas
    const newDataValues = sourceAData.map((val, idx) =>
      calculateResult(val, sourceBData[idx], selectedOperation)
    );

    // Obtener nombres de columnas para mostrar
    const getColumnName = (index) => {
      const names = ['Productos', 'Servicios', 'Gastos', 'Ingresos', 'Costos', 'Utilidades'];
      return names[index] || `Columna ${indexToColumnLetter(index)}`;
    };

    switch (colIndex) {
      case 0: // Primera columna de origen
        return loadingState === 'loading' ? null : (
          <div className="cell-data-container">
            <div className="cell-column-name">
              {getColumnName(columnIndices.sourceA)}
            </div>
            <div className="cell-value sourceA">${sourceAData[rowIndex]}</div>
          </div>
        );
      case 1: // Segunda columna de origen
        return loadingState === 'loading' ? null : (
          <div className="cell-data-container">
            <div className="cell-column-name">
              {getColumnName(columnIndices.sourceB)}
            </div>
            <div className="cell-value sourceB">${sourceBData[rowIndex]}</div>
          </div>
        );
      case 2: // Operación
        return loadingState === 'loading' ? null : (
          <div className="cell-data-container">
            <div className="cell-operation-formula">
              {columnMapping.sourceA} {getOperationSymbol()} {columnMapping.sourceB}
            </div>
            <div className="cell-operation-expression">
              {sourceAData[rowIndex]} {getOperationSymbol()} {sourceBData[rowIndex]}
            </div>
          </div>
        );
      case 3: // Resultado
        return loadingState === 'loading' ? null : (
          <div className="cell-data-container">
            <div className="cell-result-target">
              → {columnMapping.target}
            </div>
            <div className="cell-result-value">
              ${newDataValues[rowIndex].toLocaleString()}
            </div>
          </div>
        );
      default: // Skeleton columns
        return null;
    }
  };

  const renderSkeletonContent = (rowIndex, colIndex) => {
    if (loadingState === 'loading') {
      const skeletonCount = colIndex >= 3 ? Math.floor(Math.random() * 3) + 2 : 1; // Mínimo 2 skeleton en columnas 3+
      return (
        <div className="skeleton-content">
          {Array.from({ length: skeletonCount }, (_, i) => (
            <div
              key={i}
              className="skeleton-line"
              style={{
                width: `${Math.random() * 40 + 60}%`,
                height: `${Math.random() * 4 + 8}px`,
                marginBottom: i < skeletonCount - 1 ? '4px' : '0'
              }}
            ></div>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderCell = (rowIndex, colIndex) => {
    const cellKey = `${rowIndex},${colIndex}`;
    const formula = config.formulas[cellKey];
    const simulatedData = getSimulatedData(rowIndex, colIndex);
    const columnIndices = getCurrentColumnIndices();

    return (
      <td
        key={`${rowIndex}-${colIndex}`}
        style={getCellStyle(rowIndex, colIndex)}
        onClick={() => handleCellClick(rowIndex, colIndex)}
        onMouseEnter={() => setHoveredCell(cellKey)}
        onMouseLeave={() => setHoveredCell(null)}
        data-formula={formula ? "true" : "false"}
        className={`table-cell ${formula ? 'formula-cell' : 'data-cell'}`}
      >
        {/* Indicador de columna activa */}
        {loadingState !== 'loading' && (colIndex === 0 || colIndex === 1) && (
          <div className={`column-indicator ${colIndex === 0 ? 'sourceA' : 'sourceB'}`}>
            {colIndex === 0 ? columnMapping.sourceA : columnMapping.sourceB}
          </div>
        )}

        {loadingState === 'loading' ? (
          renderSkeletonContent(rowIndex, colIndex)
        ) : formula ? (
          <div className="formula-content">
            <div className="formula-value">
              {simulatedData}
            </div>
            {/* <div className="formula-type">
              {formula.type.toUpperCase()}
            </div> */}
            {/* <div className="formula-description">
              {formula.description}
            </div> */}
            {/* <button
              onClick={(e) => {
                e.stopPropagation();
                handleFormulaClick(formula);
              }}
              className="formula-button"
            >
              Aplicar
            </button> */}
          </div>
        ) : (
          <div className="cell-content">
            {simulatedData}
          </div>
        )}
      </td>
    );
  };

  return (
    <div className="table-skeleton-container">
      <div className="table-skeleton-header">
        {/* <h3>Operaciones entre Tablas - {getOperationName()}</h3> */}
        {/* <div className="header-content">
          
          <div className="operation-description">
            <p className="description-short">{getOperationDescription().short}</p>
            
            <button
              onClick={() => setShowOperationPopup(true)}
              style={{
                background: 'none',
                border: 'none',
                color: '#007bff',
                cursor: 'pointer',
                fontSize: '14px',
                textDecoration: 'underline',
                marginTop: '8px',
                padding: '0',
                fontFamily: 'inherit',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.color = '#0056b3'}
              onMouseLeave={(e) => e.target.style.color = '#007bff'}
            >
              Ver detalles completos
            </button>
          </div>
        </div> */}
        <div className="header-controls">
          {/* Botón para mostrar/ocultar controles de columnas */}
          <div style={{ marginBottom: '10px' }}>
            <button
              onClick={() => setShowColumnInputs(!showColumnInputs)}
              className={`column-config-btn ${showColumnInputs ? 'showing' : 'hidden'}`}
            >
              {showColumnInputs ? '✕ Ocultar' : '⚙️ Configurar Columnas'}
            </button>
          </div>

          {/* Controles de columnas dinámicas */}
          {showColumnInputs && (
            <div className="column-mapping-controls-container">
              <div className="column-mapping-controls">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <label className="column-mapping-label">
                    Columnas:
                  </label>
                  <div className="column-mapping-inputs">
                    <input
                      type="text"
                      value={columnMapping.sourceA}
                      onChange={(e) => updateColumnMapping('sourceA', e.target.value)}
                      className={`column-mapping-input sourceA ${!isValidColumnLetter(columnMapping.sourceA) ? 'invalid' : ''}`}
                      maxLength={1}
                      placeholder="A"
                    />
                    <span className="column-mapping-separator">:</span>
                    <input
                      type="text"
                      value={columnMapping.sourceB}
                      onChange={(e) => updateColumnMapping('sourceB', e.target.value)}
                      className={`column-mapping-input sourceB ${!isValidColumnLetter(columnMapping.sourceB) ? 'invalid' : ''}`}
                      maxLength={1}
                      placeholder="B"
                    />
                    <span className="column-mapping-target">
                      → {columnMapping.target}
                    </span>
                  </div>
                </div>

                <div className="column-mapping-examples">
                  <span className="column-mapping-examples-label">Ejemplos:</span>
                  <button
                    onClick={() => setColumnMapping({ sourceA: 'A', sourceB: 'B', target: 'C' })}
                    className="column-mapping-example-btn blue"
                  >
                    A:B
                  </button>
                  <button
                    onClick={() => setColumnMapping({ sourceA: 'D', sourceB: 'C', target: 'E' })}
                    className="column-mapping-example-btn green"
                  >
                    D:C
                  </button>
                  <button
                    onClick={() => setColumnMapping({ sourceA: 'A', sourceB: 'F', target: 'D' })}
                    className="column-mapping-example-btn orange"
                  >
                    A:F
                  </button>
                </div>
              </div>
              <div className="column-mapping-info">
                Columnas disponibles: A (Productos), B (Servicios), C (Gastos), D (Ingresos), E (Costos), F (Utilidades)
              </div>
            </div>
          )}

          <div className="operation-selector">
            <button
              onClick={() => setSelectedOperation('sum')}
              className={`operation-btn ${selectedOperation === 'sum' ? 'active' : ''} operation-sum`}
            >
              Suma
              <div
                onClick={() => setShowOperationPopup(true)}
              >
                i
              </div>
            </button>
            <button
              onClick={() => setSelectedOperation('subtract')}
              className={`operation-btn ${selectedOperation === 'subtract' ? 'active' : ''} operation-subtract`}
            >
              Resta
            </button>
            <button
              onClick={() => setSelectedOperation('multiply')}
              className={`operation-btn ${selectedOperation === 'multiply' ? 'active' : ''} operation-multiply`}
            >
              Multiplicación
            </button>
            <button
              onClick={() => setSelectedOperation('average')}
              className={`operation-btn ${selectedOperation === 'average' ? 'active' : ''} operation-average`}
            >
              Promedio
            </button>
            <button
              onClick={() => setSelectedOperation('percentage')}
              className={`operation-btn ${selectedOperation === 'percentage' ? 'active' : ''} operation-percentage`}
            >
              Porcentaje
            </button>
            <button
              onClick={() => setSelectedOperation('difference')}
              className={`operation-btn ${selectedOperation === 'difference' ? 'active' : ''} operation-difference`}
            >
              Diferencia
            </button>
            <button
              onClick={() => setSelectedOperation('min')}
              className={`operation-btn ${selectedOperation === 'min' ? 'active' : ''} operation-min`}
            >
              Mínimo
            </button>
            <button
              onClick={() => setSelectedOperation('max')}
              className={`operation-btn ${selectedOperation === 'max' ? 'active' : ''} operation-max`}
            >
              Máximo
            </button>
            <button
              onClick={() => setSelectedOperation('median')}
              className={`operation-btn ${selectedOperation === 'median' ? 'active' : ''} operation-median`}
            >
              Mediana
            </button>
            <button
              onClick={() => setSelectedOperation('mode')}
              className={`operation-btn ${selectedOperation === 'mode' ? 'active' : ''} operation-mode`}
            >
              Moda
            </button>
            <button
              onClick={() => setSelectedOperation('stddev')}
              className={`operation-btn ${selectedOperation === 'stddev' ? 'active' : ''} operation-stddev`}
            >
              Desviación estándar
            </button>
            <button
              onClick={() => setSelectedOperation('variance')}
              className={`operation-btn ${selectedOperation === 'variance' ? 'active' : ''} operation-variance`}
            >
              Varianza
            </button>
            <button
              onClick={() => setSelectedOperation('concat')}
              className={`operation-btn ${selectedOperation === 'concat' ? 'active' : ''} operation-concat`}
            >
              Concatenación
            </button>
            <button
              onClick={() => setSelectedOperation('matching')}
              className={`operation-btn ${selectedOperation === 'matching' ? 'active' : ''} operation-matching`}
            >
              Coincidencia de datos
            </button>
          </div>
          <div className="loading-indicator">
            {loadingState === 'loading' && (
              <div className="loading-spinner"></div>
            )}
          </div>
        </div>
      </div>

      <div>
Crear una nueva columna nueva

Crar una nueva tabla
      </div>

      <div className="table-wrapper">
        {renderConnectionLines()}
        <div className="table-skeleton-body">
          <table className="table-skeleton">
            <thead>
              <tr>
                {config.headers.map((header, index) => {
                  const columnIndices = getCurrentColumnIndices();
                  const getColumnName = (colIndex) => {
                    const names = ['Productos', 'Servicios', 'Gastos', 'Ingresos', 'Costos', 'Utilidades'];
                    return names[colIndex] || `Columna ${indexToColumnLetter(colIndex)}`;
                  };

                  let headerText = header;
                  let headerClass = '';

                  if (index === 0) {
                    headerText = getColumnName(columnIndices.sourceA);
                    headerClass = 'sourceA';
                  } else if (index === 1) {
                    headerText = getColumnName(columnIndices.sourceB);
                    headerClass = 'sourceB';
                  } else if (index === 2) {
                    headerText = 'Operación';
                    headerClass = 'operation';
                  } else if (index === 3) {
                    headerText = getOperationName();
                    headerClass = 'result';
                  }

                  return (
                    <th key={index} className="skeleton-header">
                      <div className="header-content">
                        {loadingState === 'loading' ? (
                          <div className="skeleton-line" style={{ width: '80%', height: '16px' }}></div>
                        ) : (
                          <div className={`dynamic-header ${headerClass}`}>
                            {/* Letra de columna o indicador */}
                            <div className={`header-column-badge ${headerClass} ${
                              (index === 0 && !isValidColumnLetter(columnMapping.sourceA)) ||
                              (index === 1 && !isValidColumnLetter(columnMapping.sourceB)) ? 'invalid' : ''
                            }`}>
                              {index === 0 ? columnMapping.sourceA :
                                index === 1 ? columnMapping.sourceB :
                                  index === 2 ? 'OP' :
                                    index === 3 ? `→ ${columnMapping.target}` : ''}
                            </div>

                            {/* Nombre de la columna */}
                            <div className="header-column-name">
                              {headerText}
                            </div>

                            {/* Fórmula en la columna de operación */}
                            {index === 2 && (
                              <div className="header-operation-formula">
                                {columnMapping.sourceA} {getOperationSymbol()} {columnMapping.sourceB}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: config.rows }, (_, rowIndex) => (
                <tr key={rowIndex} className={`table-row ${rowIndex % 2 === 0 ? 'even' : 'odd'}`}>
                  {Array.from({ length: config.columns }, (_, colIndex) =>
                    renderCell(rowIndex, colIndex)
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Popup para mostrar la descripción completa de la operación */}
      {showOperationPopup && (
        <div
          className="operation-popup-overlay"
          onClick={() => setShowOperationPopup(false)}
        >
          <div
            className="operation-popup-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="operation-popup-header">
              <h2>📊 {getOperationName().toUpperCase()} - GUÍA COMPLETA</h2>
              <button
                className="operation-popup-close"
                onClick={() => setShowOperationPopup(false)}
              >
                ✕
              </button>
            </div>
            <div className="operation-popup-body">
              <div className="operation-popup-description">
                {getOperationDescription().long}
              </div>
            </div>
            <div className="operation-popup-footer">
              <button
                className="operation-popup-close-btn"
                onClick={() => setShowOperationPopup(false)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default TableSkeleton; 