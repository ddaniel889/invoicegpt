import React from 'react';
import Editor from '@monaco-editor/react';

function CodeEditor({ value, onChange, language = "javascript", height = "300px",placeholder }) {
  const handleEditorDidMount = (editor, monaco) => {
    console.log('Editor montado', editor);
  };

  const handleEditorChange = (newValue, event) => {
    console.log('Nuevo valor del código:', newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  // Valor por defecto si no se proporciona uno
  const defaultValue = `{
  "param": "file",
  "default": "file_path/example.pdf",
  "examples": {
    "document": "file_path/example.pdf"
  }
}`;

  return (
    <div style={{ height, maxHeight: height, borderRadius: '4px' }}>
      <Editor
        height="100%"
        defaultLanguage={language}
        value={value }
        placeholder={placeholder || defaultValue}
        theme="light"
        options={{
          minimap: { enabled: true },
          fontSize: 14,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
        }}
        onMount={handleEditorDidMount}
        onChange={handleEditorChange}
      />
    </div>
  );
}

export default CodeEditor;