import React, { useState, useRef, useEffect } from 'react';
import EditorToolbar from '../EditorToolbar/EditorToolbar';
import { getFormatState, getEditorContent, setEditorContent } from '../../utils/editorUtils';
import styles from './WysiwygEditor.module.css';

const WysiwygEditor = ({
  content = '',
  onChange,
  placeholder = 'Escribe aquí...',
  readOnly = false,
  showToolbar = true,
  className = '',
  style = {},
  onFocus,
  onBlur,
  autoFocus = false,
  minHeight = '200px',
  maxHeight = 'none'
}) => {
  const [formatState, setFormatState] = useState({
    bold: false,
    italic: false,
    underline: false,
    strikethrough: false,
    align: 'left',
    orderedList: false,
    unorderedList: false,
    blockquote: false,
    code: false,
    fontSize: '16px',
    fontFamily: 'Arial',
    color: '#000000'
  });

  const editorRef = useRef(null);

  // Update format state
  const updateFormatState = () => {
    const newFormatState = getFormatState(editorRef);
    setFormatState(newFormatState);
  };

  // Handle editor input
  const handleEditorInput = () => {
    if (onChange) {
      const content = getEditorContent(editorRef);
      onChange(content);
    }
  };

  // Handle editor focus
  const handleEditorFocus = () => {
    if (onFocus) {
      onFocus();
    }
  };

  // Handle editor blur
  const handleEditorBlur = () => {
    updateFormatState();
    if (onBlur) {
      onBlur();
    }
  };

  // Handle format change
  const handleFormatChange = () => {
    updateFormatState();
  };

  // Update content when prop changes
  useEffect(() => {
    if (content !== getEditorContent(editorRef)) {
      setEditorContent(content, editorRef);
    }
  }, [content]);

  // Auto focus
  useEffect(() => {
    if (autoFocus && editorRef.current) {
      editorRef.current.focus();
    }
  }, [autoFocus]);

  return (
    <div className={`${styles.editorContainer} ${className}`} style={style}>
      {showToolbar && (
        <EditorToolbar
          editorRef={editorRef}
          formatState={formatState}
          onFormatChange={handleFormatChange}
          onContentChange={handleEditorInput}
        />
      )}
      
      <div className={styles.editorWrapper}>
        <div
          ref={editorRef}
          className={styles.editor}
          contentEditable={!readOnly}
          onInput={handleEditorInput}
          onFocus={handleEditorFocus}
          onBlur={handleEditorBlur}
          onKeyUp={updateFormatState}
          onMouseUp={updateFormatState}
          suppressContentEditableWarning={true}
          data-placeholder={placeholder}
          style={{
            minHeight,
            maxHeight
          }}
        />
      </div>
    </div>
  );
};

export default WysiwygEditor; 