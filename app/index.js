const VERSION = 1;
const http = require("http");
const express = require("express");

const cors = require("cors");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const path = require("path");
const api = require(`./routers/index`);
const { validAutomate } = require("./services/automate/core");
const { connectDB } = require("./services/automate/utils");
const vm = require('vm');

// const babel = require('@babel/core');
// const React = require('react');
// const ReactDOMServer = require('react-dom/server');


const app = express();
const server = http.createServer(app);

const fs = require("fs");

require("dotenv").config();



// const serverws = http.createServer(app);
// const WebSocket = require("ws");
// const wss = new WebSocket.Server({ server: serverws, path: "/ws" }); 

// const wsRooms = new Map();
// const wsClientState = new WeakMap();
// const roomSeenMessageIds = new Map();
// // Presence tracking per roomId
// const presenceByRoom = new Map();

// const MAX_SEEN_IDS_PER_ROOM = 2000;

// function getOrCreateRoom(roomId) {
//   if (!wsRooms.has(roomId)) wsRooms.set(roomId, new Set());
//   return wsRooms.get(roomId);
// }

// function trackSeenMessage(roomId, messageId) {
//   if (!roomSeenMessageIds.has(roomId)) roomSeenMessageIds.set(roomId, new Set());
//   const set = roomSeenMessageIds.get(roomId);
//   set.add(messageId);
//   if (set.size > MAX_SEEN_IDS_PER_ROOM) {
//     const trimmed = Array.from(set).slice(Math.floor(MAX_SEEN_IDS_PER_ROOM / 2));
//     roomSeenMessageIds.set(roomId, new Set(trimmed));
//   }
// }

// function hasSeenMessage(roomId, messageId) {
//   const set = roomSeenMessageIds.get(roomId);
//   return !!(set && set.has(messageId));
// }

// function getOrCreatePresence(roomId) {
//   if (!presenceByRoom.has(roomId)) presenceByRoom.set(roomId, new Map());
//   return presenceByRoom.get(roomId);
// }

// function buildPresenceSnapshot(roomId) {
//   const roomPresence = presenceByRoom.get(roomId);
//   if (!roomPresence) return [];
//   return Array.from(roomPresence.values()).map(p => ({ ...p }));
// }

// function parseAgentName(userAgent) {
//   const ua = (userAgent || '').toLowerCase();
//   if (ua.includes('edg/')) return 'Edge';
//   if (ua.includes('chrome') && !ua.includes('chromium') && !ua.includes('edg/')) return 'Chrome';
//   if (ua.includes('firefox')) return 'Firefox';
//   if (ua.includes('safari') && !ua.includes('chrome')) return 'Safari';
//   if (ua.includes('chromium')) return 'Chromium';
//   if (ua.includes('opera') || ua.includes('opr/')) return 'Opera';
//   return 'Unknown';
// }

// function safeJsonParse(str) {
//   try { return JSON.parse(str); } catch { return null; }
// }

// function broadcastToRoom(roomId, data, exceptWs) {
//   const room = wsRooms.get(roomId);
//   if (!room) return;
//   const payload = JSON.stringify(data);
//   room.forEach(client => {
//     // console.log('client', client)

//     // if (client !== exceptWs && client.readyState === WebSocket.OPEN) {
//     if (client.readyState === WebSocket.OPEN) {
//       client.send(payload);
//     }
//   });
// }




app.use(cors());
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS, PUT, PATCH, DELETE"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Credentials", "true");
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  next();
});


app.use(cookieParser());
app.use(bodyParser.urlencoded({ limit: "500mb", extended: true }));
app.use(bodyParser.json({ limit: "500mb" }));
app.use(bodyParser.raw({ type: "application/octet-stream", limit: "500mb" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", api);

app.use((req, res, next) => {
  next();
});

const pdfsPath = path.join(__dirname, "public", "pdfs");

app.use("/pdfs", express.static(pdfsPath));

app.get("/api/worker.js", (req, res) => {
  const workerPath = path.join(__dirname, "../public/worker.js");

  if (!fs.existsSync(workerPath)) {
    console.error("El archivo worker.js no existe en:", workerPath);
    return res.status(404).send("Worker not found");
  }

  res.setHeader("Content-Type", "application/javascript");
  res.setHeader("Service-Worker-Allowed", "/");
  res.sendFile(workerPath);
});




// IDE Chats storage API - per workspace database: db_[workspace]_action
app.get('/api/ide/:workspaceId/chats', async (req, res) => {
  try {
    const { workspaceId } = req.params;
  console.log('workspaceId', workspaceId)
    if (!workspaceId) return res.status(400).json({ success: false, error: 'workspaceId required' });
    const db = await connectDB(`db_${workspaceId}_action`);
    const result = await db.list({ include_docs: true });
    console.log('result', result)
    const chats = (result?.rows || [])
      .map(r => r.doc)
      .filter(doc => doc && (doc.type === 'plugin' || doc.messages || doc.logs))
      .map(doc => ({
        id: doc._id,
        updatedAt: doc.updatedAt,
        createdAt: doc.createdAt,
        count: Array.isArray(doc.messages) ? doc.messages.length : 0,
        lastText: Array.isArray(doc.messages) && doc.messages.length > 0 ? (typeof doc.messages[doc.messages.length - 1]?.text === 'string' ? doc.messages[doc.messages.length - 1]?.text : '') : '',
      }));
    res.json({ success: true, chats });
  } catch (error) {
    console.error('list ide chats error', error);
    res.status(500).json({ success: false, error: 'internal_error' });
  }
});

app.get('/api/ide/:workspaceId/chats/:chatId', async (req, res) => {
  try {
    const { workspaceId, chatId } = req.params;
    if (!workspaceId || !chatId) return res.status(400).json({ success: false, error: 'params_required' });
    const db = await connectDB(`db_${workspaceId}_action`);
    let doc = null;
    try { doc = await db.get(chatId); } catch (e1) {
      try {
        const found = await db.find({ selector: { _id: chatId } });
        doc = (found && Array.isArray(found.docs) && found.docs.length > 0) ? found.docs[0] : null;
      } catch (e2) {
        doc = null;
      }
    }
    if (!doc) {
      console.log('[ide.getChat] not_found', { workspaceId, chatId });
      return res.status(404).json({ success: false, error: 'not_found' });
    }
    console.log('[ide.getChat] loaded', { workspaceId, chatId, messagesCount: Array.isArray(doc?.messages) ? doc.messages.length : 0 });
    res.json({ success: true, id: doc._id, messages: Array.isArray(doc.messages) ? doc.messages : [], logs: doc.logs || {} });
  } catch (error) {
    console.error('get ide chat error', error);
    res.status(500).json({ success: false, error: 'internal_error' });
  }
});

// app.post('/api/ide/:workspaceId/chats/:chatId', async (req, res) => {
//   try {
//     const { workspaceId, chatId } = req.params;
//     const { messages, logs } = req.body || {};
//     if (!workspaceId || !chatId) return res.status(400).json({ success: false, error: 'params_required' });
//     const db = await connectDB(`db_${workspaceId}_action`);
//     let existing = null;
//     try { existing = await db.get(chatId); } catch (_) {}
//     const now = new Date().toISOString();
//     const doc = {
//       _id: chatId,
//       type: 'ide_chat',
//       workspaceId,
//       messages: Array.isArray(messages) ? messages : (existing?.messages || []),
//       logs: logs || existing?.logs || {},
//       createdAt: existing?.createdAt || now,
//       updatedAt: now,
//       _rev: existing?._rev,
//     };
//     const result = await db.put(doc);
//     res.json({ success: true, ok: true, id: result.id, rev: result.rev });
//   } catch (error) {
//     console.error('save ide chat error', error);
//     res.status(500).json({ success: false, error: 'internal_error' });
//   }
// });

// app.delete('/api/ide/:workspaceId/chats/:chatId', async (req, res) => {
//   try {
//     const { workspaceId, chatId } = req.params;
//     if (!workspaceId || !chatId) return res.status(400).json({ success: false, error: 'params_required' });
//     const db = await connectDB(`db_${workspaceId}_action`);
//     let existing = null;
//     try { existing = await db.get(chatId); } catch (_) {}
//     if (!existing) return res.status(404).json({ success: false, error: 'not_found' });
//     const resp = await db.remove(existing._id, existing._rev);
//     res.json({ success: true, ok: true, id: resp.id, rev: resp.rev });
//   } catch (error) {
//     console.error('delete ide chat error', error);
//     res.status(500).json({ success: false, error: 'internal_error' });
//   }
// });

// app.post('/api/ide/:workspaceId/chats/:chatId/clone', async (req, res) => {
//   try {
//     const { workspaceId, chatId } = req.params;
//     if (!workspaceId || !chatId) return res.status(400).json({ success: false, error: 'params_required' });
//     const db = await connectDB(`db_${workspaceId}_action`);
//     let existing = null;
//     try { existing = await db.get(chatId); } catch (_) {}
//     const base = existing || { messages: [], logs: {} };
//     const newId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
//     const now = new Date().toISOString();
//     const cloneDoc = {
//       _id: newId,
//       type: 'ide_chat',
//       workspaceId,
//       messages: Array.isArray(base.messages) ? [...base.messages] : [],
//       logs: base.logs || {},
//       createdAt: now,
//       updatedAt: now,
//     };
//     await db.put(cloneDoc);
//     res.json({ success: true, newId });
//   } catch (error) {
//     console.error('clone ide chat error', error);
//     res.status(500).json({ success: false, error: 'internal_error' });
//   }
// });

// app.get('/api/viewer/:userId/:chatId/:appId?', async (req, res) => {
//   try {

//     const { userId, chatId, appId } = req.params;


//     if (userId == 'undefined' || chatId == 'undefined' || appId == 'undefined') {
//       return res.status(404).send('Chat not found');
//     }

//     const dbChat = await connectDB(`db_${userId}_app`)

//     const chat = await dbChat.find({
//       selector: {
//         appId: appId,
//       }
//     })



//     let files = {}



//     if (chat.docs.length > 1) {
//       const docsToDelete = chat.docs.slice(1);
      
//       for (const doc of docsToDelete) {
//         try {
//           await dbChat.destroy(doc._id, doc._rev);
//         } catch (err) {
//           console.error('Error deleting doc:', err);
//         }
//       }

//       files = chat.docs[0].files;
//     }

//     if (chat.docs.length === 0) {

//       const projectsPath = path.join(__dirname, '../public/examples/projects.json');
//       const projectsData = JSON.parse(fs.readFileSync(projectsPath, 'utf8'));
      
//       const reactAppTemplate = projectsData.projects.find(p => p.id === appId);

    
      
//       if (!reactAppTemplate) {
//         return res.status(500).send('Template not found');
//       }

//       const newApp = {
//         _id: appId,
//         appId: appId,
//         files: {},
//         createdAt: new Date().toISOString(),
//         updatedAt: new Date().toISOString(),
//       };

//       for (const filePath of reactAppTemplate.files) {
//         const templateFilePath = path.join(__dirname, `../public/examples/${appId}`, filePath);
//         if (fs.existsSync(templateFilePath)) {
//           const content = fs.readFileSync(templateFilePath, 'utf8');
//           files[filePath] = content;
//         }
//       }

      
//       newApp.files = files;

//       await dbChat.insert(newApp);
//     } else { 
//       files = chat.docs[0].files;
//     }


//     const jsxFiles = {};
//     const jsFiles = {};
//     const cssFiles = {};

//     let jsxMain;

//     const cleanCode = (content) => {
//       let convertedCode = content;
//       convertedCode = convertedCode
//         .replace(/export\s+default\s+([^;]+);?\s*/g, 'module.exports.default = $1;')
//         .replace(/export\s+function\s+(\w+)/g, (match, funcName) => {
//           return match.replace(/export\s+/, '');
//         })
//         .replace(/export\s+(?:const|let|var)\s+(\w+)\s*=\s*(?:function|\([^)]*\)\s*=>)/g, (match, varName) => {
//           return match;
//         })
//         .replace(/export\s+(?:const|let|var|class)\s+(\w+)(?!\s*=\s*(?:function|\([^)]*\)\s*=>))/g, 'module.exports.$1 = $1;')
//         .replace(/export\s*\{([^}]+)\};?\s*/g, (match, exports) => {
//           const exportNames = exports.split(',').map(exp => exp.trim());
//           return exportNames.map(name => `module.exports.${name} = ${name};`).join('\n');
//         })
//         .trim();

//       return convertedCode;
//     };


//     const babel = require('@babel/core');


//     Object.entries(files).forEach(([name, content]) => {

//       if (name.endsWith('.jsx')) {
//         if (name.endsWith('App.jsx')) {
//           jsxMain = content;
//         } else {
//           jsxFiles[name] = content;
//         }
//       } else if (name.endsWith('.js')) {
//         jsFiles[name] = cleanCode(content);
//       } else if (name.endsWith('.css')) {
//         cssFiles[name] = content;
//       }
//     });

//     const combineCode = () => {
//       const allImports = new Set();

//       const extractImports = (codeString) => {
//         const imports = [];
//         const importRegex = /import\s+(?:(?:\{[^}]*\}|\*\s+as\s+\w+|\w+)\s*,?\s*)*\s*from\s+['"]([^'"]+)['"];?/g;
//         let match;
//         while ((match = importRegex.exec(codeString)) !== null) {
//           const fullImport = match[0];
//           const path = match[1];
//           if (!path.startsWith('./') && !path.startsWith('../')) {
//             imports.push(fullImport);
//           }
//         }
//         return imports;
//       };

//       const cleanCodeFromString = (codeString) => {
//         return codeString
//           .replace(/import\s+(?:(?:\{[^}]*\}|\*\s+as\s+\w+|\w+)\s*,?\s*)*\s*from\s+['"][^'"]+['"];?\s*/g, '')
//           .replace(/import\s+['"][^'"]+['"];?\s*/g, '') 
//           .replace(/export\s+(?:default\s+)?(?:class|const|let|var|interface|type)\s+[^{]+(?!\s*=\s*(?:function|\([^)]*\)\s*=>))/g, '')
//           .replace(/export\s+function\s+(\w+)/g, (match, funcName) => {
//             return match.replace(/export\s+/, '');
//           })
//           .replace(/export\s*\{[^}]+\};?\s*/g, '')
//           .replace(/export\s+default\s+[^;]+;?\s*/g, '')
//           .trim();
//       };

//       if (jsxMain) {
//         const mainImports = extractImports(jsxMain);
//         mainImports.forEach(imp => allImports.add(imp));
//       }

//       Object.values(jsxFiles).forEach(fileString => {
//         const fileImports = extractImports(fileString);
//         fileImports.forEach(imp => allImports.add(imp));
//       });

//       let combinedContent = '';

//       if (allImports.size > 0) {
//         const importsByLibrary = new Map();

//         Array.from(allImports).forEach(imp => {
//           const libraryMatch = imp.match(/from\s+['"]([^'"]+)['"]/);
//           if (libraryMatch) {
//             const library = libraryMatch[1];
//             if (!importsByLibrary.has(library)) {
//               importsByLibrary.set(library, new Set());
//             }
//             importsByLibrary.get(library).add(imp);
//           }
//         });

//         const finalImports = [];

//         importsByLibrary.forEach((imports, library) => {
//           const allItems = new Set();
//           let hasDefaultImport = false;
//           let defaultImportName = '';

//           Array.from(imports).forEach(imp => {
//             let namedMatch = imp.match(/import\s+\{([^}]+)\}\s+from\s+['"][^'"]+['"]/);
//             if (namedMatch) {
//               const items = namedMatch[1].split(',').map(item => item.trim());
//               items.forEach(item => allItems.add(item));
//             }

//             namedMatch = imp.match(/import\s+\w+,\s*\{([^}]+)\}\s+from\s+['"][^'"]+['"]/);
//             if (namedMatch) {
//               const items = namedMatch[1].split(',').map(item => item.trim());
//               items.forEach(item => allItems.add(item));
//             }

//             const defaultMatch = imp.match(/import\s+(\w+)\s+from\s+['"][^'"]+['"]/);
//             if (defaultMatch && !imp.includes('{') && !imp.includes('*')) {
//               hasDefaultImport = true;
//               defaultImportName = defaultMatch[1];
//             }

//             const mixedDefaultMatch = imp.match(/import\s+(\w+),\s*\{[^}]+\}\s+from\s+['"][^'"]+['"]/);
//             if (mixedDefaultMatch) {
//               hasDefaultImport = true;
//               defaultImportName = mixedDefaultMatch[1];
//             }
//           });


//           let combinedImport = '';
//           if (hasDefaultImport && allItems.size > 0) {
//             combinedImport = `import ${defaultImportName}, { ${Array.from(allItems).join(', ')} } from '${library}';`;
//           } else if (hasDefaultImport) {
//             combinedImport = `import ${defaultImportName} from '${library}';`;
//           } else if (allItems.size > 0) {
//             combinedImport = `import { ${Array.from(allItems).join(', ')} } from '${library}';`;
//           }

//           if (combinedImport) {
//             finalImports.push(combinedImport);
//           }
//         });

//         combinedContent = finalImports.join('\n') + '\n\n';
//       }

//       if (jsxMain) {
//         combinedContent += cleanCodeFromString(jsxMain) + '\n\n';
//       }

//       Object.values(jsxFiles).forEach(fileString => {
//         combinedContent += cleanCodeFromString(fileString) + '\n\n';
//       });

//       return combinedContent.trim();
//     };

//     let fullCode = cleanCode(combineCode());

//     const serverTransformed = babel.transformSync(fullCode, {
//       presets: [
//         ['@babel/preset-env', {
//           targets: { node: 'current' },
//           modules: 'commonjs'
//         }],
//         '@babel/preset-react'
//       ],
//       filename: 'App.js'
//     });

//     const clientTransformed = babel.transformSync(fullCode, {
//       presets: [
//         ['@babel/preset-env', {
//           targets: 'defaults',
//           modules: false
//         }],
//         '@babel/preset-react'
//       ],
//       filename: 'App.mjs',
//       sourceType: 'module'
//     });

//     const sandbox = {
//       module: { exports: {} },
//       exports: {},
//       require,
//       React,
//     };

//     const codeWithExport = serverTransformed.code + '\nmodule.exports.default = App;';
//     vm.runInNewContext(codeWithExport, sandbox);

//     const clientCode = clientTransformed.code + '\nwindow.App = App;';
//     const combinedCSS = Object.values(cssFiles).join('\n\n');
//     const combinedJS = Object.values(jsFiles).join('\n\n');

//     const App = sandbox.module.exports.default;
//     const html = ReactDOMServer.renderToString(React.createElement(App));


//     res.send(`
//         <!DOCTYPE html>
//         <!-- React y ReactDOM para client-side rendering -->
//         <html>
//         <head>
//           <meta charset="UTF-8">
//           <meta name="viewport" content="width=device-width, initial-scale=1.0">
//           <title>Dynamic App</title>
//           <style>
//             html { margin: 0; padding: 0; }
//             ${combinedCSS}
//           </style>
//           <script type="importmap">
//           {
//             "imports": {
//               "react": "https://esm.sh/react@18",
//               "react-dom": "https://esm.sh/react-dom@18",
//               "react-dom/client": "https://esm.sh/react-dom@18/client"
//             }
//           }
//           </script>
//         </head>
//         <body>
//           <div id="root">${html}</div>
//           <script>
//             ${combinedJS}
//           </script>
//           <script type="module">
//             import ReactDOM from "react-dom/client";
//             ${clientCode}
//             document.addEventListener('DOMContentLoaded', () => {
//               setTimeout(() => {
//                 const root = ReactDOM.createRoot(document.getElementById('root'));
//                 root.render(React.createElement(App));
//               }, 100);
//             });
//           </script>
//         </body>
//         </html>
//       `);

//   } catch (error) {
//     console.error('error', error);
//   }
// });







// wss.on("connection", (ws) => {
//   console.log("Cliente conectado");

//   wsClientState.set(ws, { userId: null, userName: null, rooms: new Set(), connectionId: `${Date.now()}-${Math.random().toString(36).slice(2)}`, userAgent: null, clientId: null });

//   ws.on("message", (raw) => {
//     const text = raw.toString();
//     const data = safeJsonParse(text);

//     if (!data || typeof data !== "object" || !data.type) {
//       return;
//     }

//     const { type, roomId, user, messageId, payload } = data;
//     const state = wsClientState.get(ws);
//     // Lightweight ping/pong for latency measurement
//     if (type === 'ping') {
//       try {
//         if (ws.readyState === WebSocket.OPEN) {
//           ws.send(JSON.stringify({
//             type: 'pong',
//             roomId,
//             at: Date.now(),
//             clientAt: payload?.at || Date.now(),
//           }));
//         }
//       } catch (_) {}
//       return;
//     }


//     if(!user) return;
    
//     if (type === "join") {
//       if (!roomId) return;
//       const room = getOrCreateRoom(roomId);
//       room.add(ws);
//       state.rooms.add(roomId);
//       state.userId = user.id || state.userId;
//       state.userName = user.name || state.userName;
//       state.userAgent = user?.agent || state.userAgent;
//       state.clientId = user?.clientId || state.clientId;
//       state.selectedWorkspace = user?.workspaceId || user?.selectedWorkspace || state.selectedWorkspace || 'defaultworkspace';
//       const connectionId = state.clientId || state.connectionId;
//       const agentName = parseAgentName(state.userAgent || '');
//       const roomPresence = getOrCreatePresence(roomId);
//       const now = Date.now();
//       const existing = roomPresence.get(connectionId);
//       const indexForAgent = existing ? existing.agentIndex : (Array.from(roomPresence.values()).filter(p => p.agentName === agentName).length + 1);
//       roomPresence.set(connectionId, {
//         connectionId,
//         userId: state.userId,
//         userName: state.userName,
//         agentName,
//         agentIndex: indexForAgent,
//         status: 'active', // active | pending | inactive
//         typing: false,
//         visible: true,
//         connectedAt: existing?.connectedAt || now,
//         lastSeenAt: now,
//         roomId,
//       });
//       if (ws.readyState === WebSocket.OPEN) {
//         ws.send(JSON.stringify({ type: "joined", roomId }));
//         // send presence snapshot to the newly joined client
//         ws.send(JSON.stringify({ type: 'presence_snapshot', roomId, connections: buildPresenceSnapshot(roomId), at: Date.now() }));
//         // notify room about presence update
//         broadcastToRoom(roomId, { type: 'presence_update', roomId, connections: buildPresenceSnapshot(roomId), at: Date.now() }, ws);
//       }
//       return;
//     }

//     if (type === "typing" || type === "stop_typing") {
//       if (!roomId) return;
//       // update typing in presence map
//       const roomPresence = getOrCreatePresence(roomId);
//       const connectionId = state.clientId || state.connectionId;
//       const entry = roomPresence.get(connectionId);
//       if (entry) {
//         entry.typing = type === 'typing';
//         entry.lastSeenAt = Date.now();
//       }
//       broadcastToRoom(roomId, {
//         type,
//         roomId,
//         userId: user.id || state.userId,
//         userName: user.name || state.userName,
//         at: Date.now(),
//       }, ws);
//       // also broadcast presence update for ordered UI
//       broadcastToRoom(roomId, { type: 'presence_update', roomId, connections: buildPresenceSnapshot(roomId), at: Date.now() }, ws);
//       return;
//     }

//     if (type === 'visibility') {
//       if (!roomId) return;
//       const roomPresence = getOrCreatePresence(roomId);
//       const connectionId = state.clientId || state.connectionId;
//       const entry = roomPresence.get(connectionId);
//       if (entry) {
//         entry.visible = !!payload?.visible;
//         entry.lastSeenAt = Date.now();
//       }
//       broadcastToRoom(roomId, { type: 'presence_update', roomId, connections: buildPresenceSnapshot(roomId), at: Date.now() }, ws);
//       return;
//     }

//     // Client indicates it has read/seen a message
//     if (type === 'read') {
//       if (!roomId || !messageId) return;
//       broadcastToRoom(roomId, {
//         type: 'read',
//         roomId,
//         messageId,
//         userId: user.id || state.userId,
//         userName: user.name || state.userName,
//         at: Date.now(),
//       });
//       return;
//     }

//     if (type === "message") {
//       if (!roomId || !messageId) return;
//       if (hasSeenMessage(roomId, messageId)) return; 
//       trackSeenMessage(roomId, messageId);

//       console.log('payload', payload)
//       const enriched = {
//         type: "message",
//         roomId,
//         userId: user.id || state.userId,
//         userName: user.name || state.userName,
//         messageId,
//         serverTimestamp: Date.now(),
//         payload,
//       };
//       broadcastToRoom(roomId, enriched, ws);
//       // Acknowledge delivery back to the sender
//       try {
//         if (ws && ws.readyState === WebSocket.OPEN) {
//           ws.send(JSON.stringify({
//             type: 'delivered',
//             roomId,
//             messageId,
//             at: Date.now(),
//           }));
//         }
//       } catch (e) {}

//       // Persist user message to plugin document in db_[workspace]_action
//       (async () => {
//         try {
//           const workspaceId = state.selectedWorkspace || 'defaultworkspace';
//           if (!workspaceId) {
//             console.log('[ws.persist] missing workspaceId; skip save', { roomId, userId: state.userId, selectedWorkspace: state.selectedWorkspace });
//             return;
//           }
//           const db = await connectDB(`db_${workspaceId}_action`);
//           let doc = null;
//           try { doc = await db.get(roomId); } catch (e1) {
//             try {
//               const found = await db.find({ selector: { _id: roomId } });
//               doc = (found && Array.isArray(found.docs) && found.docs.length > 0) ? found.docs[0] : null;
//             } catch (e2) {
//               doc = null;
//             }
//           }
//           const nowIso = new Date().toISOString();
//           if (!doc) {
//             doc = {
//               _id: roomId,
//               type: 'plugin',
//               workspaceId,
//               name: '',
//               description: '',
//               uis: [],
//               states: [],
//               status: [],
//               debug: [],
//               messages: [],
//               logs: {},
//               createdAt: nowIso,
//               updatedAt: nowIso,
//             };
//           }
//           if (!Array.isArray(doc.messages)) doc.messages = [];
//           const prevLen = doc.messages.length;
//           const text = typeof payload?.text === 'string' ? payload.text : (payload ? JSON.stringify(payload) : '');
//           const ts = payload?.timestamp ? (typeof payload.timestamp === 'string' ? payload.timestamp : new Date(payload.timestamp).toISOString()) : nowIso;
//           doc.messages.push({
//             type: 'me',
//             text,
//             timestamp: ts,
//           });
//           doc.updatedAt = nowIso;
//           const saveResp = await db.insert(doc);
//           console.log('[ws.persist] saved message', { workspaceId, pluginId: roomId, prevLen, nextLen: prevLen + 1, rev: saveResp?.rev });
//         } catch (err) {
//           console.error('[ws.persist] save error', err?.message || err);
//         }
//       })();
//       return;
//     }

//     if (type === "bot_update") {
//       if (!roomId || !payload) return;
//       broadcastToRoom(roomId, {
//         type: "bot_update",
//         roomId,
//         payload,
//         at: Date.now(),
//       }, ws);
//       return;
//     }
//   });

//   ws.on("close", () => {
//     const state = wsClientState.get(ws);
//     if (state) {
//       state.rooms.forEach((roomId) => {
//         const room = wsRooms.get(roomId);
//         if (room) {
//           room.delete(ws);
//           if (room.size === 0) wsRooms.delete(roomId);
//         }
//         // mark presence as inactive but keep history until TTL
//         const roomPresence = getOrCreatePresence(roomId);
//         const entry = roomPresence.get(state.clientId || state.connectionId);
//         if (entry) {
//           entry.status = 'inactive';
//           entry.typing = false;
//           entry.lastSeenAt = Date.now();
//         }
//         broadcastToRoom(roomId, { type: 'presence_update', roomId, connections: buildPresenceSnapshot(roomId), at: Date.now() });
//       });
//     }
//     wsClientState.delete(ws);
//     console.log("Cliente desconectado");
//   });

//   ws.on("error", (error) => {
//     console.log('error', error)
//   });
// });


// serverws.listen(3004, () => {
//   console.log("WebSocket server is running on port 3004");
// });

const PORT = 3006;
server.listen(PORT, () => {
  const isDevelopment = process.argv.includes('--dev');
  
  if (isDevelopment) {
    validAutomate();
    console.log('Monitoring started - Production mode');
  }
});




