// SystemJS Module Loader para React Preview
// Una alternativa más robusta al sistema de módulos personalizado

class SystemJSModuleLoader {
  constructor() {
    this.modules = new Map();
    this.moduleCache = new Map();
    this.importMap = new Map();
  }

  // Registrar un módulo
  register(path, code) {
    this.modules.set(path, code);
    console.log(`📦 Module registered: ${path}`);
  }

  // Resolver imports
  async resolve(modulePath, parentPath = '') {
    const cacheKey = `${parentPath}:${modulePath}`;
    
    if (this.moduleCache.has(cacheKey)) {
      return this.moduleCache.get(cacheKey);
    }

    // Normalizar la ruta
    const normalizedPath = this.normalizePath(modulePath, parentPath);
    
    // Buscar el módulo
    const module = this.modules.get(normalizedPath);
    if (module) {
      const result = await this.executeModule(module, normalizedPath);
      this.moduleCache.set(cacheKey, result);
      return result;
    }

    // Fallbacks para React
    if (modulePath === 'react') {
      return window.React;
    }
    if (modulePath === 'react-dom') {
      return window.ReactDOM;
    }

    console.warn(`Module not found: ${modulePath}`);
    return {};
  }

  // Normalizar rutas
  normalizePath(modulePath, parentPath) {
    if (modulePath.startsWith('./') || modulePath.startsWith('../')) {
      // Resolver rutas relativas
      const parentDir = parentPath.substring(0, parentPath.lastIndexOf('/') + 1);
      return parentDir + modulePath.substring(2);
    }
    
    // Buscar en diferentes ubicaciones
    const possiblePaths = [
      modulePath,
      `src/${modulePath}`,
      `src/${modulePath.replace('.jsx', '.js')}`,
      `src/${modulePath.replace('.js', '.jsx')}`,
      modulePath.replace('.jsx', ''),
      modulePath.replace('.js', '')
    ];

    for (const path of possiblePaths) {
      if (this.modules.has(path)) {
        return path;
      }
    }

    return modulePath;
  }

  // Ejecutar un módulo
  async executeModule(code, path) {
    try {
      // Crear contexto del módulo
      const moduleContext = {
        exports: {},
        require: (dep) => this.resolve(dep, path),
        module: { exports: {} }
      };

      // Función para simular import/export
      const importModule = async (dep) => await this.resolve(dep, path);
      const exportDefault = (value) => {
        moduleContext.exports.default = value;
        moduleContext.module.exports.default = value;
      };
      const exportNamed = (name, value) => {
        moduleContext.exports[name] = value;
        moduleContext.module.exports[name] = value;
      };

      // Ejecutar el código del módulo
      const moduleFunction = new Function(
        'require', 'exports', 'module', 'import', 'export', 'exportDefault', 'exportNamed',
        code
      );

      await moduleFunction(
        moduleContext.require,
        moduleContext.exports,
        moduleContext.module,
        importModule,
        exportNamed,
        exportDefault,
        exportNamed
      );

      return moduleContext.exports;
    } catch (error) {
      console.error(`Error executing module ${path}:`, error);
      throw error;
    }
  }

  // Cargar todos los módulos de un proyecto
  async loadProject(files) {
    console.log('🚀 Loading project with SystemJS...');
    
    // Registrar todos los archivos
    for (const [path, content] of Object.entries(files)) {
      if (path.endsWith('.js') || path.endsWith('.jsx')) {
        this.register(path, content);
      }
    }

    // Encontrar el módulo principal
    const mainModule = this.findMainModule();
    if (!mainModule) {
      throw new Error('No se encontró un módulo principal');
    }

    console.log(`🎯 Main module: ${mainModule}`);
    
    // Cargar el módulo principal
    return await this.resolve(mainModule);
  }

  // Encontrar el módulo principal
  findMainModule() {
    const priorities = [
      'src/App.jsx',
      'App.jsx',
      'src/App.js',
      'App.js',
      'src/index.jsx',
      'index.jsx',
      'src/index.js',
      'index.js'
    ];

    for (const priority of priorities) {
      if (this.modules.has(priority)) {
        return priority;
      }
    }

    // Buscar cualquier archivo que parezca un componente React
    for (const [path, content] of this.modules.entries()) {
      if (content.includes('function') || content.includes('const') || content.includes('class')) {
        if (content.includes('return') || content.includes('React.createElement')) {
          return path;
        }
      }
    }

    return null;
  }

  // Limpiar cache
  clearCache() {
    this.moduleCache.clear();
    console.log('🧹 Module cache cleared');
  }
}

export default SystemJSModuleLoader; 