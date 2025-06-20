import React, { useState, useRef, useEffect } from 'react';
import CarouselSelector from '../FileInput/selectInfoToProcces/CarouselSelector';
import ReactDOMServer from 'react-dom/server';

// import { ReactComponent as IgualA } from "../../../../assets/IgualA.svg";

import  IgualA from "../../../../assets/IgualA.svg";
import  DistintoDe from "../../../../assets/DistintoDe.svg";
import  MayorA from "../../../../assets/MayorA.svg";
import  MenorA from "../../../../assets/MenorA.svg";
import  MayorOIGualQue from "../../../../assets/MayorOIgualQue.svg";
import  MenorOIGualQue from "../../../../assets/MenorOIgualQue.svg";
import  Entre from "../../../../assets/Entre.svg";
import  NoEntre from "../../../../assets/NoEntre.svg";
import  In from "../../../../assets/En.svg";
import  NoEn from "../../../../assets/NoEn.svg";
import  Contiene from "../../../../assets/Contiene.svg";
import  NoContiene from "../../../../assets/NoContiene.svg";
import  ComienzaCon from "../../../../assets/EmpiezaCon.svg";
import  TerminaCon from "../../../../assets/TerminaCon.svg";
import  CoincideConRegex from "../../../../assets/CoincideConLaExpresionRegular.svg";
import  Antes from "../../../../assets/Antes.svg";
import  Despues from "../../../../assets/Despues.svg";
import  EnFechaEspecifica from "../../../../assets/EnFechaEspecifica.svg";
import  EntreFechas from "../../../../assets/EntreFechas.svg";
import  DiaDeLaSemana from "../../../../assets/DiaDeLaSemana.svg";
import  EsNulo from "../../../../assets/EsNulo.svg";
import  NoEsNulo from "../../../../assets/NoEsNulo.svg";


const MentionInput = ({
    mentionOptions = [],
  conditionalOptions = [],
  onTextChange,
  onPlainTextChange,
  textConfiguration,
  showConditionals = true,
}) => {
  const [htmlContent, setHtmlContent] = useState('');
  const [plainText,setPlainText] = useState('')
  const editableRef = useRef(null);
  const [showMentionMenu, setShowMentionMenu] = useState(false);
const [mentionPosition, setMentionPosition] = useState({ top: 0, left: 0 });
const [mentionTriggerIndex, setMentionTriggerIndex] = useState(null);
const [mentionSearch, setMentionSearch] = useState('');
const [caretOffset, setCaretOffset] = useState(0);
const [showCarouselSelector, setShowCarouselSelector] = useState(false);
const [operatorTriggerIndex, setOperatorTriggerIndex] = useState(null);
const [operatorSearch, setOperatorSearch] = useState('');

const iconsMap = {
  "Igual a":IgualA,
  DistintoDe,
};

useEffect(() => {
  setHtmlContent(textConfiguration);
  if (editableRef.current) {
    editableRef.current.innerHTML = textConfiguration;
  }
}, []); // Opcional: puedes incluir `textConfiguration` si quieres que reaccione a cambios externos


useEffect(() => {
  if(htmlContent != '') {

    onTextChange(htmlContent)
  }
    onPlainTextChange(new DOMParser().parseFromString(htmlContent, 'text/html').body.textContent || '')
    setPlainText(new DOMParser().parseFromString(htmlContent, 'text/html').body.textContent || '')
    
}, [htmlContent])

const handleInput = () => {
  const element = editableRef.current;
  if (!element) return;

  const selection = window.getSelection();
  if (!selection.rangeCount) return;
  const range = selection.getRangeAt(0);

  // Obtener posición caret en texto plano
  const preCaretRange = range.cloneRange();
  preCaretRange.selectNodeContents(element);
  preCaretRange.setEnd(range.endContainer, range.endOffset);
  const caretOffsetLocal = preCaretRange.toString().length;
  setCaretOffset(caretOffsetLocal);

  const content = element.innerText;

  // Buscar si hay @ válido antes del caret (inicio o espacio) y extraer texto para filtro
  const textBeforeCaret = content.slice(0, caretOffsetLocal);
  const mentionMatch = textBeforeCaret.match(/(?:^|\s)@(\w*)$/);

  if (mentionMatch) {
    setShowMentionMenu(true);
    setMentionTriggerIndex(caretOffsetLocal - mentionMatch[1].length - 1);
    setMentionSearch(mentionMatch[1]);

    const rect = range.getBoundingClientRect();
    setMentionPosition({ top: rect.bottom + window.scrollY, left: rect.left + window.scrollX });
  } else {
    setShowMentionMenu(false);
    setMentionSearch('');
    setMentionTriggerIndex(null);
  }

  const hashMatch = textBeforeCaret.match(/(?:^|\s)#(\w*)$/);
  if (hashMatch) {
    setShowCarouselSelector(true);
    setOperatorTriggerIndex(caretOffsetLocal - hashMatch[1].length - 1);
    setOperatorSearch(hashMatch[1]);
  } else {
    setShowCarouselSelector(false);
    setOperatorTriggerIndex(null);
    setOperatorSearch('');
  }

  // Solo transformar texto plano de menciones, sin eliminar HTML existente como spans o imgs
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null);
  const nodesToReplace = [];

  while (walker.nextNode()) {
    const node = walker.currentNode;

    // Saltar nodos que están dentro de spans operator o mention
    if (
      node.parentElement.closest('.mention') ||
      node.parentElement.closest('.operator')
    ) {
      continue;
    }

    mentionOptions.forEach(({ title }) => {
      const regex = new RegExp(`@${title}(?!\\S)`, 'g');
      if (regex.test(node.nodeValue)) {
        nodesToReplace.push({ node, title });
      }
    });
  }

  // Reemplazar menciones detectadas por spans (solo en texto plano, preservando HTML como img)
  nodesToReplace.forEach(({ node, title }) => {
    const span = document.createElement('span');
    span.className = 'mention';
    span.textContent = `@${title}`;
    span.contentEditable = 'false';

    const parts = node.nodeValue.split(new RegExp(`@${title}(?!\\S)`));
    const frag = document.createDocumentFragment();

    parts.forEach((part, index) => {
      if (part) frag.appendChild(document.createTextNode(part));
      if (index < parts.length - 1) frag.appendChild(span.cloneNode(true));
    });

    node.parentNode.replaceChild(frag, node);
  });

  // Restaurar cursor a la posición original
  let charIndex = 0;
  const walker2 = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null);
  let node2, found = false;

  while (!found && (node2 = walker2.nextNode())) {
    const nextCharIndex = charIndex + node2.length;

    if (caretOffsetLocal <= nextCharIndex) {
      const offsetInNode = caretOffsetLocal - charIndex;

      const newRange = document.createRange();
      newRange.setStart(node2, offsetInNode);
      newRange.collapse(true);

      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(newRange);

      found = true;
    }

    charIndex += node2.length;
  }

  setHtmlContent(element.innerHTML);
};



const handleMentionSelect = (title) => {
  const element = editableRef.current;
  if (!element || mentionTriggerIndex === null) return;

  // Aquí usas caretOffset del estado React
  const currentCaretOffset = caretOffset;

  const content = element.innerText;
  const before = content.slice(0, mentionTriggerIndex);
  const after = content.slice(currentCaretOffset);

  const updatedText = `${before}@${title} ${after}`;

  element.innerText = updatedText;

  setShowMentionMenu(false);
  setMentionTriggerIndex(null);
  setMentionSearch('');

  const pos = before.length + title.length + 2;
  placeCaretAtPosition(element, pos);

  handleInput();
};


const placeCaretAtPosition = (el, chars) => {
  el.focus();
  const selection = window.getSelection();
  const range = document.createRange();

  let nodeStack = [el];
  let charCount = 0;
  let node, foundNode = null, offsetInNode = 0;

  while (nodeStack.length && !foundNode) {
    node = nodeStack.pop();

    if (node.nodeType === 3) { // Text node
      const nextCharCount = charCount + node.length;
      if (chars <= nextCharCount) {
        foundNode = node;
        offsetInNode = chars - charCount;
      } else {
        charCount = nextCharCount;
      }
    } else {
      let i = node.childNodes.length;
      while (i--) {
        nodeStack.push(node.childNodes[i]);
      }
    }
  }

  if (foundNode) {
    range.setStart(foundNode, offsetInNode);
    range.collapse(true);

    selection.removeAllRanges();
    selection.addRange(range);
  }
};



const handleOperatorSelect = (operatorObj) => {
  const element = editableRef.current;
  if (!element || operatorTriggerIndex === null) return;

  const { description, title } = operatorObj;
  const iconSrc = iconsMap[description];
  const sel = window.getSelection();
  if (!sel.rangeCount) return;
  const range = sel.getRangeAt(0);

  const span = document.createElement('span');
  span.className = 'operator';
  span.setAttribute('contenteditable', 'false');
  span.setAttribute('data-title', title);
  span.style.display = 'inline-flex';
  span.style.alignItems = 'center';
  span.style.marginRight = '4px';

  if (iconSrc) {
    const img = document.createElement('img');
    img.src = iconSrc;
    img.alt = title;
    img.style.width = '16px';
    img.style.height = '16px';
    img.style.marginRight = '4px';
    span.appendChild(img);
  }

  span.appendChild(document.createTextNode(description));

  range.deleteContents();
  range.insertNode(span);
  // console.log('Después de insertar span:', element.innerHTML);
  const space = document.createTextNode(' ');
  range.setStartAfter(span);
  range.collapse(true);
  range.insertNode(space);

  sel.removeAllRanges();
  sel.addRange(range);

  setShowCarouselSelector(false);
  setOperatorTriggerIndex(null);
  setOperatorSearch('');

  handleInput();
  console.log('Después de handleInput:', element.innerHTML);
};


  return (
    <div style={{ width: '100%' }}>
      
      <div
        ref={editableRef}
        contentEditable
        onInput={handleInput}
        style={{
          border: '1px solid #ccc',
          padding: '8px',
          minHeight: '100px',
          borderRadius: '4px',
          width: '100%',
        }}
        suppressContentEditableWarning={true}
      />
      {/* <p><strong>Contenido HTML:</strong></p>
      <pre>{htmlContent}</pre>
      <br />
      <pre>{plainText}</pre> */}

{showCarouselSelector && (
  <div
    style={{
      position: 'absolute',

      background: 'white',
      border: '1px solid #ccc',
      borderRadius: '4px',
      zIndex: 1000,
      maxHeight: '150px',
      overflowY: 'auto',
      minWidth: '150px'
    }}
  >
    <CarouselSelector setShowCarousel={setShowCarouselSelector}  setSelectedOperator={handleOperatorSelect}/>
  </div>
)}

{showMentionMenu && (
  <div
    style={{
      position: 'absolute',

      background: 'white',
      border: '1px solid #ccc',
      borderRadius: '4px',
      zIndex: 1000,
      maxHeight: '150px',
      overflowY: 'auto',
      minWidth: '150px'
    }}
  >
    {mentionOptions
      .filter(option =>
        option.title.toLowerCase().startsWith(mentionSearch.toLowerCase())
      )
      .map((option) => (
        <div
          key={option.title}
          style={{ padding: '4px 8px', cursor: 'pointer' }}
          onClick={() => handleMentionSelect(option.title)}
        >
          @{option.title}
        </div>
      ))}
  </div>
)}



      <style>{`
        .mention {
          background-color: #e0f3ff;
          color: #007acc;
          padding: 2px 4px;
          border-radius: 4px;
          white-space: pre;
        }
      `}</style>
    </div>
  );
};

export default MentionInput;
