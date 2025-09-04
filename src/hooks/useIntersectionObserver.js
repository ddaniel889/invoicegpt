// hooks/useIntersectionObserver.js
import { useRef, useLayoutEffect, useCallback } from 'react';

export const useIntersectionObserver = ({ articleIds, onIntersect, setScroll }) => {
  const refs = useRef({});
  const lastEmittedRef = useRef(null);

  const registerRef = useCallback((id) => (node) => {
    if (!setScroll) {
      return;
    }

    if (node) {
      refs.current[id] = node;
    } else {
      delete refs.current[id];
    }
  }, [setScroll]);

 
  const handleScroll = useCallback(() => {
    if (!setScroll) {
      console.log('handleScroll bloqueado por setScroll = false');
      return;
    }

    const viewportHeight = window.innerHeight;
    const threshold = 0.3;
    const rootMarginTop = -50;
    const rootMarginBottom = -viewportHeight * 0.4;

    let topEntry = null;
    let maxIntersection = -1;

    articleIds.forEach((id) => {
      const el = refs.current[id];
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const elementHeight = rect.height;

      const inRange =
        rect.top + rootMarginTop <= viewportHeight &&
        rect.bottom + rootMarginBottom >= 0;

      if (!inRange) return;

      const visibleHeight = Math.max(
        0,
        Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0)
      );
      const intersectionRatio = visibleHeight / elementHeight;

      if (intersectionRatio > threshold && intersectionRatio > maxIntersection) {
        maxIntersection = intersectionRatio;
        topEntry = { id, intersectionRatio };
      }
    });

    if (topEntry && lastEmittedRef.current !== topEntry.id) {
      lastEmittedRef.current = topEntry.id;
      onIntersect(topEntry.id);
    }
  }, [articleIds, onIntersect, setScroll]);

  useLayoutEffect(() => {
    if (!setScroll) {
      console.log('Efecto de scroll no se activa: setScroll = false');
      return;
    }

    handleScroll(); // Ejecutar inmediatamente

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [handleScroll, setScroll]); 

  return { registerRef };
};