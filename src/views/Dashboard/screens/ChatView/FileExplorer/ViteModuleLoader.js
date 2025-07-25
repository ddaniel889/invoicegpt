// Vite-like Module Loader para React Preview
// Simula el comportamiento de Vite para desarrollo rápido

class ViteModuleLoader {
  constructor() {
    this.modules = new Map();
    this.hotModules = new Map();
    this.dependencies = new Map();
    this.transformCache = new Map();
  }

  // Registrar un módulo con soporte para HMR (Hot Module Replacement)
  register(path, code, options = {}) {
    const moduleId = this.normalizeId(path);
    
    this.modules.set(moduleId, {
      code,
      path,
      dependencies: new Set(),
      exports: {},
      isHot: options.hot || false,
      timestamp: Date.now()
    });

    console.log(`📦 Vite module registered: ${moduleId}`);
  }

  // Normalizar ID del módulo
  normalizeId(id) {
    // Remover extensiones y normalizar rutas
    return id
      .replace(/\.(jsx?|tsx?)$/, '')
      .replace(/^\.\//, '')
      .replace(/^src\//, '');
  }

  // Resolver imports con soporte para alias y extensiones
  async resolve(id, importer = '') {
    const resolvedId = await this.resolveId(id, importer);
    
    if (!resolvedId) {
      // Fallbacks para librerías externas
      if (id === 'react') return { default: window.React, ...window.React };
      if (id === 'react-dom') return { default: window.ReactDOM, ...window.ReactDOM };
      
      console.warn(`Module not found: ${id}`);
      return {};
    }

    return await this.loadModule(resolvedId);
  }

  // Resolver ID del módulo
  async resolveId(id, importer) {
    // Alias comunes
    const aliases = {
      '@': 'src',
      '~': 'src'
    };

    let resolvedId = id;

    // Aplicar alias
    for (const [alias, replacement] of Object.entries(aliases)) {
      if (id.startsWith(alias)) {
        resolvedId = id.replace(alias, replacement);
        break;
      }
    }

    // Resolver rutas relativas
    if (resolvedId.startsWith('./') || resolvedId.startsWith('../')) {
      resolvedId = this.resolveRelativePath(resolvedId, importer);
    }

    // Buscar con diferentes extensiones
    const extensions = ['.jsx', '.js', '.tsx', '.ts'];
    for (const ext of extensions) {
      const fullId = resolvedId + ext;
      if (this.modules.has(this.normalizeId(fullId))) {
        return fullId;
      }
    }

    // Buscar sin extensión
    const normalizedId = this.normalizeId(resolvedId);
    if (this.modules.has(normalizedId)) {
      return resolvedId;
    }

    return null;
  }

  // Resolver rutas relativas
  resolveRelativePath(id, importer) {
    if (!importer) return id;

    const importerDir = importer.substring(0, importer.lastIndexOf('/') + 1);
    return importerDir + id.substring(2);
  }

  // Cargar un módulo
  async loadModule(id) {
    const moduleId = this.normalizeId(id);
    const module = this.modules.get(moduleId);

    if (!module) {
      throw new Error(`Module not found: ${id}`);
    }

    // Verificar cache
    if (module.exports && Object.keys(module.exports).length > 0) {
      return module.exports;
    }

    // Transformar el código si es necesario
    const transformedCode = await this.transform(module.code, id);

    // Ejecutar el módulo
    const exports = await this.executeModule(transformedCode, id, module);
    module.exports = exports;

    return exports;
  }

  // Transformar código (simula Vite)
  async transform(code, id) {
    const cacheKey = `${id}:${code.length}`;
    
    if (this.transformCache.has(cacheKey)) {
      return this.transformCache.get(cacheKey);
    }

    let transformedCode = code;

    // Transformar JSX si es necesario
    if (id.endsWith('.jsx') || id.endsWith('.tsx')) {
      transformedCode = this.transformJSX(code);
    }

    // Transformar imports/exports
    transformedCode = this.transformImports(transformedCode, id);

    this.transformCache.set(cacheKey, transformedCode);
    return transformedCode;
  }

  // Transformar JSX
  transformJSX(code) {
    // Aquí podrías usar Babel o una transformación simple
    // Por ahora, asumimos que Babel ya está disponible
    if (window.Babel) {
      try {
        return window.Babel.transform(code, {
          presets: ['react'],
          filename: 'module.jsx'
        }).code;
      } catch (error) {
        console.warn('JSX transformation failed:', error);
        return code;
      }
    }
    return code;
  }

  // Transformar imports/exports
  transformImports(code, id) {
    // Convertir ES6 imports a require
    code = code.replace(
      /import\s+(\{[^}]*\})\s+from\s+['"]([^'"]+)['"]/g,
      (match, imports, modulePath) => {
        const importNames = imports.match(/\w+/g);
        return `const ${imports} = await require('${modulePath}');`;
      }
    );

    // Convertir default imports
    code = code.replace(
      /import\s+(\w+)\s+from\s+['"]([^'"]+)['"]/g,
      (match, importName, modulePath) => {
        return `const ${importName} = (await require('${modulePath}')).default;`;
      }
    );

    // Convertir export default
    code = code.replace(
      /export\s+default\s+([^;]+)/g,
      'module.exports.default = $1;'
    );

    // Convertir named exports
    code = code.replace(
      /export\s+(?:const|let|var|function|class)\s+(\w+)/g,
      'module.exports.$1 = $1;'
    );

    return code;
  }

  // Ejecutar un módulo
  async executeModule(code, id, module) {
    try {
      const moduleContext = {
        exports: {},
        require: async (dep) => await this.resolve(dep, id),
        module: { exports: {} }
      };

      // Crear función del módulo
      const moduleFunction = new Function(
        'require', 'exports', 'module',
        code
      );

      // Ejecutar el módulo
      await moduleFunction(
        moduleContext.require,
        moduleContext.exports,
        moduleContext.module
      );

      return moduleContext.exports;
    } catch (error) {
      console.error(`Error executing module ${id}:`, error);
      throw error;
    }
  }

  // Cargar proyecto completo
  async loadProject(files) {
    console.log('🚀 Loading project with Vite-like loader...');

    // Registrar todos los archivos
    for (const [path, content] of Object.entries(files)) {
      if (path.endsWith('.js') || path.endsWith('.jsx') || path.endsWith('.ts') || path.endsWith('.tsx')) {
        this.register(path, content, { hot: true });
      }
    }

    // Encontrar entry point
    const entryPoint = this.findEntryPoint();
    if (!entryPoint) {
      throw new Error('No se encontró un entry point válido');
    }

    console.log(`🎯 Entry point: ${entryPoint}`);

    // Cargar el módulo principal
    return await this.loadModule(entryPoint);
  }

  // Encontrar entry point
  findEntryPoint() {
    const priorities = [
      'src/main.jsx',
      'src/main.js',
      'src/main.tsx',
      'src/main.ts',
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
      if (this.modules.has(this.normalizeId(priority))) {
        return priority;
      }
    }

    // Buscar cualquier archivo que parezca un entry point
    for (const [path, content] of this.modules.entries()) {
      if (content.code.includes('ReactDOM.createRoot') || 
          content.code.includes('ReactDOM.render') ||
          content.code.includes('createRoot')) {
        return path;
      }
    }

    return null;
  }

  // Hot Module Replacement
  async hmrUpdate(path, newCode) {
    const moduleId = this.normalizeId(path);
    const module = this.modules.get(moduleId);

    if (!module) {
      console.warn(`HMR: Module not found: ${path}`);
      return;
    }

    console.log(`🔥 HMR update: ${path}`);

    // Actualizar el módulo
    module.code = newCode;
    module.timestamp = Date.now();

    // Limpiar cache
    module.exports = {};
    this.transformCache.clear();

    // Recargar dependencias
    for (const dep of module.dependencies) {
      const depModule = this.modules.get(dep);
      if (depModule) {
        depModule.exports = {};
      }
    }

    // Disparar evento de actualización
    this.dispatchHMRUpdate(path);
  }

  // Disparar evento HMR
  dispatchHMRUpdate(path) {
    const event = new CustomEvent('vite:hmr', {
      detail: { path, timestamp: Date.now() }
    });
    window.dispatchEvent(event);
  }

  // Limpiar cache
  clearCache() {
    this.transformCache.clear();
    for (const module of this.modules.values()) {
      module.exports = {};
    }
    console.log('🧹 Vite cache cleared');
  }
}

export default ViteModuleLoader; 