
(function() {
  'use strict';
  
  const originalError = console.error;
  const originalWarn = console.warn;
  const originalLog = console.log;
  
  const shouldSuppress = (message) => {
    if (typeof message !== 'string') return false;
    
    const suppressPatterns = [
      'ResizeObserver loop completed with undelivered notifications',
      'ResizeObserver loop limit exceeded',
      'ResizeObserver loop',
      'ResizeObserver: loop'
    ];
    
    return suppressPatterns.some(pattern => message.includes(pattern));
  };
  
  console.error = function(...args) {
    if (shouldSuppress(args[0])) {
      return; 
    }
    originalError.apply(console, args);
  };
  
  console.warn = function(...args) {
    if (shouldSuppress(args[0])) {
      return; 
    }
    originalWarn.apply(console, args);
  };
  
  console.log = function(...args) {
    if (shouldSuppress(args[0])) {
      return; 
    }
    originalLog.apply(console, args);
  };
  
  if (typeof window !== 'undefined') {
    const originalOnError = window.onerror;
    const originalOnUnhandledRejection = window.onunhandledrejection;
    
    window.onerror = function(message, source, lineno, colno, error) {
      if (shouldSuppress(message)) {
        return true; 
      }
      if (originalOnError) {
        return originalOnError(message, source, lineno, colno, error);
      }
      return false;
    };
    
    window.onunhandledrejection = function(event) {
      const reason = event.reason;
      if (reason && reason.message && shouldSuppress(reason.message)) {
        event.preventDefault();
        return true;
      }
      if (originalOnUnhandledRejection) {
        return originalOnUnhandledRejection(event);
      }
      return false;
    };
    
    window.addEventListener('error', function(event) {
      if (shouldSuppress(event.message)) {
        event.preventDefault();
        event.stopPropagation();
        return false;
      }
    }, true);
    
    window.addEventListener('unhandledrejection', function(event) {
      const reason = event.reason;
      if (reason && reason.message && shouldSuppress(reason.message)) {
        event.preventDefault();
        event.stopPropagation();
        return false;
      }
    }, true);
  }
})();

 