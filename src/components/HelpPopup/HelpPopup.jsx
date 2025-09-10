import React, { useState, useEffect, useRef } from 'react';


import styles from './HelpPopup.module.css';
import useHelpData from '../../hooks/useHelpData';
import { useDispatch, useSelector } from 'react-redux';
import { updateAccount } from '../../actions/user';

const HelpPopup = ({ children, helpId, title, description, width }) => {
  const helpData = useHelpData(helpId);
  const finalTitle = title || helpData.title;
  const finalDescription = description || helpData.description;
  const [showPopup, setShowPopup] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isFlying, setIsFlying] = useState(false);
  const [popupPosition, setPopupPosition] = useState({ x: 0, y: 0 });
  const [arrowDirection, setArrowDirection] = useState('top');
  const [arrowOffset, setArrowOffset] = useState(0);
  const elementRef = useRef(null);
  const popupRef = useRef(null);
  const instanceIdRef = useRef(Math.random().toString(36).slice(2));
  const hideTimeoutRef = useRef(null);
  const isOverTriggerRef = useRef(false);
  const isOverPopupRef = useRef(false);
  const tooltipElementsRef = useRef([]);

  const dispatch = useDispatch();
  const user = useSelector((state) => state.user?.user);
  const isDismissed = Boolean(user?.helpers?.[helpId]);

  const clearHideTimer = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  };

  const startHideTimer = () => {
    clearHideTimer();
    hideTimeoutRef.current = setTimeout(() => {
      setShowPopup(false);
      setIsFlying(false);
      setIsVisible(true);
      // Ensure any suppressed tooltips are restored when the popup fully hides
      restoreTooltips();
      if (typeof window !== 'undefined' && window.__activeHelpPopup === instanceIdRef.current) {
        window.__activeHelpPopup = null;
        window.dispatchEvent(
          new CustomEvent('help-popup-closed', {
            detail: { instanceId: instanceIdRef.current },
          })
        );
      }
    }, 600);
  };

  const suppressTooltips = () => {
    const wrapper = elementRef.current;
    if (!wrapper) return;
    const elementsWithTooltip = wrapper.querySelectorAll('[data-tooltip]');
    tooltipElementsRef.current = Array.from(elementsWithTooltip);
    tooltipElementsRef.current.forEach((el) => {
      const value = el.getAttribute('data-tooltip');
      if (value !== null) {
        el.dataset.tooltipBackup = value;
        el.removeAttribute('data-tooltip');
      }
    });
  };

  const restoreTooltips = () => {
    tooltipElementsRef.current.forEach((el) => {
      const backup = el?.dataset?.tooltipBackup;
      if (backup !== undefined) {
        el.setAttribute('data-tooltip', backup);
        delete el.dataset.tooltipBackup;
      }
    });
    tooltipElementsRef.current = [];
  };

  useEffect(() => {
    const element = elementRef.current;
    if (!element || isDismissed) return;

    const handleMouseEnter = () => {
      isOverTriggerRef.current = true;
      clearHideTimer();
      // Prevent default data-tooltip from showing while HelpPopup is active
      suppressTooltips();
      if (typeof window !== 'undefined') {
        window.__activeHelpPopup = instanceIdRef.current;
        window.dispatchEvent(
          new CustomEvent('help-popup-force-close', {
            detail: { instanceId: instanceIdRef.current },
          })
        );
      }
      window.dispatchEvent(
        new CustomEvent('help-popup-open', {
          detail: { instanceId: instanceIdRef.current },
        })
      );
      setIsFlying(true);
      setTimeout(() => {
        if (typeof window !== 'undefined' && window.__activeHelpPopup !== instanceIdRef.current) {
          return;
        }
        setIsVisible(false);
        setShowPopup(true);

        const rect = elementRef?.current?.getBoundingClientRect();
        const popupWidth = 300;
        const popupHeight = 120;

        let x = rect?.left + rect?.width / 2 - popupWidth / 2;
        let y = rect?.top - popupHeight - 10;
        let direction = 'top';

        if (x < 20) x = 20;
        if (x + popupWidth > window.innerWidth - 20) x = window.innerWidth - popupWidth - 20 - 25;
        if (y < 20) {
          y = rect?.bottom + 10;
          direction = 'bottom';
        }

        // Posicionar la flecha para que apunte al centro del trigger
        const targetCenterX = rect?.left + rect?.width / 2;
        let arrowLeft = targetCenterX - x; // posición dentro del popup
        const minPad = 16; // evitar bordes redondeados
        const maxPad = popupWidth - 16;
        if (arrowLeft < minPad) arrowLeft = minPad;
        if (arrowLeft > maxPad) arrowLeft = maxPad;

        setPopupPosition({ x, y });
        setArrowDirection(direction);
        setArrowOffset(arrowLeft);
      }, 300);
    };

    const handleMouseLeave = () => {
      isOverTriggerRef.current = false;
      if (!isOverPopupRef.current) {
        startHideTimer();
        // Restore tooltips when pointer leaves trigger and not over the popup
        restoreTooltips();
      }
    };

    const handleClick = () => {
      setIsFlying(true);
      setTimeout(() => {
        setIsVisible(false);
        setShowPopup(false);
        setIsFlying(false);
        restoreTooltips();
        if (typeof window !== 'undefined' && window.__activeHelpPopup === instanceIdRef.current) {
          window.__activeHelpPopup = null;
          window.dispatchEvent(
            new CustomEvent('help-popup-closed', {
              detail: { instanceId: instanceIdRef.current },
            })
          );
        }
      }, 300);
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('click', handleClick);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('click', handleClick);
      restoreTooltips();
    };
  }, [isDismissed]);

  useEffect(() => {
    if (isDismissed) return;

    const handleForceClose = (ev) => {
      const openerId = ev?.detail?.instanceId;
      if (openerId && openerId !== instanceIdRef.current) {
        clearHideTimer();
        setShowPopup(false);
        setIsFlying(false);
        setIsVisible(true);
        restoreTooltips();
      }
    };

    const handleAnyHelpOpen = (ev) => {
      const openedId = ev?.detail?.instanceId;
      if (openedId && openedId !== instanceIdRef.current) {
        setShowPopup(false);
        setIsFlying(false);
        setIsVisible(true);
      }
    };

    window.addEventListener('help-popup-force-close', handleForceClose);
    window.addEventListener('help-popup-open', handleAnyHelpOpen);
    return () => {
      window.removeEventListener('help-popup-force-close', handleForceClose);
      window.removeEventListener('help-popup-open', handleAnyHelpOpen);
    };
  }, [isDismissed]);

  const handlePopupMouseEnter = () => {
    isOverPopupRef.current = true;
    clearHideTimer();
  };

  const handlePopupMouseLeave = () => {
    isOverPopupRef.current = false;
    if (!isOverTriggerRef.current) {
      startHideTimer();
    }
  };

  const handleCloseButton = async () => {
    setShowPopup(false);
    try {
      if (!user?.id) return;
      const newHelpers = { ...(user.helpers || {}), [helpId]: true };
      await dispatch(updateAccount({ data: { id: user.id, helpers: newHelpers } }));
    } catch (e) {
    }
    restoreTooltips();
    if (typeof window !== 'undefined' && window.__activeHelpPopup === instanceIdRef.current) {
      window.__activeHelpPopup = null;
      window.dispatchEvent(
        new CustomEvent('help-popup-closed', {
          detail: { instanceId: instanceIdRef.current },
        })
      );
    }
  };

  // Sin desplazamiento suave: solo situar la flecha al abrir
  useEffect(() => {
    if (!showPopup) return;
    if (!elementRef.current || !popupRef.current) return;
    const targetRect = elementRef.current?.getBoundingClientRect();
    const popupRect = popupRef.current?.getBoundingClientRect();
    let offset = targetRect?.left + targetRect?.width / 2 - popupRect?.left;
    const padding = 16;
    offset = Math.max(padding, Math.min(popupRect.width - padding, offset));
    setArrowOffset(offset);
  }, [showPopup, arrowDirection]);

  if (isDismissed) return <>{children}</>;

  return (
    <>
      <div
        ref={elementRef}
        className={`${styles['help-indicator']} ${isVisible ? styles['visible'] : ''} ${isFlying ? styles['flying'] : ''} ${(isFlying || showPopup) ? styles['suppress-tooltips'] : ''}`}
        data-help={helpId}
        style={{ width: width ? '100%' : 'auto' }}
      >
        {children}
      </div>

      {showPopup && (
        <div
          ref={popupRef}
          className={`${styles['help-popup']} ${styles[`arrow-${arrowDirection}`]}`}
          style={{
            left: `${popupPosition.x}px`,
            top: `${popupPosition.y}px`
          }}
          onMouseEnter={handlePopupMouseEnter}
          onMouseLeave={handlePopupMouseLeave}
        >
          <div className="help-popup-content">
            <div className="help-popup-header">
              <h3>{finalTitle}</h3>
              <button
                className="help-popup-close"
                onClick={handleCloseButton}
              >
                ×
              </button>
            </div>
            <div className="help-popup-body">
              <p>{finalDescription}</p>
            </div>
          </div>
          <div
            className={styles['help-popup-arrow']}
            style={{ left: `${arrowOffset}px`, transform: 'translateX(-50%)' }}
          ></div>
        </div>
      )}
    </>
  );
};

export default HelpPopup; 