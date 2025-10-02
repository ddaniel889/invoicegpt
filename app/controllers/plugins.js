const fs = require('fs');
const path = require('path');
const plugins = [];

// const loadPlugins = () => {
//   const plugins = fs.readdirSync(path.join(__dirname, '../plugin'));
//   return plugins.map(plugin => require(path.join(__dirname, '../plugin', plugin)));
// }

// const addPlugins = () => {
//   const plugins = fs.readdirSync(path.join(__dirname, '../plugin'));
//   return plugins.map(plugin => require(path.join(__dirname, '../plugin', plugin)));
// }

// const getPlugins = () => {
//   return plugins;
// }

// const deletePlugins = () => {
//   plugins = [];
// }



const fnTest = async (req, res) => {
  try {

    console.log('e4rf5gh65fd')

    const token = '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'
    const systemPrompt = `
        Crea un resumen barrido
        `

    const prompt = `Hello como vas`

    const pre_response = await axios.post("https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        temperature: 0.7,
        max_tokens: 2096,
        messages: [{
          role: 'user',
          content: [{
            type: 'text',
            text: systemPrompt
          },
          {
            type: 'text',
            text: prompt
          }]
        }],
      }, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });


    const value_response = extractCodeBlocks(pre_response.data.choices[0].message.content)


    return res.status(200).json({
      success: true,
      message: "test",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
  console.log('--------------------')
}


const getPlugins = async (req, res) => {
    try {
      const { workspaceId } = req.params;
      if (!workspaceId) return res.status(400).json({ success: false, error: 'workspaceId required' });
      const db = await connectDB(`db_${workspaceId}_action`);
      const result = await db.allDocs({ include_docs: true });
      const chats = (result?.rows || [])
        .map(r => r.doc)
        .filter(doc => doc && (doc.type === 'ide_chat' || doc.messages || doc.logs))
        .map(doc => ({
          id: doc._id,
          updatedAt: doc.updatedAt,
          createdAt: doc.createdAt,
          count: Array.isArray(doc.messages) ? doc.messages.length : 0,
          lastText: Array.isArray(doc.messages) && doc.messages.length > 0 ? doc.messages[doc.messages.length - 1]?.text : '',
        }));
      res.json({ success: true, chats });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

const getPlugin = async (req, res) => {
  try {
    const { workspaceId, chatId } = req.params;
    if (!workspaceId || !chatId) return res.status(400).json({ success: false, error: 'params_required' });
    const db = await connectDB(`db_${workspaceId}_action`);
    let doc = null;
    try { doc = await db.get(chatId); } catch (_) {}
    if (!doc) return res.status(404).json({ success: false, error: 'not_found' });
    res.json({ success: true, id: doc._id, messages: doc.messages || [], logs: doc.logs || {} });
  } catch (error) {
    console.error('get ide chat error', error);
    res.status(500).json({ success: false, error: 'internal_error' });
  }
}

const postPlugin = async (req, res) => {
  try {
    const { workspaceId, chatId } = req.params;
    const { messages, logs } = req.body || {};
    if (!workspaceId || !chatId) return res.status(400).json({ success: false, error: 'params_required' });
    const db = await connectDB(`db_${workspaceId}_action`);
    let existing = null;
    try { existing = await db.get(chatId); } catch (_) {}
    const now = new Date().toISOString();
    const doc = {
      _id: chatId,
      type: 'ide_chat',
      workspaceId,
      messages: Array.isArray(messages) ? messages : (existing?.messages || []),
      logs: logs || existing?.logs || {},
      createdAt: existing?.createdAt || now,
      updatedAt: now,
      _rev: existing?._rev,
    };
    const result = await db.put(doc);
    res.json({ success: true, ok: true, id: result.id, rev: result.rev });
  } catch (error) {
    console.error('save ide chat error', error);
    res.status(500).json({ success: false, error: 'internal_error' });
  }
}

const deletePlugin = async(req, res) => {
  try {
    const { workspaceId, chatId } = req.params;
    if (!workspaceId || !chatId) return res.status(400).json({ success: false, error: 'params_required' });
    const db = await connectDB(`db_${workspaceId}_action`);
    let existing = null;
    try { existing = await db.get(chatId); } catch (_) {}
    if (!existing) return res.status(404).json({ success: false, error: 'not_found' });
    const resp = await db.remove(existing._id, existing._rev);
    res.json({ success: true, ok: true, id: resp.id, rev: resp.rev });
  } catch (error) {
    console.error('delete ide chat error', error);
    res.status(500).json({ success: false, error: 'internal_error' });
  }
}

const clonePlugin = async (req, res) => {
  try {
    const { workspaceId, chatId } = req.params;
    if (!workspaceId || !chatId) return res.status(400).json({ success: false, error: 'params_required' });
    const db = await connectDB(`db_${workspaceId}_action`);
    let existing = null;
    try { existing = await db.get(chatId); } catch (_) {}
    const base = existing || { messages: [], logs: {} };
    const newId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const now = new Date().toISOString();
    const cloneDoc = {
      _id: newId,
      type: 'ide_chat',
      workspaceId,
      messages: Array.isArray(base.messages) ? [...base.messages] : [],
      logs: base.logs || {},
      createdAt: now,
      updatedAt: now,
    };
    await db.put(cloneDoc);
    res.json({ success: true, newId });
  } catch (error) {
    console.error('clone ide chat error', error);
    res.status(500).json({ success: false, error: 'internal_error' });
  }
}

const getChatPlugin = async (req, res) => {
  try {

    const { userId, chatId, appId } = req.params;


    if (userId == 'undefined' || chatId == 'undefined' || appId == 'undefined') {
      return res.status(404).send('Chat not found');
    }

    const dbChat = await connectDB(`db_${userId}_app`)

    const chat = await dbChat.find({
      selector: {
        appId: appId,
      }
    })



    let files = {}



    if (chat.docs.length > 1) {
      const docsToDelete = chat.docs.slice(1);
      
      for (const doc of docsToDelete) {
        try {
          await dbChat.destroy(doc._id, doc._rev);
        } catch (err) {
          console.error('Error deleting doc:', err);
        }
      }

      files = chat.docs[0].files;
    }

    if (chat.docs.length === 0) {

      const projectsPath = path.join(__dirname, '../public/examples/projects.json');
      const projectsData = JSON.parse(fs.readFileSync(projectsPath, 'utf8'));
      
      const reactAppTemplate = projectsData.projects.find(p => p.id === appId);

    
      
      if (!reactAppTemplate) {
        return res.status(500).send('Template not found');
      }

      const newApp = {
        _id: appId,
        appId: appId,
        files: {},
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      for (const filePath of reactAppTemplate.files) {
        const templateFilePath = path.join(__dirname, `../public/examples/${appId}`, filePath);
        if (fs.existsSync(templateFilePath)) {
          const content = fs.readFileSync(templateFilePath, 'utf8');
          files[filePath] = content;
        }
      }

      
      newApp.files = files;

      await dbChat.insert(newApp);
    } else { 
      files = chat.docs[0].files;
    }


    const jsxFiles = {};
    const jsFiles = {};
    const cssFiles = {};

    let jsxMain;

    const cleanCode = (content) => {
      let convertedCode = content;
      convertedCode = convertedCode
        .replace(/export\s+default\s+([^;]+);?\s*/g, 'module.exports.default = $1;')
        .replace(/export\s+function\s+(\w+)/g, (match, funcName) => {
          return match.replace(/export\s+/, '');
        })
        .replace(/export\s+(?:const|let|var)\s+(\w+)\s*=\s*(?:function|\([^)]*\)\s*=>)/g, (match, varName) => {
          return match;
        })
        .replace(/export\s+(?:const|let|var|class)\s+(\w+)(?!\s*=\s*(?:function|\([^)]*\)\s*=>))/g, 'module.exports.$1 = $1;')
        .replace(/export\s*\{([^}]+)\};?\s*/g, (match, exports) => {
          const exportNames = exports.split(',').map(exp => exp.trim());
          return exportNames.map(name => `module.exports.${name} = ${name};`).join('\n');
        })
        .trim();

      return convertedCode;
    };


    const babel = require('@babel/core');


    Object.entries(files).forEach(([name, content]) => {

      if (name.endsWith('.jsx')) {
        if (name.endsWith('App.jsx')) {
          jsxMain = content;
        } else {
          jsxFiles[name] = content;
        }
      } else if (name.endsWith('.js')) {
        jsFiles[name] = cleanCode(content);
      } else if (name.endsWith('.css')) {
        cssFiles[name] = content;
      }
    });

    const combineCode = () => {
      const allImports = new Set();

      const extractImports = (codeString) => {
        const imports = [];
        const importRegex = /import\s+(?:(?:\{[^}]*\}|\*\s+as\s+\w+|\w+)\s*,?\s*)*\s*from\s+['"]([^'"]+)['"];?/g;
        let match;
        while ((match = importRegex.exec(codeString)) !== null) {
          const fullImport = match[0];
          const path = match[1];
          if (!path.startsWith('./') && !path.startsWith('../')) {
            imports.push(fullImport);
          }
        }
        return imports;
      };

      const cleanCodeFromString = (codeString) => {
        return codeString
          .replace(/import\s+(?:(?:\{[^}]*\}|\*\s+as\s+\w+|\w+)\s*,?\s*)*\s*from\s+['"][^'"]+['"];?\s*/g, '')
          .replace(/import\s+['"][^'"]+['"];?\s*/g, '') 
          .replace(/export\s+(?:default\s+)?(?:class|const|let|var|interface|type)\s+[^{]+(?!\s*=\s*(?:function|\([^)]*\)\s*=>))/g, '')
          .replace(/export\s+function\s+(\w+)/g, (match, funcName) => {
            return match.replace(/export\s+/, '');
          })
          .replace(/export\s*\{[^}]+\};?\s*/g, '')
          .replace(/export\s+default\s+[^;]+;?\s*/g, '')
          .trim();
      };

      if (jsxMain) {
        const mainImports = extractImports(jsxMain);
        mainImports.forEach(imp => allImports.add(imp));
      }

      Object.values(jsxFiles).forEach(fileString => {
        const fileImports = extractImports(fileString);
        fileImports.forEach(imp => allImports.add(imp));
      });

      let combinedContent = '';

      if (allImports.size > 0) {
        const importsByLibrary = new Map();

        Array.from(allImports).forEach(imp => {
          const libraryMatch = imp.match(/from\s+['"]([^'"]+)['"]/);
          if (libraryMatch) {
            const library = libraryMatch[1];
            if (!importsByLibrary.has(library)) {
              importsByLibrary.set(library, new Set());
            }
            importsByLibrary.get(library).add(imp);
          }
        });

        const finalImports = [];

        importsByLibrary.forEach((imports, library) => {
          const allItems = new Set();
          let hasDefaultImport = false;
          let defaultImportName = '';

          Array.from(imports).forEach(imp => {
            let namedMatch = imp.match(/import\s+\{([^}]+)\}\s+from\s+['"][^'"]+['"]/);
            if (namedMatch) {
              const items = namedMatch[1].split(',').map(item => item.trim());
              items.forEach(item => allItems.add(item));
            }

            namedMatch = imp.match(/import\s+\w+,\s*\{([^}]+)\}\s+from\s+['"][^'"]+['"]/);
            if (namedMatch) {
              const items = namedMatch[1].split(',').map(item => item.trim());
              items.forEach(item => allItems.add(item));
            }

            const defaultMatch = imp.match(/import\s+(\w+)\s+from\s+['"][^'"]+['"]/);
            if (defaultMatch && !imp.includes('{') && !imp.includes('*')) {
              hasDefaultImport = true;
              defaultImportName = defaultMatch[1];
            }

            const mixedDefaultMatch = imp.match(/import\s+(\w+),\s*\{[^}]+\}\s+from\s+['"][^'"]+['"]/);
            if (mixedDefaultMatch) {
              hasDefaultImport = true;
              defaultImportName = mixedDefaultMatch[1];
            }
          });


          let combinedImport = '';
          if (hasDefaultImport && allItems.size > 0) {
            combinedImport = `import ${defaultImportName}, { ${Array.from(allItems).join(', ')} } from '${library}';`;
          } else if (hasDefaultImport) {
            combinedImport = `import ${defaultImportName} from '${library}';`;
          } else if (allItems.size > 0) {
            combinedImport = `import { ${Array.from(allItems).join(', ')} } from '${library}';`;
          }

          if (combinedImport) {
            finalImports.push(combinedImport);
          }
        });

        combinedContent = finalImports.join('\n') + '\n\n';
      }

      if (jsxMain) {
        combinedContent += cleanCodeFromString(jsxMain) + '\n\n';
      }

      Object.values(jsxFiles).forEach(fileString => {
        combinedContent += cleanCodeFromString(fileString) + '\n\n';
      });

      return combinedContent.trim();
    };

    let fullCode = cleanCode(combineCode());

    const serverTransformed = babel.transformSync(fullCode, {
      presets: [
        ['@babel/preset-env', {
          targets: { node: 'current' },
          modules: 'commonjs'
        }],
        '@babel/preset-react'
      ],
      filename: 'App.js'
    });

    const clientTransformed = babel.transformSync(fullCode, {
      presets: [
        ['@babel/preset-env', {
          targets: 'defaults',
          modules: false
        }],
        '@babel/preset-react'
      ],
      filename: 'App.mjs',
      sourceType: 'module'
    });

    const sandbox = {
      module: { exports: {} },
      exports: {},
      require,
      React,
    };

    const codeWithExport = serverTransformed.code + '\nmodule.exports.default = App;';
    vm.runInNewContext(codeWithExport, sandbox);

    const clientCode = clientTransformed.code + '\nwindow.App = App;';
    const combinedCSS = Object.values(cssFiles).join('\n\n');
    const combinedJS = Object.values(jsFiles).join('\n\n');

    const App = sandbox.module.exports.default;
    const html = ReactDOMServer.renderToString(React.createElement(App));


    res.send(`
        <!DOCTYPE html>
        <!-- React y ReactDOM para client-side rendering -->
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Dynamic App</title>
          <style>
            html { margin: 0; padding: 0; }
            ${combinedCSS}
          </style>
          <script type="importmap">
          {
            "imports": {
              "react": "https://esm.sh/react@18",
              "react-dom": "https://esm.sh/react-dom@18",
              "react-dom/client": "https://esm.sh/react-dom@18/client"
            }
          }
          </script>
        </head>
        <body>
          <div id="root">${html}</div>
          <script>
            ${combinedJS}
          </script>
          <script type="module">
            import ReactDOM from "react-dom/client";
            ${clientCode}
            document.addEventListener('DOMContentLoaded', () => {
              setTimeout(() => {
                const root = ReactDOM.createRoot(document.getElementById('root'));
                root.render(React.createElement(App));
              }, 100);
            });
          </script>
        </body>
        </html>
      `);

  } catch (error) {
    console.error('error', error);
  }
}



module.exports = {
  // getPlugins,
  // deletePlugins,
  // addPlugins,
  // loadPlugins,
  // fnTest,

  getPlugins,
  getPlugin,
  postPlugin,
  deletePlugin,
  clonePlugin,
  getChatPlugin,
}




const extractCodeBlocks = (fullCode) => {
  const regexTripleQuotes = /```(\w+)[\s\S]+?```/g
  let matchesTripleQuotes = [...fullCode.matchAll(regexTripleQuotes)]

  if (matchesTripleQuotes.length > 0) {
    const codeBlock = matchesTripleQuotes[0][0]
    const codeType = matchesTripleQuotes[0][1].toLowerCase()

    const cleanedCodeBlock = codeBlock
      .replace(/```(\w+)/, '')
      .replace(/```$/, '')
      .trim()

    const cleanedCodeWithoutComments = cleanedCodeBlock
      .split('\n')
      .filter((line) => !line.trim().startsWith('//'))
      .join('\n')

    return [codeType, cleanedCodeWithoutComments]
  } else {
    const regexComments = /^\/\/.*$/gm
    const cleanedCodeWithoutComments = fullCode
      .replace(regexComments, '')
      .trim()

    return ['plaintext', cleanedCodeWithoutComments]
  }
}
