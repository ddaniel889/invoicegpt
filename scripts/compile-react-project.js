#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Función para crear un proyecto React compilable
function createCompilableProject(projectFiles, cssFiles, outputDir = './temp-react-project') {
  console.log('🚀 Creando proyecto React compilable...');
  
  // Crear directorio temporal
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // Crear package.json
  const packageJson = {
    name: "react-preview-project",
    version: "1.0.0",
    scripts: {
      start: "parcel src/index.html",
      build: "parcel build src/index.html",
      preview: "parcel preview"
    },
    dependencies: {
      react: "^18.2.0",
      react-dom: "^18.2.0"
    },
    devDependencies: {
      "parcel": "^2.9.0"
    }
  };
  
  fs.writeFileSync(
    path.join(outputDir, 'package.json'), 
    JSON.stringify(packageJson, null, 2)
  );
  
  // Crear directorio src
  const srcDir = path.join(outputDir, 'src');
  if (!fs.existsSync(srcDir)) {
    fs.mkdirSync(srcDir, { recursive: true });
  }
  
  // Crear index.html
  const indexHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>React App Preview</title>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="./main.jsx"></script>
</body>
</html>`;
  
  fs.writeFileSync(path.join(srcDir, 'index.html'), indexHtml);
  
  // Crear main.jsx
  const mainJsx = `
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)`;
  
  fs.writeFileSync(path.join(srcDir, 'main.jsx'), mainJsx);
  
  // Copiar archivos del proyecto
  Object.entries(projectFiles).forEach(([filePath, content]) => {
    const fullPath = path.join(srcDir, filePath);
    const dir = path.dirname(fullPath);
    
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(fullPath, content);
    console.log(`✅ Copiado: ${filePath}`);
  });
  
  // Copiar archivos CSS
  Object.entries(cssFiles).forEach(([filePath, content]) => {
    const fullPath = path.join(srcDir, filePath);
    const dir = path.dirname(fullPath);
    
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(fullPath, content);
    console.log(`✅ Copiado CSS: ${filePath}`);
  });
  
  console.log('✅ Proyecto creado en:', outputDir);
  return outputDir;
}

// Función para compilar con Parcel
function compileWithParcel(projectDir) {
  console.log('📦 Compilando con Parcel...');
  
  try {
    // Instalar dependencias
    console.log('📦 Instalando dependencias...');
    execSync('npm install', { cwd: projectDir, stdio: 'inherit' });
    
    // Compilar
    console.log('🔨 Compilando proyecto...');
    execSync('npm run build', { cwd: projectDir, stdio: 'inherit' });
    
    console.log('✅ Compilación completada!');
    console.log('📁 Archivos generados en:', path.join(projectDir, 'dist'));
    
    return path.join(projectDir, 'dist');
  } catch (error) {
    console.error('❌ Error durante la compilación:', error.message);
    return null;
  }
}

// Función para iniciar servidor de desarrollo
function startDevServer(projectDir) {
  console.log('🚀 Iniciando servidor de desarrollo...');
  
  try {
    // Instalar dependencias si no están instaladas
    if (!fs.existsSync(path.join(projectDir, 'node_modules'))) {
      console.log('📦 Instalando dependencias...');
      execSync('npm install', { cwd: projectDir, stdio: 'inherit' });
    }
    
    // Iniciar servidor
    console.log('🌐 Servidor iniciado en http://localhost:1234');
    execSync('npm start', { cwd: projectDir, stdio: 'inherit' });
  } catch (error) {
    console.error('❌ Error iniciando servidor:', error.message);
  }
}

// Ejemplo de uso
if (require.main === module) {
  // Ejemplo con archivos de prueba
  const projectFiles = {
    'App.jsx': `
import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  
  return (
    <div className="App">
      <h1>React App Compilada</h1>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrementar
      </button>
    </div>
  );
}

export default App;`
  };
  
  const cssFiles = {
    'App.css': `
.App {
  text-align: center;
  padding: 20px;
}

button {
  background: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
}
`
  };
  
  const projectDir = createCompilableProject(projectFiles, cssFiles);
  
  // Compilar
  const distDir = compileWithParcel(projectDir);
  
  if (distDir) {
    console.log('🎉 ¡Proyecto compilado exitosamente!');
    console.log('📁 Archivos en:', distDir);
  }
}

module.exports = {
  createCompilableProject,
  compileWithParcel,
  startDevServer
}; 