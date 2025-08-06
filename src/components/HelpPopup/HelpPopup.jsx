import React, { useState, useEffect, useRef } from 'react';
import './HelpPopup.css';
import useHelpData from '../../hooks/useHelpData';

const HelpPopup = ({ children, helpId, title, description }) => {
  const helpData = useHelpData(helpId);
  const finalTitle = title || helpData.title;
  const finalDescription = description || helpData.description;
  const [showPopup, setShowPopup] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isFlying, setIsFlying] = useState(false);
  const [popupPosition, setPopupPosition] = useState({ x: 0, y: 0 });
  const [arrowDirection, setArrowDirection] = useState('top');
  const elementRef = useRef(null);
  const popupRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleMouseEnter = () => {
      setIsFlying(true);
      setTimeout(() => {
        setIsVisible(false);
        setShowPopup(true);
        
        // Calcular posición del popup
        const rect = element.getBoundingClientRect();
        const popupWidth = 300; // Ancho estimado del popup
        const popupHeight = 120; // Alto estimado del popup
        
        let x = rect.left + rect.width / 2 - popupWidth / 2;
        let y = rect.top - popupHeight - 10;
        let direction = 'top';
        
        // Ajustar si se sale de la pantalla
        if (x < 20) x = 20;
        if (x + popupWidth > window.innerWidth - 20) x = window.innerWidth - popupWidth - 20;
        if (y < 20) {
          y = rect.bottom + 10; // Mostrar abajo si no cabe arriba
          direction = 'bottom';
        }
        
        setPopupPosition({ x, y });
        setArrowDirection(direction);
      }, 300);
    };

    const handleMouseLeave = () => {
      setShowPopup(false);
      setTimeout(() => {
        setIsFlying(false);
        setIsVisible(true);
      }, 200);
    };

    const handleClick = () => {
      setIsFlying(true);
      setTimeout(() => {
        setIsVisible(false);
        setShowPopup(false);
        setIsFlying(false);
      }, 300);
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('click', handleClick);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <>
      <div 
        ref={elementRef}
        className={`help-indicator ${isVisible ? 'visible' : ''} ${isFlying ? 'flying' : ''}`}
        data-help={helpId}
      >
        {children}
      </div>
      
      {showPopup && (
        <div 
          ref={popupRef}
          className={`help-popup arrow-${arrowDirection}`}
          style={{
            left: `${popupPosition.x}px`,
            top: `${popupPosition.y}px`
          }}
        >
          <div className="help-popup-content">
            <div className="help-popup-header">
              <h3>{finalTitle}</h3>
              <button 
                className="help-popup-close"
                onClick={() => setShowPopup(false)}
              >
                ×
              </button>
            </div>
            <div className="help-popup-body">
              <p>{finalDescription}</p>
            </div>
          </div>
          <div className="help-popup-arrow"></div>
        </div>
      )}
    </>
  );
};

export default HelpPopup; 