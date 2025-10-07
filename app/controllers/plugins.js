const fs = require('fs');
const path = require('path');
const plugins = [];

const { connectDB, meetGPT, sendRealTime, sendTextData } = require('../plugin/sdk.js');
let wsClient = null;
let wsClientReady = false;
const getOrCreateWsClient = () => {
  try {
    if (wsClient && wsClientReady) return wsClient;
    const WebSocket = require('ws');
    // Prefer local WS server; fallback to public if needed
    const base = process.env.WS_INTERNAL_URL || 'ws://127.0.0.1:3004/ws';
    const url = base.endsWith('/ws') ? base : `${base}/ws`;
    wsClient = new WebSocket(url);
    wsClientReady = false;
    wsClient.on('open', () => { wsClientReady = true; });
    wsClient.on('close', () => { wsClientReady = false; });
    wsClient.on('error', () => { wsClientReady = false; });
    return wsClient;
  } catch (_) {
    return null;
  }
};

const wsBroadcast = async ({ roomId, payload, type = 'bot_update', user }) => {
  try {
    if (!roomId || !payload) return;
    const client = getOrCreateWsClient();
    if (!client) return;
    const send = () => {
      try {
        const userSafe = user || { id: 'server', name: 'Server' };
        client.send(JSON.stringify({ type, roomId, user: userSafe, payload }));
      } catch (_) {}
    };
    if (wsClientReady) send(); else client.once('open', send);
  } catch (_) {}
};

// In-memory generator task manager (per process).
// Tracks long-running agent generator loops per plugin.
const generatorTasks = new Map();

const safeJsonParse = (maybeJson) => {
  try {
    return JSON.parse(maybeJson);
  } catch (_) {
    return null;
  }
};

const toCamelCase = (value) => {
  if (!value) return '';
  try {
    return value
      .normalize('NFD').replace(/\p{Diacritic}/gu, '')
      .replace(/[^a-zA-Z0-9 ]/g, ' ')
      .trim()
      .split(/\s+/)
      .map((word, index) => index === 0
        ? word.toLowerCase()
        : (word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()))
      .join('');
  } catch (_) {
    return '';
  }
};

const nowIso = () => new Date().toISOString();

const buildDebugEntry = ({ type = 'info', title = '', text = '', open = false }) => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  title: title || (text ? (text.split('\n')[0] || '').slice(0, 80) : ''),
  type,
  fullText: text,
  typedText: '',
  isOpen: !!open,
  status: type === 'info' ? 'pendiente' : 'escribiendo',
});

const ensureDebugMeta = (debugArr) => {
  const arr = Array.isArray(debugArr) ? debugArr : [];
  const hasMeta = arr.some((d) => d && d.id === '_meta' && d.type === 'meta');
  if (!hasMeta) {
    arr.push({
      id: '_meta',
      type: 'meta',
      title: 'meta',
      fullText: '',
      typedText: '',
      isOpen: false,
      status: 'meta',
      queue: [],
      speedMs: 18,
      isPaused: false,
      isStopped: false,
    });
  }
  return arr;
};

const appendDebug = async ({ workspaceId, pluginId, entries }) => {
  const db = await connectDB(`db_${workspaceId}_action`);
  let pluginDoc = null;
  try { pluginDoc = await db.get(pluginId); } catch (_) {}
  if (!pluginDoc) {
    const now = nowIso();
    pluginDoc = {
      _id: pluginId,
      type: 'plugin',
      workspaceId,
      name: '',
      description: '',
      uis: [],
      states: [],
      status: [],
      debug: [],
      messages: [],
      logs: {},
      createdAt: now,
      updatedAt: now,
    };
  }
  if (!Array.isArray(pluginDoc.debug)) pluginDoc.debug = [];
  pluginDoc.debug = ensureDebugMeta(pluginDoc.debug);
  const list = Array.isArray(entries) ? entries : [entries];
  for (const e of list) {
    if (e) pluginDoc.debug.push(e);
  }
  pluginDoc.updatedAt = nowIso();
  await db.insert(pluginDoc);
  // Broadcast each debug entry to WS so the IDE DebugWriter can update live
  try {
    for (const e of list) {
      await wsBroadcast({ roomId: pluginId, type: 'debug_update', payload: { item: e } });
    }
  } catch (_) {}
};

const saveArtifacts = async ({ workspaceId, pluginId, artifacts }) => {
  const db = await connectDB(`db_${workspaceId}_action`);
  let pluginDoc = null;
  try { pluginDoc = await db.get(pluginId); } catch (_) {}
  if (!pluginDoc) return;
  const { uis = [], states = [], status = [], actions = [] } = artifacts || {};
  if (Array.isArray(uis)) pluginDoc.uis = uis;
  if (Array.isArray(states)) pluginDoc.states = states;
  if (Array.isArray(status)) pluginDoc.status = status;
  if (!pluginDoc.logs) pluginDoc.logs = {};
  pluginDoc.logs.actions = actions; // store actions under logs to avoid conflicting shapes
  pluginDoc.updatedAt = nowIso();
  await db.insert(pluginDoc);
  return pluginDoc;
};

const readDebugMetaFlags = async ({ workspaceId, pluginId }) => {
  try {
    const db = await connectDB(`db_${workspaceId}_action`);
    const doc = await db.get(pluginId);
    const dbg = Array.isArray(doc?.debug) ? doc.debug : [];
    const meta = dbg.find((d) => d && d.id === '_meta' && d.type === 'meta');
    return {
      isPaused: !!meta?.isPaused,
      isStopped: !!meta?.isStopped,
    };
  } catch (_) {
    return { isPaused: false, isStopped: false };
  }
};

const parseSeedFromPrompt = (prompt) => {
  // Accept JSON code block or plain JSON, else synthesize a seed
  if (typeof prompt === 'object' && prompt) return prompt;
  if (typeof prompt === 'string') {
    const codeBlockMatch = prompt.match(/```json\s*([\s\S]*?)```/i);
    if (codeBlockMatch) {
      const parsed = safeJsonParse(codeBlockMatch[1]);
      if (parsed) return parsed;
    }
    const direct = safeJsonParse(prompt);
    if (direct) return direct;
    const firstLine = prompt.split('\n')[0] || 'Agente Generativo';
    return {
      kpi: firstLine.slice(0, 120),
      seed: {
        description: prompt.slice(0, 512),
        objective: `Objetivo inicial: ${firstLine}`,
      },
      ui: {
        layout: 'dashboard',
        elements: [
          { type: 'card', content: 'intro', interactive: true },
          { type: 'chart', source: 'progress', style: 'line' },
        ],
      },
      action: {
        scripts: [
          { name: 'plan', input: 'seed', output: 'plan' },
          { name: 'execute', input: 'plan', output: 'result' },
        ],
      },
      status: {
        goal: 'Inicializar y ejecutar primera iteración',
        metrics: ['score', 'iterations', 'errors'],
        phase: 'init',
      },
      test: {
        questions: [
          '¿Se generó la UI?',
          '¿Se ejecutó el plan?',
          '¿Existen métricas y estado?',
        ],
        validation: 'automática',
      },
    };
  }
  return {
    kpi: 'Agente Generativo',
    seed: { description: 'Sin descripción', objective: 'Sin objetivo' },
    ui: { layout: 'dashboard', elements: [] },
    action: { scripts: [] },
    status: { goal: '', metrics: [], phase: 'init' },
    test: { questions: [], validation: 'manual' },
  };
};

const generateArtifactsFromSeed = (seed) => {
  const uiElements = Array.isArray(seed?.ui?.elements) ? seed.ui.elements : [];
  const uiId = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const variables = {};
  uiElements.forEach((el, i) => {
    const key = toCamelCase(el?.content || `${el?.type || 'el'}_${i + 1}`) || `var${i + 1}`;
    variables[key] = (el?.content || el?.source || el?.type || '').toString();
  });
  const uis = [{
    id: uiId,
    title: seed?.seed?.description ? (seed.seed.description.split('\n')[0] || 'UI') : 'UI',
    label: toCamelCase(seed?.seed?.description || 'ui'),
    html: '<div><h2>[title]</h2><p>[description]</p></div>',
    variablesJson: JSON.stringify({ title: seed?.seed?.objective || 'Objetivo', description: seed?.seed?.description || '' }, null, 2),
  }];

  const states = [{
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: 'Estado principal',
    label: 'estadoPrincipal',
    description: seed?.kpi || 'Estado inicial',
    variables: Object.keys(variables).map((k) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: k,
      label: k,
      type: 'string',
      value: variables[k] || '',
    })),
  }];

  const actions = Array.isArray(seed?.action?.scripts) ? seed.action.scripts.map((s) => ({
    action: s?.name || 'script',
    name: s?.name || 'script',
    message: `Script ${s?.name || 'script'} listo`,
    timestamp: Date.now(),
  })) : [];

  const status = [{
    status: 'generated',
    timestamp: Date.now(),
    message: 'Artefactos iniciales generados',
    variables: Object.keys(variables),
  }];

  return { uis, states, status, actions };
};

const stepNames = ['Generación', 'Ejecución', 'Evaluación', 'Mutación', 'Selección', 'Retroalimentación'];

const scheduleGeneratorTick = async ({ workspaceId, pluginId }) => {
  const task = generatorTasks.get(pluginId);
  if (!task || task.status === 'stopped') return;

  const metaFlags = await readDebugMetaFlags({ workspaceId, pluginId });
  const paused = task.status === 'paused' || metaFlags.isPaused;
  const stopped = metaFlags.isStopped;
  if (stopped) {
    task.status = 'stopped';
    await appendDebug({ workspaceId, pluginId, entries: buildDebugEntry({ type: 'info', title: 'Generador detenido', text: 'El generador fue detenido desde el UI.', open: true }) });
    return;
  }
  if (paused) {
    task.timer = setTimeout(() => scheduleGeneratorTick({ workspaceId, pluginId }).catch(() => {}), 1000);
    return;
  }

  // Advance one step
  const stepIndex = task.stepIndex % stepNames.length;
  const step = stepNames[stepIndex];

  try {
    if (step === 'Generación' && !task.initialArtifactsSaved) {
      const artifacts = generateArtifactsFromSeed(task.seed);
      await saveArtifacts({ workspaceId, pluginId, artifacts });
      await appendDebug({ workspaceId, pluginId, entries: [
        buildDebugEntry({ type: 'pensando', title: 'Generación', text: 'Creando UI, states y scripts iniciales a partir de la semilla...' }),
        buildDebugEntry({ type: 'info', title: 'Control', text: 'Control: estado creado y guardado (states, uis, status).' }),
      ]});
      task.initialArtifactsSaved = true;
    } else if (step === 'Ejecución') {
      await appendDebug({ workspaceId, pluginId, entries: buildDebugEntry({ type: 'ejecutando', title: 'Ejecución', text: 'Ejecutando scripts de acción y recopilando métricas...' }) });
      // Append status heartbeat
      const db = await connectDB(`db_${workspaceId}_action`);
      let doc = null; try { doc = await db.get(pluginId); } catch (_) {}
      if (doc) {
        if (!Array.isArray(doc.status)) doc.status = [];
        doc.status.push({ status: 'running', timestamp: Date.now(), message: 'tick', vars: ['iterations'] });
        doc.updatedAt = nowIso();
        await db.insert(doc);
      }
    } else if (step === 'Evaluación') {
      await appendDebug({ workspaceId, pluginId, entries: buildDebugEntry({ type: 'info', title: 'Evaluación', text: 'Evaluando resultados frente a métricas y tests...' }) });
    } else if (step === 'Mutación') {
      await appendDebug({ workspaceId, pluginId, entries: buildDebugEntry({ type: 'pensando', title: 'Mutación', text: 'Proponiendo pequeñas variaciones de UI/acciones/estados...' }) });
    } else if (step === 'Selección') {
      await appendDebug({ workspaceId, pluginId, entries: buildDebugEntry({ type: 'info', title: 'Selección', text: 'Seleccionando variantes más prometedoras...' }) });
    } else if (step === 'Retroalimentación') {
      await appendDebug({ workspaceId, pluginId, entries: [
        buildDebugEntry({ type: 'info', title: 'Retroalimentación', text: 'Actualizando memoria y preparando la siguiente iteración...' }),
        buildDebugEntry({ type: 'info', title: 'Control', text: 'Control: iteración completada y registrada.' }),
      ]});
    }
  } catch (err) {
    await appendDebug({ workspaceId, pluginId, entries: buildDebugEntry({ type: 'info', title: 'Error', text: `Error en paso ${step}: ${err?.message || err}` }) });
  }

  task.stepIndex += 1;
  task.timer = setTimeout(() => scheduleGeneratorTick({ workspaceId, pluginId }).catch(() => {}), 1500);
};

const startAgentGeneratorController = async (req, res) => {
  try {
    const { user } = req;
    const workspaceId = user?.selectedWorkspace || 'defaultworkspace';
    const { pluginId } = req.params;
    const { prompt } = req.body || {};
    if (!workspaceId || !pluginId) return res.status(400).json({ success: false, error: 'params_required' });

    const seed = parseSeedFromPrompt(prompt || 'Agente Generativo');

    // Announce and initialize
    await appendDebug({
      workspaceId,
      pluginId,
      entries: [
        buildDebugEntry({ type: 'info', title: 'Generador iniciado', text: 'Se inició el motor generativo de agentes (versión worker).' }),
        buildDebugEntry({ type: 'info', title: 'Semilla', text: typeof seed === 'string' ? seed : JSON.stringify(seed, null, 2), open: false }),
        buildDebugEntry({ type: 'info', title: 'Controles', text: 'Usa Pausar/Continuar/Parar en el Debug para controlar el bucle.' }),
      ],
    });

    const task = generatorTasks.get(pluginId);
    if (task && task.status !== 'stopped') {
      task.seed = seed;
      task.status = 'running';
      task.stepIndex = 0;
      task.initialArtifactsSaved = false;
    } else {
      generatorTasks.set(pluginId, {
        pluginId,
        workspaceId,
        status: 'running',
        seed,
        stepIndex: 0,
        initialArtifactsSaved: false,
        mode: 'generate',
        timer: null,
      });
    }

    scheduleGeneratorTick({ workspaceId, pluginId }).catch(() => {});
    return res.json({ success: true, started: true });
  } catch (error) {
    console.error('startAgentGeneratorController error', error);
    return res.status(500).json({ success: false, error: 'internal_error' });
  }
};

const pauseAgentGeneratorController = async (req, res) => {
  try {
    const { pluginId } = req.params;
    const task = generatorTasks.get(pluginId);
    if (task) task.status = 'paused';
    const { user } = req; const workspaceId = user?.selectedWorkspace || 'defaultworkspace';
    await appendDebug({ workspaceId, pluginId, entries: buildDebugEntry({ type: 'info', title: 'Pausa', text: 'El generador fue pausado.' }) });
    return res.json({ success: true, paused: true });
  } catch (error) {
    console.error('pauseAgentGeneratorController error', error);
    return res.status(500).json({ success: false, error: 'internal_error' });
  }
};

const resumeAgentGeneratorController = async (req, res) => {
  try {
    const { pluginId } = req.params;
    const task = generatorTasks.get(pluginId);
    if (task) task.status = 'running';
    const { user } = req; const workspaceId = user?.selectedWorkspace || 'defaultworkspace';
    await appendDebug({ workspaceId, pluginId, entries: buildDebugEntry({ type: 'info', title: 'Continuar', text: 'El generador continúa.' }) });
    scheduleGeneratorTick({ workspaceId, pluginId }).catch(() => {});
    return res.json({ success: true, resumed: true });
  } catch (error) {
    console.error('resumeAgentGeneratorController error', error);
    return res.status(500).json({ success: false, error: 'internal_error' });
  }
};

const stopAgentGeneratorController = async (req, res) => {
  try {
    const { pluginId } = req.params;
    const task = generatorTasks.get(pluginId);
    if (task && task.timer) try { clearTimeout(task.timer); } catch (_) {}
    if (task) task.status = 'stopped';
    const { user } = req; const workspaceId = user?.selectedWorkspace || 'defaultworkspace';
    await appendDebug({ workspaceId, pluginId, entries: buildDebugEntry({ type: 'info', title: 'Parado', text: 'El generador se detuvo.' }) });
    return res.json({ success: true, stopped: true });
  } catch (error) {
    console.error('stopAgentGeneratorController error', error);
    return res.status(500).json({ success: false, error: 'internal_error' });
  }
};

// Streams a fluent conversation (OpenAI streaming) guided by the seed, using user.tokenGPT.
// Keeps the HTTP connection open and emits chunks via the same mechanism used elsewhere (sendRealTime).
const startAgentConversationController = async (req, res) => {
  try {
    const { user } = req;
    const workspaceId = user?.selectedWorkspace || 'defaultworkspace';
    const token = user?.tokenGPT;
    const { pluginId } = req.params;
    const { prompt, chatId, agent = {}, threadId, docId, appId, scrapId } = req.body || {};
    if (!workspaceId || !pluginId) return res.status(400).json({ success: false, error: 'params_required' });
    if (!token) return res.status(401).json({ success: false, error: 'token_required' });

    // Resolve seed from prompt or from stored plugin doc
    const seed = parseSeedFromPrompt(prompt || '');

    const systemPrompt = [{
      role: 'user',
      content: `Actúa como un motor generativo de agentes (readme-worker). Mantén una conversación fluida y progresiva.

Contexto (semilla):\n${JSON.stringify(seed, null, 2)}

Objetivo: En cada mensaje, describe brevemente qué harás y por qué, y sugiere el siguiente paso. Si propones artefactos (ui/elements, action/scripts, states/status/tests), delínea el plan de alto nivel. No devuelvas blobs enormes; conversa en pasos cortos y accionables.`
    }];

    // Announce in debug and then stream
    await appendDebug({ workspaceId, pluginId, entries: [
      buildDebugEntry({ type: 'info', title: 'Conversación', text: 'Iniciando conversación fluida con OpenAI (streaming)...' })
    ]});

    await sendRealTime({
      res,
      token,
      systemPrompt,
      selectedWorkspace: workspaceId,
      selectedAutomate: null,
      userId: user?._id ? user._id.split('_').pop() : null,
      agentId: agent?._id,
      chatId: chatId || pluginId,
      threadId: threadId || pluginId,
      docId: docId || null,
      appId: appId || null,
      scrapId: scrapId || null,
      imageId: null,
    });
  } catch (error) {
    console.error('startAgentConversationController error', error);
    try { return res.status(500).json({ success: false, error: 'internal_error' }); } catch (_) {}
  }
};



























const sendMessagePlugin = async (req, res) => {
  try {
    const { user } = req;
    const {
      pluginId,
      message,
      agent,
      chatId,
      timestamp,
      threadId,
      docId,
      appId,
      scrapId,
      imageId,
      replyId,
      record,
    } = req.body;

    if (!pluginId || !message) {
      return res.status(400).json({ success: false, error: 'params_required' });
    }

    const workspaceId = user?.selectedWorkspace || 'defaultworkspace';
    const id = user?._id ? user._id.split("_").pop() : null;

    // 1) Save user message into the plugin document (messages array) in db_[workspace]_action
    try {
      const db = await connectDB(`db_${workspaceId}_action`);
      let pluginDoc = null;
      try { pluginDoc = await db.get(pluginId); } catch (_) {}
      const nowIso = new Date().toISOString();
      if (!pluginDoc) {
        pluginDoc = {
          _id: pluginId,
          type: 'plugin',
          workspaceId,
          name: '',
          description: '',
          uis: [],
          states: [],
          status: [],
          debug: [],
          messages: [],
          logs: {},
          createdAt: nowIso,
          updatedAt: nowIso,
        };
      }
      if (!Array.isArray(pluginDoc.messages)) pluginDoc.messages = [];
      const prevLenUser = pluginDoc.messages.length;
      pluginDoc.messages.push({
        type: 'me',
        text: message,
        timestamp: timestamp || nowIso,
        ...(threadId ? { threadId } : {}),
        ...(docId ? { docId } : {}),
        ...(appId ? { appId } : {}),
        ...(imageId ? { imageId } : {}),
        ...(scrapId ? { scrapId } : {}),
        ...(replyId ? { replyId } : {}),
        ...(record ? { isRecord: !!record } : {}),
      });
      pluginDoc.updatedAt = nowIso;
      const saveRespUser = await db.insert(pluginDoc);
      console.log('[plugins.sendMessagePlugin] saved user message', { workspaceId, pluginId, chatId, prevLen: prevLenUser, nextLen: prevLenUser + 1, rev: saveRespUser?.rev });
    } catch (err) {
      console.error('save user plugin message error', err?.message || err);
    }

    // 1.5) Heurística: si el usuario pide una UI de tráfico, generar artefactos y log en debug
    try {
      const normalize = (s) => (s || '').toString().normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
      const m = normalize(message);
      const mentionsUI = /\bui\b/.test(m) || m.includes('interfaz') || m.includes('panel');
      const mentionsTraffic = m.includes('trafico') || m.includes('traffic') || m.includes('analitica') || m.includes('analytics');
      if (mentionsUI && mentionsTraffic && pluginId) {
        const seedTraffic = {
          kpi: 'Analizar tráfico y engagement',
          seed: {
            description: message,
            objective: 'Diseñar UI de tráfico con KPIs y gráficos clave'
          },
          ui: {
            layout: 'dashboard',
            elements: [
              { type: 'chart', source: 'visitsOverTime', style: 'line' },
              { type: 'chart', source: 'sources', style: 'bar' },
              { type: 'card', content: 'kpis', interactive: true }
            ]
          },
          action: {
            scripts: [
              { name: 'loadTraffic', input: 'logs', output: 'trafficData' },
              { name: 'analyzeTraffic', input: 'trafficData', output: 'insights' }
            ]
          },
          status: {
            goal: 'Disponer de un dashboard operativo de tráfico',
            metrics: ['visits', 'bounceRate', 'avgSession'],
            phase: 'init'
          },
          test: {
            questions: [ '¿Se ven las visitas por tiempo?', '¿Se listan fuentes?', '¿KPIs correctos?' ],
            validation: 'automática'
          }
        };

        const artifacts = generateArtifactsFromSeed(seedTraffic);
        const label = 'uiTrafico';
        const uiId = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        artifacts.uis = [{
          id: uiId,
          title: 'UI Tráfico',
          label,
          html: '<section><h2>[title]</h2><div><strong>Visitas:</strong> [visits]</div><div id="chart-visits">Gráfico visitas</div><div id="chart-sources">Gráfico fuentes</div></section>',
          variablesJson: JSON.stringify({ title: 'Tráfico', visits: '0' }, null, 2)
        }];

        await saveArtifacts({ workspaceId, pluginId, artifacts });
        await appendDebug({ workspaceId, pluginId, entries: [
          buildDebugEntry({ type: 'pensando', title: 'Generación UI Tráfico', text: 'Creando dashboard con KPIs y gráficos de tráfico...' }),
          buildDebugEntry({ type: 'info', title: 'Control', text: `Control: UI creada y guardada (label: ${label}). Para enviarla en el chat, escribe @${label}.` }),
          buildDebugEntry({ type: 'info', title: 'Estados', text: 'Estados y status base de tráfico preparados.' })
        ]});

        // Arranca el bucle generativo si no está ya activo
        let task = generatorTasks.get(pluginId);
        if (!task || task.status === 'stopped') {
          generatorTasks.set(pluginId, {
            pluginId,
            workspaceId,
            status: 'running',
            seed: seedTraffic,
            stepIndex: 0,
            initialArtifactsSaved: true,
            mode: 'generate',
            timer: null,
          });
          scheduleGeneratorTick({ workspaceId, pluginId }).catch(() => {});
        }

        // Emitir un primer chunk inmediato al cliente y luego abrir streaming conversacional
        // Debug: mostrar loading y control
        await appendDebug({ workspaceId, pluginId, entries: [
          buildDebugEntry({ type: 'pensando', title: 'Cargando', text: 'Generando conversación IA para UI de tráfico…', open: true }),
          buildDebugEntry({ type: 'info', title: 'Control', text: 'Control: escribe cualquier mensaje para PAUSAR el bucle. Escribe "edita" para MODO EDICIÓN.' })
        ]});

        // Notificar por WS que empieza conversación
        try {
          await wsBroadcast({
            roomId: chatId || pluginId,
            payload: { type: 'bot', text: 'Iniciando conversación sobre la UI de tráfico…', timestamp: Date.now() },
            user: { id: (user?._id && user._id.split('_').pop()) || 'server', name: user?.name || 'Server' },
            type: 'bot_update',
          });
        } catch (_) {}

        // Usar realtime de la plataforma (worker) para stream de IA
        const systemPrompt = [{
          role: 'user',
          content: `Vamos a construir una UI de tráfico paso a paso. Explica brevemente qué harás y sugiere el siguiente paso. Evita respuestas largas; conversa fluido. Si es útil, indica cómo visualizar @uiTrafico.`
        }];

        const rt = await sendRealTime({
          res,
          token: user?.tokenGPT,
          systemPrompt,
          selectedWorkspace: workspaceId,
          selectedAutomate: null,
          userId: id,
          agentId: agent?._id,
          chatId: chatId || pluginId,
          threadId: threadId || pluginId,
          docId: docId || null,
          appId: appId || null,
          scrapId: scrapId || null,
        }).catch(() => ({ success: false, text: '' }));

        // Al finalizar el stream, registrar resumen en Debug y un mensaje final en chat
        try {
          const summary = (rt && rt.text) ? rt.text.slice(0, 1200) : 'Conversación completada.';
          await appendDebug({ workspaceId, pluginId, entries: [
            buildDebugEntry({ type: 'info', title: 'IA', text: summary }),
            buildDebugEntry({ type: 'info', title: 'Control', text: 'Control: stream terminado. Puedes enviar @uiTrafico para ver la UI.' })
          ]});
          await wsBroadcast({
            roomId: chatId || pluginId,
            payload: { type: 'bot', text: 'Listo. Envía @uiTrafico para ver la UI.', timestamp: Date.now() },
            user: { id: (user?._id && user._id.split('_').pop()) || 'server', name: user?.name || 'Server' },
            type: 'bot_update',
          });
        } catch (_) {}
        return; // evitamos doble flujo
      }
    } catch (err) {
      console.error('[plugins.sendMessagePlugin] traffic ui heuristic error', err?.message || err);
    }

    // 2) Keep existing plugin behavior: call meetGPT to stream/handle AI
    const result_meet = await meetGPT({
      res,
      prompt: message,
      token: user.tokenGPT,
      id: id,
      agentId: agent?._id,
      selectedWorkspace: workspaceId,
      agent: agent,
      chatId: chatId,
      timestamp: timestamp,
      threadId: threadId,
      docId: docId,
      appId: appId,
      scrapId: scrapId,
      imageId: imageId,
      replyId: replyId,
    });

    // 3) Pause generator on any incoming user message, and set mode based on content
    try {
      const t = (message || '').toString().toLowerCase();
      const task = generatorTasks.get(pluginId);
      if (task) {
        task.status = 'paused';
        task.mode = t.includes('edita') ? 'edit' : 'test';
        await appendDebug({ workspaceId, pluginId, entries: [
          buildDebugEntry({ type: 'info', title: 'Interacción', text: `Mensaje del usuario recibido. Modo: ${task.mode}. Generador en pausa.` }),
        ]});
      }
    } catch (_) {}

    // 4) After AI finishes, append bot message text into plugin doc messages as well
    try {
      const text = result_meet?.text;
      if (text) {
        const db = await connectDB(`db_${workspaceId}_action`);
        let pluginDoc = null;
        try { pluginDoc = await db.get(pluginId); } catch (_) {}
        const nowIso = new Date().toISOString();
        if (!pluginDoc) {
          pluginDoc = {
            _id: pluginId,
            type: 'plugin',
            workspaceId,
            name: '',
            description: '',
            uis: [],
            states: [],
            status: [],
            debug: [],
            messages: [],
            logs: {},
            createdAt: nowIso,
            updatedAt: nowIso,
          };
        }
        if (!Array.isArray(pluginDoc.messages)) pluginDoc.messages = [];
        const prevLenBot = pluginDoc.messages.length;
        pluginDoc.messages.push({
          type: 'bot',
          text,
          timestamp: nowIso,
          ...(threadId ? { threadId } : {}),
          ...(docId ? { docId } : {}),
          ...(appId ? { appId } : {}),
          ...(imageId ? { imageId } : {}),
          ...(scrapId ? { scrapId } : {}),
        });
        pluginDoc.updatedAt = nowIso;
        const saveRespBot = await db.insert(pluginDoc);
        console.log('[plugins.sendMessagePlugin] saved bot message', { workspaceId, pluginId, chatId, prevLen: prevLenBot, nextLen: prevLenBot + 1, rev: saveRespBot?.rev });
      }
    } catch (err) {
      console.error('save bot plugin message error', err?.message || err);
    }
  } catch (error) {
    console.error('error', error);
  }
}


const getPlugins = async (req, res) => {
    try {
      const { user } = req;
      const workspaceId = user?.selectedWorkspace || 'defaultworkspace';

      if (!workspaceId) return res.status(400).json({ success: false, error: 'workspaceId required' });
      const db = await connectDB(`db_${workspaceId}_action`);
      // const result = await db.allDocs({ include_docs: true });
     
      const result = await db.list({ include_docs: true });
      // console.log('result -', result);
      const pluginsList = (result?.rows || [])
        .map(r => r.doc)
        .filter(doc => doc && (doc.type === 'plugin' || doc.name || doc.description || doc.uis || doc.states || doc.status || doc.debug))
        .map(doc => ({
          id: doc._id,
          name: doc.name || '',
          description: doc.description || '',
          updatedAt: doc.updatedAt,
          createdAt: doc.createdAt,
          uisCount: Array.isArray(doc.uis) ? doc.uis.length : 0,
          statesCount: Array.isArray(doc.states) ? doc.states.length : 0,
          statusCount: Array.isArray(doc.status) ? doc.status.length : 0,
          debugCount: Array.isArray(doc.debug) ? doc.debug.length : 0,
        }));
      res.json({ success: true, plugins: pluginsList });

  } catch (error) {
    console.error('get plugins error', error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

const getPlugin = async (req, res) => {
  try {
    const { pluginId } = req.params;
    
    const { user } = req;
    const workspaceId = user?.selectedWorkspace || 'defaultworkspace';


    console.log('getPlugin', { workspaceId, pluginId });

  
    if (!workspaceId || !pluginId) return res.status(400).json({ success: false, error: 'params_required' });
    const db = await connectDB(`db_${workspaceId}_action`);
    let doc = null;
    try { doc = await db.get(pluginId); } catch (_) {}
    if (!doc) {
      console.log('[plugins.getPlugin] not_found', { workspaceId, pluginId });
      return res.status(404).json({ success: false, error: 'not_found' });
    }
    console.log('[plugins.getPlugin] loaded', { workspaceId, pluginId, messagesCount: Array.isArray(doc?.messages) ? doc.messages.length : 0 });
    res.json({
      success: true,
      id: doc._id,
      name: doc.name || '',
      description: doc.description || '',
      uis: Array.isArray(doc.uis) ? doc.uis : [],
      states: Array.isArray(doc.states) ? doc.states : [],
      status: Array.isArray(doc.status) ? doc.status : [],
      debug: Array.isArray(doc.debug) ? doc.debug : [],
      messages: Array.isArray(doc.messages) ? doc.messages : [],
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  } catch (error) {
    console.error('get ide chat error', error);
    res.status(500).json({ success: false, error: 'internal_error' });
  }
}

const postPlugin = async (req, res) => {
  try {
    const { pluginId } = req.params;

    const { user } = req;
    const workspaceId = user?.selectedWorkspace || 'defaultworkspace';


    const {
      name,
      description,
      uis,
      states,
      status,
      debug,
      messages,
      logs,
    } = req.body || {};
    if (!workspaceId || !pluginId) return res.status(400).json({ success: false, error: 'params_required' });
    const db = await connectDB(`db_${workspaceId}_action`);

    // Find existing by id
    let existing = null;
    try {
      // Prefer a selector-based find so we follow the pattern used elsewhere
      const found = await db.find({ selector: { _id: pluginId } });
      if (found && Array.isArray(found.docs) && found.docs.length > 0) {
        existing = found.docs[0];
      }
      // if (!existing) {
      //   try { existing = await db.get(pluginId); } catch (_) {}
      // }
    } catch (err) {
      // try { existing = await db.get(pluginId); } catch (_) {}
    }

    const now = new Date().toISOString();
    const nextDoc = {
      _id: pluginId,
      type: 'plugin',
      workspaceId,
      name: typeof name === 'string' ? name : (existing?.name || ''),
      description: typeof description === 'string' ? description : (existing?.description || ''),
      uis: Array.isArray(uis) ? uis : (existing?.uis || []),
      states: Array.isArray(states) ? states : (existing?.states || []),
      status: Array.isArray(status) ? status : (existing?.status || []),
      debug: Array.isArray(debug) ? debug : (existing?.debug || []),
      messages: Array.isArray(messages) ? messages : (existing?.messages || []),
      logs: logs || existing?.logs || {},
      createdAt: existing?.createdAt || now,
      updatedAt: now,
      _rev: existing?._rev,
    };

    // Insert (create/update) respecting _rev when present
    let result;
    if (existing && existing._rev) {
      result = await db.insert(nextDoc);
    } else {
      result = await db.insert(nextDoc);
    }

    console.log('result add -', result);

    res.json({ success: true, ok: true, id: result.id || pluginId, rev: result.rev || result._rev });
  } catch (error) {
    console.error('save ide chat error', error);
    res.status(500).json({ success: false, error: 'internal_error' });
  }
}

const deletePlugin = async(req, res) => {
  try {
    const { pluginId } = req.params;

    const { user } = req;
    const workspaceId = user?.selectedWorkspace || 'defaultworkspace';


    if (!workspaceId || !pluginId) return res.status(400).json({ success: false, error: 'params_required' });
    const db = await connectDB(`db_${workspaceId}_action`);
    let existing = null;
    try { existing = await db.find({ selector: { _id: pluginId } }); } catch (_) {}
    console.log('existing -', existing);
    if (existing.docs.length === 0) return res.status(404).json({ success: false, error: 'not_found' });
    const existingDoc = existing.docs[0];
    const resp = await db.destroy(existingDoc._id, existingDoc._rev);
    res.json({ success: true, ok: true, id: resp.id, rev: resp.rev });
  } catch (error) {
    console.error('delete ide chat error', error);
    res.status(500).json({ success: false, error: 'internal_error' });
  }
}

const clonePlugin = async (req, res) => {
  try {
    const { pluginId } = req.params;
    
    const { user } = req;
    const workspaceId = user?.selectedWorkspace || 'defaultworkspace';

    if (!workspaceId || !pluginId) return res.status(400).json({ success: false, error: 'params_required' });
    const db = await connectDB(`db_${workspaceId}_action`);
    let existing = null;
    try { existing = await db.get(pluginId); } catch (_) {}
    const base = existing || { name: '', description: '', uis: [], states: [], status: [], debug: [], messages: [], logs: {} };
    const newId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const now = new Date().toISOString();
    const cloneDoc = {
      _id: newId,
      type: 'plugin',
      workspaceId,
      name: base.name ? `${base.name} (copia)` : 'Plugin (copia)',
      description: base.description || '',
      uis: Array.isArray(base.uis) ? [...base.uis] : [],
      states: Array.isArray(base.states) ? [...base.states] : [],
      status: Array.isArray(base.status) ? [...base.status] : [],
      debug: Array.isArray(base.debug) ? [...base.debug] : [],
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

    const { pluginId, appId } = req.params;

    const { user } = req;
    const workspaceId = user?.selectedWorkspace || 'defaultworkspace';


    if (workspaceId == 'undefined' || pluginId == 'undefined' || appId == 'undefined') {
      return res.status(404).send('Chat not found');
    }

    const dbChat = await connectDB(`db_${workspaceId}_app`)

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




const gptPlugin = async (req, res) => {
  try {
    const { pluginId, chatId } = req.params;
  } catch (error) {
    console.error('error', error);
  }
}




// Plugin chat storage (per-plugin chats in db_[workspace]_action)
const getPluginChatController = async (req, res) => {
  try {
    const { pluginId, chatId } = req.params;
    const { user } = req;
    const workspaceId = user?.selectedWorkspace || 'defaultworkspace';

    if (!workspaceId || !pluginId || !chatId) {
      return res.status(400).json({ success: false, error: 'params_required' });
    }

    const db = await connectDB(`db_${workspaceId}_action`);
    const _id = `plugin_chat::${pluginId}::${chatId}`;

    let doc = null;
    try { doc = await db.get(_id); } catch (_) {}
    if (!doc) {
      return res.status(200).json({ success: true, chat: { _id, pluginId, chatId, workspaceId, type: 'plugin_chat', messages: [], createdAt: null, updatedAt: null } });
    }

    return res.status(200).json({ success: true, chat: doc });
  } catch (error) {
    console.error('getPluginChatController error', error);
    return res.status(500).json({ success: false, error: 'internal_error' });
  }
};

const appendPluginChatMessageController = async (req, res) => {
  try {
    const { pluginId, chatId } = req.params;
    const { user } = req;
    const workspaceId = user?.selectedWorkspace || 'defaultworkspace';

    const {
      type = 'me',
      text = '',
      data = null,
      threadId,
      docId,
      appId,
      scrapId,
      imageId,
      replyId,
      record,
      meta = {},
      timestamp: providedTs,
    } = req.body || {};

    if (!workspaceId || !pluginId || !chatId) {
      return res.status(400).json({ success: false, error: 'params_required' });
    }

    const db = await connectDB(`db_${workspaceId}_action`);
    const _id = `plugin_chat::${pluginId}::${chatId}`;

    const nowIso = new Date().toISOString();
    let doc = null;
    try { doc = await db.get(_id); } catch (_) {}
    if (!doc) {
      doc = {
        _id,
        type: 'plugin_chat',
        pluginId,
        chatId,
        workspaceId,
        messages: [],
        createdAt: nowIso,
        updatedAt: nowIso,
      };
    }

    if (!Array.isArray(doc.messages)) doc.messages = [];

    const ts = providedTs || nowIso;
    const message = {
      type: type === 'me' ? 'me' : 'bot',
      text: data != null ? data : text,
      timestamp: ts,
      ...(threadId ? { threadId } : {}),
      ...(docId ? { docId } : {}),
      ...(appId ? { appId } : {}),
      ...(imageId ? { imageId } : {}),
      ...(scrapId ? { scrapId } : {}),
      ...(replyId ? { replyId } : {}),
      ...(record ? { isRecord: !!record } : {}),
      ...(meta && typeof meta === 'object' ? { meta } : {}),
    };

    doc.messages.push(message);
    doc.updatedAt = nowIso;

    const result = await db.insert(doc);
    return res.status(200).json({ success: true, ok: true, id: result.id, rev: result.rev, chat: { ...doc, _rev: result.rev } });
  } catch (error) {
    console.error('appendPluginChatMessageController error', error);
    return res.status(500).json({ success: false, error: 'internal_error' });
  }
};

const deletePluginChatController = async (req, res) => {
  try {
    const { pluginId, chatId } = req.params;
    const { user } = req;
    const workspaceId = user?.selectedWorkspace || 'defaultworkspace';
    if (!workspaceId || !pluginId || !chatId) {
      return res.status(400).json({ success: false, error: 'params_required' });
    }
    const db = await connectDB(`db_${workspaceId}_action`);
    const _id = `plugin_chat::${pluginId}::${chatId}`;
    let existing = null;
    try { existing = await db.get(_id); } catch (_) {}
    if (!existing) {
      return res.status(404).json({ success: false, error: 'not_found' });
    }
    const resp = await db.destroy(existing._id, existing._rev);
    return res.status(200).json({ success: true, ok: true, id: resp.id, rev: resp.rev });
  } catch (error) {
    console.error('deletePluginChatController error', error);
    return res.status(500).json({ success: false, error: 'internal_error' });
  }
};

module.exports = {
  sendMessagePlugin,

  getPlugins,
  getPlugin,
  postPlugin,
  deletePlugin,
  clonePlugin,
  getChatPlugin,
  
  gptPlugin,
  getPluginChatController,
  appendPluginChatMessageController,
  deletePluginChatController,

  // Agent generator controls
  startAgentGeneratorController,
  pauseAgentGeneratorController,
  resumeAgentGeneratorController,
  stopAgentGeneratorController,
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
