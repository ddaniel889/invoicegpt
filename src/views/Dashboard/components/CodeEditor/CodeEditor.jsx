import React from 'react';
import Editor from '@monaco-editor/react';

function CodeEditor() {
  const handleEditorDidMount = (editor, monaco) => {

    console.log('Editor montado', editor);
  };

  const handleEditorChange = (value, event) => {
    console.log('Nuevo valor del código:', value);
  };

  return (
    <div style={{ height: '300px', maxHeight: '300px', borderRadius: '4px' }}>
      <Editor
        height="100%"
        defaultLanguage="javascript"
        defaultValue={`{
  "param": "file",
  "default": "file_path/example.pdf",
  "examples": {
    "document": "file_path/example.pdf"
  }
}
`}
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