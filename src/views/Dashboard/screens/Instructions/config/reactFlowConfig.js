export const reactFlowConfig = {
  defaultViewport: { x: 0, y: 0, zoom: 1 },
  minZoom: 0.1,
  maxZoom: 1.5,
  zoomOnScroll: true,
  zoomOnPinch: true,
  panOnScroll: false,
  panOnScrollMode: 'free',
  
  nodeTypes: {},
  edgeTypes: {},
  
  connectionMode: 'loose',
  snapToGrid: false,
  snapGrid: [15, 15],
  
  selectNodesOnDrag: false,
  multiSelectionKeyCode: 'Shift',
  
  onlyRenderVisibleElements: true,
  nodesDraggable: true,
  nodesConnectable: true,
  elementsSelectable: true,
  
  fitView: true,
  fitViewOptions: {
    padding: 0.1,
    includeHiddenNodes: false,
    minZoom: 0.1,
    maxZoom: 1.5,
  },
  
  onError: (error) => {
    if (error.message && error.message.includes('ResizeObserver loop completed with undelivered notifications')) {
      return;
    }
    console.error('ReactFlow error:', error);
  },
};

export const resizeObserverConfig = {
  debounceMs: 100,
  throttleMs: 16, 
  
  suppressErrors: true,
  
  useRequestAnimationFrame: true,
  useIntersectionObserver: true,
};

export const applyReactFlowConfig = () => {
  if (typeof window !== 'undefined' && window.ResizeObserver) {
    const originalResizeObserver = window.ResizeObserver;
    
    window.ResizeObserver = class CustomResizeObserver extends originalResizeObserver {
      constructor(callback) {
        let timeoutId = null;
        let lastCall = 0;
        const throttleDelay = 16; 
        const debounceDelay = 100;

        const debouncedCallback = (entries, observer) => {
          if (timeoutId) {
            clearTimeout(timeoutId);
          }
          timeoutId = setTimeout(() => {
            try {
              callback(entries, observer);
            } catch (error) {
              if (!error.message.includes('ResizeObserver')) {
                console.warn('ResizeObserver callback error:', error);
              }
            }
          }, debounceDelay);
        };

        const throttledCallback = (entries, observer) => {
          const now = Date.now();
          if (now - lastCall >= throttleDelay) {
            lastCall = now;
            try {
              callback(entries, observer);
            } catch (error) {
              if (!error.message.includes('ResizeObserver')) {
                console.warn('ResizeObserver callback error:', error);
              }
            }
          }
        };

        super((entries, observer) => {
          if (resizeObserverConfig.useRequestAnimationFrame) {
            requestAnimationFrame(() => {
              debouncedCallback(entries, observer);
              throttledCallback(entries, observer);
            });
          } else {
            debouncedCallback(entries, observer);
            throttledCallback(entries, observer);
          }
        });
      }
    };
  }
  

  if (resizeObserverConfig.suppressErrors) {
    const originalError = console.error;
    const originalWarn = console.warn;

    console.error = (...args) => {
      const message = args[0];
      if (typeof message === 'string' && 
          (message.includes('ResizeObserver loop completed with undelivered notifications') ||
           message.includes('ResizeObserver loop limit exceeded') ||
           message.includes('ResizeObserver'))) {
        return; 
      }
      originalError.apply(console, args);
    };

    console.warn = (...args) => {
      const message = args[0];
      if (typeof message === 'string' && 
          message.includes('ResizeObserver')) {
        return; 
      }
      originalWarn.apply(console, args);
    };
  }
}; 