/**
 * Utilidades para el editor WYSIWYG
 * Funciones reutilizables para manejo de contenido editable
 */

/**
 * Ejecuta un comando del editor
 * @param {string} command - Comando a ejecutar
 * @param {string} value - Valor opcional para el comando
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 */
export const execCommand = (command, value = null, editorRef) => {
  if (!editorRef?.current) return;
  
  editorRef.current.focus();
  document.execCommand(command, false, value);
};

/**
 * Obtiene el estado actual del formato del editor
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 * @returns {Object} Estado del formato
 */
export const getFormatState = (editorRef) => {
  if (!editorRef?.current) return {};

  return {
    bold: document.queryCommandState('bold'),
    italic: document.queryCommandState('italic'),
    underline: document.queryCommandState('underline'),
    strikethrough: document.queryCommandState('strikeThrough'),
    align: getAlignment(),
    orderedList: document.queryCommandState('insertOrderedList'),
    unorderedList: document.queryCommandState('insertUnorderedList'),
    blockquote: isInBlockquote(editorRef),
    code: isInCode(editorRef),
    fontSize: document.queryCommandValue('fontSize') || '16px',
    fontFamily: document.queryCommandValue('fontName') || 'Arial',
    color: document.queryCommandValue('foreColor') || '#000000'
  };
};

/**
 * Obtiene la alineación actual del texto
 * @returns {string} Alineación actual
 */
export const getAlignment = () => {
  if (document.queryCommandState('justifyCenter')) return 'center';
  if (document.queryCommandState('justifyRight')) return 'right';
  if (document.queryCommandState('justifyLeft')) return 'left';
  return 'left';
};

/**
 * Verifica si el cursor está dentro de un blockquote
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 * @returns {boolean} True si está en blockquote
 */
export const isInBlockquote = (editorRef) => {
  const selection = window.getSelection();
  if (!selection.rangeCount) return false;
  
  let element = selection.getRangeAt(0).commonAncestorContainer;
  while (element && element !== editorRef.current) {
    if (element.tagName === 'BLOCKQUOTE') return true;
    element = element.parentNode;
  }
  return false;
};

/**
 * Verifica si el cursor está dentro de un elemento code
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 * @returns {boolean} True si está en code
 */
export const isInCode = (editorRef) => {
  const selection = window.getSelection();
  if (!selection.rangeCount) return false;
  
  let element = selection.getRangeAt(0).commonAncestorContainer;
  while (element && element !== editorRef.current) {
    if (element.tagName === 'CODE') return true;
    element = element.parentNode;
  }
  return false;
};

/**
 * Aplica formato de texto
 * @param {string} type - Tipo de formato
 * @param {string} value - Valor opcional
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 * @param {Function} updateFormatState - Función para actualizar el estado
 */
export const applyFormat = (type, value = null, editorRef, updateFormatState) => {
  switch (type) {
    case 'bold':
      execCommand('bold', null, editorRef);
      break;
    case 'italic':
      execCommand('italic', null, editorRef);
      break;
    case 'underline':
      execCommand('underline', null, editorRef);
      break;
    case 'strikethrough':
      execCommand('strikeThrough', null, editorRef);
      break;
    case 'align':
      execCommand(`justify${value.charAt(0).toUpperCase() + value.slice(1)}`, null, editorRef);
      break;
    case 'orderedList':
      execCommand('insertOrderedList', null, editorRef);
      break;
    case 'unorderedList':
      execCommand('insertUnorderedList', null, editorRef);
      break;
    case 'blockquote':
      if (isInBlockquote(editorRef)) {
        execCommand('formatBlock', '<p>', editorRef);
      } else {
        execCommand('formatBlock', '<blockquote>', editorRef);
      }
      break;
    case 'code':
      applyCodeFormat(editorRef);
      break;
    case 'fontSize':
      execCommand('fontSize', value, editorRef);
      break;
    case 'fontFamily':
      execCommand('fontName', value, editorRef);
      break;
    case 'color':
      execCommand('foreColor', value, editorRef);
      break;
    case 'clearFormat':
      execCommand('removeFormat', null, editorRef);
      break;
  }
  
  if (updateFormatState) {
    updateFormatState();
  }
};

/**
 * Aplica formato de código
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 */
export const applyCodeFormat = (editorRef) => {
  if (!editorRef?.current) return;
  
  const selection = window.getSelection();
  if (!selection.rangeCount) return;
  
  const range = selection.getRangeAt(0);
  
  if (isInCode(editorRef)) {
    // Remove code formatting
    const codeElement = range.commonAncestorContainer.closest('code');
    if (codeElement) {
      const textContent = codeElement.textContent;
      const textNode = document.createTextNode(textContent);
      codeElement.parentNode.replaceChild(textNode, codeElement);
      range.selectNodeContents(textNode);
      range.collapse(false);
      selection.removeAllRanges();
      selection.addRange(range);
    }
  } else {
    // Add code formatting
    if (selection.toString().length > 0) {
      const codeElement = document.createElement('code');
      codeElement.textContent = selection.toString();
      range.deleteContents();
      range.insertNode(codeElement);
    } else {
      const codeElement = document.createElement('code');
      codeElement.textContent = 'código';
      range.insertNode(codeElement);
      const newRange = document.createRange();
      newRange.selectNodeContents(codeElement);
      selection.removeAllRanges();
      selection.addRange(newRange);
    }
  }
};

/**
 * Inserta un emoji en el editor
 * @param {string} emoji - Emoji a insertar
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 * @param {Function} updateFormatState - Función para actualizar el estado
 */
export const insertEmoji = (emoji, editorRef, updateFormatState) => {
  if (!editorRef?.current) return;
  
  const selection = window.getSelection();
  if (selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);
    range.deleteContents();
    range.insertNode(document.createTextNode(emoji));
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  }
  
  if (updateFormatState) {
    updateFormatState();
  }
};

/**
 * Inserta un enlace en el editor
 * @param {string} url - URL del enlace
 * @param {string} text - Texto del enlace (opcional)
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 * @param {Function} updateFormatState - Función para actualizar el estado
 */
export const insertLink = (url, text = null, editorRef, updateFormatState) => {
  if (!url.trim() || !editorRef?.current) return;
  
  const selection = window.getSelection();
  if (!selection.rangeCount) return;
  
  const range = selection.getRangeAt(0);
  
  if (selection.toString().length > 0) {
    execCommand('createLink', url, editorRef);
  } else {
    const linkElement = document.createElement('a');
    linkElement.href = url;
    linkElement.textContent = text || url;
    range.insertNode(linkElement);
  }
  
  if (updateFormatState) {
    updateFormatState();
  }
};

/**
 * Inserta una imagen en el editor
 * @param {string} src - URL de la imagen
 * @param {string} alt - Texto alternativo
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 * @param {Function} updateFormatState - Función para actualizar el estado
 */
export const insertImage = (src, alt = 'Imagen', editorRef, updateFormatState) => {
  if (!src.trim() || !editorRef?.current) return;
  
  const imgElement = document.createElement('img');
  imgElement.src = src;
  imgElement.alt = alt;
  imgElement.style.maxWidth = '100%';
  imgElement.style.height = 'auto';
  
  const selection = window.getSelection();
  if (selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);
    range.insertNode(imgElement);
  }
  
  if (updateFormatState) {
    updateFormatState();
  }
};

/**
 * Inserta una tabla en el editor
 * @param {number} rows - Número de filas
 * @param {number} cols - Número de columnas
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 * @param {Function} updateFormatState - Función para actualizar el estado
 */
export const insertTable = (rows = 2, cols = 2, editorRef, updateFormatState) => {
  if (!editorRef?.current) return;
  
  let tableHTML = '<table style="border-collapse: collapse; width: 100%; margin: 10px 0;">';
  
  for (let i = 0; i < rows; i++) {
    tableHTML += '<tr>';
    for (let j = 0; j < cols; j++) {
      const cellContent = i === 0 ? `Encabezado ${j + 1}` : `Celda ${i + 1}-${j + 1}`;
      const tag = i === 0 ? 'th' : 'td';
      tableHTML += `<${tag} style="border: 1px solid #ddd; padding: 8px;">${cellContent}</${tag}>`;
    }
    tableHTML += '</tr>';
  }
  
  tableHTML += '</table>';
  
  const selection = window.getSelection();
  if (selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = tableHTML;
    const tableElement = tempDiv.firstElementChild;
    range.insertNode(tableElement);
  }
  
  if (updateFormatState) {
    updateFormatState();
  }
};

/**
 * Limpia el contenido del editor
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 */
export const clearEditor = (editorRef) => {
  if (editorRef?.current) {
    editorRef.current.innerHTML = '';
  }
};

/**
 * Obtiene el contenido HTML del editor
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 * @returns {string} Contenido HTML
 */
export const getEditorContent = (editorRef) => {
  return editorRef?.current?.innerHTML || '';
};

/**
 * Establece el contenido HTML del editor
 * @param {string} content - Contenido HTML
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 */
export const setEditorContent = (content, editorRef) => {
  if (editorRef?.current) {
    editorRef.current.innerHTML = content || '';
  }
};

/**
 * Obtiene el contenido de texto plano del editor
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 * @returns {string} Contenido de texto plano
 */
export const getEditorText = (editorRef) => {
  return editorRef?.current?.textContent || '';
};

/**
 * Verifica si el editor está vacío
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 * @returns {boolean} True si está vacío
 */
export const isEditorEmpty = (editorRef) => {
  const content = getEditorText(editorRef);
  return !content.trim();
};

/**
 * Guarda la posición del cursor
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 * @returns {Object} Información de la posición del cursor
 */
export const saveSelection = (editorRef) => {
  if (!editorRef?.current) return null;
  
  const selection = window.getSelection();
  if (!selection.rangeCount) return null;
  
  const range = selection.getRangeAt(0);
  const preSelectionRange = range.cloneRange();
  preSelectionRange.selectNodeContents(editorRef.current);
  preSelectionRange.setEnd(range.startContainer, range.startOffset);
  
  return {
    start: preSelectionRange.toString().length,
    end: preSelectionRange.toString().length + range.toString().length
  };
};

/**
 * Restaura la posición del cursor
 * @param {Object} savedSelection - Información de la posición guardada
 * @param {HTMLElement} editorRef - Referencia al elemento editor
 */
export const restoreSelection = (savedSelection, editorRef) => {
  if (!savedSelection || !editorRef?.current) return;
  
  const selection = window.getSelection();
  const range = document.createRange();
  
  let charIndex = 0;
  const walker = document.createTreeWalker(
    editorRef.current,
    NodeFilter.SHOW_TEXT,
    null,
    false
  );
  
  let node;
  let startNode = null;
  let startOffset = 0;
  let endNode = null;
  let endOffset = 0;
  
  while (node = walker.nextNode()) {
    const nodeLength = node.length;
    if (!startNode && charIndex + nodeLength >= savedSelection.start) {
      startNode = node;
      startOffset = savedSelection.start - charIndex;
    }
    if (!endNode && charIndex + nodeLength >= savedSelection.end) {
      endNode = node;
      endOffset = savedSelection.end - charIndex;
      break;
    }
    charIndex += nodeLength;
  }
  
  if (startNode && endNode) {
    range.setStart(startNode, startOffset);
    range.setEnd(endNode, endOffset);
    selection.removeAllRanges();
    selection.addRange(range);
  }
};

/**
 * Configuración por defecto del editor
 */
export const defaultEditorConfig = {
  fontFamilies: [
    'Arial', 'Times New Roman', 'Courier New', 'Georgia', 'Verdana', 'Helvetica'
  ],
  fontSizes: ['12px', '14px', '16px', '18px', '20px', '24px', '28px', '32px'],
  colors: [
    '#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF',
    '#FFA500', '#800080', '#008000', '#FFC0CB', '#A52A2A', '#808080', '#FFFFFF'
  ],
  emojis: [
    '😊', '😂', '🤣', '❤️', '😍', '🙌', '👍', '😒', '😘', '💪',
    '😎', '🎉', '🔥', '😅', '✨', '💯', '⭐', '🙏', '👏', '🤔',
    '😭', '🥺', '😤', '💕', '😀', '😃', '😄', '😁', '😆', '😉'
  ]
};

export default {
  execCommand,
  getFormatState,
  getAlignment,
  isInBlockquote,
  isInCode,
  applyFormat,
  applyCodeFormat,
  insertEmoji,
  insertLink,
  insertImage,
  insertTable,
  clearEditor,
  getEditorContent,
  setEditorContent,
  getEditorText,
  isEditorEmpty,
  saveSelection,
  restoreSelection,
  defaultEditorConfig
}; 