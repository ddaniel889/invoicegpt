import { useEffect, useRef, useCallback } from 'react';
import { getOptimizedReactFlowConfig } from '../utils/reactFlowConfig';

export const useReactFlowWithoutResizeObserver = () => {
  const reactFlowWrapper = useRef(null);
  const reactFlowInstance = useRef(null);
  const isInitialized = useRef(false);

  useEffect(() => {

    return () => {
      
      if (reactFlowInstance.current) {
        try {
          reactFlowInstance.current.destroy();
        } catch (error) {
          
        }
      }
    };
  }, []);

  const onInit = useCallback((instance) => {
    reactFlowInstance.current = instance;
    isInitialized.current = true;
    
    
    const applyFitView = () => {
      try {
        if (instance && reactFlowWrapper.current && isInitialized.current) {
          
          requestAnimationFrame(() => {
            try {
              instance.fitView({ 
                padding: 0.1,
                includeHiddenNodes: false,
                minZoom: 0.1,
                maxZoom: 1.5,
                duration: 0 
              });
            } catch (error) {
              console.warn('ReactFlow fitView error:', error);
            }
          });
        }
      } catch (error) {
        console.warn('ReactFlow initialization error:', error);
      }
    };

    
    applyFitView();
    
    
    setTimeout(applyFitView, 100);
    setTimeout(applyFitView, 500);
  }, []);

  const getReactFlowInstance = useCallback(() => {
    return reactFlowInstance.current;
  }, []);

  return {
    reactFlowWrapper,
    onInit,
    getReactFlowInstance,
    isInitialized: isInitialized.current
  };
};

export const getReactFlowConfigWithoutResizeObserver = () => {
  return getOptimizedReactFlowConfig();
}; 