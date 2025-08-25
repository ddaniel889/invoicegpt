
export const performanceConfig = {
  reactFlow: {
    onlyRenderVisibleElements: true,
    nodesDraggable: true,
    nodesConnectable: true,
    elementsSelectable: true,
    
    zoomOnScroll: true,
    zoomOnPinch: true,
    panOnScroll: false,
    panOnScrollMode: 'free',
    
    selectNodesOnDrag: false,
    multiSelectionKeyCode: 'Shift',
    
    connectionMode: 'loose',
    snapToGrid: false,
    snapGrid: [15, 15],
    
    minZoom: 0.1,
    maxZoom: 1.5,
    defaultViewport: { x: 0, y: 0, zoom: 1 },
    
    fitView: true,
    fitViewOptions: {
      padding: 0.1,
      includeHiddenNodes: false,
      minZoom: 0.1,
      maxZoom: 1.5,
    },
  },

  resizeObserver: {
    debounceMs: 16,
    throttleMs: 100,
    
    suppressErrors: true,
    suppressWarnings: true,
    
    useRequestAnimationFrame: true,
    useIntersectionObserver: true,
    
    batchUpdates: true,
    maxBatchSize: 10,
  },

  css: {
    useTransform3d: true,
    useWillChange: true,
    useContain: true,
    
    useCompositorOnlyProperties: true,
    reduceMotion: false,
  },

  events: {
    resizeDebounceMs: 250,
    scrollDebounceMs: 16,
    
    resizeThrottleMs: 100,
    scrollThrottleMs: 16,
    
    suppressResizeObserverErrors: true,
    suppressReactFlowErrors: true,
  },
};

export const applyPerformanceOptimizations = () => {
  if (performanceConfig.css.useTransform3d) {
    const style = document.createElement('style');
    style.textContent = `
      .react-flow__node,
      .react-flow__edge,
      .react-flow__viewport {
        transform: translateZ(0);
        backface-visibility: hidden;
        perspective: 1000px;
      }
      
      .operatorNode {
        transform: translateZ(0);
        backface-visibility: hidden;
      }
    `;
    document.head.appendChild(style);
  }

  if (typeof window !== 'undefined' && window.ResizeObserver) {
    const originalResizeObserver = window.ResizeObserver;
    
    window.ResizeObserver = class OptimizedResizeObserver extends originalResizeObserver {
      constructor(callback) {
        let timeoutId = null;
        let lastCall = 0;
        const { debounceMs, throttleMs } = performanceConfig.resizeObserver;

        const optimizedCallback = (entries, observer) => {
          const now = Date.now();
          
          if (now - lastCall < throttleMs) {
            return;
          }
          lastCall = now;

          if (timeoutId) {
            clearTimeout(timeoutId);
          }

          timeoutId = setTimeout(() => {
            try {
              if (performanceConfig.resizeObserver.useRequestAnimationFrame) {
                requestAnimationFrame(() => {
                  callback(entries, observer);
                });
              } else {
                callback(entries, observer);
              }
            } catch (error) {
              if (performanceConfig.resizeObserver.suppressErrors) {
                return;
              }
              console.warn('ResizeObserver error:', error);
            }
          }, debounceMs);
        };

        super(optimizedCallback);
      }
    };
  }

  if (performanceConfig.events.suppressResizeObserverErrors) {
    const originalError = console.error;
    const originalWarn = console.warn;

    console.error = (...args) => {
      const message = args[0];
      if (typeof message === 'string' && 
          (message.includes('ResizeObserver') || 
           message.includes('react-flow'))) {
        return;
      }
      originalError.apply(console, args);
    };

    console.warn = (...args) => {
      const message = args[0];
      if (typeof message === 'string' && 
          (message.includes('ResizeObserver') || 
           message.includes('react-flow'))) {
        return;
      }
      originalWarn.apply(console, args);
    };
  }
};

export const cleanupPerformanceOptimizations = () => {
}; 