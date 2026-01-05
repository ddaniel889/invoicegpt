
class SafeResizeObserver {
  constructor(callback) {
    this.callback = callback;
    this.observers = new Map();
    this.timeoutId = null;
    this.lastCall = 0;
    this.isProcessing = false;
    
    this.debounceDelay = 100;
    this.throttleDelay = 200;
  }

  observe(element, options = {}) {
    if (!element || this.observers.has(element)) {
      return;
    }

    const safeObserver = {
      element,
      options,
      rect: element.getBoundingClientRect(),
      lastWidth: element.offsetWidth,
      lastHeight: element.offsetHeight
    };

    this.observers.set(element, safeObserver);

    this.startPolling(element);
  }

  unobserve(element) {
    const observer = this.observers.get(element);
    if (!observer) {
      return;
    }

    if (observer.pollId) {
      clearInterval(observer.pollId);
      observer.pollId = null;
    }

    this.observers.delete(element);
  }

  disconnect() {
    for (const [element, observer] of this.observers) {
      this.unobserve(element);
    }
    this.observers.clear();

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }

  scheduleCallback() {
    if (this.isProcessing) {
      return;
    }

    const now = Date.now();
    if (now - this.lastCall < this.throttleDelay) {
      return;
    }

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    this.timeoutId = setTimeout(() => {
      this.processCallbacks();
    }, this.debounceDelay);
  }

  processCallbacks() {
    if (this.isProcessing) {
      return;
    }

    this.isProcessing = true;
    this.lastCall = Date.now();

    try {
      const entries = [];
      
      for (const [element, observer] of this.observers) {
        if (element && element.isConnected) {
          const rect = element.getBoundingClientRect();
          const currentWidth = element.offsetWidth;
          const currentHeight = element.offsetHeight;

          if (currentWidth !== observer.lastWidth || currentHeight !== observer.lastHeight) {
            observer.lastWidth = currentWidth;
            observer.lastHeight = currentHeight;
            observer.rect = rect;

            entries.push({
              target: element,
              contentRect: rect,
              borderBoxSize: [{ inlineSize: currentWidth, blockSize: currentHeight }],
              contentBoxSize: [{ inlineSize: currentWidth, blockSize: currentHeight }],
              devicePixelContentBoxSize: [{ inlineSize: currentWidth, blockSize: currentHeight }]
            });
          }
        }
      }

      if (entries.length > 0 && this.callback) {
        requestAnimationFrame(() => {
          try {
            this.callback(entries, this);
          } catch (error) {
            if (!error.message.includes('ResizeObserver')) {
              console.warn('SafeResizeObserver callback error:', error);
            }
          }
        });
      }
    } catch (error) {
      if (!error.message.includes('ResizeObserver')) {
        console.warn('SafeResizeObserver processing error:', error);
      }
    } finally {
      this.isProcessing = false;
    }
  }

  startPolling(element) {
    const pollInterval = 2000; 
    const pollId = setInterval(() => {
      if (element && element.isConnected) {
        this.scheduleCallback();
      } else {
        clearInterval(pollId);
      }
    }, pollInterval);

    const observer = this.observers.get(element);
    if (observer) {
      observer.pollId = pollId;
    }
  }
}

export const installSafeResizeObserver = () => {
  if (typeof window !== 'undefined') {
    if (window.ResizeObserver) {
      window.OriginalResizeObserver = window.ResizeObserver;
    }
    
    window.ResizeObserver = SafeResizeObserver;
    
    return () => {
      if (window.OriginalResizeObserver) {
        window.ResizeObserver = window.OriginalResizeObserver;
        delete window.OriginalResizeObserver;
      }
    };
  }
  
  return () => {};
};

export { SafeResizeObserver }; 