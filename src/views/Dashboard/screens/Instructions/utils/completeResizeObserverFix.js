
(function() {
  'use strict';
  
  if (typeof window === 'undefined') return;
  
  const OriginalResizeObserver = window.ResizeObserver;
  
  class SafeResizeObserver {
    constructor(callback) {
      this._callback = callback;
      this._observers = new Map();
      this._timeout = null;
      this._isDestroyed = false;
    }
    
    observe(element, options) {
      if (this._isDestroyed || !element) return;
      
      this._observers.set(element, { options, lastSize: null });
      
      this._getElementSize(element);
      
      this._startPolling();
    }
    
    unobserve(element) {
      if (this._isDestroyed || !element) return;
      
      this._observers.delete(element);
      
      if (this._observers.size === 0) {
        this._stopPolling();
      }
    }
    
    disconnect() {
      this._isDestroyed = true;
      this._observers.clear();
      this._stopPolling();
    }
    
    _getElementSize(element) {
      try {
        if (!element || !element.getBoundingClientRect) return null;
        
        const rect = element.getBoundingClientRect();
        return {
          width: rect.width,
          height: rect.height,
          top: rect.top,
          left: rect.left,
          bottom: rect.bottom,
          right: rect.right
        };
      } catch (error) {
        return null;
      }
    }
    
    _startPolling() {
      if (this._timeout) return;
      
      const poll = () => {
        if (this._isDestroyed || this._observers.size === 0) {
          this._stopPolling();
          return;
        }
        
        const entries = [];
        
        this._observers.forEach((data, element) => {
          const currentSize = this._getElementSize(element);
          
          if (currentSize && data.lastSize) {
            if (currentSize.width !== data.lastSize.width || 
                currentSize.height !== data.lastSize.height) {
              
              entries.push({
                target: element,
                contentRect: {
                  x: currentSize.left,
                  y: currentSize.top,
                  width: currentSize.width,
                  height: currentSize.height,
                  top: currentSize.top,
                  right: currentSize.right,
                  bottom: currentSize.bottom,
                  left: currentSize.left
                },
                borderBoxSize: [{
                  blockSize: currentSize.height,
                  inlineSize: currentSize.width
                }],
                contentBoxSize: [{
                  blockSize: currentSize.height,
                  inlineSize: currentSize.width
                }],
                devicePixelContentBoxSize: [{
                  blockSize: currentSize.height,
                  inlineSize: currentSize.width
                }]
              });
              
              data.lastSize = currentSize;
            }
          } else if (currentSize) {
            data.lastSize = currentSize;
          }
        });
        
        if (entries.length > 0 && this._callback) {
          try {
            this._callback(entries, this);
          } catch (error) {
          }
        }
        
        this._timeout = setTimeout(poll, 100); 
      };
      
      poll();
    }
    
    _stopPolling() {
      if (this._timeout) {
        clearTimeout(this._timeout);
        this._timeout = null;
      }
    }
  }
  
  window.ResizeObserver = SafeResizeObserver;
  
  const originalError = console.error;
  const originalWarn = console.warn;
  const originalLog = console.log;
  
  console.error = function(...args) {
    const message = args[0];
    if (typeof message === 'string' && 
        (message.includes('ResizeObserver') || 
         message.includes('resize') || 
         message.includes('loop') ||
         message.includes('undelivered') ||
         message.includes('notifications'))) {
      return; 
    }
    originalError.apply(console, args);
  };
  
  console.warn = function(...args) {
    const message = args[0];
    if (typeof message === 'string' && 
        (message.includes('ResizeObserver') || 
         message.includes('resize') || 
         message.includes('loop') ||
         message.includes('undelivered') ||
         message.includes('notifications'))) {
      return; 
    }
    originalWarn.apply(console, args);
  };
  
  console.log = function(...args) {
    const message = args[0];
    if (typeof message === 'string' && 
        (message.includes('ResizeObserver') || 
         message.includes('resize') || 
         message.includes('loop') ||
         message.includes('undelivered') ||
         message.includes('notifications'))) {
      return; 
    }
    originalLog.apply(console, args);
  };
  
  window.addEventListener('unhandledrejection', function(event) {
    const reason = event.reason;
    if (reason && reason.message && 
        (reason.message.includes('ResizeObserver') || 
         reason.message.includes('resize') || 
         reason.message.includes('loop') ||
         reason.message.includes('undelivered') ||
         reason.message.includes('notifications'))) {
      event.preventDefault();
      event.stopPropagation();
      return false;
    }
  }, true);
  
  window.addEventListener('error', function(event) {
    const message = event.message;
    if (typeof message === 'string' && 
        (message.includes('ResizeObserver') || 
         message.includes('resize') || 
         message.includes('loop') ||
         message.includes('undelivered') ||
         message.includes('notifications'))) {
      event.preventDefault();
      event.stopPropagation();
      return false;
    }
  }, true);
  
  window.onerror = function(message, source, lineno, colno, error) {
    if (typeof message === 'string' && 
        (message.includes('ResizeObserver') || 
         message.includes('resize') || 
         message.includes('loop') ||
         message.includes('undelivered') ||
         message.includes('notifications'))) {
      return true; 
    }
    return false;
  };
  
  window.onunhandledrejection = function(event) {
    const reason = event.reason;
    if (reason && reason.message && 
        (reason.message.includes('ResizeObserver') || 
         reason.message.includes('resize') || 
         reason.message.includes('loop') ||
         reason.message.includes('undelivered') ||
         reason.message.includes('notifications'))) {
      event.preventDefault();
      return true;
    }
    return false;
  };
  
})(); 