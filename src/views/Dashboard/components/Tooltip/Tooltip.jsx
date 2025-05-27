import React from 'react'
const Tooltip = ({ TooltipText, positionLeft }) => {
  if (!TooltipText) return null;

  return (
    <div style={{
      position: "absolute",
            left: `${positionLeft - 210}px`,
      background: "black",
      color: "white",
      padding: "5px",
      borderRadius: "5px",
      whiteSpace: "nowrap",
      zIndex: "999",
      transform: "translateX(-50%)", // Centrar tooltip en el botón
    }}>
      {TooltipText }
    </div>
  );
};

export default Tooltip