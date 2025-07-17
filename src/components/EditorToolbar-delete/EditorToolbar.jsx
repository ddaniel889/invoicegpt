import React, { useState, useRef, useEffect } from 'react';
import { applyFormat, insertEmoji, insertLink, insertImage, insertTable, defaultEditorConfig } from '../../utils/editorUtils';
import styles from './EditorToolbar.module.css';

const EditorToolbar = ({ 
  editorRef, 
  formatState, 
  onFormatChange, 
  onContentChange,
  showAdvanced = true 
}) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showLinkDialog, setShowLinkDialog] = useState(false);
  const [showImageDialog, setShowImageDialog] = useState(false);
  const [showTableDialog, setShowTableDialog] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [tableRows, setTableRows] = useState(2);
  const [tableCols, setTableCols] = useState(2);
  
  const emojiPickerRef = useRef(null);
  const colorPickerRef = useRef(null);

  const { fontFamilies, fontSizes, colors, emojis } = defaultEditorConfig;

  // Handle clicks outside pickers
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target)) {
        setShowEmojiPicker(false);
      }
      if (colorPickerRef.current && !colorPickerRef.current.contains(event.target)) {
        setShowColorPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFormat = (type, value = null) => {
    applyFormat(type, value, editorRef, onFormatChange);
  };

  const handleEmojiInsert = (emoji) => {
    insertEmoji(emoji, editorRef, onFormatChange);
    setShowEmojiPicker(false);
  };

  const handleLinkInsert = () => {
    if (!linkUrl.trim()) return;
    
    insertLink(linkUrl, linkText || null, editorRef, onFormatChange);
    setShowLinkDialog(false);
    setLinkUrl('');
    setLinkText('');
  };

  const handleImageInsert = () => {
    if (!imageUrl.trim()) return;
    
    insertImage(imageUrl, imageAlt || 'Imagen', editorRef, onFormatChange);
    setShowImageDialog(false);
    setImageUrl('');
    setImageAlt('');
  };

  const handleTableInsert = () => {
    insertTable(tableRows, tableCols, editorRef, onFormatChange);
    setShowTableDialog(false);
    setTableRows(2);
    setTableCols(2);
  };

  return (
    <div className={styles.toolbar}>
      {/* Text Formatting */}
      <div className={styles.toolbarGroup}>
        <button 
          className={`${styles.toolbarButton} ${formatState.bold ? styles.active : ''}`}
          onClick={() => handleFormat('bold')}
          title="Negrita"
        >
          <strong>B</strong>
        </button>
        <button 
          className={`${styles.toolbarButton} ${formatState.italic ? styles.active : ''}`}
          onClick={() => handleFormat('italic')}
          title="Cursiva"
        >
          <em>I</em>
        </button>
        <button 
          className={`${styles.toolbarButton} ${formatState.underline ? styles.active : ''}`}
          onClick={() => handleFormat('underline')}
          title="Subrayado"
        >
          <u>U</u>
        </button>
        <button 
          className={`${styles.toolbarButton} ${formatState.strikethrough ? styles.active : ''}`}
          onClick={() => handleFormat('strikethrough')}
          title="Tachado"
        >
          <s>S</s>
        </button>
      </div>

      {/* Alignment */}
      <div className={styles.toolbarGroup}>
        <button 
          className={`${styles.toolbarButton} ${formatState.align === 'left' ? styles.active : ''}`}
          onClick={() => handleFormat('align', 'left')}
          title="Alinear izquierda"
        >
          ⬅️
        </button>
        <button 
          className={`${styles.toolbarButton} ${formatState.align === 'center' ? styles.active : ''}`}
          onClick={() => handleFormat('align', 'center')}
          title="Centrar"
        >
          ↔️
        </button>
        <button 
          className={`${styles.toolbarButton} ${formatState.align === 'right' ? styles.active : ''}`}
          onClick={() => handleFormat('align', 'right')}
          title="Alinear derecha"
        >
          ➡️
        </button>
      </div>

      {/* Lists and Blocks */}
      <div className={styles.toolbarGroup}>
        <button 
          className={`${styles.toolbarButton} ${formatState.orderedList ? styles.active : ''}`}
          onClick={() => handleFormat('orderedList')}
          title="Lista numerada"
        >
          1️⃣
        </button>
        <button 
          className={`${styles.toolbarButton} ${formatState.unorderedList ? styles.active : ''}`}
          onClick={() => handleFormat('unorderedList')}
          title="Lista con viñetas"
        >
          •️⃣
        </button>
        <button 
          className={`${styles.toolbarButton} ${formatState.blockquote ? styles.active : ''}`}
          onClick={() => handleFormat('blockquote')}
          title="Cita"
        >
          💬
        </button>
        <button 
          className={`${styles.toolbarButton} ${formatState.code ? styles.active : ''}`}
          onClick={() => handleFormat('code')}
          title="Código"
        >
          &lt;/&gt;
        </button>
      </div>

      {/* Font Controls */}
      <div className={styles.toolbarGroup}>
        <select 
          className={styles.toolbarSelect}
          value={formatState.fontFamily}
          onChange={(e) => handleFormat('fontFamily', e.target.value)}
          title="Fuente"
        >
          {fontFamilies.map(font => (
            <option key={font} value={font}>{font}</option>
          ))}
        </select>
        <select 
          className={styles.toolbarSelect}
          value={formatState.fontSize}
          onChange={(e) => handleFormat('fontSize', e.target.value)}
          title="Tamaño de fuente"
        >
          {fontSizes.map(size => (
            <option key={size} value={size}>{size}</option>
          ))}
        </select>
      </div>

      {/* Color and Media */}
      <div className={styles.toolbarGroup}>
        <div className={styles.colorPickerContainer}>
          <button 
            className={styles.toolbarButton}
            onClick={() => setShowColorPicker(!showColorPicker)}
            title="Color de texto"
            style={{ color: formatState.color }}
          >
            🎨
          </button>
          {showColorPicker && (
            <div ref={colorPickerRef} className={styles.colorPicker}>
              {colors.map(color => (
                <button
                  key={color}
                  className={styles.colorButton}
                  style={{ backgroundColor: color }}
                  onClick={() => {
                    handleFormat('color', color);
                    setShowColorPicker(false);
                  }}
                  title={color}
                />
              ))}
            </div>
          )}
        </div>
        
        <button 
          className={styles.toolbarButton}
          onClick={() => setShowLinkDialog(true)}
          title="Insertar enlace"
        >
          🔗
        </button>
        <button 
          className={styles.toolbarButton}
          onClick={() => setShowImageDialog(true)}
          title="Insertar imagen"
        >
          🖼️
        </button>
        <button 
          className={styles.toolbarButton}
          onClick={() => setShowTableDialog(true)}
          title="Insertar tabla"
        >
          📊
        </button>
        
        <div className={styles.emojiPickerContainer}>
          <button 
            className={styles.toolbarButton}
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            title="Insertar emoji"
          >
            😊
          </button>
          {showEmojiPicker && (
            <div ref={emojiPickerRef} className={styles.emojiPicker}>
              {emojis.map((emoji, index) => (
                <button
                  key={index}
                  className={styles.emojiButton}
                  onClick={() => handleEmojiInsert(emoji)}
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>
        
        <button 
          className={styles.toolbarButton}
          onClick={() => handleFormat('clearFormat')}
          title="Limpiar formato"
        >
          🧹
        </button>
      </div>

      {/* Link Dialog */}
      {showLinkDialog && (
        <div className={styles.dialogOverlay}>
          <div className={styles.dialog}>
            <h3>Insertar Enlace</h3>
            <input
              type="url"
              placeholder="https://ejemplo.com"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              className={styles.dialogInput}
            />
            <input
              type="text"
              placeholder="Texto del enlace (opcional)"
              value={linkText}
              onChange={(e) => setLinkText(e.target.value)}
              className={styles.dialogInput}
            />
            <div className={styles.dialogButtons}>
              <button onClick={handleLinkInsert} className={styles.dialogButton}>Insertar</button>
              <button onClick={() => setShowLinkDialog(false)} className={styles.dialogButton}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {/* Image Dialog */}
      {showImageDialog && (
        <div className={styles.dialogOverlay}>
          <div className={styles.dialog}>
            <h3>Insertar Imagen</h3>
            <input
              type="url"
              placeholder="https://ejemplo.com/imagen.jpg"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className={styles.dialogInput}
            />
            <input
              type="text"
              placeholder="Texto alternativo (opcional)"
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
              className={styles.dialogInput}
            />
            <div className={styles.dialogButtons}>
              <button onClick={handleImageInsert} className={styles.dialogButton}>Insertar</button>
              <button onClick={() => setShowImageDialog(false)} className={styles.dialogButton}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {/* Table Dialog */}
      {showTableDialog && (
        <div className={styles.dialogOverlay}>
          <div className={styles.dialog}>
            <h3>Insertar Tabla</h3>
            <div className={styles.tableInputs}>
              <div className={styles.inputGroup}>
                <label>Filas:</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={tableRows}
                  onChange={(e) => setTableRows(parseInt(e.target.value) || 1)}
                  className={styles.dialogInput}
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Columnas:</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={tableCols}
                  onChange={(e) => setTableCols(parseInt(e.target.value) || 1)}
                  className={styles.dialogInput}
                />
              </div>
            </div>
            <div className={styles.dialogButtons}>
              <button onClick={handleTableInsert} className={styles.dialogButton}>Insertar</button>
              <button onClick={() => setShowTableDialog(false)} className={styles.dialogButton}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorToolbar; 