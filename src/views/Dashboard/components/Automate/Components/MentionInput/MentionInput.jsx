// import React, { useEffect, useRef, useState } from "react";
// import styles from "./MentionInput.module.css";
// import { ReactComponent as IgualA } from "../../../../assets/IgualA.svg";
// import { ReactComponent as DistintoDe } from "../../../../assets/DistintoDe.svg";
// import { ReactComponent as MayorA } from "../../../../assets/MayorA.svg";
// import { ReactComponent as MenorA } from "../../../../assets/MenorA.svg";
// import { ReactComponent as MayorOIGualQue } from "../../../../assets/MayorOIgualQue.svg";
// import { ReactComponent as MenorOIGualQue } from "../../../../assets/MenorOIgualQue.svg";
// import { ReactComponent as Entre } from "../../../../assets/Entre.svg";
// import { ReactComponent as NoEntre } from "../../../../assets/NoEntre.svg";
// import { ReactComponent as In } from "../../../../assets/En.svg";
// import { ReactComponent as NoEn } from "../../../../assets/NoEn.svg";
// import { ReactComponent as Contiene } from "../../../../assets/Contiene.svg";
// import { ReactComponent as NoContiene } from "../../../../assets/NoContiene.svg";
// import { ReactComponent as ComienzaCon } from "../../../../assets/EmpiezaCon.svg";
// import { ReactComponent as TerminaCon } from "../../../../assets/TerminaCon.svg";
// import { ReactComponent as CoincideConRegex } from "../../../../assets/CoincideConLaExpresionRegular.svg";
// import { ReactComponent as Antes } from "../../../../assets/Antes.svg";
// import { ReactComponent as Despues } from "../../../../assets/Despues.svg";
// import { ReactComponent as EnFechaEspecifica } from "../../../../assets/EnFechaEspecifica.svg";
// import { ReactComponent as EntreFechas } from "../../../../assets/EntreFechas.svg";
// import { ReactComponent as DiaDeLaSemana } from "../../../../assets/DiaDeLaSemana.svg";
// import { ReactComponent as EsNulo } from "../../../../assets/EsNulo.svg";
// import { ReactComponent as NoEsNulo } from "../../../../assets/NoEsNulo.svg";
// import { useTranslation } from "react-i18next";
// import ReactDOMServer from "react-dom/server";

// const MentionInput = ({
//   mentionOptions = [],
//   conditionalOptions = [],
//   onTextChange,
//   textConfiguration,
//   showConditionals = true,
// }) => {
//   const [t] = useTranslation('AutomatesComponent')
// console.log('textConfigurationtextConfiguration',textConfiguration)
     
//   const operatorOptions = [
//     { icon: IgualA, description: t('equalTo'), title: "=" },
//     { icon: DistintoDe, description: t('differentFrom'), title: "!=" },
//     { icon: MayorA, description: t('greaterThan'), title: ">" },
//     { icon: MenorA, description: t('lessThan'), title: "<" },
//     { icon: MayorOIGualQue, description: t('greaterThanOrEqual'), title: ">=" },
//     { icon: MenorOIGualQue, description: t('lessThanOrEqual'), title: "<=" },
//     { icon: Entre, description: t('between'), title: "between" },
//     { icon: NoEntre, description: t('notBetween'), title: "not between" },
//     { icon: In, description: t('in'), title: "in" },
//     { icon: NoEn, description: t('notIn'), title: "not in" },
//     { icon: Contiene, description: t('contain'), title: "contains" },
//     { icon: NoContiene, description: t('notContains'), title: "not contains" },
//     { icon: ComienzaCon, description: t('startsWith'), title: "starts with" },
//     { icon: TerminaCon, description: t('endsWith'), title: "ends with" },
//     { icon: CoincideConRegex, description: t('matchesReges'), title: "matches regex", },
//     { icon: Antes, description: t('before'), title: "before" },
//     { icon: Despues, description:t('after'), title: "after" },
//     { icon: EnFechaEspecifica, description: t('onSpecificDate'), title: "on" },
//     { icon: EntreFechas, description: t('betweenDates'), title: "between dates" },
//     { icon: DiaDeLaSemana, description: t('dayOfTheWeek'), title: "day of week", },
//     { icon: EsNulo, description: t('isNull'), title: "is null" },
//     { icon: NoEsNulo, description: t('isNotNull'), title: "is not null" },
//   ];

//   const [showSuggestions, setShowSuggestions] = useState(false);
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [suggestionType, setSuggestionType] = useState(null); // 'mention' o 'conditional'
//   const [render, setRender] = useState(false);
//   const contentRef = useRef(null);

//   const normalizedMentions = mentionOptions.map(option =>
//     typeof option === "string" ? { title: option } : option
//   );

//   const normalizedConditionals = conditionalOptions.map(option =>
//     typeof option === "string" ? { title: option } : option
//   );

//   const normalizedOperators = operatorOptions.map(option =>
//     typeof option === "string" ? { title: option } : option
//   );


//   const handleInput = () => {
//     const contentEl = contentRef.current;
//     if (!contentEl) return;
//     removeNestedSpans(); 
//     const text = contentEl.innerText;
//     if (onTextChange) onTextChange(text);

//     const selection = window.getSelection();
//     if (!selection.rangeCount) return;

//     const caretNode = selection.anchorNode;
//     const caretOffset = selection.anchorOffset;
//     const textUpToCursor = caretNode?.textContent?.slice(0, caretOffset) || "";

//     const atMatch = textUpToCursor.match(/@(\w*)$/);
//     const hashMatch = showConditionals && textUpToCursor.match(/#(\w*)$/);

//     if (atMatch) {
//       const word = atMatch[1].toLowerCase();
//       const filtered = normalizedMentions.filter(option =>
//         option.title.toLowerCase().startsWith(word)
//       );
//       setFilteredOptions(filtered);
//       setSuggestionType("mention");
//       setShowSuggestions(true);
//     } else if (hashMatch) {
//       const word = hashMatch[1].toLowerCase();
//       const filtered = normalizedOperators.filter(option =>
//         option.title.toLowerCase().startsWith(word)
//       );
      
//       setFilteredOptions(filtered);
//       setSuggestionType("operator");

//       setShowSuggestions(true);
//     } else {
//       setShowSuggestions(false);
//       setSuggestionType(null);
//     }

//     applyMentions(contentEl);
//   };

//   const insertMention = (title) => {
//     const symbol = suggestionType === "mention" ? "@" : suggestionType === "operator" ? "#" : "";
//     const matchPattern = suggestionType === "mention" ? /@(\w*)$/ : /#(\w*)$/;
  
//     const selection = window.getSelection();
//     if (!selection.rangeCount) return;
  
//     const range = selection.getRangeAt(0);
//     const node = range.startContainer;
//     const offset = range.startOffset;
  
//     const text = node.textContent;
//     const match = text.slice(0, offset).match(matchPattern);
//     if (!match) return;
  
//     const start = offset - match[0].length;
//     range.setStart(node, start);
//     range.setEnd(node, offset);
//     range.deleteContents();
  
//     // ⬇️ Buscar el operador completo con icono
//     const operator = operatorOptions.find(op => op.title === title);
//     const span = document.createElement("span");
//     span.className = suggestionType === "mention" ? styles.mention : styles.operator;

  
//     if (suggestionType === "operator" && operator) {
//       const IconComponent = operator.icon;
//       const iconElement = (
//         <IconComponent className={styles.iconInline} />
//       );
  
//       // Renderizar SVG dentro del span (convertimos a HTML con ReactDOMServer)
//       const container = document.createElement("div");
//       container.innerHTML = ReactDOMServer.renderToStaticMarkup(iconElement);
//       span.appendChild(container.firstChild); // SVG
//     }
  
//     span.appendChild(document.createTextNode(`${symbol}${title}`));
  
//     const space = document.createTextNode(" ");
//     range.insertNode(space);
//     range.insertNode(span);
  
//     range.setStartAfter(space);
//     range.setEndAfter(space);
//     selection.removeAllRanges();
//     selection.addRange(range);
  
//     setShowSuggestions(false);
//     contentRef.current.focus();
  
//     if (onTextChange && contentRef.current) {
//       onTextChange(contentRef.current.innerText);
//     }
//   };
  
//   const removeNestedSpans = () => {
//     const spans = contentRef.current?.querySelectorAll("span span");
//     spans?.forEach(nestedSpan => {
//       const parent = nestedSpan.parentNode;
//       while (nestedSpan.firstChild) {
//         parent.insertBefore(nestedSpan.firstChild, nestedSpan);
//       }
//       parent.removeChild(nestedSpan);
//     });
//   };
  
 
// const applyMentions = (container) => {
//   const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
//   let node;

//   while ((node = walker.nextNode())) {
//     if (
//       node.parentNode?.classList.contains(styles.mention) ||
//       node.parentNode?.classList.contains(styles.operator)
//     ) continue;

//     [...normalizedMentions, ...normalizedOperators].forEach(({ title }) => {
//       ["@", "#"].forEach((symbol) => {
//         const mentionText = `${symbol}${title}`;
//         if (node.textContent.includes(mentionText)) {
//           const parts = node.textContent.split(mentionText);
//           if (parts.length > 1) {
//             const fragment = document.createDocumentFragment();
//             parts.forEach((part, i) => {
//               fragment.appendChild(document.createTextNode(part));
//               if (i < parts.length - 1) {
//                 const span = document.createElement("span");
//                 span.className = symbol === "@"
//                   ? styles.mention
//                   : symbol === "#"
//                   ? styles.operator
//                   : "";

//                 if (symbol === "#" && operatorOptions) {
//                   const operator = operatorOptions.find(op => op.title === title);
//                   if (operator) {
//                     const IconComponent = operator.icon;
//                     const iconElement = (
//                       <IconComponent className={styles.iconInline} />
//                     );
//                     const container = document.createElement("div");
//                     container.innerHTML = ReactDOMServer.renderToStaticMarkup(iconElement);
//                     span.appendChild(container.firstChild);
//                   }
//                 }

//                 span.appendChild(document.createTextNode(mentionText));
//                 fragment.appendChild(span);
//               }
//             });
//             const parent = node.parentNode;
//             if (parent) parent.replaceChild(fragment, node);
//           }
//         }
//       });
//     });
//   }
// };

// useEffect(() => {
//   if (textConfiguration && contentRef.current && !render) {
//     contentRef.current.innerText = textConfiguration;

//     // Defer applyMentions until the DOM is truly updated
//     setTimeout(() => {
//       requestAnimationFrame(() => {
//         applyMentions(contentRef.current);
//         setRender(true);
//       });
//     }, 10);
    
//   }
// }, [textConfiguration]);


//   return (
//     <div className={styles.wrapper}>
//       <div
//         contentEditable
//         className={styles.input}
//         ref={contentRef}
//         onInput={handleInput}
//         placeholder="Escribe algo con @... o #..."
//         suppressContentEditableWarning
//       ></div>

// {showSuggestions && (
//   suggestionType === "mention" ? (
//     <ul className={styles.suggestions}>
//       {filteredOptions.map((option) => (
//         <li key={option.title} onClick={() => insertMention(option.title)}>
//           {option.title}
//         </li>
//       ))}
//     </ul>
//   ) : (
//     <div className={styles.conditionalSuggestions}>
//       {filteredOptions.map((option) => (
//         <div
//           key={option.title}
//           className={styles.conditionalOption}
//           onClick={() => insertMention(option.title)}
//         >
//           <option.icon className={styles.icon} />
//           <span>{option.description}</span>
//         </div>
//       ))}
//     </div>
//   )
// )}

//     </div>
//   );
// };

// export default MentionInput;



import React, { useState, useRef, useEffect } from 'react';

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


console.log('textConfiguration',textConfiguration)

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
  const caretOffset = preCaretRange.toString().length;
  const caretOffsetLocal = preCaretRange.toString().length;
  setCaretOffset(caretOffsetLocal);
  
  const content = element.innerText;

  // Buscar si hay @ válido antes del caret (inicio o espacio) y extraer texto para filtro
  const textBeforeCaret = content.slice(0, caretOffset);
  const mentionMatch = textBeforeCaret.match(/(?:^|\s)@(\w*)$/);

  if (mentionMatch) {
    setShowMentionMenu(true);
    setMentionTriggerIndex(caretOffset - mentionMatch[1].length - 1);
    setMentionSearch(mentionMatch[1]);

    // Posicionar menú en caret
    const rect = range.getBoundingClientRect();
    setMentionPosition({ top: rect.bottom + window.scrollY, left: rect.left + window.scrollX });
  } else {
    setShowMentionMenu(false);
    setMentionSearch('');
    setMentionTriggerIndex(null);
  }

  // Reemplazar menciones por spans con clase y espacio después si es al final
  const sortedMentions = [...mentionOptions].sort(
    (a, b) => b.title.length - a.title.length
  );

  let newContent = content;
  sortedMentions.forEach(({ title }) => {
    const escapedTitle = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const mentionRegex = new RegExp(`@${escapedTitle}(?!\\S)`, 'g');
    newContent = newContent.replace(mentionRegex, (match, offset, string) => {
      const isEnd = offset + match.length === string.length;
      return `<span class="mention">@${title}</span>${isEnd ? '&nbsp;' : ''}`;
    });
  });

  // Reemplazar contenido editable con spans
  element.innerHTML = newContent;

  // Restaurar cursor a la posición original
  let charIndex = 0;
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null);
  let node;
  let found = false;

  while (!found && (node = walker.nextNode())) {
    const nextCharIndex = charIndex + node.length;

    if (caretOffset <= nextCharIndex) {
      const offsetInNode = caretOffset - charIndex;

      const newRange = document.createRange();
      newRange.setStart(node, offsetInNode);
      newRange.collapse(true);

      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(newRange);

      found = true;
    }

    charIndex += node.length;
  }

  setHtmlContent(newContent);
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
