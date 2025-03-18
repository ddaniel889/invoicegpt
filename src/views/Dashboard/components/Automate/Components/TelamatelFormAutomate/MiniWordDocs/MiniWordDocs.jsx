import { useState, useRef, useEffect } from "react";
import { ReactComponent as Negrita } from "../../../../../assets/Negrita.svg";
import { ReactComponent as Cursive } from "../../../../../assets/Cursive.svg";
import { ReactComponent as Subrayado } from "../../../../../assets/Subrayado.svg";
import { ReactComponent as MiddleLine } from "../../../../../assets/MiddleLine.svg";
import { ReactComponent as LeftSentence } from "../../../../../assets/LeftSentence.svg";
import { ReactComponent as CenterSentence } from "../../../../../assets/CenterSentence.svg";
import { ReactComponent as RightSentence } from "../../../../../assets/RightSentence.svg";
import { ReactComponent as ViñetaNumerica } from "../../../../../assets/ViñetaNumerica.svg";
import { ReactComponent as ViñetaSimple } from "../../../../../assets/ViñetaSimple.svg";
import { ReactComponent as CodeSimbol } from "../../../../../assets/CodeSimbol.svg";
import { ReactComponent as EmojiSimbol } from "../../../../../assets/EmojiSimbol.svg";
import { ReactComponent as StarMagic } from "../../../../../assets/StarMagic.svg";
import { ReactComponent as TextColor } from "../../../../../assets/TextColor.svg";
import { ReactComponent as ArrowDownGray } from "../../../../../assets/arrowDownGray.svg";
import styles from "./MiniWordDocs.module.css";

console.log("log de prueba para subir PR");

function MiniWordDocs({ configuration, handleConfigurationChange, message, setMessage }) {
  const [formatState, setFormatState] = useState({
    bold: false,
    italic: false,
    underline: false,
    strikeThrough: false,
    justifyLeft: false,
    justifyCenter: false,
    justifyRight: false,
    fontName: "Arial",
    fontSize: "3",
  });
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const editorRef = useRef(null);
  const emojiButtonRef = useRef(null);

  // Text formatting functions
  const formatText = (command, value = null) => {
    if (!editorRef.current) return;

    document.execCommand(command, false, value);
    editorRef.current.focus();

    // Update format state based on command type
    updateFormatState(command, value);
  };

  const updateFormatState = (command, value) => {
    switch (command) {
      case "bold":
        setFormatState((prev) => ({ ...prev, bold: !prev.bold }));
        break;
      case "italic":
        setFormatState((prev) => ({ ...prev, italic: !prev.italic }));
        break;
      case "underline":
        setFormatState((prev) => ({ ...prev, underline: !prev.underline }));
        break;
      case "strikeThrough":
        setFormatState((prev) => ({
          ...prev,
          strikeThrough: !prev.strikeThrough,
        }));
        break;
      case "justifyLeft":
        setFormatState((prev) => ({
          ...prev,
          justifyLeft: true,
          justifyCenter: false,
          justifyRight: false,
        }));
        break;
      case "justifyCenter":
        setFormatState((prev) => ({
          ...prev,
          justifyLeft: false,
          justifyCenter: true,
          justifyRight: false,
        }));
        break;
      case "justifyRight":
        setFormatState((prev) => ({
          ...prev,
          justifyLeft: false,
          justifyCenter: false,
          justifyRight: true,
        }));
        break;
      case "fontName":
        setFormatState((prev) => ({ ...prev, fontName: value }));
        break;
      case "fontSize":
        setFormatState((prev) => ({ ...prev, fontSize: value }));
        break;
      default:
        break;
    }

    // Then check the full format state after a small delay
    setTimeout(checkFormatState, 10);
  };

  // Check current formatting state
  const checkFormatState = () => {
    setFormatState({
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      underline: document.queryCommandState("underline"),
      strikeThrough: document.queryCommandState("strikeThrough"),
      justifyLeft: document.queryCommandState("justifyLeft"),
      justifyCenter: document.queryCommandState("justifyCenter"),
      justifyRight: document.queryCommandState("justifyRight"),
      fontName: document.queryCommandValue("fontName"),
      fontSize: document.queryCommandValue("fontSize") || "3",
    });
  };

  // Emoji picker function
  const insertEmoji = (emoji) => {
    if (!editorRef.current) return;

    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      range.deleteContents();
      range.insertNode(document.createTextNode(emoji));
    }
    editorRef.current.focus();
    setShowEmojiPicker(false);
  };

  // Common emojis
  const emojis = ["😀", "😂", "❤️", "👍", "🎉", "🔥", "✅", "⭐", "🚀", "💡"];

  // Save document function
  const saveDocument = () => {
    if (!editorRef.current) return;

    // Get the HTML content
    const htmlContent = editorRef.current.innerHTML;

    // Create a Blob with the content
    const blob = new Blob(
      [
        `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Document</title>
          <style>
            body { font-family: Arial, sans-serif; }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
      </html>
    `,
      ],
      { type: "application/msword" }
    );

    // Create a download link
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "documento.doc";

    // Append to the document, click it, and remove it
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        emojiButtonRef.current &&
        !emojiButtonRef.current.contains(event.target) &&
        showEmojiPicker
      ) {
        setShowEmojiPicker(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showEmojiPicker]);

  // Add event listener for selection changes
  useEffect(() => {
    document.addEventListener("selectionchange", checkFormatState);
    return () => {
      document.removeEventListener("selectionchange", checkFormatState);
    };
  }, []);

  useEffect(() => {
    if (
      configuration?.miniWordDocs &&
      JSON.stringify(configuration?.miniWordDocs) !== JSON.stringify(formatState)
    ) {
      setFormatState(configuration?.miniWordDocs);
    }
  }, [configuration?.miniWordDocs]);

  return (
    <div className={styles.wordApp}>
      <div className={styles.toolbar}>
        <div className={styles.toolGroup}>
          <input
            id="idColor"
            type="color"
            onChange={(e) => formatText("foreColor", e.target.value)}
            className={styles.colorPicker}
            title="Color de texto"
          />
          <label
            htmlFor="idColor"
            className={styles.colorLabel}
            style={{ margin: "0px" }}
          >
            <TextColor />
            <ArrowDownGray
              height={10}
              width={10}
              style={{ padding: "0px 10px" }}
            />
          </label>
        </div>

        <div className={styles.toolGroup}>
          <select
            onChange={(e) => formatText("fontSize", e.target.value)}
            className={styles.sizeSelect}
            value={formatState.fontSize}
          >
            {[1, 2, 3, 4, 5, 6, 7].map((size) => (
              <option key={size} value={size}>
                {size + 8}
              </option>
            ))}
          </select>

          <select
            onChange={(e) => formatText("fontName", e.target.value)}
            className={styles.fontSelect}
            value={formatState.fontName}
          >
            <option value="Arial">Arial</option>
            <option value="Times New Roman">Times New Roman</option>
            <option value="Courier New">Courier New</option>
            <option value="Georgia">Georgia</option>
            <option value="Verdana">Verdana</option>
          </select>
        </div>

        <div className={styles.toolGroup}>
          <button
            onClick={() => formatText("bold")}
            className={`${styles.toolButton} ${
              formatState.bold ? styles.active : ""
            }`}
            title="Negrita"
          >
            <Negrita />
          </button>
          <button
            onClick={() => formatText("italic")}
            className={`${styles.toolButton} ${
              formatState.italic ? styles.active : ""
            }`}
            title="Cursiva"
          >
            <Cursive />
          </button>
          <button
            onClick={() => formatText("underline")}
            className={`${styles.toolButton} ${
              formatState.underline ? styles.active : ""
            }`}
            title="Subrayado"
          >
            <Subrayado />
          </button>
          <button
            onClick={() => formatText("strikeThrough")}
            className={`${styles.toolButton} ${
              formatState.strikeThrough ? styles.active : ""
            }`}
            title="Tachado"
          >
            <MiddleLine />
          </button>
        </div>

        <div className={styles.toolGroup}>
          <button
            onClick={() => formatText("justifyLeft")}
            className={`${styles.toolButton} ${
              formatState.justifyLeft ? styles.active : ""
            }`}
            title="Alinear a la izquierda"
          >
            <LeftSentence />
          </button>
          <button
            onClick={() => formatText("justifyCenter")}
            className={`${styles.toolButton} ${
              formatState.justifyCenter ? styles.active : ""
            }`}
            title="Centrar"
          >
            <CenterSentence />
          </button>
          <button
            onClick={() => formatText("justifyRight")}
            className={`${styles.toolButton} ${
              formatState.justifyRight ? styles.active : ""
            }`}
            title="Alinear a la derecha"
          >
            <RightSentence />
          </button>
        </div>

        <div className={styles.toolGroup}>
          <button
            onClick={() => formatText("insertOrderedList")}
            className={styles.toolButton}
            title="Viñeta numérica"
          >
            <ViñetaNumerica />
          </button>

          <button
            onClick={() => formatText("insertUnorderedList")}
            className={styles.toolButton}
            title="Viñeta simple"
          >
            <ViñetaNumerica />
          </button>
        </div>

        <div className={styles.toolGroup}>
          <button
            onClick={() => {
              // Check if current block is already <pre>
              const isCodeBlock =
                document.queryCommandValue("formatBlock") === "pre";

              // Toggle between code format and normal paragraph
              if (isCodeBlock) {
                formatText("formatBlock", "<p>");
              } else {
                formatText("formatBlock", "<pre>");
              }
            }}
            className={`${styles.toolButton} ${
              document.queryCommandValue("formatBlock") === "pre"
                ? styles.active
                : ""
            }`}
            title="Formato código"
          >
            <CodeSimbol />
          </button>
        </div>

        <div className={styles.toolGroup} ref={emojiButtonRef}>
          <button
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className={styles.toolButton}
            title="Insertar emoji"
          >
            <EmojiSimbol />
          </button>
          {showEmojiPicker && (
            <div className={styles.emojiPickerPopup}>
              {emojis.map((emoji, index) => (
                <button
                  key={index}
                  onClick={() => insertEmoji(emoji)}
                  className={styles.emojiButton}
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={saveDocument}
          className={styles.toolButton}
          title="Guardar"
        >
          A
        </button>
      </div>

      <div
        ref={editorRef}
        className={styles.editor}
        contentEditable={true}
        onInput={checkFormatState}
        suppressContentEditableWarning={true}
      ></div>
    </div>
  );
}

export default MiniWordDocs;
