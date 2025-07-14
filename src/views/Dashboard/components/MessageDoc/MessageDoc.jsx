import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import html2pdf from 'html2pdf.js';
import { 
  setMessageDocsShow, 
  setMessageDocsData, 
  setMessageDocsStatus, 
  setMessageDocsPosition, 
  setMessageDocsSize, 
  resetMessageDocs 
} from '../../../../slices/docsSlices';
import styles from './MessageDoc.module.css';

const MessageDoc = () => {
  const dispatch = useDispatch();
  const { show, data, status, position, size } = useSelector(state => state.docs.doc);
  
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizeDirection, setResizeDirection] = useState(null);
  const [initialSize, setInitialSize] = useState({ width: 0, height: 0 });
  const [initialPosition, setInitialPosition] = useState({ x: 0, y: 0 });
  
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  // Handle mouse events for dragging
  const handleMouseDown = (e) => {
    if (e.target.closest('.resize-handle')) return;
    
    setIsDragging(true);
    const rect = containerRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      const newX = e.clientX - dragOffset.x;
      const newY = e.clientY - dragOffset.y;
      
      // Keep within viewport bounds
      const maxX = window.innerWidth - size.width;
      const maxY = window.innerHeight - size.height;
      
      const boundedX = Math.max(0, Math.min(newX, maxX));
      const boundedY = Math.max(0, Math.min(newY, maxY));
      
      dispatch(setMessageDocsPosition({ x: boundedX, y: boundedY }));
    }
    
    if (isResizing) {
      const deltaX = e.clientX - initialPosition.x;
      const deltaY = e.clientY - initialPosition.y;
      
      let newWidth = initialSize.width;
      let newHeight = initialSize.height;
      
      if (resizeDirection.includes('right')) {
        newWidth = Math.max(300, initialSize.width + deltaX);
      }
      if (resizeDirection.includes('bottom')) {
        newHeight = Math.max(200, initialSize.height + deltaY);
      }
      
      // Keep within viewport bounds
      const maxWidth = window.innerWidth - position.x;
      const maxHeight = window.innerHeight - position.y;
      
      newWidth = Math.min(newWidth, maxWidth);
      newHeight = Math.min(newHeight, maxHeight);
      
      dispatch(setMessageDocsSize({ width: newWidth, height: newHeight }));
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
    setResizeDirection(null);
  };

  // Handle resize
  const handleResizeStart = (e, direction) => {
    e.stopPropagation();
    setIsResizing(true);
    setResizeDirection(direction);
    setInitialSize({ width: size.width, height: size.height });
    setInitialPosition({ x: e.clientX, y: e.clientY });
  };

  // Handle refresh
  const handleRefresh = () => {
    dispatch(resetMessageDocs());
  };

  // Handle cancel
  const handleCancel = () => {
    dispatch(setMessageDocsShow(false));
  };

  // Handle print
  const handlePrint = async () => {
    if (!data) return;
    
    try {
      const element = contentRef.current;
      const opt = {
        margin: 1,
        filename: 'document.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
      };
      
      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  // Handle expand/minimize
  const handleToggleSize = () => {
    if (status === 'minimized') {
      dispatch(setMessageDocsStatus('expanded'));
      dispatch(setMessageDocsSize({ width: 800, height: 600 }));
      
      // Calculate new position to avoid going off-screen
      const newWidth = 800;
      const newHeight = 600;
      let newX = position.x;
      let newY = position.y;
      
      // Check if expanding to the right would go off-screen
      if (position.x + newWidth > window.innerWidth) {
        // Expand towards the left instead
        newX = Math.max(10, window.innerWidth - newWidth - 10);
      }
      
      // Check if expanding down would go off-screen
      if (position.y + newHeight > window.innerHeight) {
        newY = Math.max(10, window.innerHeight - newHeight - 10);
      }
      
      dispatch(setMessageDocsPosition({ x: newX, y: newY }));
    } else if (status === 'expanded') {
      dispatch(setMessageDocsStatus('fullscreen'));
      dispatch(setMessageDocsSize({ 
        width: window.innerWidth - 20, 
        height: window.innerHeight - 20 
      }));
      dispatch(setMessageDocsPosition({ x: 10, y: 10 }));
    } else {
      dispatch(setMessageDocsStatus('minimized'));
      dispatch(setMessageDocsSize({ width: 400, height: 300 }));
      // Position in top-right corner
      dispatch(setMessageDocsPosition({ 
        x: window.innerWidth - 420, 
        y: 20 
      }));
    }
  };

  // Add global event listeners
  useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragOffset, initialSize, initialPosition, resizeDirection]);

  if (!show) return null;

  const getStatusIcon = () => {
    switch (status) {
      case 'fullscreen':
        return '⤓'; // Minimize icon
      case 'expanded':
        return '⤢'; // Fullscreen icon
      default:
        return '⤢'; // Expand icon
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`${styles.messageDocContainer} ${styles[status]}`}
      style={{
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.title}>MessageDocs</div>
        <div className={styles.controls}>
          <button 
            className={styles.controlButton}
            onClick={handleRefresh}
            title="Refresh"
          >
            🔄
          </button>
          <button 
            className={styles.controlButton}
            onClick={handleToggleSize}
            title={status === 'fullscreen' ? 'Minimize' : status === 'expanded' ? 'Fullscreen' : 'Expand'}
          >
            {getStatusIcon()}
          </button>
          <button 
            className={styles.controlButton}
            onClick={handlePrint}
            title="Print"
          >
            🖨️
          </button>
          <button 
            className={styles.controlButton}
            onClick={handleCancel}
            title="Cancel"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div 
          ref={contentRef}
          className={styles.htmlContent}
          dangerouslySetInnerHTML={{ __html: data || '<div class="empty-state">No content available</div>' }}
        />
      </div>

      {/* Resize handles */}
      <div 
        className={`${styles.resizeHandle} ${styles.resizeRight}`}
        onMouseDown={(e) => handleResizeStart(e, 'right')}
      />
      <div 
        className={`${styles.resizeHandle} ${styles.resizeBottom}`}
        onMouseDown={(e) => handleResizeStart(e, 'bottom')}
      />
      <div 
        className={`${styles.resizeHandle} ${styles.resizeCorner}`}
        onMouseDown={(e) => handleResizeStart(e, 'right bottom')}
      />
    </div>
  );
};

export default MessageDoc;
