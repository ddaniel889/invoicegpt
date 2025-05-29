import React, { useRef, useState, useEffect } from "react";
import styles from "./MentionInput.module.css"; // Estilos personalizados

const mentionOptions = ["Contenido", "documentos", "fichas"];

const MentionInput = () => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestionsPosition, setSuggestionsPosition] = useState({ top: 0, left: 0 });
  const [filteredOptions, setFilteredOptions] = useState([]);
  const [text, setText] = useState("");
  const contentRef = useRef(null);
  const selectionRef = useRef(null);

  const handleInput = (e) => {
    const content = e.target.innerText;
    setText(content);

    const selection = window.getSelection();
    const node = selection.anchorNode;
    if (!node) return;

    const textUpToCursor = node.textContent.slice(0, selection.anchorOffset);
    const match = textUpToCursor.match(/@(\w*)$/);

    if (match) {
      const word = match[1].toLowerCase();
      const filtered = mentionOptions.filter(option =>
        option.toLowerCase().startsWith(word)
      );
      setFilteredOptions(filtered);
      setShowSuggestions(true);

      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      setSuggestionsPosition({ top: rect.bottom + window.scrollY, left: rect.left + window.scrollX });
      selectionRef.current = range;
    } else {
      setShowSuggestions(false);
    }
  };

  const insertMention = (mention) => {
    if (!selectionRef.current) return;
    const range = selectionRef.current;

    // Elimina el texto parcial de la mención (@doc)
    range.setStart(range.endContainer, range.endOffset - 1);
    range.deleteContents();

    // Crea un span con clase de mención
    const span = document.createElement("span");
    span.textContent = `@${mention}`;
    span.className = styles.mention;

    range.insertNode(span);
    range.collapse(false);

    const space = document.createTextNode(" ");
    range.insertNode(space);

    setShowSuggestions(false);
    contentRef.current.focus();
  };

  return (
    <div className={styles.wrapper}>
      <div
        contentEditable
        className={styles.input}
        ref={contentRef}
        onInput={handleInput}
        placeholder="Escribe algo con @..."
        suppressContentEditableWarning={true}
      ></div>

      {showSuggestions && (
        <ul
          className={styles.suggestions}
        //   style={{ top: suggestionsPosition.top, left: suggestionsPosition.left }}
        >
          {filteredOptions.map((option) => (
            <li key={option} onClick={() => insertMention(option)}>
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MentionInput;
