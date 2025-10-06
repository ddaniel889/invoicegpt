import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import styles from './ChatViewInterface.module.css';
import { useSelector, useDispatch } from 'react-redux';

import Footer from './Footer';
import WrapperChatView, { useWrapperChat } from './WrapperChatView';
import QRCodeGenerator from '../../components/QRCodeGenerator/QRCodeGenerator.jsx';
import examples from './DebugWriter.examples.js';

import {
  setView,
  setMessage,
  setStates,
  setStatus,
} from '../../../../slices/pluginsSlices';

const ChatView = () => {
  return (
    <WrapperChatView>
      <ChatContent />
    </WrapperChatView>
  );
};

export default ChatView;


const ChatContent = () => {
  const {
    handleView,
    view,
    logs,
    wsConnected,
    wsError,
    auth,
    handleClone,
    handleDownload,
    handleDelete,
  } = useWrapperChat();

  // const { 
  //   view,
  //  } = useSelector((state) => state.plugins);


  const dispatch = useDispatch();

  // Helpers and UI editor handlers
  // const toCamelCase = (value) => {
  //   if (!value) return '';
  //   try {
  //     return value
  //       .normalize('NFD').replace(/\p{Diacritic}/gu, '')
  //       .replace(/[^a-zA-Z0-9 ]/g, ' ')
  //       .trim()
  //       .split(/\s+/)
  //       .map((word, index) => index === 0
  //         ? word.toLowerCase()
  //         : (word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()))
  //       .join('');
  //   } catch (_) {
  //     return '';
  //   }
  // };




  return (
    <>
      <div className={styles.chatViewInterface}>
        <div className={styles.left}>
          {!auth?.authorized && (
            <div className={styles.unauthorizedBox}>
              <div className={styles.unauthorizedTitle}>No tienes permisos</div>
              <div className={styles.unauthorizedDesc}>Tu sesión no está autorizada para ver este chat. {auth?.reason ? `(${auth.reason})` : ''}</div>
            </div>
          )}

          <div className={styles.tabs}>

            <button onClick={() => handleClone()}>
              Clonar
            </button>
            <button onClick={() => handleDownload()}>
              Descargar
            </button>
            <button onClick={() => handleDelete()}>
              Borrar
            </button>
            -


            <button
              onClick={() => dispatch(setView({ ...view, ui: !view.ui }))}
              className={view.ui ? styles.active : ''}
            >
              UI
            </button>

            <button
              // onClick={() => setView({ ...view, status: !view.status })}
              onClick={() => dispatch(setView({ ...view, status: !view.status }))}
              className={view.status ? styles.active : ''}
            >
              Status
            </button>
            -
            <button
              onClick={() => handleView('plugins')}
              className={view.plugins ? styles.active : ''}
            >
              Plugins
            </button>

            <button
              onClick={() => handleView('debug')}
              className={view.debug ? styles.active : ''}
            >
              Debug
            </button>
            <button
              onClick={() => {
                // setView({ ...view, docs: !view.docs });
                handleView('docs');
              }}
              className={view.docs ? styles.active : ''}
            >
              Docs
            </button>
          </div>


          <Messages />
          <Ui view={view} />
          <Status view={view} />
        </div>
        <div className={styles.right}>
          {/* {view.logs && ( */}
          {(Object.values(view).filter(v => v == true).length == 0 ||
            view.actions == true || view.ui == true) && (
              <div className={styles.logsStatus}>
                {wsError && (
                  <div>
                    setWsError: {JSON.stringify(wsError)}
                  </div>
                )}
                <div className={styles.logs}>
                  {wsConnected ? (
                    <div>
                      icono exito
                      Connected
                    </div>
                  ) : (
                    <div>
                      icono false
                      Disconnected
                      icono refresh
                    </div>
                  )}
                  <div>
                    Mensajes
                    <span>{logs.messages || 0}</span>
                  </div>
                  <div>
                    Respuestas:
                    <span>{logs.responses || 0}</span>
                  </div>
                  <div>
                    Errores:
                    <span>{logs.errors || 0}</span>
                  </div>
                  <div>
                    Usos:
                    <span>{logs.uses || 0}</span>
                  </div>
                  <div>
                    Descargadas:
                    <span>{logs.downloads || 0}</span>
                  </div>
                  <div>
                    Tests:
                    <span>{logs.tests || 0}</span>
                  </div>
                </div>
                <Connection view={view} />
              </div>
            )}
          <Debug view={view} />
          <Docs view={view} />
          <Plugins view={view} />
          <States view={view} />

        </div>
      </div>
      <Footer />
    </>
  );
};



const Plugins = ({ view }) => {
  if (!view.plugins) return null;

  useEffect(() => {
    console.log('vamos a cargar todoo')
  }, [])

  return (
    <div>
      <label>Plugins</label>
    </div>
  )
}


// DebugWriter: Cola con escritura a máquina, controles y exportaciones
const DebugWriter = () => {
  const [items, setItems] = useState([]); // {id,title,type,icon,fullText,typedText,isOpen,status}
  const [isPaused, setIsPaused] = useState(false);
  const [isStopped, setIsStopped] = useState(false);

  const queueRef = useRef([]); // pendientes: {id,title,type,text}
  const currentIdRef = useRef(null);
  const typingTimerRef = useRef(null);
  const speedMsRef = useRef(18); // velocidad de tecleo por caracter

  // Menú de controles (cog)
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    const onDocClick = (e) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  // Menú de ejemplos (context menu similar a ajustes)
  const [examplesOpen, setExamplesOpen] = useState(false);
  const examplesRef = useRef(null);
  useEffect(() => {
    const onDocClick = (e) => {
      if (!examplesRef.current) return;
      if (!examplesRef.current.contains(e.target)) setExamplesOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const TYPE_META = useMemo(() => ({
    creando: { icon: '🛠️', label: 'creando' },
    editando: { icon: '✏️', label: 'editando' },
    diseñando: { icon: '🎨', label: 'diseñando' },
    pensando: { icon: '🧠', label: 'pensando' },
    ejecutando: { icon: '⚙️', label: 'ejecutando' },
    think: { icon: '🧠', label: 'pensando' },
    info: { icon: 'ℹ️', label: 'info' },
  }), []);

  const getTypeMeta = (type) => {
    const key = (type || 'think').toString().toLowerCase();
    return TYPE_META[key] || { icon: '📄', label: key };
  };

  // Menú contextual por item
  const [openItemMenuId, setOpenItemMenuId] = useState(null);
  const itemMenuRef = useRef(null);
  useEffect(() => {
    const onDocClick = (e) => {
      if (!itemMenuRef.current) return;
      if (!itemMenuRef.current.contains(e.target)) setOpenItemMenuId(null);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const clearTimer = () => {
    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }
  };

  const startNext = useCallback(() => {
    if (isPaused || isStopped) return;
    if (currentIdRef.current) return; // ya escribiendo
    const next = queueRef.current.shift();
    if (!next) return; // nada en cola

    const id = next.id;
    const title = next.title && next.title.trim().length > 0
      ? next.title
      : (next.text || '').toString().split('\n')[0] || 'Sin título';
    const type = (next.type || 'think').toString().toLowerCase();
    const meta = getTypeMeta(type);

    const newItem = {
      id,
      title,
      type,
      icon: meta.icon,
      fullText: (next.text || '').toString(),
      typedText: '',
      isOpen: true,
      status: 'escribiendo', // escribiendo | pausado | parado | terminado
    };

    currentIdRef.current = id;
    setItems((prev) => [...prev, newItem]);

    clearTimer();
    const speedMs = speedMsRef.current; // velocidad de tecleo
    typingTimerRef.current = setInterval(() => {
      if (isPaused || isStopped) return; // no avanzar mientras pausado/parado
      const currentId = currentIdRef.current;
      if (!currentId) return;
      let finished = false;
      setItems((prev) => prev.map((it) => {
        if (it.id !== currentId) return it;
        const nextIndex = it.typedText.length + 1;
        const nextSlice = it.fullText.slice(0, nextIndex);
        const done = nextSlice.length >= it.fullText.length;
        finished = done;
        return {
          ...it,
          typedText: nextSlice,
          status: isPaused ? 'pausado' : isStopped ? 'parado' : done ? 'terminado' : 'escribiendo',
        };
      }));

      if (finished) {
        clearTimer();
        // cerrar el bloque cuando termina solo si hay siguiente en cola
        const hasNext = (queueRef.current || []).length > 0;
        setItems((prev) => prev.map((it) => it.id === currentIdRef.current ? { ...it, isOpen: hasNext ? false : true, status: 'terminado' } : it));
        currentIdRef.current = null;
        // continuar con el siguiente
        setTimeout(() => startNext(), 150);
      }
    }, speedMs);
  }, [isPaused, isStopped]);

  const enqueue = useCallback(({ text, type = 'think', title } = {}) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    queueRef.current.push({ id, text: text || '', type, title });
    // si no hay nada escribiendo, arranca
    if (!currentIdRef.current && !isPaused && !isStopped) {
      startNext();
    }
    return id;
  }, [isPaused, isStopped, startNext]);

  const pause = useCallback(() => {
    setIsPaused(true);
    clearTimer();
    setItems((prev) => prev.map((it) => it.id === currentIdRef.current ? { ...it, status: 'pausado' } : it));
  }, []);

  const resume = useCallback(() => {
    if (!isPaused) return;
    setIsPaused(false);
    setItems((prev) => prev.map((it) => {
      if (it.id !== currentIdRef.current) return it;
      return { ...it, status: 'escribiendo' };
    }));
    startNext();
  }, [isPaused, startNext]);

  const stop = useCallback(() => {
    setIsStopped(true);
    clearTimer();
    setItems((prev) => prev.map((it) => it.id === currentIdRef.current ? { ...it, status: 'parado' } : it));
  }, []);

  const continueFlow = useCallback(() => {
    setIsStopped(false);
    if (!isPaused) startNext();
  }, [isPaused, startNext]);

  const clearHistory = useCallback(() => {
    const cid = currentIdRef.current;
    setItems((prev) => prev.filter((it) => it.id === cid));
  }, []);

  const deleteCurrent = useCallback(() => {
    const cid = currentIdRef.current;
    if (!cid) return;
    clearTimer();
    setItems((prev) => prev.filter((it) => it.id !== cid));
    currentIdRef.current = null;
    // seguir con el siguiente en cola si procede
    if (!isStopped && !isPaused) startNext();
  }, [isPaused, isStopped, startNext]);

  // helpers de exportación
  const copyAll = useCallback(async () => {
    const text = items.map((it) => `# ${it.title} [${it.type}]\n${(it.fullText || '')}`).join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { }
      document.body.removeChild(ta);
    }
  }, [items]);

  const downloadCSV = useCallback(() => {
    const header = ['title', 'type', 'status', 'text'];
    const rows = items.map((it) => [it.title, it.type, it.status, (it.fullText || '').replace(/\n/g, '\\n')]);
    const csv = [header, ...rows].map((r) => r.map((c) => `"${(c || '').toString().replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'debug-writer.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [items]);

  const downloadTxt = useCallback((id) => {
    const it = items.find((x) => x.id === id);
    if (!it) return;
    const content = `${it.title}\n\n${it.fullText || ''}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(it.title || 'debug').toString().slice(0, 64)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [items]);

  const copyOne = useCallback(async (id) => {
    const it = items.find((x) => x.id === id);
    if (!it) return;
    const text = `${it.title}\n\n${it.fullText || ''}`;
    try { await navigator.clipboard.writeText(text); } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { }
      document.body.removeChild(ta);
    }
  }, [items]);

  // Exponer API global para facilidad de uso
  useEffect(() => {
    window.debugWriter = {
      enqueue,
      pause,
      resume,
      stop,
      continue: continueFlow,
      clear: clearHistory,
      deleteCurrent,
    };
    return () => { try { delete window.debugWriter; } catch { } };
  }, [enqueue, pause, resume, stop, continueFlow, clearHistory, deleteCurrent]);

  // Estilos mínimos inline para no depender de CSS nuevo
  // const s = {
  //   container: { border: '1px solid #e2e8f0', borderRadius: 8, padding: 12, margin: '8px 0', background: '#fff' },
  //   header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 8 },
  //   left: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  //   right: { display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  //   badge: { padding: '2px 8px', borderRadius: 999, background: '#edf2f7', fontSize: 12 },
  //   btn: { padding: '6px 10px', border: '1px solid #e2e8f0', borderRadius: 6, background: '#f8fafc', cursor: 'pointer' },
  //   list: { display: 'flex', flexDirection: 'column', gap: 8 },
  //   details: { border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden' },
  //   summary: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: 8, background: '#f7fafc', cursor: 'pointer' },
  //   titleRow: { display: 'flex', alignItems: 'center', gap: 8 },
  //   small: { fontSize: 12, color: '#4a5568' },
  //   content: { padding: 12, whiteSpace: 'pre-wrap', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' },
  //   rowBtns: { display: 'flex', alignItems: 'center', gap: 6 },
  //   progressWrap: { display: 'flex', alignItems: 'center', gap: 8, minWidth: 160 },
  //   progressTrack: { position: 'relative', width: 120, height: 6, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' },
  //   progressFill: (p) => ({ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.max(0, Math.min(100, p))}%`, background: '#34d399' }),
  //   stepsList: { marginTop: 8, padding: 12, background: '#f8fafc', borderTop: '1px solid #edf2f7' },
  //   stepItem: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, padding: '4px 0' },
  //   stepBadge: (done, current) => ({ padding: '0 6px', borderRadius: 6, background: done ? '#dcfce7' : current ? '#fee2e2' : '#e5e7eb', fontSize: 11 }),
  // };

  const formatEta = (ms) => {
    const sec = Math.ceil(ms / 1000);
    if (sec < 60) return `${sec}s`;
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}s`;
  };

  const computeProgress = (it) => {
    const total = (it.fullText || '').length;
    const typed = it.id === currentIdRef.current ? (it.typedText || '').length : total;
    const remaining = Math.max(0, total - typed);
    const percent = total > 0 ? Math.round((typed / total) * 100) : 0;
    const etaMs = remaining * speedMsRef.current;
    return { total, typed, remaining, percent, etaMs };
  };

  const computeSteps = (it) => {
    const full = (it.fullText || '').toString();
    const steps = [];

    // A) Intentar por encabezados (Paso N, bullets, números)
    const headingRegex = /^\s*(?:Paso\s*\d+\s*[:.-]|\d+\.|[-*]\s+)/i;
    const lineStarts = [0];
    for (let i = 0; i < full.length; i++) {
      if (full[i] === '\n') lineStarts.push(i + 1);
    }
    const headingStarts = [];
    for (let li = 0; li < lineStarts.length; li++) {
      const startPos = lineStarts[li];
      const endPos = li + 1 < lineStarts.length ? lineStarts[li + 1] - 1 : full.length;
      const lineText = full.slice(startPos, endPos);
      if (headingRegex.test(lineText)) headingStarts.push(startPos);
    }
    if (headingStarts.length > 1) {
      for (let i = 0; i < headingStarts.length; i++) {
        const s = headingStarts[i];
        const e = (i + 1 < headingStarts.length) ? headingStarts[i + 1] - 1 : full.length;
        const block = full.slice(s, e);
        const label = block.split('\n')[0]?.trim() || block.trim();
        if (label.length > 0) steps.push({ label, startIndex: s, endIndex: e });
      }
    }

    // B) Si no hay encabezados, por párrafos (\n\n)
    if (steps.length === 0) {
      const paraRe = /\n{2,}/g;
      let start = 0; let match;
      while ((match = paraRe.exec(full)) !== null) {
        const end = match.index;
        const block = full.slice(start, end);
        const label = block.split('\n')[0]?.trim() || block.trim();
        if (label.length > 0) steps.push({ label, startIndex: start, endIndex: end });
        start = match.index + match[0].length;
      }
      const lastBlock = full.slice(start);
      if (lastBlock.trim().length > 0) {
        const label = lastBlock.split('\n')[0]?.trim() || lastBlock.trim();
        steps.push({ label, startIndex: start, endIndex: full.length });
      }
    }

    // C) Fallback final: líneas no vacías
    if (steps.length === 0) {
      const lines = full.split('\n');
      let acc = 0;
      for (let i = 0; i < lines.length; i++) {
        const raw = lines[i] || '';
        const isLast = i === lines.length - 1;
        const startIndex = acc;
        const endIndex = acc + raw.length;
        const label = raw.trim();
        if (label.length > 0) steps.push({ label, startIndex, endIndex });
        acc = acc + raw.length + (isLast ? 0 : 1);
      }
    }

    const typedLen = it.id === currentIdRef.current ? (it.typedText || '').length : full.length;
    const annotated = steps.map((st) => {
      const done = typedLen >= st.endIndex;
      const current = !done && typedLen >= st.startIndex && typedLen < st.endIndex;
      let phase = done ? 'terminado' : 'pendiente';
      if (current) {
        const span = Math.max(1, (st.endIndex - st.startIndex));
        const progressed = Math.max(0, Math.min(span, typedLen - st.startIndex));
        const ratio = progressed / span;
        if (ratio < 0.25) phase = 'pensando';
        else if (ratio < 0.5) phase = 'leyendo';
        else if (ratio < 0.75) phase = 'escribiendo';
        else phase = 'analizando';
      }
      return { ...st, done, phase };
    });
    const currentIndex = annotated.findIndex((st) => !st.done);
    const next = currentIndex >= 0 ? annotated[currentIndex] : null;
    return { steps: annotated, next, currentIndex };
  };

  // Contador regresivo para siguiente paso
  const NextStepCountdown = ({ item, computeSteps, formatEta, speedMsRef }) => {
    const [tick, setTick] = useState(0);
    useEffect(() => {
      const t = setInterval(() => setTick((v) => v + 1), 250);
      return () => clearInterval(t);
    }, []);
    const { steps, next, currentIndex } = computeSteps(item);
    if (!steps || steps.length === 0) return null;
    if (!next) {
      return (
        <div className={styles.next}>
          <b>Siguiente paso:</b>
          <span>Completado</span>
        </div>
      );
    }
    const full = (item.fullText || '').toString();
    const typedLen = item.id === currentIdRef.current ? (item.typedText || '').length : full.length;
    const remainingCharsToNext = Math.max(0, next.endIndex - typedLen);
    const etaMsToNext = remainingCharsToNext * speedMsRef.current;
    return (
      <div className={styles.next}>
        <b>Siguiente paso:</b>
        <span>{currentIndex + 1}. {next.label}</span>
        <span className={styles.eta}>{formatEta(etaMsToNext)}</span>
      </div>
    );
  };

  return (
    <section className={styles.containerDebug}>
      <div className={styles.header}>
        <div className={styles.leftHeader}>
          <span style={{ fontWeight: 600 }}>
            Debug Writer
          </span>
          <span className={styles.pill}>
            {isPaused ? 'Pausado' : isStopped ? 'Parado' : currentIdRef.current ? 'Escribiendo' : 'Listo'}
          </span>
          <span className={styles.muted}>
            Cola: {queueRef.current.length}
          </span>
          <span className={styles.muted}>
            Items: {items.length}
          </span>
        </div>
        <div className={styles.rightHeader}>
          <div
            ref={examplesRef}
            className={styles.actionsDebug}
          >
            <button
              className={styles.cog}
              onClick={() => setExamplesOpen((v) => !v)}
              title="Ejemplos"
            >
              📚
            </button>
            {examplesOpen && (
              <div
                className={styles.menu}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => { enqueue({ type: 'pensando', text: 'Pensando la mejor estrategia...\n\nPaso 1: Análisis\nDescripción extensa de análisis...\n\nPaso 2: Diseño\nDescripción extensa de diseño...\n\nPaso 3: Implementación\nDescripción extensa de implementación...' }); setExamplesOpen(false); }}
                >
                  ➕ Demo rápida
                </button>
                {Array.isArray(examples) && examples.map((ex, i) => (
                  <button
                    key={`exm-${i}`}
                    onClick={() => { enqueue(ex); setExamplesOpen(false); }}
                  >
                    ➕ {ex.title || 'Ejemplo'}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div
            ref={menuRef}
            className={styles.actionsDebug}
          >
            <button
              className={styles.cog}
              onClick={() => setMenuOpen((v) => !v)}
              title="Ajustes"
            >
              ⚙️
            </button>
            {menuOpen && (
              <div
                className={styles.menu}
                onClick={(e) => e.stopPropagation()}
              >
                {!isPaused ? (
                  <button onClick={pause}>
                    ⏸️ Pausar
                  </button>
                ) : (
                  <button onClick={resume}>
                    ▶️ Reanudar
                  </button>
                )}
                {!isStopped ? (
                  <button onClick={stop}>
                    ⏹️ Parar
                  </button>
                ) : (
                  <button onClick={continueFlow}>
                    🔁 Continuar
                  </button>
                )}
                <button onClick={clearHistory}>
                  🧹 Vaciar historial
                </button>
                <button onClick={copyAll}>
                  📋 Copiar todo
                </button>
                <button onClick={downloadCSV}>
                  📥 Descargar CSV
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={styles.listDebug}>
        {items.map((it) => (
          <details
            key={it.id}
            open={it.isOpen}
            className={styles.card}
          >
            <summary className={styles.summary}>
              <div className={styles.titleRow}>
                <div className={styles.titleRowLeft}>
                  <span aria-hidden>{it.icon}</span>
                  <b>{it.title}</b>
                </div>
                <div className={styles.titleRowRight}>
                  {(() => {
                    const meta = computeSteps(it);
                    const { next } = meta;
                    const phaseLabel = next ? next.phase : (it.status === 'terminado' ? 'terminado' : getTypeMeta(it.type).label);
                    return (
                      <span className={styles.pill}>
                        {phaseLabel}
                      </span>
                    );
                  })()}
                  <span className={styles.muted}>
                    {it.status}
                  </span>
                  <span
                    className={styles.itemMenuWrap}
                    ref={itemMenuRef}
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setOpenItemMenuId((v) => v === it.id ? null : it.id); }}
                  >
                    <button
                      className={styles.cog}
                      title="Más acciones"
                    >
                      ⚙️
                    </button>
                    {openItemMenuId === it.id && (
                      <div
                        className={styles.menu}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); copyOne(it.id); setOpenItemMenuId(null); }}>📋 Copiar</button>
                        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); downloadTxt(it.id); setOpenItemMenuId(null); }}>📥 Descargar</button>
                        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); if (it.id === currentIdRef.current) { deleteCurrent(); } else { setItems((prev) => prev.filter((x) => x.id !== it.id)); } setOpenItemMenuId(null); }}>🗑️ Borrar</button>
                      </div>
                    )}
                  </span>
                </div>
              </div>
              <div className={styles.progressRow}>
                {(() => {
                  const p = computeProgress(it);
                  return (
                    <div className={styles.progressWrap}>
                      <div className={styles.progressTrack}>
                        <div
                          className={styles.progressFill}
                          style={{ width: `${Math.max(0, Math.min(100, p.percent))}%` }}>

                        </div>
                      </div>
                      <span className={styles.muted}>
                        {p.percent}% · {p.remaining}c · {formatEta(p.etaMs)}
                      </span>
                    </div>
                  );
                })()}
                
              </div>
            </summary>
            {(() => {
              const meta = computeSteps(it);
              const { steps, next } = meta;
              if (!steps || steps.length === 0) return null;
              const full = (it.fullText || '').toString();
              const typedLen = it.id === currentIdRef.current ? (it.typedText || '').length : full.length;
              const remainingToNext = next ? Math.max(0, next.endIndex - typedLen) : 0;
              const etaToNext = next ? formatEta(remainingToNext * speedMsRef.current) : null;

              const isWriting = it.status === 'escribiendo' || it.status === 'pausado';
              return (
                <div className={styles.steps}>
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>
                    To‑do
                  </div>
                  <ul >
                    {steps.map((st, originalIdx) => {
                      const isCurrent = st === next;
                      const isDone = !!st.done;
                      const stepContentFull = full.slice(st.startIndex || 0, st.endIndex || 0);
                      const stepTypedSlice = full.slice(st.startIndex || 0, Math.min(typedLen, st.endIndex || 0));
                      const contentToShow = isCurrent ? stepTypedSlice : (isDone ? stepContentFull : '');
                      const eta = isWriting && isCurrent ? etaToNext : null;
                      const preview = (stepContentFull.split('\n')[0] || st.label || '').trim();
                      const previewShort = preview.length > 80 ? `${preview.slice(0, 77)}...` : preview;
                      return (
                        <li
                          key={`${it.id}-st-${originalIdx}`}
                          className={styles.stepItem}
                        >
                          <span className={`${styles.stepBadge} ${isDone ? styles.stepBadgeDone : ''} ${isCurrent ? styles.stepBadgeCurrent : ''}`}>
                            {isDone ? '✔' : isCurrent ? '…' : ''}

                          </span>
                          <details open={isCurrent}>
                            <summary>
                              <span className={styles.pillSmall}>{st.phase}</span>
                              Paso {originalIdx + 1}: {previewShort} {eta ? (<span className={styles.muted}>· {eta}</span>) : null}
                            </summary>
                            {contentToShow ? (
                              <div className={styles.stepDetails}>
                                {contentToShow}
                              </div>
                            ) : null}
                          </details>
                        </li>
                      );
                    })}
                  </ul>
                  {isWriting && (
                    <div className={styles.next}>
                      <b>Siguiente paso:</b>
                      <span>{next ? next.label : '...'}</span>
                    </div>
                  )}
                </div>
              );
            })()}
            <div className={styles.content}>
              {it.id === currentIdRef.current ? (it.typedText || '') : (it.fullText || '')}
            </div>
          </details>
        ))}
      </div>

    </section>
  );
};


const Status = ({ view }) => {
  if (!view.status) return null;

  const {
    handleSendTextMessage,
    actions,
    status,
    states,
  } = useWrapperChat();


  const [statusesEditor, setStatusesEditor] = useState([{
    id: `${Date.now()}-0`,
    title: 'Nuevo estado',
    label: 'nuevoEstado',
    description: '',
    variables: [],
  }]);

  const [draggingStatusId, setDraggingStatusId] = useState(null);

  const toCamelCase = (value) => {
    if (!value) return '';
    return value
      .normalize('NFD').replace(/\p{Diacritic}/gu, '')
      .replace(/[^a-zA-Z0-9 ]/g, ' ')
      .trim()
      .split(/\s+/)
      .map((word, index) => index === 0
        ? word.toLowerCase()
        : (word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()))
      .join('');
  };

  const autoResizeTextarea = (event) => {
    const element = event.target;
    element.style.height = 'auto';
    element.style.height = `${element.scrollHeight}px`;
  };

  const addStatus = () => {
    const newItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: 'Nuevo estado',
      label: 'nuevoEstado',
      description: '',
      variables: [],
    };
    setStatusesEditor((prev) => [...prev, newItem]);
  };

  const removeStatus = (id) => {
    setStatusesEditor((prev) => prev.filter((s) => s.id !== id));
  };

  const updateStatusField = (id, field, value) => {
    setStatusesEditor((prev) => prev.map((s) => {
      if (s.id !== id) return s;
      if (field === 'title') {
        const label = toCamelCase(value);
        return { ...s, title: value, label };
      }
      return { ...s, [field]: value };
    }));
  };

  const onDragStartStatus = (id, event) => {
    setDraggingStatusId(id);
    try { event.dataTransfer.setData('text/plain', id); } catch (_) { }
    event.dataTransfer.effectAllowed = 'move';
  };

  const onDragOverStatus = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  };

  const onDropStatus = (targetId, event) => {
    event.preventDefault();
    const sourceId = draggingStatusId || (event.dataTransfer.getData('text/plain') || null);
    if (!sourceId || sourceId === targetId) return;
    setStatusesEditor((prev) => {
      const sourceIndex = prev.findIndex((s) => s.id === sourceId);
      const targetIndex = prev.findIndex((s) => s.id === targetId);
      if (sourceIndex < 0 || targetIndex < 0) return prev;
      const next = [...prev];
      const [moved] = next.splice(sourceIndex, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
    setDraggingStatusId(null);
  };

  const addVariable = (statusId, type) => {
    const supported = ['texto', 'string', 'numero'];
    if (!supported.includes(type)) return;
    const newVar = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: 'Nueva variable',
      label: 'nuevaVariable',
      type,
      value: type === 'numero' ? 0 : '',
    };
    setStatusesEditor((prev) => prev.map((s) => s.id === statusId
      ? { ...s, variables: [...s.variables, newVar] }
      : s));
  };

  const updateVariable = (statusId, variableId, field, value) => {
    setStatusesEditor((prev) => prev.map((s) => {
      if (s.id !== statusId) return s;
      const variables = s.variables.map((v) => {
        if (v.id !== variableId) return v;
        if (field === 'name') {
          return { ...v, name: value, label: toCamelCase(value) };
        }
        if (field === 'type') {
          const nextType = value;
          const nextValue = nextType === 'numero' ? 0 : '';
          return { ...v, type: nextType, value: nextValue };
        }
        if (field === 'value') {
          const nextValue = (v.type === 'numero') ? Number(value || 0) : value;
          return { ...v, value: nextValue };
        }
        return { ...v, [field]: value };
      });
      return { ...s, variables };
    }));
  };

  const removeVariable = (statusId, variableId) => {
    setStatusesEditor((prev) => prev.map((s) => s.id === statusId
      ? { ...s, variables: s.variables.filter((v) => v.id !== variableId) }
      : s));
  };


  const handleStatus = (item) => {
    console.log('handleStatus', item)

    handleSendTextMessage(item)
  }

  return (
    <>
      <div className={styles.status}>
        <label>
          Plugin - Status
        </label>
        <div className={styles.statusChat}>
          <div >
            <span >Editor de estados</span>
            <button onClick={addStatus}>Añadir estado</button>
          </div>
          <ul >
            {statusesEditor.map((s) => (
              <li
                key={s.id}
                draggable
                onDragStart={(e) => onDragStartStatus(s.id, e)}
                onDragOver={onDragOverStatus}
                onDrop={(e) => onDropStatus(s.id, e)}

              >
                <div className={styles.top}>
                  <input
                    type="text"
                    value={s.title}
                    onChange={(e) => updateStatusField(s.id, 'title', e.target.value)}
                    placeholder="Título"
                    style={{ flex: 1 }}
                  />
                  <span>{s.label}</span>
                  <button onClick={() => removeStatus(s.id)} title="Eliminar">Eliminar</button>
                </div>
                <div className={styles.description}>
                  <textarea
                    value={s.description}
                    onChange={(e) => updateStatusField(s.id, 'description', e.target.value)}
                    onInput={autoResizeTextarea}
                    placeholder="Descripción"
                    rows={1}
                  />
                </div>
                <div className={styles.variables}>
                  <div className={styles.variablesTop}>
                    <span >Variables</span>
                    <select onChange={(e) => { addVariable(s.id, e.target.value); e.target.value = '__select__'; }} defaultValue="__select__">
                      <option value="__select__" disabled>Elegir tipo para añadir…</option>
                      <option value="texto">texto</option>
                      <option value="string">string</option>
                      <option value="numero">numero</option>
                    </select>
                  </div>
                  {s.variables.length === 0 ? (
                    <div className={styles.variablesEmpty}>Sin variables</div>
                  ) : (
                    <div className={styles.variablesList}>
                      {s.variables.map((v) => (
                        <div key={v.id}
                          className={styles.variablesItem}
                        >
                          <input
                            type="text"
                            value={v.name}
                            onChange={(e) => updateVariable(s.id, v.id, 'name', e.target.value)}
                            placeholder="Nombre de variable"
                          />
                          <select
                            value={v.type}
                            onChange={(e) => updateVariable(s.id, v.id, 'type', e.target.value)}
                          >
                            <option value="texto">texto</option>
                            <option value="string">string</option>
                            <option value="numero">numero</option>
                          </select>
                          {v.type === 'numero' ? (
                            <input
                              type="number"
                              value={Number(v.value) || 0}
                              onChange={(e) => updateVariable(s.id, v.id, 'value', e.target.value)}
                              placeholder="Valor"
                            />
                          ) : (
                            <input
                              type="text"
                              value={`${v.value ?? ''}`}
                              onChange={(e) => updateVariable(s.id, v.id, 'value', e.target.value)}
                              placeholder="Valor"
                            />
                          )}
                          <button
                            onClick={() => removeVariable(s.id, v.id)} title="Eliminar variable"
                          >
                            Eliminar
                          </button>
                          <div className={styles.variablesItems}>
                            {v.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.statusItems}>

          {status.map((item) => (
            <button
              key={item.status}
              onClick={() => handleStatus(item)}
              className={
                item.status === 'connected' ? styles.active : ''
              }
            >
              status ${JSON.stringify(item)}
            </button>
          ))}
        </div>
      </div>

    </>
  )
}


const States = ({ view }) => {
  if (!view.status) return null;

  const {
    states,
    actions,
  } = useWrapperChat();

  const handleState = (item) => {
    console.log('handleState', item)
  }

  const handleAction = (item) => {
    console.log('handleAction', item)
  }

  return (
    <>
      <div className={styles.tabs}>
        <label>
          Plugin - States
        </label>
        {states.map((item) => (
          <button
            key={item}
            onClick={() => handleState(item)}
          >
            state ${JSON.stringify(item)}
          </button>
        ))}
      </div>
      <div className={styles.tabs}>
        <label>
          Plugin - Actions
        </label>
        {actions && actions.map((item) => (
          <button
            key={item}
            onClick={() => handleAction(item)}
          >
            action ${JSON.stringify(item)}
          </button>
        ))}
      </div>
    </>
  )
}




const Ui = ({ view }) => {
  if (!view.ui) return null;

  const {
    setUis,
    uis,
    handleSendUI,
  } = useWrapperChat();


  const addUI = () => {
    const newItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: 'Nueva UI',
      label: 'nuevaUi',
      html: '<div>Contenido</div>'
    };
    setUis((prev) => Array.isArray(prev) ? [...prev, newItem] : [newItem]);
  };

  const removeUI = (id) => {
    setUis((prev) => Array.isArray(prev) ? prev.filter((u) => u.id !== id) : []);
  };

  const updateUIField = (id, field, value) => {
    setUis((prev) => (Array.isArray(prev) ? prev.map((u) => {
      if (u.id !== id) return u;
      if (field === 'title') {
        const label = toCamelCase(value);
        return { ...u, title: value, label };
      }
      return { ...u, [field]: value };
    }) : prev));
  };

  return (
    <div className={styles.ui}>
      <label>
        Plugin - UI
      </label>
      <div className={styles.uiContainer}>
        <div className={styles.uiContainerHeader}>
          <span style={{ fontWeight: 600 }}>Editor de UI</span>
          <button onClick={addUI}>Añadir UI</button>
        </div>
        <ul className={styles.uiList}>
          {(uis || []).map((u) => (
            <li key={u.id} >
              <div className={styles.uiItem}>
                <input
                  type="text"
                  value={u.title}
                  onChange={(e) => updateUIField(u.id, 'title', e.target.value)}
                  placeholder="Título"

                />
                <span >{u.label}</span>
                <button onClick={() => removeUI(u.id)} title="Eliminar">Eliminar</button>
                <button onClick={() => handleSendUI(u)} title="Enviar UI">Enviar</button>
              </div>
              <textarea
                value={u.html}
                onChange={(e) => updateUIField(u.id, 'html', e.target.value)}
                placeholder="HTML del componente"
                rows={3}
              />
              <div className={styles.uiDescription}>Escribe en el chat @[label] para enviar esta UI.</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}


const Docs = ({ view }) => {
  if (!view.docs) return null;

  const { pluginId } = useWrapperChat();
  const url = pluginId ? `http://212.47.251.48:3005/admin/ide/connect/${encodeURIComponent(pluginId)}` : null;



  return (
    <section className={styles.docs}>
      {/* <div className={styles.docsHeader}>
        <h3 className={styles.docsTitle}>Docs</h3>
        <div className={styles.docsBadges}>
          <span className={styles.badge}>MCP</span>
          <span className={styles.badge}>Actions</span>
          <span className={styles.badge}>Flow</span>
          <span className={styles.badge}>Data</span>
        </div>
      </div> */}
      <div className={styles.docsBody}>
        <details>
          <summary><b>Conexión remota</b></summary>
          <div style={{ marginTop: 8 }}>
            {url ? (
              <QRCodeGenerator url={url} littleSize={true} />
            ) : (
              <small>QR no disponible</small>
            )}
            <p>Escanea el QR para vincular tu móvil y gestionar en remoto, en tiempo real, el estado, acciones y aprobaciones del sistema.</p>
          </div>
        </details>
        <details open>
          <summary><b>Introducción</b></summary>
          <p>
            ChatViewInterface de FacturaGPT permite diseñar, probar y operar Actions con IA. Integra MCP para conectar de forma segura con datos, APIs y sistemas; todo desde el chat.
          </p>
        </details>

        <details>
          <summary><b>Ventajas</b></summary>
          <ul className={styles.docsList}>
            <li>Diseño guiado por chat (esquemas, ejemplos, validaciones).</li>
            <li>Iteración rápida sin salir del hilo.</li>
            <li>Automatización: scaffolding, validación y tests.</li>
            <li>Escala con colas/polling y colaboración en tiempo real.</li>
            <li>Observabilidad: datos, estados, status, logs y métricas.</li>
            <li>Seguridad (OAuth, scopes mínimos) e integración con bases y APIs.</li>
          </ul>
        </details>

        <details>
          <summary><b>Flujo mínimo</b></summary>
          <ol className={styles.docsList} style={{ paddingLeft: 16 }}>
            <li>Define el objetivo en el chat.</li>
            <li>Crea y mantiene un to‑do de objetivos.</li>
            <li>Estructura por UI, estados, status y actions.</li>
            <li>Prueba en el hilo y aplica mejoras sugeridas.</li>
            <li>Activa tests/validación/publicación y guarda o publica el Action.</li>
          </ol>
        </details>

        <details>
          <summary><b>Automatizaciones</b></summary>
          <p>MCP (Model Context Protocol) estandariza cómo IA (p. ej., GPT/Claude) se conectan a datos y sistemas con permisos y formatos consistentes.</p>
          <ul className={styles.docsList}>
            <li>Scaffolding y handlers.</li>
            <li>Validación de esquemas y tipos.</li>
            <li>Polling/Webhooks con reintentos idempotentes.</li>
            <li>Versionado y checks de seguridad (tokens/PII).</li>
          </ul>
        </details>

        <details>
          <summary><b>Plugins del chat</b></summary>
          <ol className={styles.docsList} style={{ paddingLeft: 16 }}>
            <li>Genera el manifiesto del plugin directamente desde el chat.</li>
            <li>Adjunta las Actions necesarias con permisos mínimos.</li>
            <li>Publica y comparte el enlace de instalación.</li>
          </ol>
        </details>

        <details>
          <summary><b>Buenas prácticas</b></summary>
          <ul className={styles.docsList}>
            <li>Inputs claros y validaciones estrictas.</li>
            <li>Actions diferenciados de la biblioteca.</li>
            <li>Registra estados y status para adaptabilidad/observabilidad.</li>
            <li>Prefiere un sistema MCP antes que Actions duplicados.</li>
            <li>Idempotencia, timeouts y protección de secretos/PII.</li>
          </ul>
        </details>

        <details>
          <summary><b>Recursos</b></summary>
          <div>
            <a className={styles.docsLink} href="https://modelcontextprotocol.io" target="_blank" rel="noreferrer">MCP — Sitio oficial</a>
            {' · '}
            <a className={styles.docsLink} href="https://platform.openai.com/docs/actions/getting-started" target="_blank" rel="noreferrer">OpenAI Actions — Inicio</a>
            {' · '}
            <a className={styles.docsLink} href="https://chat.openai.com/aip/[id]/oauth/callback" target="_blank" rel="noreferrer">OAuth callback</a>
          </div>
        </details>
      </div>
    </section>
  )
}

const Connection = ({ view }) => {

  const {
    connections,
    typingUsers,
    removeLogin,
    pluginId,
  } = useWrapperChat();

  // console.log('connections', connections)
  // console.log('typingUsers', typingUsers)

  const url = pluginId ? `http://212.47.251.48:3005/admin/ide/connect/${encodeURIComponent(pluginId)}` : null;
  const [showMore, setShowMore] = useState(false);

  const formatTime = (ts) => {
    try {
      return new Date(ts).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    } catch (_) { return ''; }
  };

  const getAvatarSrc = (userId) => {
    if (!userId) return null;
    return `https://facturagpt.com/api/user/avatar/${userId}`;
  };

  return (
    <div>
      <label>
        Connection
      </label>
      <div className={styles.tabs}>
        <button onClick={() => removeLogin()}>Quitar login</button>
        <button onClick={() => setShowMore((prev) => !prev)}>{showMore ? 'Ver menos' : 'Ver más'}</button>
      </div>
      {(typingUsers || []).length > 0 && (
        <div className={styles.typingFlags} aria-label={`Escribiendo: ${(typingUsers || []).join(', ')}`}>
          {(typingUsers || []).map((name) => (
            <span key={name} className={styles.typingFlag} title={`${name} está escribiendo`}>
              <span aria-hidden>✍️</span>
              <span className={styles.flagDots} aria-hidden>
                <span className={styles.flagDot}></span>
                <span className={styles.flagDot}></span>
                <span className={styles.flagDot}></span>
              </span>
              <span>{name}</span>
            </span>
          ))}
        </div>
      )}
      {showMore && (
        <div style={{ margin: '8px 0' }}>
          {url ? (
            <QRCodeGenerator url={url} littleSize={true} />
          ) : (
            <small>QR no disponible</small>
          )}
        </div>
      )}
      <ul className={styles.connectionsList}>
        {connections && Array.isArray(connections) && connections.map((c) => {
          const displayName = c.userName || c.userId || 'Anon';
          const isTyping = (c.typing || (typingUsers || []).includes(c.userName || '')) ? true : false;
          const connectedSeconds = Math.max(0, Math.floor((Date.now() - (c.connectedAt || Date.now())) / 1000));
          const timeLabel = formatTime(c.connectedAt || Date.now());
          const avatarSrc = getAvatarSrc(c.userId);
          const agentLabel = `${c.agentName || ''}${c.agentIndex ? ` x[${c.agentIndex}]` : ''}`.trim();
          const infoParts = [
            `status: ${c.status || 'unknown'}`,
            isTyping ? 'typing…' : 'idle',
            c.visible ? 'visible' : 'hidden',
            agentLabel ? `agent: ${agentLabel}` : null,
            `conectado: ${connectedSeconds}s`,
          ].filter(Boolean);
          return (
            <li key={c.connectionId} className={styles.connectionItem}>
              <div className={styles.connectionAvatar}>
                {avatarSrc ? (
                  <img src={avatarSrc} alt={displayName} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                ) : (
                  <div className={styles.connectionAvatarFallback}>{(displayName || 'U').toString().slice(0, 1)}</div>
                )}
              </div>
              <div className={styles.connectionMain}>
                <div className={styles.connectionTop}>
                  <span className={styles.connectionName}>{displayName}</span>
                </div>
                <div className={styles.connectionInfo}>
                  {infoParts.join(' | ')}
                </div>
              </div>
              <div className={styles.connectionRight}>
                <span className={styles.connectionTime} title={`Conectado a las ${timeLabel}`}>{timeLabel}</span>
                <span className={`${styles.statusDot} ${c.status === 'connected' ? styles.statusDotConnected : ''}`} title={c.status === 'connected' ? 'Activo' : 'Inactivo'}></span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  )
}

const Messages = ({ }) => {
  const {
    view,
    setView,
    message,
    // setMessage,
    messages,
    typingUsers,
    handleSendTextMessage,
    handleSendRealMessage,
    emitTyping,
  } = useWrapperChat();

  const dispatch = useDispatch();


  const { user } = useSelector((state) => state.user);

  const formatTime = (ts) => {
    try {
      return new Date(ts).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    } catch (_) { return ''; }
  };

  const getAvatarSrc = (userId) => {
    if (!userId) return null;
    return `https://facturagpt.com/api/user/avatar/${userId}`;
  };


  const isSameDay = (a, b) => {
    const da = new Date(a), db = new Date(b);
    return da.getFullYear() === db.getFullYear() && da.getMonth() === db.getMonth() && da.getDate() === db.getDate();
  };

  const formatDay = (ts) => {
    const d = new Date(ts);
    const now = new Date();
    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);
    if (isSameDay(d, now)) return 'Hoy';
    if (isSameDay(d, yesterday)) return 'Ayer';
    try { return d.toLocaleDateString('es-ES', { weekday: 'short', day: '2-digit', month: 'short' }); } catch { return d.toDateString(); }
  };

  const list = Array.isArray(messages) ? messages : [];
  const sections = [];

  for (let i = 0; i < list.length; i++) {
    const m = list[i];
    const dayLabel = formatDay(m.timestamp || Date.now());
    const lastSection = sections[sections.length - 1];
    if (!lastSection || lastSection.day !== dayLabel) {
      sections.push({ day: dayLabel, items: [] });
    }
    const target = sections[sections.length - 1].items;
    const prev = target[target.length - 1];
    const isMine = m.userId && user?.id && m.userId === user.id;
    if (!prev || prev.isMine !== isMine || prev.userId !== m.userId) {
      target.push({ isMine, userId: m.userId, messages: [m] });
    } else {
      prev.messages.push(m);
    }
  }

  return (
    <div className={styles.chats}>
      <label>
        Plugin - Messages
      </label>

      <div className={styles.chatsContainer}>
        {sections.map((section, si) => (
          <div key={`day-${si}`}>
            <div className={styles.daySeparator}><span className={styles.dayLabel}>{section.day}</span></div>
            <div className={styles.chatList}>
              {section.items.map((group, gi) => (
                <div
                  key={`g-${si}-${gi}`}
                  className={styles.chatList}
                >
                  {group.messages.map((m, mi) => {
                    const isFirst = mi === 0;
                    const isLast = mi === group.messages.length - 1;
                    return (
                      <div key={m.messageId || `${m.timestamp}-${m.text}-${mi}`} className={`${styles.messageRow} ${group.isMine ? styles.mine : styles.theirs}`}>
                        {!group.isMine && isFirst && (
                          <div className={styles.avatar}>
                            {getAvatarSrc(group.userId) ? (
                              <img src={getAvatarSrc(group.userId)} alt={m.userName || 'avatar'} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                            ) : (
                              <div className={styles.avatarFallback}>{(m.userName || 'U').slice(0, 1)}</div>
                            )}
                          </div>
                        )}
                        <div className={`${styles.bubble} ${isFirst ? styles.bubbleFirst : styles.bubbleMiddle} ${isLast ? styles.bubbleLast : ''}`}>
                          {m.type === 'ui' && m.ui && m.ui.html ? (
                            <div className={styles.text} dangerouslySetInnerHTML={{ __html: m.ui.html }} />
                          ) : (
                            <div className={styles.text}>{(m.text || '').toString()}</div>
                          )}
                          <div className={styles.meta}>
                            <span className={styles.time}>{formatTime(m.timestamp || Date.now())}</span>
                            {group.isMine && (
                              <span className={styles.ticks} title={m.status || 'sent'}>
                                {m.status === 'read' ? '✔✔' : m.status === 'delivered' ? '✔✔' : '✔'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ))}

        {(typingUsers || []).length > 0 && (
          <div className={styles.typingRow}>
            <div className={styles.avatar}>
              <div className={styles.avatarFallback}>…</div>
            </div>
            <div className={styles.typingBubble} aria-label={`Escribiendo: ${(typingUsers || []).join(', ')}`}>
              <span className={styles.typingDot}></span>
              <span className={styles.typingDot}></span>
              <span className={styles.typingDot}></span>
            </div>
          </div>
        )}
      </div>

      <div className={styles.message}>
        <textarea
          value={message || ''}
          onChange={(e) => {
            dispatch(setMessage(e.target.value));
            if (e.target.value && e.target.value.trim().length > 0) {
              emitTyping();
              const keys = Object.keys(view || {});
              const next = keys.reduce((acc, key) => ({ ...acc, [key]: false }), {});
              dispatch(setView(next));
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSendTextMessage();
            }
          }}
        />
        <div className={styles.buttons}>
          <span className={styles.counter}>
            {message?.length}
          </span>
          <button onClick={() => handleSendTextMessage()}>
            SendTextMessage
          </button>
        </div>
      </div>
    </div>
  );
}



const Debug = ({ view }) => {

  if (view.debug) {
    return (
      <>
        <DebugWriter />
      </>
    )
  }

}






