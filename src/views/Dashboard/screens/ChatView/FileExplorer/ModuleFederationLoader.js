// Module Federation Loader para React Preview
// Simula el comportamiento de Webpack Module Federation

class ModuleFederationLoader {
  constructor() {
    this.modules = new Map();
    this.remoteModules = new Map();
    this.sharedModules = new Map();
    this.loadingPromises = new Map();
  }

  // Configurar módulos compartidos
  setSharedModules(modules) {
    for (const [name, module] of Object.entries(modules)) {
      this.sharedModules.set(name, module);
    }
    console.log('📦 Shared modules configured:', Object.keys(modules));
  }

  // Registrar un módulo remoto
  registerRemote(name, url, scope = 'default') {
    this.remoteModules.set(name, { url, scope });
    console.log(`🌐 Remote module registered: ${name} -> ${url}`);
  }

  // Cargar un módulo (local o remoto)
  async loadModule(modulePath) {
    // Verificar si ya está cargando
    if (this.loadingPromises.has(modulePath)) {
      return await this.loadingPromises.get(modulePath);
    }

    const loadingPromise = this._loadModuleInternal(modulePath);
    this.loadingPromises.set(modulePath, loadingPromise);

    try {
      const result = await loadingPromise;
      this.loadingPromises.delete(modulePath);
      return result;
    } catch (error) {
      this.loadingPromises.delete(modulePath);
      throw error;
    }
  }

  // Carga interna del módulo
  async _loadModuleInternal(modulePath) {
    // Verificar módulos compartidos primero
    if (this.sharedModules.has(modulePath)) {
      return this.sharedModules.get(modulePath);
    }

    // Verificar módulos locales
    if (this.modules.has(modulePath)) {
      return this.modules.get(modulePath);
    }

    // Verificar módulos remotos
    const remoteModule = await this._loadRemoteModule(modulePath);
    if (remoteModule) {
      return remoteModule;
    }

    // Fallbacks para React
    if (modulePath === 'react') {
      return { default: window.React, ...window.React };
    }
    if (modulePath === 'react-dom') {
      return { default: window.ReactDOM, ...window.ReactDOM };
    }

    console.warn(`Module not found: ${modulePath}`);
    return {};
  }

  // Cargar módulo remoto
  async _loadRemoteModule(modulePath) {
    for (const [name, remote] of this.remoteModules.entries()) {
      if (modulePath.startsWith(name + '/')) {
        try {
          const remoteModule = await this._fetchRemoteModule(remote.url, modulePath);
          return remoteModule;
        } catch (error) {
          console.error(`Failed to load remote module ${modulePath}:`, error);
        }
      }
    }
    return null;
  }

  // Obtener módulo remoto
  async _fetchRemoteModule(url, modulePath) {
    try {
      const response = await fetch(`${url}/modules/${modulePath}`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const moduleData = await response.json();
      return moduleData.exports;
    } catch (error) {
      console.error(`Error fetching remote module ${modulePath}:`, error);
      throw error;
    }
  }

  // Registrar módulo local
  register(path, code, options = {}) {
    const moduleId = this.normalizeId(path);
    
    this.modules.set(moduleId, {
      code,
      path,
      exports: {},
      dependencies: new Set(),
      isFederated: options.federated || false,
      exposes: options.exposes || []
    });

    console.log(`📦 Local module registered: ${moduleId}`);
  }

  // Normalizar ID del módulo
  normalizeId(id) {
    return id
      .replace(/\.(jsx?|tsx?)$/, '')
      .replace(/^\.\//, '')
      .replace(/^src\//, '');
  }

  // Resolver imports con soporte para Module Federation
  async resolve(modulePath, parentPath = '') {
    // Resolver rutas relativas
    if (modulePath.startsWith('./') || modulePath.startsWith('../')) {
      modulePath = this.resolveRelativePath(modulePath, parentPath);
    }

    return await this.loadModule(modulePath);
  }

  // Resolver rutas relativas
  resolveRelativePath(modulePath, parentPath) {
    if (!parentPath) return modulePath;

    const parentDir = parentPath.substring(0, parentPath.lastIndexOf('/') + 1);
    return parentDir + modulePath.substring(2);
  }

  // Ejecutar un módulo
  async executeModule(code, path, module) {
    try {
      const moduleContext = {
        exports: {},
        require: async (dep) => await this.resolve(dep, path),
        module: { exports: {} },
        __webpack_require__: async (dep) => await this.resolve(dep, path)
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
        'require', 'exports', 'module', 'import', 'export', 'exportDefault', 'exportNamed', '__webpack_require__',
        code
      );

      await moduleFunction(
        moduleContext.require,
        moduleContext.exports,
        moduleContext.module,
        importModule,
        exportNamed,
        exportDefault,
        exportNamed,
        moduleContext.__webpack_require__
      );

      return moduleContext.exports;
    } catch (error) {
      console.error(`Error executing module ${path}:`, error);
      throw error;
    }
  }

  // Cargar proyecto completo con Module Federation
  async loadProject(files, options = {}) {
    console.log('🚀 Loading project with Module Federation...');

    // Configurar módulos compartidos
    if (options.shared) {
      this.setSharedModules(options.shared);
    }

    // Registrar módulos remotos
    if (options.remotes) {
      for (const [name, remote] of Object.entries(options.remotes)) {
        this.registerRemote(name, remote.url, remote.scope);
      }
    }

    // Registrar todos los archivos locales
    for (const [path, content] of Object.entries(files)) {
      if (path.endsWith('.js') || path.endsWith('.jsx') || path.endsWith('.ts') || path.endsWith('.tsx')) {
        this.register(path, content, {
          federated: options.federated || false,
          exposes: options.exposes || []
        });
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

  // Exponer módulo para Module Federation
  exposeModule(name, modulePath) {
    const module = this.modules.get(this.normalizeId(modulePath));
    if (module) {
      module.exposes.push(name);
      console.log(`📤 Module exposed: ${name} -> ${modulePath}`);
    }
  }

  // Obtener módulos expuestos
  getExposedModules() {
    const exposed = {};
    for (const [path, module] of this.modules.entries()) {
      for (const expose of module.exposes) {
        exposed[expose] = module.exports;
      }
    }
    return exposed;
  }

  // Limpiar cache
  clearCache() {
    this.loadingPromises.clear();
    for (const module of this.modules.values()) {
      module.exports = {};
    }
    console.log('🧹 Module Federation cache cleared');
  }

  // Obtener estadísticas
  getStats() {
    return {
      localModules: this.modules.size,
      remoteModules: this.remoteModules.size,
      sharedModules: this.sharedModules.size,
      loadingPromises: this.loadingPromises.size
    };
  }
}

export default ModuleFederationLoader; 