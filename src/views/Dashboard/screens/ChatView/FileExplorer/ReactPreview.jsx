import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setAppFiles } from '../../../../../slices/docsSlices';
import styles from './ReactPreview.module.css';

const ReactPreview = ({ code, isVisible = false, onClose, onFullscreen, autoUpdate = true, currentProject = 'react-basic' }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const [size, setSize] = useState({ width: 600, height: 400 });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizeDirection, setResizeDirection] = useState(null);
  const [updateCounter, setUpdateCounter] = useState(0); // Contador para forzar actualizaciones
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [debugInfo, setDebugInfo] = useState({}); // Estado para información de debug
  const [lastLoadedProject, setLastLoadedProject] = useState(null);

  const iframeRef = useRef(null);
  const containerRef = useRef(null);

  // Conectar con Redux para obtener los archivos
  const appFiles = useSelector(state => state.docs.app.files);
  const dispatch = useDispatch();

  // Función para cargar archivos desde el servidor como fallback
  const loadFilesFromServer = useCallback(async (projectId = currentProject) => {
    try {
      console.log(`🔄 Loading project: ${projectId} from server...`);
      
      // Cargar el proyecto desde el servidor
      const response = await fetch('/examples/projects.json');
      const projectsData = await response.json();
      const project = projectsData.projects.find(p => p.id === projectId);

      if (project) {
        const filesObject = {};
        
        console.log('📁 Loading project files:', project.files);
        
        // Cargar cada archivo del proyecto
        for (const filePath of project.files) {
          try {
            const fileResponse = await fetch(`${project.path}/${filePath}`);
            if (fileResponse.ok) {
              const content = await fileResponse.text();
              filesObject[filePath] = content;
              console.log(`✅ Loaded ${filePath}: ${content.length} chars`);
              
              // Mostrar preview del contenido para debugging
              if (filePath === 'src/App.jsx') {
                console.log('📄 App.jsx preview:', content.substring(0, 200));
              }
            } else {
              console.warn(`⚠️ File not found: ${filePath}`);
            }
          } catch (error) {
            console.error(`❌ Error loading file ${filePath}:`, error);
          }
        }

        // Verificar que tenemos el archivo principal
        const requiredFiles = ['src/App.jsx'];
        const missingFiles = requiredFiles.filter(file => !filesObject[file]);
        
        if (missingFiles.length > 0) {
          console.warn('⚠️ Missing required files:', missingFiles);
        } else {
          console.log('✅ Main App.jsx loaded successfully');
        }

        // Actualizar Redux con los archivos cargados
        if (Object.keys(filesObject).length > 0) {
          dispatch(setAppFiles(filesObject));
          setLastLoadedProject(projectId);
          console.log('✅ Files loaded and dispatched to Redux');
          console.log('📁 Files in Redux:', Object.keys(filesObject));
          console.log('🎯 Last loaded project:', projectId);
          
          // Forzar actualización del preview
          setUpdateCounter(prev => prev + 1);
        }
      } else {
        console.error('❌ Project not found: react-basic');
      }
    } catch (error) {
      console.error('❌ Error loading files from server:', error);
    }
  }, [dispatch, currentProject]);



  // Debug inicial cuando el componente se monta
  useEffect(() => {
    console.log('🚀 ReactPreview mounted');
    console.log('📊 Initial props:', { code: code ? `Length: ${code.length}` : 'No code', isVisible, autoUpdate });
    console.log('📁 Initial appFiles:', appFiles);
    console.log('📁 appFiles keys:', Object.keys(appFiles));
    
    // Actualizar debug info
    setDebugInfo({
      mounted: new Date().toISOString(),
      props: { codeLength: code?.length, isVisible, autoUpdate },
      appFilesKeys: Object.keys(appFiles),
      appFilesCount: Object.keys(appFiles).length,
      hasAppJsx: !!appFiles['src/App.jsx'],
      appJsxLength: appFiles['src/App.jsx']?.length || 0
    });

    // Solo mostrar información de debug, no cargar automáticamente
    console.log('📊 ReactPreview state:', {
      hasFiles: Object.keys(appFiles).length > 0,
      isVisible,
      currentProject,
      lastLoadedProject
    });
  }, [isVisible, appFiles]);



  // Función mejorada para obtener el código principal de React desde Redux
  const getMainReactCode = () => {
    
    // Actualizar debug info
    setDebugInfo(prev => ({
      ...prev,
      lastGetMainReactCodeCall: new Date().toISOString(),
      appFilesKeys: Object.keys(appFiles),
      appFilesCount: Object.keys(appFiles).length
    }));
    
    // Verificar que appFiles existe y tiene contenido
    if (!appFiles || typeof appFiles !== 'object') {
      console.error('❌ appFiles is not valid:', appFiles);
      setDebugInfo(prev => ({ ...prev, error: 'appFiles is not valid' }));
      return null;
    }
    
    const fileKeys = Object.keys(appFiles);
    console.log('📁 Total files found:', fileKeys.length);
    
    if (fileKeys.length === 0) {
      console.warn('⚠️ No files found in appFiles');
      setDebugInfo(prev => ({ ...prev, error: 'No files found in appFiles' }));
      
      // Intentar cargar archivos directamente desde el servidor como fallback
      console.log('🔄 Attempting to load files from server as fallback...');
      loadFilesFromServer();
      return null;
    }
    
    // Mostrar todos los archivos disponibles para debugging
    console.log('📁 All available files:');
    fileKeys.forEach(key => {
      const content = appFiles[key];
      console.log(`  - ${key}: ${content ? content.length : 0} chars`);
      if (content && content.length > 0) {
        console.log(`    Preview: ${content.substring(0, 100)}...`);
      }
    });
    
    // Prioridad 1: Buscar App.jsx primero (más común)
    console.log('🔍 Checking for src/App.jsx...');
    if (appFiles['src/App.jsx']) {
      const content = appFiles['src/App.jsx'];
      console.log('✅ Found src/App.jsx, length:', content.length);
      console.log('📄 App.jsx preview:', content.substring(0, 200));
      setDebugInfo(prev => ({ 
        ...prev, 
        foundFile: 'src/App.jsx',
        foundContentLength: content.length,
        foundContentPreview: content.substring(0, 100)
      }));
      return content;
    } else {
      console.log('❌ src/App.jsx not found');
    }
    
    // Prioridad 2: Buscar App.jsx sin src/ (fallback)
    if (appFiles['App.jsx']) {
      const content = appFiles['App.jsx'];
      console.log('✅ Found App.jsx (without src/), length:', content.length);
      console.log('📄 App.jsx preview:', content.substring(0, 200));
      return content;
    }
    
    // Prioridad 3: Buscar App.tsx
    if (appFiles['src/App.tsx']) {
      const content = appFiles['src/App.tsx'];
      console.log('✅ Found src/App.tsx, length:', content.length);
      console.log('📄 App.tsx preview:', content.substring(0, 200));
      return content;
    }
    
    // Prioridad 4: Buscar App.js
    if (appFiles['src/App.js']) {
      const content = appFiles['src/App.js'];
      console.log('✅ Found src/App.js, length:', content.length);
      console.log('📄 App.js preview:', content.substring(0, 200));
      return content;
    }
    
    // Prioridad 5: Buscar index.jsx/tsx/js en src/
    const indexFiles = ['src/index.jsx', 'src/index.tsx', 'src/index.js'];
    for (const indexFile of indexFiles) {
      if (appFiles[indexFile]) {
        const content = appFiles[indexFile];
        console.log('✅ Found index file:', indexFile, 'length:', content.length);
        console.log('📄 Index file preview:', content.substring(0, 200));
        return content;
      }
    }
    
    // Prioridad 6: Buscar cualquier archivo JSX/TSX/JS en src/ que contenga componentes React
    const reactFiles = fileKeys.filter(key => {
      if (!key.startsWith('src/') || !(key.endsWith('.jsx') || key.endsWith('.tsx') || key.endsWith('.js'))) {
        return false;
      }
      
      const content = appFiles[key];
      if (!content || content.length < 10) {
        console.log(`⚠️ Skipping ${key}: content too short or empty`);
        return false;
      }
      
      // Verificar que realmente contiene un componente React
      const hasReactPatterns = content.includes('function') || 
                              content.includes('const') || 
                              content.includes('class') ||
                              content.includes('return') ||
                              content.includes('React.createElement') ||
                              content.includes('JSX') ||
                              content.includes('useState') ||
                              content.includes('useEffect');
      
      console.log(`🔍 Checking ${key}: hasReactPatterns=${hasReactPatterns}, length=${content.length}`);
      return hasReactPatterns;
    });
    
    if (reactFiles.length > 0) {
      // Ordenar por prioridad: App > index > otros
      const sortedFiles = reactFiles.sort((a, b) => {
        if (a.includes('App')) return -1;
        if (b.includes('App')) return 1;
        if (a.includes('index')) return -1;
        if (b.includes('index')) return 1;
        return a.localeCompare(b);
      });
      
      const selectedFile = sortedFiles[0];
      const content = appFiles[selectedFile];
      console.log('✅ Found React file:', selectedFile, 'length:', content.length);
      console.log('📄 React file preview:', content.substring(0, 200));
      return content;
    }
    
    // Prioridad 7: Buscar cualquier archivo que parezca contener React (sin restricción de src/)
    for (const [path, content] of Object.entries(appFiles)) {
      if (!content || content.length < 50) {
        continue; // Saltar archivos muy pequeños
      }
      
      // Verificar que el contenido parece ser un componente React
      const hasReactPatterns = content.includes('function') || 
                              content.includes('const') || 
                              content.includes('class') ||
                              content.includes('return') ||
                              content.includes('React') ||
                              content.includes('useState') ||
                              content.includes('useEffect') ||
                              content.includes('JSX');
      
      if (hasReactPatterns) {
        console.log('✅ Found React-like file:', path, 'length:', content.length);
        console.log('📄 Content preview:', content.substring(0, 200));
        return content;
      }
    }
    
    return null;
  };

  // Función para extraer CSS del código
  const extractCSS = (code) => {
    const cssMatches = code.match(/<style[^>]*>([\s\S]*?)<\/style>/gi);
    if (cssMatches) {
      return cssMatches.map(match => {
        const content = match.replace(/<style[^>]*>([\s\S]*?)<\/style>/i, '$1');
        return content;
      }).join('\n');
    }
    return '';
  };

  // Función mejorada para preparar el código React
  const prepareCode = (rawCode) => {
    try {
      console.log('🔧 Preparing code, length:', rawCode.length);
      console.log('📄 Raw code preview:', rawCode.substring(0, 300));
      
      // Extraer todos los componentes necesarios del proyecto
      let allComponents = '';
      let cssContent = '';
      
      // Buscar y agregar todos los componentes JSX/JS
      Object.keys(appFiles).forEach(filePath => {
        if (filePath.endsWith('.jsx') || filePath.endsWith('.js')) {
          // Saltar el archivo principal App.jsx ya que se procesa por separado
          if (filePath === 'src/App.jsx') return;
          
          const componentContent = appFiles[filePath];
          const componentName = filePath.split('/').pop().replace(/\.(jsx|js)$/, '');
          
          allComponents += `\n\n// ${componentName}\n` + componentContent
            .replace(/import\s+.*?from\s+['"][^'"]*\.css['"];?\s*/g, '') // Remover imports de CSS
            .replace(/import\s+.*?from\s+['"][^'"]*['"];?\s*/g, '')
            .replace(/import\s+.*?;?\s*/g, '')
            .replace(/export\s+default\s+/g, '')
            .replace(/export\s*{.*?};?\s*/g, '')
            .trim();
          console.log(`✅ Added ${componentName} to preview`);
        }
      });
      
      // Buscar y agregar todos los archivos CSS
      Object.keys(appFiles).forEach(filePath => {
        if (filePath.endsWith('.css')) {
          const cssFile = appFiles[filePath];
          cssContent += '\n\n/* ' + filePath + ' */\n' + cssFile;
          console.log(`✅ Added CSS from ${filePath} to preview`);
        }
      });
      
      // Limpiar imports y exports del código principal
      let cleanCode = rawCode
        .replace(/import\s+.*?from\s+['"][^'"]*\.css['"];?\s*/g, '') // Remover imports de CSS primero
        .replace(/import\s+.*?from\s+['"][^'"]*['"];?\s*/g, '')
        .replace(/import\s+.*?;?\s*/g, '')
        .replace(/export\s+default\s+/g, '')
        .replace(/export\s*{.*?};?\s*/g, '')
        .trim();
      
      console.log('🧹 Cleaned code preview:', cleanCode.substring(0, 300));
      
      // Extraer el nombre del componente de manera más robusta
      let componentName = 'App';
      
      // Buscar diferentes patrones de definición de componentes
      const patterns = [
        /function\s+(\w+)/,                    // function ComponentName
        /const\s+(\w+)\s*=\s*\(/,             // const ComponentName = (
        /const\s+(\w+)\s*=\s*function/,       // const ComponentName = function
        /const\s+(\w+)\s*=\s*React\./,        // const ComponentName = React.
        /const\s+(\w+)\s*=\s*\(\s*\)\s*=>/,   // const ComponentName = () =>
        /const\s+(\w+)\s*=\s*\([^)]*\)\s*=>/, // const ComponentName = (props) =>
        /class\s+(\w+)/,                      // class ComponentName
        /const\s+(\w+)\s*=/,                  // const ComponentName = (fallback)
        /let\s+(\w+)\s*=/,                    // let ComponentName = (fallback)
        /var\s+(\w+)\s*=/                     // var ComponentName = (fallback)
      ];
      
      for (const pattern of patterns) {
        const match = cleanCode.match(pattern);
        if (match) {
          componentName = match[1];
          console.log('📝 Found component with pattern:', pattern.source, '->', componentName);
          break;
        }
      }
      
      console.log('📝 Component name:', componentName);

      // Generar HTML mejorado con todos los componentes y CSS
      const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>React Preview</title>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    * {
      box-sizing: border-box;
    }
    
    body { 
      margin: 0; 
      padding: 16px; 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif; 
      background: #f8f9fa;
      color: #333;
      line-height: 1.6;
    }
    
    .error { 
      background: #fff5f5; 
      border: 1px solid #fed7d7; 
      padding: 16px; 
      margin: 16px 0; 
      color: #c53030; 
      border-radius: 8px;
      font-size: 14px;
    }
    
    .error h3 {
      margin: 0 0 8px 0;
      color: #e53e3e;
    }
    
    .error pre {
      background: #2d3748;
      color: #e2e8f0;
      padding: 12px;
      border-radius: 4px;
      overflow-x: auto;
      font-size: 12px;
      margin: 8px 0 0 0;
    }
    
    #root {
      background: white;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      min-height: 200px;
      border: 1px solid #e2e8f0;
    }
    
    /* Estilos para componentes comunes */
    button {
      background: #4299e1;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      transition: background-color 0.2s;
    }
    
    button:hover {
      background: #3182ce;
    }
    
    input, textarea, select {
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 8px 12px;
      font-size: 14px;
      width: 100%;
      margin-bottom: 8px;
    }
    
    input:focus, textarea:focus, select:focus {
      outline: none;
      border-color: #4299e1;
      box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
    }
    
    .container {
      max-width: 100%;
      margin: 0 auto;
    }
    
    .card {
      background: white;
      border-radius: 8px;
      padding: 16px;
      margin: 8px 0;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      border: 1px solid #e2e8f0;
    }
    
    .loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 40px;
      color: #718096;
    }
    
    .spinner {
      border: 2px solid #e2e8f0;
      border-top: 2px solid #4299e1;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      animation: spin 1s linear infinite;
      margin-right: 8px;
    }
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    /* CSS del proyecto */
    ${cssContent}
  </style>
</head>
<body>
  <div id="root">
    <div class="loading">
      <div class="spinner"></div>
      <span>Cargando componente...</span>
    </div>
  </div>
  
  <script type="text/babel">
    const { useState, useEffect, useRef, useCallback, useMemo } = React;
    
    // Todos los componentes del proyecto
    ${allComponents}
    
    // Componente principal
    ${cleanCode}
    
    // Renderizar con mejor manejo de errores
    try {
      console.log('🚀 Starting component render...');
      console.log('📝 Component name:', '${componentName}');
      console.log('📄 Clean code length:', ${cleanCode.length});
      console.log('📄 All components length:', ${allComponents.length});
      
      const root = ReactDOM.createRoot(document.getElementById('root'));
      
      // Verificar que el componente existe
      if (typeof ${componentName} === 'undefined') {
        console.error('❌ Component not found:', '${componentName}');
        console.log('🔍 Available variables:', Object.keys(window));
        
        // Intentar evaluar el código de nuevo
        try {
          eval(\`${allComponents}\\n\\n${cleanCode}\`);
          console.log('🔄 Code re-evaluated, checking again...');
          if (typeof ${componentName} !== 'undefined') {
            console.log('✅ Component found after re-evaluation');
          } else {
            console.error('❌ Component still not found after re-evaluation');
            console.log('🔍 Available variables after eval:', Object.keys(window));
            throw new Error(\`Componente '\${componentName}' no encontrado después de re-evaluar el código.\`);
          }
        } catch (evalError) {
          console.error('❌ Code evaluation failed:', evalError);
          throw new Error(\`Error al evaluar el código: \${evalError.message}\`);
        }
      }
      
      console.log('✅ Component found, rendering...');
      console.log('🔍 Component type:', typeof ${componentName});
      console.log('🔍 Component value:', ${componentName});
      
      // Renderizar el componente con manejo de errores
      try {
        root.render(<${componentName} />);
        console.log('✅ Component rendered successfully');
      } catch (renderError) {
        console.error('❌ Render error:', renderError);
        throw renderError;
      }
      
      // Verificar que el contenido se renderizó
      setTimeout(() => {
        const rootElement = document.getElementById('root');
        const loadingElement = rootElement.querySelector('.loading');
        
        if (loadingElement) {
          console.log('🔄 Removing loading element...');
          loadingElement.remove();
        }
        
        // Verificar que hay contenido renderizado
        const renderedContent = rootElement.innerHTML;
        console.log('🔍 Rendered content length:', renderedContent.length);
        console.log('🔍 Rendered content preview:', renderedContent.substring(0, 200));
        
        if (renderedContent.length < 50) {
          console.warn('⚠️ Very little content rendered, might be an issue');
          // Intentar renderizar de nuevo después de un delay
          setTimeout(() => {
            try {
              console.log('🔄 Retrying render...');
              root.render(<${componentName} />);
            } catch (retryError) {
              console.error('❌ Retry failed:', retryError);
            }
          }, 1000);
        } else {
          console.log('✅ Content rendered successfully');
        }
      }, 1000);
      
    } catch (error) {
      console.error('❌ Render error:', error);
      console.error('❌ Error stack:', error.stack);
      
      // Mostrar error en el DOM
      document.getElementById('root').innerHTML = \`
        <div class="error">
          <h3>Error de renderizado:</h3>
          <p><strong>\${error.message}</strong></p>
          <details>
            <summary>Ver detalles técnicos</summary>
            <pre>\${error.stack}</pre>
          </details>
          <p><small>Componente: \${componentName} | Longitud del código: ${cleanCode.length} caracteres</small></p>
        </div>
      \`;
    }
  </script>
</body>
</html>`;

      console.log('✅ HTML generated successfully');
      return html;
    } catch (err) {
      console.error('❌ Error preparing code:', err);
      return null;
    }
  };

  // Funciones para drag and drop
  const handleMouseDown = (e) => {
    if (isFullscreen) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (isFullscreen) return;
    
    if (isDragging) {
      const newX = e.clientX - dragOffset.x;
      const newY = e.clientY - dragOffset.y;
      
      // Limitar el movimiento dentro de la ventana
      const maxX = window.innerWidth - size.width;
      const maxY = window.innerHeight - size.height;
      
      setPosition({
        x: Math.max(0, Math.min(newX, maxX)),
        y: Math.max(0, Math.min(newY, maxY))
      });
    } else if (isResizing) {
      const deltaX = e.clientX - resizeStart.x;
      const deltaY = e.clientY - resizeStart.y;
      
      let newWidth = resizeStart.width;
      let newHeight = resizeStart.height;
      let newX = position.x;
      let newY = position.y;
      
      // Aplicar resize según la dirección
      if (resizeDirection.includes('right')) {
        newWidth = Math.max(300, Math.min(800, resizeStart.width + deltaX));
      }
      if (resizeDirection.includes('left')) {
        const maxDelta = resizeStart.width - 300;
        const delta = Math.max(-maxDelta, Math.min(deltaX, 200));
        newWidth = resizeStart.width - delta;
        newX = position.x + delta;
      }
      if (resizeDirection.includes('bottom')) {
        newHeight = Math.max(400, Math.min(800, resizeStart.height + deltaY));
      }
      if (resizeDirection.includes('top')) {
        const maxDelta = resizeStart.height - 400;
        const delta = Math.max(-maxDelta, Math.min(deltaY, 200));
        newHeight = resizeStart.height - delta;
        newY = position.y + delta;
      }
      
      setSize({ width: newWidth, height: newHeight });
      setPosition({ x: newX, y: newY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
    setResizeDirection(null);
  };

  // Funciones para resize
  const handleResizeStart = (e, direction) => {
    if (isFullscreen) return;
    
    e.stopPropagation();
    setIsResizing(true);
    setResizeDirection(direction);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: size.width,
      height: size.height
    });
  };

  useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragOffset, resizeStart, resizeDirection]);

  // Efecto simplificado para actualizar el preview
  useEffect(() => {
    console.log('🔄 Preview useEffect triggered');
    console.log('📊 State:', { isVisible, autoUpdate, appFilesCount: Object.keys(appFiles).length });
    
    if (!isVisible) {
      console.log('❌ Preview not visible, skipping');
      setIsLoading(false);
      setError(null);
      return;
    }

    // Si no hay archivos, no hacer nada (mostrar debug panel)
    if (Object.keys(appFiles).length === 0) {
      console.log('📁 No files available, showing debug panel');
      setIsLoading(false);
      setError(null);
      return;
    }

    // Obtener el código a usar
    let codeToUse = null;
    
    if (autoUpdate) {
      codeToUse = getMainReactCode();
    } else {
      codeToUse = code;
    }
    
    if (!codeToUse) {
      console.warn('❌ No code to preview');
      setIsLoading(false);
      setError('No se encontró código para previsualizar.');
      return;
    }

    // Verificar que el código tiene contenido válido
    if (codeToUse.trim().length < 10) {
      setIsLoading(false);
      setError('El código encontrado es demasiado corto o está vacío.');
      return;
    }

    console.log('🔧 Preparing preview with code length:', codeToUse.length);
    setIsLoading(true);
    setError(null);

    // Función para cargar el iframe
    const loadIframe = () => {
      try {
        const html = prepareCode(codeToUse);
        if (!html) {
          setIsLoading(false);
          setError('No se pudo preparar el código para el preview.');
          return;
        }

        // Verificar que el iframe existe
        if (!iframeRef.current) {
          console.log('⏳ iframe not ready, retrying in 100ms...');
          setTimeout(loadIframe, 100);
          return;
        }

        const iframe = iframeRef.current;
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        
        const handleLoad = () => {
          setIsLoading(false);
          setError(null);
          console.log('✅ Preview loaded successfully');
        };
        
        const handleError = () => {
          setError('Error al cargar el preview.');
          setIsLoading(false);
        };
        
        iframe.addEventListener('load', handleLoad);
        iframe.addEventListener('error', handleError);
        
        console.log('🚀 Loading iframe...');
        iframe.src = url;
        
        // Cleanup
        return () => {
          URL.revokeObjectURL(url);
          if (iframeRef.current) {
            iframeRef.current.removeEventListener('load', handleLoad);
            iframeRef.current.removeEventListener('error', handleError);
          }
        };
      } catch (err) {
        setError(`Error al preparar el preview: ${err.message}`);
        setIsLoading(false);
        console.error('❌ Error preparing preview:', err);
      }
    };

    // Iniciar carga
    loadIframe();
  }, [code, isVisible, autoUpdate, appFiles, updateCounter]);

  // Efecto para asegurar que el iframe esté disponible cuando el componente se hace visible
  useEffect(() => {
    if (isVisible) {
      console.log('👁️ Component became visible, checking iframe availability');
      
      // Verificar si el iframe está disponible
      if (!iframeRef.current) {
        console.log('⏳ iframe not yet available, waiting...');
        
        // Esperar un poco y verificar de nuevo
        const checkIframe = () => {
          if (iframeRef.current) {
            console.log('✅ iframe now available');
            // Forzar actualización del preview
            setUpdateCounter(prev => prev + 1);
          } else {
            console.log('⏳ iframe still not available, retrying...');
            setTimeout(checkIframe, 100);
          }
        };
        
        setTimeout(checkIframe, 100);
      } else {
        console.log('✅ iframe already available');
      }
    }
  }, [isVisible]);



  // Efecto separado para manejar cambios en appFiles cuando autoUpdate está habilitado
  useEffect(() => {
    // Solo ejecutar si autoUpdate está habilitado y el preview está visible
    if (autoUpdate && isVisible && Object.keys(appFiles).length > 0) {
      console.log('🔄 Auto-update triggered by appFiles change');
      console.log('📁 Current appFiles keys:', Object.keys(appFiles));
      console.log('📄 App.jsx content length:', appFiles['src/App.jsx'] ? appFiles['src/App.jsx'].length : 'not found');
      
      // Debug: mostrar contenido de appFiles
      console.log('🔍 appFiles contents for auto-update:');
      for (const [path, content] of Object.entries(appFiles)) {
        console.log(`  - ${path}: ${content?.length || 0} chars`);
        if (path === 'src/App.jsx' && content) {
          console.log(`  📄 App.jsx preview: ${content.substring(0, 100)}...`);
        }
      }
      
      // Verificar si hay contenido válido antes de actualizar
      const hasValidContent = Object.values(appFiles).some(content => 
        content && content.length > 10 && (
          content.includes('function') || 
          content.includes('const') || 
          content.includes('return') ||
          content.includes('React')
        )
      );
      
      if (hasValidContent) {
        console.log('✅ Valid content found, triggering update');
        // Incrementar el contador para forzar la actualización
        setUpdateCounter(prev => {
          const newCounter = prev + 1;
          console.log('🔢 Update counter incremented to:', newCounter);
          return newCounter;
        });
      } else {
        console.warn('⚠️ No valid React content found in appFiles');
      }
    }
  }, [appFiles, autoUpdate, isVisible]);

  const handleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (onFullscreen) {
      onFullscreen(!isFullscreen);
    }
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  // Limpiar recursos cuando el componente se desmonte
  useEffect(() => {
    return () => {
      if (iframeRef.current && iframeRef.current.src) {
        URL.revokeObjectURL(iframeRef.current.src);
      }
    };
  }, []);

  if (!isVisible) {
    console.log('❌ ReactPreview not visible, returning null');
    return null;
  }

  console.log('🎨 ReactPreview rendering with:', {
    isVisible,
    codeLength: code?.length,
    autoUpdate,
    updateCounter,
    appFilesKeys: Object.keys(appFiles)
  });

  return (
    <div 
      className={`${styles.previewContainer} ${isFullscreen ? styles.fullscreen : ''}`}
      style={!isFullscreen ? {
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height
      } : {}}
      ref={containerRef}
    >
      <div 
        className={styles.previewHeader}
        onMouseDown={handleMouseDown}
        style={{ cursor: isFullscreen ? 'default' : 'move' }}
      >
        <div className={styles.previewTitle}>
          <span>⚛️ React Preview</span>
          {isLoading && <span className={styles.loadingStatus}>🔄 Cargando...</span>}
          {error && <span className={styles.errorStatus}>❌ Error</span>}
          {autoUpdate && <span className={styles.autoUpdateStatus}>🔄 Auto</span>}
          {!isLoading && !error && <span className={styles.successStatus}>✅ Listo</span>}
        </div>
        <div className={styles.previewActions}>
          <button
            onClick={() => {
              console.log('🔄 Manual refresh triggered');
              setUpdateCounter(prev => prev + 1);
            }}
            className={styles.actionButton}
            title="Actualizar preview"
          >
            🔄
          </button>
          {/* <button
            onClick={() => {
              
              // Mostrar todos los archivos disponibles
              for (const [path, content] of Object.entries(appFiles)) {
                console.log(`  - ${path}: ${content?.length || 0} chars`);
                if (content && content.length > 0) {
                  console.log(`    Preview: ${content.substring(0, 100)}...`);
                }
              }
              
              // Intentar obtener código manualmente
              console.log('🔍 Manual getMainReactCode test:');
              const testCode = getMainReactCode();
              console.log('📄 Test result:', testCode ? `Length: ${testCode.length}` : 'No code found');
            }}
            className={styles.actionButton}
            title="Debug info"
          >
            🐛
          </button> */}
          <button
            onClick={handleFullscreen}
            className={styles.actionButton}
            title={isFullscreen ? "Salir pantalla completa" : "Pantalla completa"}
          >
            {isFullscreen ? "📱" : "🖥️"}
          </button>
          <button
            onClick={handleClose}
            className={styles.actionButton}
            title="Cerrar preview"
          >
            ❌
          </button>
        </div>
      </div>
      <div className={styles.previewContent}>
        {/* Debug panel cuando no hay archivos */}
        {Object.keys(appFiles).length === 0 && (
          <div style={{
            padding: '20px',
            backgroundColor: '#f8f9fa',
            border: '1px solid #e9ecef',
            borderRadius: '8px',
            margin: '10px',
            fontFamily: 'monospace',
            fontSize: '12px'
          }}>
            <h4>🔍 Debug Panel - No se encontraron archivos</h4>
            <div style={{ marginBottom: '10px' }}>
              <strong>Estado actual:</strong>
              <ul>
                <li>📁 Archivos en Redux: {Object.keys(appFiles).length}</li>
                <li>📄 Archivos: {Object.keys(appFiles).join(', ') || 'Ninguno'}</li>
                <li>🔄 Auto-update: {autoUpdate ? 'Sí' : 'No'}</li>
                <li>👁️ Visible: {isVisible ? 'Sí' : 'No'}</li>
                <li>🔢 Update counter: {updateCounter}</li>
                <li>🎯 Proyecto actual: {currentProject}</li>
                <li>📁 Último proyecto cargado: {lastLoadedProject || 'Ninguno'}</li>
              </ul>
            </div>
            <button
              onClick={() => {
                console.log(`📁 Loading ${currentProject} project...`);
                // Limpiar archivos anteriores primero
                dispatch(setAppFiles({}));
                setError(null);
                setLastLoadedProject(null);
                // Cargar el nuevo proyecto
                setTimeout(() => {
                  loadFilesFromServer(currentProject);
                }, 100);
              }}
              style={{
                background: '#28a745',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px',
                marginRight: '10px'
              }}
            >
              📁 Load {currentProject} Project
            </button>
                         <button
               onClick={() => {
                 console.log('🚨 Creating emergency App.jsx');
                 const emergencyAppJsx = `import React from 'react';

function App() {
  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
      border: '1px solid #e9ecef'
    }}>
      <h1 style={{ color: '#007bff' }}>🚨 App.jsx de Emergencia</h1>
      <p>Este es un componente React creado automáticamente porque no se encontró App.jsx.</p>
      <button 
        style={{ 
          background: '#28a745', 
          color: 'white', 
          border: 'none', 
          padding: '10px 20px', 
          borderRadius: '5px',
          cursor: 'pointer'
        }}
        onClick={() => alert('¡Funciona! 🎉')}
      >
        ✅ Probar Funcionalidad
      </button>
      <p style={{ marginTop: '20px', fontSize: '12px', color: '#6c757d' }}>
        <strong>Debug info:</strong><br/>
        - Archivos en Redux: ${Object.keys(appFiles).length}<br/>
        - Auto-update: ${autoUpdate}<br/>
        - Visible: ${isVisible}
      </p>
    </div>
  );
}

export default App;`;
                 
                 // Crear el archivo de emergencia en Redux
                 dispatch(setAppFiles({ 'src/App.jsx': emergencyAppJsx }));
                 console.log('✅ Emergency App.jsx created and dispatched to Redux');
                 
                 // Forzar actualización
                 setTimeout(() => {
                   setUpdateCounter(prev => prev + 1);
                 }, 100);
               }}
               style={{
                 background: '#dc3545',
                 color: 'white',
                 border: 'none',
                 padding: '10px 20px',
                 borderRadius: '4px',
                 cursor: 'pointer',
                 fontSize: '14px',
                 marginRight: '10px'
               }}
             >
               🚨 Crear App.jsx de Emergencia
             </button>
             <button
               onClick={() => {
                 console.log('🧪 Creating test App.jsx');
                 const testAppJsx = `import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  
  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      border: '1px solid #e9ecef',
      textAlign: 'center'
    }}>
      <h1 style={{ color: '#007bff' }}>🧪 Test App.jsx</h1>
      <p>Este es un componente React de prueba para verificar que el preview funciona.</p>
      
      <div style={{ margin: '20px 0' }}>
        <h2>Contador: {count}</h2>
        <button 
          style={{ 
            background: '#007bff', 
            color: 'white', 
            border: 'none', 
            padding: '10px 20px', 
            borderRadius: '5px',
            cursor: 'pointer',
            margin: '0 5px'
          }}
          onClick={() => setCount(count - 1)}
        >
          ➖ Decrementar
        </button>
        <button 
          style={{ 
            background: '#28a745', 
            color: 'white', 
            border: 'none', 
            padding: '10px 20px', 
            borderRadius: '5px',
            cursor: 'pointer',
            margin: '0 5px'
          }}
          onClick={() => setCount(count + 1)}
        >
          ➕ Incrementar
        </button>
      </div>
      
      <button 
        style={{ 
          background: '#ffc107', 
          color: 'black', 
          border: 'none', 
          padding: '10px 20px', 
          borderRadius: '5px',
          cursor: 'pointer'
        }}
        onClick={() => alert('¡El preview funciona correctamente! 🎉')}
      >
        🎉 ¡Funciona!
      </button>
    </div>
  );
}

export default App;`;
                 
                 // Crear el archivo de prueba en Redux
                 dispatch(setAppFiles({ 'src/App.jsx': testAppJsx }));
                 console.log('✅ Test App.jsx created and dispatched to Redux');
                 
                 // Forzar actualización
                 setTimeout(() => {
                   setUpdateCounter(prev => prev + 1);
                 }, 100);
               }}
               style={{
                 background: '#ffc107',
                 color: 'black',
                 border: 'none',
                 padding: '10px 20px',
                 borderRadius: '4px',
                 cursor: 'pointer',
                 fontSize: '14px'
               }}
                            >
               🧪 Crear App.jsx de Prueba
             </button>
             <button
               onClick={() => {
                 console.log('📊 Debug info:');
                 console.log('📁 Files in Redux:', Object.keys(appFiles));
                 console.log('📄 App.jsx content:', appFiles['src/App.jsx']?.substring(0, 200));
                 console.log('📄 ExampleComponent content:', appFiles['src/components/ExampleComponent.jsx']?.substring(0, 200));
                 console.log('🎨 CSS content length:', appFiles['src/styles/ExampleComponent.css']?.length);
                 
                 alert(`Debug Info:\n\nFiles loaded: ${Object.keys(appFiles).length}\nFiles: ${Object.keys(appFiles).join(', ')}\n\nCheck console for more details.`);
               }}
               style={{
                 background: '#17a2b8',
                 color: 'white',
                 border: 'none',
                 padding: '10px 20px',
                 borderRadius: '4px',
                 cursor: 'pointer',
                 fontSize: '14px'
                               }}
              >
                📊 Debug Info
              </button>
              <button
                onClick={() => {
                  console.log('🧹 Clearing files and switching project...');
                  dispatch(setAppFiles({}));
                  setError(null);
                  setUpdateCounter(prev => prev + 1);
                }}
                style={{
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                🧹 Clear & Switch
              </button>
              <button
                onClick={() => {
                  console.log('🔄 Force reload current project...');
                  // Limpiar todo
                  dispatch(setAppFiles({}));
                  setError(null);
                  setLastLoadedProject(null);
                  setUpdateCounter(prev => prev + 1);
                  // Recargar después de un delay
                  setTimeout(() => {
                    if (currentProject) {
                      loadFilesFromServer(currentProject);
                    }
                  }, 200);
                }}
                style={{
                  background: '#fd7e14',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                🔄 Force Reload
              </button>
              <button
                onClick={() => {
                  console.log('🔍 Debug current state...');
                  console.log('📁 App files:', Object.keys(appFiles));
                  console.log('📄 App.jsx content:', appFiles['src/App.jsx']?.substring(0, 200));
                  console.log('🎯 Current project:', currentProject);
                  console.log('📊 Last loaded project:', lastLoadedProject);
                  
                  // Verificar si el iframe está cargado
                  if (iframeRef.current) {
                    console.log('✅ Iframe exists');
                    try {
                      const iframeDoc = iframeRef.current.contentDocument;
                      if (iframeDoc) {
                        console.log('✅ Iframe document accessible');
                        const rootElement = iframeDoc.getElementById('root');
                        if (rootElement) {
                          console.log('✅ Root element found in iframe');
                          console.log('📄 Root content:', rootElement.innerHTML.substring(0, 200));
                        } else {
                          console.log('❌ Root element not found in iframe');
                        }
                      } else {
                        console.log('❌ Iframe document not accessible');
                      }
                    } catch (error) {
                      console.log('❌ Error accessing iframe:', error);
                    }
                  } else {
                    console.log('❌ Iframe not available');
                  }
                  
                  alert('Check console for debug info');
                }}
                style={{
                  background: '#6f42c1',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                🔍 Debug Iframe
              </button>
          </div>
        )}

        {/* Error display */}
        {error && (
          <div className={styles.errorDisplay}>
            <h4>⚠️ Error de compilación:</h4>
            <pre>{error}</pre>
            <div className={styles.errorHelp}>
              <p><strong>Sugerencias:</strong></p>
              <ul>
                <li>Verifica que el componente esté bien definido</li>
                <li>Asegúrate de que no haya errores de sintaxis</li>
                <li>Comprueba que el componente tenga un return válido</li>
                <li>Revisa que no falten imports necesarios</li>
              </ul>
            </div>
          </div>
        )}

        {/* Loading overlay */}
        {isLoading && (
          <div className={styles.loadingOverlay}>
            <div className={styles.loadingSpinner}></div>
            <p>Cargando preview...</p>
            <small>Esto puede tomar unos segundos</small>
          </div>
        )}

        {/* iframe - SIEMPRE RENDERIZADO */}
        <iframe
          ref={iframeRef}
          className={styles.previewFrame}
          title="React Preview"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
          allow="accelerometer; camera; encrypted-media; geolocation; gyroscope; microphone; midi; clipboard-read; clipboard-write"
          style={{
            display: (error || Object.keys(appFiles).length === 0) ? 'none' : 'block',
            width: '100%',
            height: '100%',
            border: 'none'
          }}
        />

        {/* Success message */}
        {!isLoading && !error && Object.keys(appFiles).length > 0 && (
          <div className={styles.previewInfo}>
            <small>✅ Preview cargado correctamente</small>
          </div>
        )}
      </div>
      
      {/* Resizers */}
      {!isFullscreen && (
        <>
          {/* Resizer izquierdo */}
          <div 
            className={`${styles.resizer} ${styles.resizerLeft}`}
            onMouseDown={(e) => handleResizeStart(e, 'left')}
          />
          
          {/* Resizer derecho */}
          <div 
            className={`${styles.resizer} ${styles.resizerRight}`}
            onMouseDown={(e) => handleResizeStart(e, 'right')}
          />
          
          {/* Resizer superior */}
          <div 
            className={`${styles.resizer} ${styles.resizerTop}`}
            onMouseDown={(e) => handleResizeStart(e, 'top')}
          />
          
          {/* Resizer inferior */}
          <div 
            className={`${styles.resizer} ${styles.resizerBottom}`}
            onMouseDown={(e) => handleResizeStart(e, 'bottom')}
          />
          
          {/* Esquinas */}
          <div 
            className={`${styles.resizer} ${styles.resizerTopLeft}`}
            onMouseDown={(e) => handleResizeStart(e, 'top-left')}
          />
          <div 
            className={`${styles.resizer} ${styles.resizerTopRight}`}
            onMouseDown={(e) => handleResizeStart(e, 'top-right')}
          />
          <div 
            className={`${styles.resizer} ${styles.resizerBottomLeft}`}
            onMouseDown={(e) => handleResizeStart(e, 'bottom-left')}
          />
          <div 
            className={`${styles.resizer} ${styles.resizerBottomRight}`}
            onMouseDown={(e) => handleResizeStart(e, 'bottom-right')}
          />
        </>
      )}
    </div>
  );
};

export default ReactPreview; 