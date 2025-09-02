// hooks/useIntersectionObserver.js
import { useRef, useLayoutEffect, useCallback } from 'react';

export const useIntersectionObserver = ({ articleIds, onIntersect }) => {
  const observerRef = useRef(null);
  const refs = useRef({});
  const lastEmittedRef = useRef(null);

  const registerRef = useCallback((id) => (node) => {
    const prevNode = refs.current[id];
    const observer = observerRef.current;

    if (prevNode && observer) {
      observer.unobserve(prevNode);
    }

    if (node) {
      refs.current[id] = node;
      if (observer) {
        observer.observe(node);
      }
    } else {
      delete refs.current[id];
    }
  }, []);

  useLayoutEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);

        if (visibleEntries.length === 0) return;
        const topEntry = visibleEntries.reduce((a, b) =>
          a.intersectionRatio > b.intersectionRatio ? a : b
        );

        const id = topEntry.target.id;

        // Emitir solo si cambió
        if (lastEmittedRef.current !== id) {
          lastEmittedRef.current = id;
          onIntersect(id);
        }
      },
      { threshold: 0.3, rootMargin: "-50px 0px -40% 0px" }
    );

    observerRef.current = observer;

    const observeAll = () => {
      Object.values(refs.current).forEach((el) => {
        if (el) observer.observe(el);
      });
    };

    observeAll();
    const frameId1 = requestAnimationFrame(observeAll);
    const frameId2 = requestAnimationFrame(() => requestAnimationFrame(observeAll));

    return () => {
      cancelAnimationFrame(frameId1);
      cancelAnimationFrame(frameId2);
      observer.disconnect();
    };
  }, [onIntersect]);

  // Re-observar si cambian los articleIds
  useLayoutEffect(() => {
    const observer = observerRef.current;
    if (!observer) return;

    articleIds.forEach((id) => {
      const el = refs.current[id];
      if (el) {
        observer.observe(el);
      }
    });
  }, [articleIds]);

  return { registerRef };
};