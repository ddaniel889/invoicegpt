// Ejemplo de uso de los diferentes loaders de módulos
// Este archivo muestra cómo integrar los loaders en ReactPreview

import SystemJSModuleLoader from './SystemJSModuleLoader';
import ViteModuleLoader from './ViteModuleLoader';
import ModuleFederationLoader from './ModuleFederationLoader';

// Ejemplo 1: Usando SystemJS Module Loader
export const useSystemJSLoader = (files) => {
  const loader = new SystemJSModuleLoader();
  
  return async () => {
    try {
      console.log('🚀 Using SystemJS Module Loader...');
      
      // Cargar el proyecto
      const mainModule = await loader.loadProject(files);
      
      console.log('✅ SystemJS project loaded successfully');
      return mainModule;
    } catch (error) {
      console.error('❌ SystemJS loader error:', error);
      throw error;
    }
  };
};

// Ejemplo 2: Usando Vite-like Module Loader
export const useViteLoader = (files) => {
  const loader = new ViteModuleLoader();
  
  return async () => {
    try {
      console.log('🚀 Using Vite-like Module Loader...');
      
      // Cargar el proyecto con HMR habilitado
      const mainModule = await loader.loadProject(files);
      
      console.log('✅ Vite project loaded successfully');
      return mainModule;
    } catch (error) {
      console.error('❌ Vite loader error:', error);
      throw error;
    }
  };
};

// Ejemplo 3: Usando Module Federation Loader
export const useModuleFederationLoader = (files, options = {}) => {
  const loader = new ModuleFederationLoader();
  
  return async () => {
    try {
      console.log('🚀 Using Module Federation Loader...');
      
      // Configurar opciones por defecto
      const defaultOptions = {
        shared: {
          react: window.React,
          'react-dom': window.ReactDOM
        },
        remotes: {},
        federated: false,
        exposes: []
      };
      
      const config = { ...defaultOptions, ...options };
      
      // Cargar el proyecto
      const mainModule = await loader.loadProject(files, config);
      
      console.log('✅ Module Federation project loaded successfully');
      return mainModule;
    } catch (error) {
      console.error('❌ Module Federation loader error:', error);
      throw error;
    }
  };
};

// Ejemplo 4: Loader automático que elige el mejor método
export const useAutoLoader = (files, options = {}) => {
  const systemJSLoader = new SystemJSModuleLoader();
  const viteLoader = new ViteModuleLoader();
  const federationLoader = new ModuleFederationLoader();
  
  return async () => {
    try {
      console.log('🚀 Using Auto Module Loader...');
      
      // Detectar el tipo de proyecto
      const projectType = detectProjectType(files);
      
      let mainModule;
      
      switch (projectType) {
        case 'vite':
          console.log('📦 Detected Vite project, using Vite loader...');
          mainModule = await viteLoader.loadProject(files);
          break;
          
        case 'federation':
          console.log('🌐 Detected Module Federation project, using Federation loader...');
          mainModule = await federationLoader.loadProject(files, options);
          break;
          
        default:
          console.log('📦 Using SystemJS loader as fallback...');
          mainModule = await systemJSLoader.loadProject(files);
          break;
      }
      
      console.log('✅ Auto loader completed successfully');
      return mainModule;
    } catch (error) {
      console.error('❌ Auto loader error:', error);
      throw error;
    }
  };
};

// Función para detectar el tipo de proyecto
const detectProjectType = (files) => {
  // Buscar indicadores de Vite
  const viteIndicators = [
    'vite.config.js',
    'vite.config.ts',
    'import.meta.env',
    'import.meta.hot'
  ];
  
  // Buscar indicadores de Module Federation
  const federationIndicators = [
    'webpack.config.js',
    'ModuleFederationPlugin',
    '__webpack_require__',
    'federated'
  ];
  
  const fileContents = Object.values(files).join(' ');
  
  // Verificar Vite
  for (const indicator of viteIndicators) {
    if (fileContents.includes(indicator)) {
      return 'vite';
    }
  }
  
  // Verificar Module Federation
  for (const indicator of federationIndicators) {
    if (fileContents.includes(indicator)) {
      return 'federation';
    }
  }
  
  return 'systemjs';
};

// Ejemplo 5: Integración con ReactPreview
export const createModuleLoaderForPreview = (type = 'auto') => {
  return (files, options = {}) => {
    switch (type) {
      case 'systemjs':
        return useSystemJSLoader(files);
      case 'vite':
        return useViteLoader(files);
      case 'federation':
        return useModuleFederationLoader(files, options);
      case 'auto':
      default:
        return useAutoLoader(files, options);
    }
  };
};

// Ejemplo de uso en ReactPreview:
/*
import { createModuleLoaderForPreview } from './ModuleLoaderExample';

const ReactPreview = ({ files, loaderType = 'auto' }) => {
  const loadProject = createModuleLoaderForPreview(loaderType);
  
  useEffect(() => {
    const loadAndRender = async () => {
      try {
        const mainModule = await loadProject(files)();
        
        // Renderizar el componente
        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(React.createElement(mainModule.default || mainModule));
      } catch (error) {
        console.error('Error loading project:', error);
      }
    };
    
    loadAndRender();
  }, [files, loaderType]);
  
  return <div id="root">Loading...</div>;
};
*/ 