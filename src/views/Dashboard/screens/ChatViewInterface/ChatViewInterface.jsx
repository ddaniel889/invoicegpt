import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Editor from '@monaco-editor/react';
import JSZip from 'jszip';

import styles from './ChatViewInterface.module.css';

import Footer from './Footer';
import WrapperChatView, { useWrapperChat } from './WrapperChatView';
import QRCodeGenerator from '../../components/QRCodeGenerator/QRCodeGenerator.jsx';
import examples from './DebugWriter.examples.js';


import { ReactComponent as IconActions } from './assets/icon-actions.svg';
import { ReactComponent as IconStates } from './assets/icon-state.svg';
import { ReactComponent as IconStatus } from './assets/icon-status.svg';
import { ReactComponent as IconDebug } from './assets/icon-debug.svg';
import { ReactComponent as IconDelete } from './assets/icon-delete.svg';
import { ReactComponent as IconDocument } from './assets/icon-document.svg';
import { ReactComponent as IconMessages } from './assets/icon-messages.svg';
import { ReactComponent as IconMore } from './assets/icon-more.svg';
import { ReactComponent as IconOptions } from './assets/icon-options.svg';
import { ReactComponent as IconUi } from './assets/icon-ui.svg';

import {
  setMessage,
  setActions,
  setUis,
} from '../../../../slices/pluginsSlices';

import {
  getPlugins,
  getPlugin,
  postPlugin,
  deletePlugin,
  clonePlugin,
} from '../../../../actions/plugins';

import SearchIconWithIcon from '../../components/SearchIconWithIcon/SearchIconWithIcon.jsx';
import CodeEditor from '../../components/CodeEditor/CodeEditor.jsx';
import EditableInput from '../../components/EditableInput/EditableInput.jsx';
import newChatIcon from '../../assets/newChatIcon.svg';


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
    wsPingMs,
    auth,
  } = useWrapperChat();

  const { user } = useSelector((state) => state.user);

  const [statusesEditor, setStatusesEditor] = useState([{
    id: `${Date.now()}-0`,
    title: 'Nuevo estado',
    label: 'nuevoEstado',
    description: '',
    variables: [],
  }]);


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
          <Messages view={view} />
          <Ui view={view} />
        </div>
        {user?.role == 'superadmin' && (
          <div className={styles.right}>

            <div className={styles.tabs}>
              <button
                onClick={() => handleView('messages')}
                className={view.messages ? styles.active : ''}
              >
                <IconMessages />
              </button>
              <button
                onClick={() => handleView('ui')}
                className={view.ui ? styles.active : ''}
              >
                <IconUi />
              </button>
              <button
                onClick={() => handleView('states')}
                className={view.states ? styles.active : ''}
              >
                <IconStates />
              </button>
              <button
                onClick={() => handleView('status')}
                className={view.status ? styles.active : ''}
              >
                <IconStatus />
              </button>

              <button
                onClick={() => handleView('actions')}
                className={view.actions ? styles.active : ''}
              >
                <IconActions />
              </button>
              <button
                onClick={() => handleView('debug')}
                className={view.debug ? styles.active : ''}
              >
                <IconDebug />
              </button>
              <button
                onClick={() => handleView('docs')}
                className={view.docs ? styles.active : ''}
              >
                <IconDocument />
              </button>
            </div>


            {/* {view.logs && ( */}
            {view.messages && (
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
                    Ping
                    <span>{typeof wsPingMs === 'number' ? `${wsPingMs}ms` : '-'}</span>
                  </div>
                  <div>
                    Mensajes
                    <span>{logs.messages || 0}</span>
                  </div>
                  <div>
                    Errores:
                    <span>{logs.errors || 0}</span>
                  </div>
                  <div>
                    Usos:
                    <span>{logs.uses || 0}</span>
                  </div>
                </div>
                <Connection view={view} />
                <Plugins view={view} />
              </div>
            )}


            <Status view={view} statusesEditor={statusesEditor} setStatusesEditor={setStatusesEditor} />
            <Actions view={view} />
            <States view={view} statusesEditor={statusesEditor} />
            <Debug view={view} />
            <Docs view={view} />

            {/* */}

          </div>
        )}
      </div>
      {view.docs && (
        <Footer />
      )}
    </>
  );
};



const Plugins = ({ view }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { plugins = [], loading } = useSelector((state) => state.plugins);

  const {
    pluginId,
    uis,
    states,
    status,
    messages,
    logs,
    openChatId,
  } = useWrapperChat();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [creatingName, setCreatingName] = useState('');
  const [openMenuId, setOpenMenuId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const onDocClick = (e) => {
      const target = e.target;
      if (target && typeof target.closest === 'function') {
        if (!target.closest(`.${styles.pluginActions}`)) {
          setOpenMenuId(null);
        }
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  // Always keep the list in sync: fetch on mount and whenever plugins view toggles
  useEffect(() => {
    dispatch(getPlugins({}));
  }, [dispatch, view.plugins]);

  useEffect(() => {
    if (!view.plugins || !pluginId) return;
    dispatch(getPlugin({ pluginId })).then((action) => {
      const data = action?.payload || {};
      if (data?.name !== undefined) setName(data.name || '');
      if (data?.description !== undefined) setDescription(data.description || '');
    });
  }, [view.plugins, pluginId, dispatch]);

  // Nota: los hooks deben declararse siempre antes de cualquier return condicional

  const handleCreate = async (maybeName) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    try {
      await dispatch(postPlugin({
        pluginId: id,
        name: (maybeName && maybeName.trim()) || creatingName || 'Nuevo plugin',
        description: '',
        uis: [],
        states: [],
        status: [],
        debug: [],
        messages: [],
        logs: {},
      }));
      setCreatingName('');
      setSearchTerm('');
      // Refresh list immediately so the new item appears
      dispatch(getPlugins({}));
      if (openChatId) openChatId(id); else navigate(`/admin/ide/${id}`);
    } catch (_) { }
  };
  const filteredPlugins = useMemo(() => {
    const term = (searchTerm || '').trim().toLowerCase();
    if (!term) return plugins || [];
    return (plugins || []).filter((p) => {
      const n = (p?.name || p?.id || '').toLowerCase();
      const d = (p?.description || '').toLowerCase();
      return n.includes(term) || d.includes(term);
    });
  }, [plugins, searchTerm]);

  const saveNameInline = async (val) => {
    if (!pluginId) return;
    try {
      setName(val);
      await dispatch(postPlugin({
        pluginId,
        name: val,
        description,
        uis,
        states,
        status,
        debug: [],
        messages,
        logs,
      }));
      dispatch(getPlugins({}));
    } catch (_) { }
  };

  const saveDescriptionInline = async (val) => {
    if (!pluginId) return;
    try {
      setDescription(val);
      await dispatch(postPlugin({
        pluginId,
        name,
        description: val,
        uis,
        states,
        status,
        debug: [],
        messages,
        logs,
      }));
      dispatch(getPlugins({}));
    } catch (_) { }
  };

  const handleSaveMeta = async () => {
    if (!pluginId) return;
    try {
      await dispatch(postPlugin({
        pluginId,
        name,
        description,
        uis,
        states,
        status,
        debug: [],
        messages,
        logs,
      }));
      dispatch(getPlugins({}));
    } catch (_) { }
  };

  const handleDeletePlugin = async (id) => {
    try {
      await dispatch(deletePlugin({ pluginId: id }));
      dispatch(getPlugins({}));
      if (pluginId === id) navigate('/admin/ide');
    } catch (_) { }
  };

  const handleClonePlugin = async (id) => {
    try {
      const action = await dispatch(clonePlugin({ pluginId: id }));
      const newId = action?.payload?.newId;
      dispatch(getPlugins({}));
      if (newId) {
        if (openChatId) openChatId(newId); else navigate(`/admin/ide/${newId}`);
      }
    } catch (_) { }
  };

  const handleVaciar = async () => {
    if (!pluginId) return;
    try {
      await dispatch(postPlugin({
        pluginId,
        name,
        description,
        uis: [],
        states: [],
        status: [],
        debug: [],
        messages: [],
        logs: {},
      }));
      dispatch(getPlugin({ pluginId }));
    } catch (_) { }
  };

  const handleVaciarById = async (id, item) => {
    try {
      await dispatch(postPlugin({
        pluginId: id,
        name: item?.name || '',
        description: item?.description || '',
        uis: [],
        states: [],
        status: [],
        debug: [],
        messages: [],
        logs: {},
      }));
      dispatch(getPlugins({}));
      if (pluginId === id) dispatch(getPlugin({ pluginId: id }));
    } catch (_) { }
  };

  const handleDownloadPlugin = async (id) => {
    try {
      const action = await dispatch(getPlugin({ pluginId: id }));
      const data = action?.payload || {};

      const zip = new JSZip();

      // Core metadata
      const meta = {
        id: data.id || id,
        name: data.name || '',
        description: data.description || '',
        createdAt: data.createdAt || null,
        updatedAt: data.updatedAt || null,
      };
      zip.file('plugin.json', JSON.stringify(meta, null, 2));

      // Detailed state
      zip.file('uis.json', JSON.stringify(Array.isArray(data.uis) ? data.uis : [], null, 2));
      zip.file('states.json', JSON.stringify(Array.isArray(data.states) ? data.states : [], null, 2));
      zip.file('status.json', JSON.stringify(Array.isArray(data.status) ? data.status : [], null, 2));
      zip.file('debug.json', JSON.stringify(Array.isArray(data.debug) ? data.debug : [], null, 2));
      zip.file('messages.json', JSON.stringify(Array.isArray(data.messages) ? data.messages : [], null, 2));
      zip.file('logs.json', JSON.stringify(data.logs || {}, null, 2));

      // README for context
      const readme = [
        '# FacturaGPT Plugin Export',
        '',
        `Plugin: ${meta.name || meta.id}`,
        `ID: ${meta.id}`,
        `Descripción: ${meta.description || '-'}`,
        `Creado: ${meta.createdAt || '-'}`,
        `Actualizado: ${meta.updatedAt || '-'}`,
        '',
        'Este ZIP contiene el estado completo del plugin en archivos JSON separados:',
        '- plugin.json (metadatos)',
        '- uis.json',
        '- states.json',
        '- status.json',
        '- debug.json',
        '- messages.json',
        '- logs.json',
        '',
        'Puedes importar estos datos manualmente o utilizarlos como backup.',
      ].join('\n');
      zip.file('README.md', readme);

      const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const safeName = (meta.name || meta.id || 'plugin').toString().replace(/[^a-zA-Z0-9-_\.]+/g, '_');
      a.download = `${safeName}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error al descargar el plugin:', error);
    }
  };

  if (!view.plugins) return null;

  return (
    <section className={styles.pluginsPanel}>

      <div className={styles.pluginsSearchRow}>
        <SearchIconWithIcon
          placeholder={"Buscar plugins"}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          iconRight={newChatIcon}
          classNameIconRight={styles.pluginsCreateButton}
          onClickIconRight={() => handleCreate(searchTerm)}
        />
      </div>

      <div className={styles.pluginsMeta}>
        <EditableInput
          label={"Nombre"}
          value={name}
          name={"plugin-name"}
          newFormat
          readOnly={false}
          inputVisible
          placeholder={"Nombre"}
          onEnter={saveNameInline}
          onBlur={saveNameInline}
        />
        <EditableInput
          label={"Descripción"}
          value={description}
          name={"plugin-description"}
          isTextarea
          newFormat
          readOnly={false}
          inputVisible
          placeholder={"Descripción"}
          onBlur={saveDescriptionInline}
        />
        <div className={styles.pluginsMetaRow}>
          <button onClick={handleSaveMeta}>Guardar</button>
          <button onClick={handleVaciar}>Vaciar</button>
        </div>
      </div>

      <div className={styles.pluginsListWrap}>
        <div className={styles.pluginsListHeader}>
          <span style={{ fontWeight: 600 }}>Listado</span>
          {loading ? <small>Cargando…</small> : null}
        </div>
        <ul className={styles.pluginsList}>
          {loading && Array.from({ length: 6 }).map((_, i) => (
            <li key={`s-${i}`} className={`${styles.pluginsListItem} ${styles.pluginSkeleton}`}>
              <div className={styles.pluginsListMain}>
                <div className={styles.skeletonLine} style={{ width: '40%' }}></div>
                <div className={styles.skeletonLine} style={{ width: '65%' }}></div>
              </div>
              <div className={styles.pluginsListRight}>
                <div className={styles.skeletonPill} style={{ width: '120px' }}></div>
              </div>
            </li>
          ))}
          {Array.isArray(plugins) && plugins.length === 0 && !loading ? (
            <li className={styles.pluginsListItem}>
              <div className={styles.pluginsListMain}>
                <div className={styles.pluginsListDesc}>
                  <small>No hay plugins. Crea uno nuevo para empezar.</small>
                </div>
              </div>
            </li>
          ) : null}
          {filteredPlugins.map((p) => (
            <li key={p.id} className={styles.pluginsListItem}>
              <div className={styles.pluginsListMain}>
                <button onClick={() => (openChatId ? openChatId(p.id) : navigate(`/admin/ide/${p.id}`))}>
                  {p.name || p.id}
                </button>
                <div className={styles.pluginsListDesc}>
                  <small>{p.description || ''}</small>
                </div>
              </div>
              <div className={styles.pluginsListRight}>
                <div className={styles.pluginsDates}>
                  <small>Creado: {p.createdAt ? new Date(p.createdAt).toLocaleString() : '-'}</small>
                  <small>Actualizado: {p.updatedAt ? new Date(p.updatedAt).toLocaleString() : '-'}</small>
                </div>
                <div className={styles.pluginActions}>
                  <button
                    className={styles.pluginActionsButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === p.id ? null : p.id);
                    }}
                    aria-label="Acciones del plugin"
                    title="Acciones"
                  >
                    ⚙️
                  </button>
                  {openMenuId === p.id && (
                    <div className={styles.pluginActionsMenu}>
                      <button onClick={() => { setOpenMenuId(null); handleClonePlugin(p.id); }}>Clonar</button>
                      <button onClick={() => { setOpenMenuId(null); handleDownloadPlugin(p.id); }}>Descargar</button>
                      <button onClick={() => { setOpenMenuId(null); handleVaciarById(p.id, p); }}>Vaciar</button>
                      <button className={styles.pluginActionDanger} onClick={() => { setOpenMenuId(null); handleDeletePlugin(p.id); }}>Borrar</button>
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


const DebugWriter = () => {
  const dispatch = useDispatch();
  const { pluginId } = useWrapperChat();
  const [items, setItems] = useState([]);
  const [isPaused, setIsPaused] = useState(false);
  const [isStopped, setIsStopped] = useState(false);

  const queueRef = useRef([]);
  const itemsRef = useRef([]);
  const currentIdRef = useRef(null);
  const typingTimerRef = useRef(null);
  const speedMsRef = useRef(18);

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

  useEffect(() => { itemsRef.current = items; }, [items]);

  const startTypingLoop = useCallback(() => {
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
        const hasNext = (queueRef.current || []).length > 0;
        setItems((prev) => prev.map((it) => it.id === currentIdRef.current ? { ...it, isOpen: hasNext ? false : true, status: 'terminado' } : it));
        currentIdRef.current = null;
        setTimeout(() => startNext(), 150);
      }
    }, speedMs);
  }, [isPaused, isStopped]);

  const startNext = useCallback(() => {
    if (isPaused || isStopped) return;
    if (currentIdRef.current) return; // ya escribiendo

    const unfinished = (itemsRef.current || []).find((it) => ((it.fullText || '').length > (it.typedText || '').length));
    if (unfinished) {
      currentIdRef.current = unfinished.id;
      startTypingLoop();
      return;
    }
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

    startTypingLoop();
  }, [isPaused, isStopped, startTypingLoop]);

  const enqueue = useCallback(({ text, type = 'think', title } = {}) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    queueRef.current.push({ id, text: text || '', type, title });
    // si no hay nada escribiendo, arranca
    if (!currentIdRef.current && !isPaused && !isStopped) {
      startNext();
    }

    try { scheduleSaveRef.current && scheduleSaveRef.current(); } catch (_) { }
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

  const saveTimerRef = useRef(null);
  const scheduleSaveRef = useRef(null);
  scheduleSaveRef.current = () => {
    if (!pluginId) return;
    clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(async () => {
      try {
        const meta = {
          id: '_meta',
          type: 'meta',
          title: 'meta',
          fullText: '',
          typedText: '',
          isOpen: false,
          status: 'meta',
          queue: Array.isArray(queueRef.current) ? queueRef.current : [],
          speedMs: speedMsRef.current,
          isPaused,
          isStopped,
        };
        const debugToSave = [...itemsRef.current, meta];
        await dispatch(postPlugin({ pluginId, debug: debugToSave }));
      } catch (_) { }
    }, 500);
  };

  useEffect(() => {
    scheduleSaveRef.current && scheduleSaveRef.current();
  }, [pluginId, items, isPaused, isStopped]);

  // Restore from CouchDB on mount and auto-resume
  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!pluginId) return;
      try {
        const action = await dispatch(getPlugin({ pluginId }));
        console.log('action', action)
        if (!mounted) return;
        const data = action?.payload || {};
        const debug = Array.isArray(data?.debug) ? data.debug : [];
        const meta = debug.find((d) => d && d.id === '_meta' && d.type === 'meta');
        const itemsOnly = debug.filter((d) => !(d && d.id === '_meta' && d.type === 'meta'));
        if (Array.isArray(itemsOnly)) setItems(itemsOnly);
        if (meta && Array.isArray(meta.queue)) queueRef.current = [...meta.queue];
        if (meta && typeof meta.speedMs === 'number') speedMsRef.current = meta.speedMs;
        setIsPaused(false);
        setIsStopped(false);
        const hasUnfinished = (itemsOnly || []).some(i => (i.typedText || '').length < (i.fullText || '').length);
        const hasQueue = (queueRef.current || []).length > 0;
        if ((hasUnfinished || hasQueue) && !currentIdRef.current) {
          setTimeout(() => startNext(), 50);
        }
      } catch (_) { }
    })();
    return () => { mounted = false; };
  }, [pluginId, dispatch, startNext]);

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
                            <summary className={styles.summary}>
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




const States = ({ view, statusesEditor }) => {
  if (!view.ui && !view.states) return null;


  const [searchStates, setSearchStates] = useState('');



  const allStateVars = statusesEditor.flatMap((s) => (s.variables || []).map((v) => `${s.label}.${v.label}`));
  const filteredStateVars = allStateVars.filter((k) => !searchStates ? true : k.toLowerCase().includes(searchStates.toLowerCase()));



  return (
    <div className={styles.states}>

      <div className={styles.filterInputWrap}>
        <SearchIconWithIcon placeholder={"Buscar variables [title].[variable]"} searchTerm={searchStates} setSearchTerm={setSearchStates} />
      </div>
      {filteredStateVars.length === 0 ? (
        <div className={styles.variablesEmpty}>
          <div style={{ fontWeight: 600 }}>No hay states</div>
          <div>No hay variables definidas. Crea estados o ajusta el filtro.</div>
        </div>
      ) : (
        <div className={styles.mutedVarsList}>
          {filteredStateVars.map((k) => (
            <div key={k} className={styles.mutedVarChip}>{k}</div>
          ))}
        </div>
      )}
    </div>
  )
}



const Status = ({ view, statusesEditor, setStatusesEditor }) => {

  if (!view.ui && !view.status) return null;

  const [searchStatus, setSearchStatus] = useState('');
  const [draggingStatusId, setDraggingStatusId] = useState(null);

  const filteredStatusesEditor = statusesEditor.filter((s) => {
    if (!searchStatus) return true;
    const text = `${s.title} ${s.label} ${s.description} ${(s.variables || []).map(v => `${v.name} ${v.label}`).join(' ')}`.toLowerCase();
    return text.includes(searchStatus.toLowerCase());
  });


  const getStatusValue = (item) => {
    const s = ((item && item.status) || '').toString().toLowerCase();
    if (s === 'connected') return 'connected';
    if (s === 'disconnected') return 'disconnected';
    return s || 'unknown';
  };


  const extractVariablesFromItem = (item) => {
    const v = item && (item.variables ?? item.vars);
    if (!v) return [];
    if (Array.isArray(v)) {
      if (v.length === 0) return [];
      if (typeof v[0] === 'string') return v;
      return v.map((x) => (x && (x.label || x.name)) || '').filter(Boolean);
    }
    if (typeof v === 'object') return Object.keys(v);
    return [];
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


  /*

  */

  const EditableInput = ({ value, onChange, placeholder }) => {
    const [local, setLocal] = useState(value || '');
    useEffect(() => { setLocal(value || ''); }, [value]);
    return (
      <input
        type="text"
        className={styles.editableInput}
        value={local}
        placeholder={placeholder}
        onChange={(e) => { setLocal(e.target.value); onChange && onChange(e.target.value); }}
      />
    );
  };


  return (
    <div className={styles.status}>
      <div className={styles.statusChat}>
        <div className={styles.statusToolbar}>
          <button onClick={addStatus}>
            <IconMore />
            </button>
          <div className={styles.filterInputWrap}>
            <SearchIconWithIcon placeholder={"Buscar status o variables..."} searchTerm={searchStatus} setSearchTerm={setSearchStatus} />
          </div>
        </div>
        <ul>
          {filteredStatusesEditor.length === 0 ? (
            <div className={styles.variablesEmpty}>
              <div style={{ fontWeight: 600 }}>No hay status</div>
              <div>No hay configuraciones de status. Añade uno o ajusta el filtro.</div>
            </div>
          ) : (
            filteredStatusesEditor.map((s) => (
              <li
                key={s.id}
                draggable
                onDragStart={(e) => onDragStartStatus(s.id, e)}
                onDragOver={onDragOverStatus}
                onDrop={(e) => onDropStatus(s.id, e)}

              >
                <div className={styles.top}>
                  <EditableInput
                    value={s.title}
                    onChange={(val) => updateStatusField(s.id, 'title', val)}
                    placeholder="Título"
                  />
                  <span>{s.label}</span>
                  <button onClick={() => removeStatus(s.id)} title="Eliminar">
                    <IconDelete />
                  </button>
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
                          <EditableInput
                            value={v.name}
                            onChange={(val) => updateVariable(s.id, v.id, 'name', val)}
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
                            <IconDelete />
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
            ))
          )}
        </ul>
      </div>
      <div className={styles.statusItems}>
        {Array.isArray(status) && status.length === 0 ? (
          <div className={styles.variablesEmpty}>
            <div style={{ fontWeight: 600 }}>No hay status</div>
            <div>No hay eventos de estado todavía.</div>
          </div>
        ) : (
          (status || []).map((item, idx) => {
            const s = getStatusValue(item);
            const ts = (item && (item.timestamp || item.time)) || Date.now();
            const vars = extractVariablesFromItem(item);
            const msg = getMessageText(item);
            const key = (item && (item.id || item.key)) || `${s}-${ts}-${idx}`;
            return (
              <div
                key={key}
                className={`${styles.statusCard} ${s === 'connected' ? styles.statusConnected : s === 'disconnected' ? styles.statusDisconnected : ''}`}
                onClick={() => handleStatus(item)}
                title="Enviar status"
              >
                <div className={styles.cardHeader}>
                  <span className={`${styles.statusBadge} ${s === 'connected' ? styles.badgeConnected : s === 'disconnected' ? styles.badgeDisconnected : ''}`}>{s}</span>
                  <span className={styles.timestamp}>{formatDateTime(ts)}</span>
                </div>
                {msg ? <div className={styles.cardMessage}>{msg}</div> : null}
                {vars.length > 0 ? (
                  <div className={styles.varsRow}>
                    {vars.map((v) => (
                      <span key={v} className={styles.varChip}>{v}</span>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>
    </div>
  )
}


const Actions = ({ view }) => {
  if (!view.actions && !view.ui) return null;


  const {
    actions,
    handleSendAction,
    wsConnected,
  } = useWrapperChat();
  const dispatch = useDispatch();


  const [openActionKey, setOpenActionKey] = useState(null);
  const [actionsEditor, setActionsEditor] = useState({}); // { [actionKey]: { scripts: [{id,name,code}], activeId } }


  const [searchActions, setSearchActions] = useState('');



  const [editingScriptNameId, setEditingScriptNameId] = useState(null);




  const handleAction = (item) => {
    const key = typeof item === 'string' ? item : JSON.stringify(item);
    setOpenActionKey(key);
    setActionsEditor((prev) => {
      if (prev[key]) return prev;
      const firstId = `${Date.now()}-script`;
      return {
        ...prev,
        [key]: {
          scripts: [{ id: firstId, name: 'script.js', code: '// Escribe tu lógica aquí' }],
          activeId: firstId,
        }
      };
    });
  }

  const getCurrentAction = () => {
    if (!openActionKey) return null;
    return actionsEditor[openActionKey] || null;
  };

  const deleteActionItem = (item) => {
    try {
      const text = typeof item === 'string' ? item : JSON.stringify(item);
      const next = (actions || []).filter((a) => {
        const at = typeof a === 'string' ? a : JSON.stringify(a);
        return at !== text;
      });
      dispatch(setActions(next));
      if (openActionKey === text) setOpenActionKey(null);
    } catch (_) { }
  };

  const createNewActionItem = () => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const label = `action-${(Array.isArray(actions) ? actions.length : 0) + 1}`;
    const newItem = { action: label, message: '', timestamp: Date.now(), id };
    const next = Array.isArray(actions) ? [...actions, newItem] : [newItem];
    dispatch(setActions(next));
    const key = label;
    setOpenActionKey(key);
    setActionsEditor((prev) => {
      const firstId = `${Date.now()}-script`;
      return {
        ...prev,
        [key]: {
          scripts: [{ id: firstId, name: 'script.js', code: '// Escribe tu lógica aquí' }],
          activeId: firstId,
        }
      };
    });
  };

  const sendCurrentAction = () => {
    const action = getCurrentAction();
    if (!openActionKey || !action) return;
    const payload = {
      key: openActionKey,
      scripts: (action.scripts || []).map(s => ({ name: s.name, code: s.code }))
    };
    try { handleSendAction(payload); } catch (_) { }
  };

  const setCurrentAction = (updater) => {
    if (!openActionKey) return;
    setActionsEditor((prev) => {
      const current = prev[openActionKey];
      if (!current) return prev;
      const next = typeof updater === 'function' ? updater(current) : updater;
      return { ...prev, [openActionKey]: next };
    });
  };






  const addScriptTab = () => {
    const action = getCurrentAction();
    if (!action) return;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const newScript = { id, name: `script-${action.scripts.length + 1}.js`, code: '// Nuevo script' };
    setCurrentAction((cur) => ({ ...cur, scripts: [...cur.scripts, newScript], activeId: id }));
  };

  const duplicateScriptTab = () => {
    const action = getCurrentAction();
    if (!action) return;
    const current = action.scripts.find((s) => s.id === action.activeId);
    if (!current) return;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const clone = { id, name: `${current.name.replace(/(\.js)?$/, '')}-copy.js`, code: current.code };
    setCurrentAction((cur) => ({ ...cur, scripts: [...cur.scripts, clone], activeId: id }));
  };

  const deleteScriptTab = () => {
    const action = getCurrentAction();
    if (!action) return;
    if (action.scripts.length <= 1) return; // Keep at least one
    const idx = action.scripts.findIndex((s) => s.id === action.activeId);
    if (idx < 0) return;
    const nextScripts = action.scripts.filter((s) => s.id !== action.activeId);
    const nextActive = nextScripts[Math.max(0, idx - 1)].id;
    setCurrentAction({ scripts: nextScripts, activeId: nextActive });
  };

  const setActiveScript = (id) => {
    const action = getCurrentAction();
    if (!action) return;
    if (action.activeId !== id) setCurrentAction({ ...action, activeId: id });
  };

  const renameActiveScript = (name) => {
    const action = getCurrentAction();
    if (!action) return;
    const nextScripts = action.scripts.map((s) => s.id === action.activeId ? { ...s, name } : s);
    setCurrentAction({ ...action, scripts: nextScripts });
  };

  const updateActiveScriptCode = (code) => {
    const action = getCurrentAction();
    if (!action) return;
    const nextScripts = action.scripts.map((s) => s.id === action.activeId ? { ...s, code } : s);
    setCurrentAction({ ...action, scripts: nextScripts });
  };





  const formatDateTime = (ts) => {
    try {
      const d = new Date(ts || Date.now());
      return d.toLocaleString('es-ES', { year: '2-digit', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
    } catch (_) { return ''; }
  };

  const getMessageText = (item) => {
    const msg = (item && (item.message ?? item.text ?? item.desc)) ?? '';
    if (typeof msg === 'string') return msg;
    try { return JSON.stringify(msg); } catch { return String(msg); }
  };








  const filteredActions = (actions || []).filter((a) => {
    const text = typeof a === 'string' ? a : JSON.stringify(a);
    return !searchActions ? true : text.toLowerCase().includes(searchActions.toLowerCase());
  });


  return (
    <div className={styles.tabs}>

      <div className={styles.filterInputWrap}>
        <SearchIconWithIcon placeholder={"Buscar actions"} searchTerm={searchActions} setSearchTerm={setSearchActions} />
      </div>
      <div className={styles.actionsToolbar}>
        <button className={styles.tabBtn} onClick={createNewActionItem}>
          <IconMore />
        </button>
        <button className={styles.tabBtn} onClick={sendCurrentAction} disabled={!wsConnected || !openActionKey}>OK</button>
      </div>
      <div className={styles.actionsList}>
        {filteredActions && filteredActions.length > 0 ? filteredActions.map((item) => {
          const key = typeof item === 'string' ? item : (item && (item.action || item.name || item.type)) || JSON.stringify(item);
          const ts = (item && (item.timestamp || item.time)) || Date.now();
          const msg = getMessageText(item);
          return (
            <div
              key={key}
              className={`${styles.actionCard} ${openActionKey === key ? styles.active : ''}`}
              onClick={() => setOpenActionKey(key)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') setOpenActionKey(key); }}
              title="Abrir action"
            >
              <div className={styles.cardHeader}>
                <span className={styles.actionLabel}>{key}</span>
                <span className={styles.timestamp}>{formatDateTime(ts)}</span>
              </div>
              {msg ? <div className={styles.cardMessage}>{msg}</div> : null}
              <div className={styles.cardFooter}>
                <button
                  className={styles.playButton}
                  onClick={(e) => { e.stopPropagation(); handleAction(item); }}
                  title="Play"
                >
                  ▶
                </button>
                <button
                  className={styles.playButton}
                  onClick={(e) => { e.stopPropagation(); deleteActionItem(item); }}
                  title="Eliminar"
                >
                  🗑
                </button>
              </div>
            </div>
          );
        }) : (
          <div className={styles.variablesEmpty}>
            <div style={{ fontWeight: 600 }}>No hay actions</div>
            <div>No hay acciones disponibles. Añade una o cambia el filtro.</div>
          </div>
        )}
      </div>
      {openActionKey && getCurrentAction() && (
        <div className={styles.actionsPanel}>
          <div className={styles.tabsBar}>
            {getCurrentAction().scripts.map((tab) => (
              <div
                key={tab.id}
                className={`${styles.tab} ${getCurrentAction().activeId === tab.id ? styles.tabActive : ''}`}
                onClick={() => setActiveScript(tab.id)}
              >
                {editingScriptNameId === tab.id ? (
                  <input
                    className={styles.tabNameInput}
                    value={tab.name}
                    onChange={(e) => renameActiveScript(e.target.value)}
                    onBlur={() => setEditingScriptNameId(null)}
                    autoFocus
                  />
                ) : (
                  <span onDoubleClick={() => setEditingScriptNameId(tab.id)}>{tab.name}</span>
                )}
              </div>
            ))}
            <div className={styles.tabSpacer} />
            <button className={styles.tabBtn} onClick={addScriptTab}>Nuevo</button>
            <button className={styles.tabBtn} onClick={duplicateScriptTab}>Duplicar</button>
            <button className={styles.tabBtn} onClick={deleteScriptTab}>Borrar</button>
          </div>
          <div className={styles.editorWrap}>
            <CodeEditor
              language="javascript"
              value={(getCurrentAction().scripts.find(s => s.id === getCurrentAction().activeId) || {}).code || ''}
              onChange={updateActiveScriptCode}
              height="320px"
              placeholder={'// Escribe tu lógica para ' + openActionKey}
            />
          </div>
        </div>
      )}
    </div>
  )
}


const Ui = ({ view }) => {
  if (!view.ui) return null;

  const {
    uis,
    handleSendUI,
  } = useWrapperChat();

  const dispatch = useDispatch();


  const [uiTabs, setUiTabs] = useState({}); // { [uiId]: 'code' | 'json' | 'preview' }
  const [editorHeights, setEditorHeights] = useState({}); // { `${uiId}:html` | `${uiId}:json`: number }

  const setTab = (id, tab) => {
    setUiTabs((prev) => ({ ...prev, [id]: tab }));
  };

  const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parseJsonSafe = (text) => {
    if (!text || typeof text !== 'string') return {};
    try { return JSON.parse(text); } catch { return {}; }
  };
  const applyTemplate = (html, varsObj) => {
    let out = (html || '').toString();
    const vars = varsObj && typeof varsObj === 'object' ? varsObj : {};
    for (const key of Object.keys(vars)) {
      const pattern = new RegExp(`\\[${escapeRegExp(key)}\\]`, 'g');
      out = out.replace(pattern, `${vars[key] ?? ''}`);
    }
    return out;
  };

  const detectPlaceholders = (html) => {
    const set = new Set();
    const re = /\[([a-zA-Z0-9_\-\.]+)\]/g;
    let m;
    while ((m = re.exec((html || '').toString())) !== null) {
      if (m[1]) set.add(m[1]);
    }
    return Array.from(set);
  };

  const levenshtein = (a, b) => {
    const s = (a || '').toString();
    const t = (b || '').toString();
    const m = s.length, n = t.length;
    if (m === 0) return n; if (n === 0) return m;
    const dp = new Array(n + 1);
    for (let j = 0; j <= n; j++) dp[j] = j;
    for (let i = 1; i <= m; i++) {
      let prev = i - 1; // dp[i-1][j-1]
      dp[0] = i;
      for (let j = 1; j <= n; j++) {
        const tmp = dp[j];
        const cost = s[i - 1] === t[j - 1] ? 0 : 1;
        dp[j] = Math.min(
          dp[j] + 1,      // deletion
          dp[j - 1] + 1,  // insertion
          prev + cost     // substitution
        );
        prev = tmp;
      }
    }
    return dp[n];
  };

  const addUI = () => {
    const newItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: 'Nueva UI',
      label: 'nuevaUi',
      html: '<div>Contenido</div>',
      variablesJson: '{\n  "titulo": "Hola",\n  "nombre": "Mundo"\n}'
    };
    const next = Array.isArray(uis) ? [...uis, newItem] : [newItem];
    dispatch(setUis(next));
  };

  const removeUI = (id) => {
    const next = Array.isArray(uis) ? uis.filter((u) => u.id !== id) : [];
    dispatch(setUis(next));
  };

  const updateUIField = (id, field, value) => {
    if (!Array.isArray(uis)) return;
    const next = uis.map((u) => {
      if (u.id !== id) return u;
      if (field === 'title') {
        const label = toCamelCase(value);
        return { ...u, title: value, label };
      }
      if (field === 'html') {
        // Rebuild variables JSON from placeholders, transfer values from similar old keys once, remove stale keys
        const currentVarsText = typeof u.variablesJson === 'string' ? u.variablesJson : (u.variables ? JSON.stringify(u.variables, null, 2) : '{}');
        const oldVars = parseJsonSafe(currentVarsText);
        const placeholders = detectPlaceholders(value);
        const oldKeys = Object.keys(oldVars || {});
        const newVars = {};
        const consumedOld = new Set();
        const similarityThreshold = 2;
        for (const name of placeholders) {
          if (Object.prototype.hasOwnProperty.call(oldVars, name)) {
            newVars[name] = oldVars[name];
            consumedOld.add(name);
            continue;
          }
          // try to find a similar old key to transfer value
          let bestKey = null; let bestDist = Infinity;
          for (const k of oldKeys) {
            if (consumedOld.has(k)) continue;
            if (placeholders.includes(k)) continue; // already current key
            const d = levenshtein(k, name);
            if (d < bestDist) { bestDist = d; bestKey = k; }
          }
          if (bestKey !== null && bestDist <= similarityThreshold) {
            newVars[name] = oldVars[bestKey];
            consumedOld.add(bestKey);
          } else {
            newVars[name] = 'undefined';
          }
        }
        const nextVarsText = JSON.stringify(newVars, null, 2);
        return { ...u, html: value, variablesJson: nextVarsText };
      }
      return { ...u, [field]: value };
    });
    dispatch(setUis(next));
  };

  // Auto-height helpers for Monaco editors (per uiId and editor type)
  const getHeightKey = (id, type) => `${id}:${type}`;
  const onMountAutoHeight = useCallback((id, type) => {
    const key = getHeightKey(id, type);
    return (editor /* , monaco */) => {
      try {
        editor.updateOptions({
          automaticLayout: true,
          scrollBeyondLastLine: false,
          scrollbar: { vertical: 'hidden', horizontal: 'auto' },
          overviewRulerLanes: 0,
          wordWrap: 'on',
        });
      } catch (_) { }
      const applyHeight = (h) => {
        const minH = 120;
        const maxH = 800;
        const clamped = Math.max(minH, Math.min(maxH, Math.floor(h || 0)));
        setEditorHeights((prev) => {
          if (prev[key] === clamped) return prev;
          return { ...prev, [key]: clamped };
        });
      };
      try {
        editor.onDidContentSizeChange((e) => {
          applyHeight(e && typeof e.contentHeight === 'number' ? e.contentHeight : 0);
        });
      } catch (_) { }
      // Initial measure (fallback to current value lines if event hasn't fired yet)
      try {
        const model = editor.getModel && editor.getModel();
        const lines = (model && model.getLineCount && model.getLineCount()) || 1;
        const approxLineHeight = 18; // approximate for fontSize 12
        applyHeight(lines * approxLineHeight + 16);
      } catch (_) { }
    };
  }, []);

  return (
    <div className={styles.ui}>
      <div className={styles.uiContainer}>
        <div className={styles.uiContainerHeader}>
          <span style={{ fontWeight: 600 }}>Editor de UI</span>
          <button onClick={addUI}>
            <IconMore />
          </button>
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
                <button onClick={() => removeUI(u.id)} title="Eliminar">
                  <IconDelete />
                  </button>
                {(() => {
                  const varsObj = parseJsonSafe(u.variablesJson);
                  const compiled = applyTemplate(u.html, varsObj);
                  return (
                    <button onClick={() => handleSendUI({ ...u, html: compiled })} title="Enviar UI">Enviar</button>
                  );
                })()}
              </div>
              <div className={styles.codeTabs}>
                <div className={styles.codeTabButtons}>
                  <button
                    className={`${styles.codeTabButton} ${(uiTabs[u.id] || 'code') === 'code' ? styles.codeTabButtonActive : ''}`}
                    onClick={() => setTab(u.id, 'code')}
                  >Código</button>
                  <button
                    className={`${styles.codeTabButton} ${(uiTabs[u.id] || 'code') === 'json' ? styles.codeTabButtonActive : ''}`}
                    onClick={() => setTab(u.id, 'json')}
                  >Variables (.json)</button>
                  <button
                    className={`${styles.codeTabButton} ${(uiTabs[u.id] || 'code') === 'preview' ? styles.codeTabButtonActive : ''}`}
                    onClick={() => setTab(u.id, 'preview')}
                  >Preview</button>
                </div>
                {(() => {
                  const active = uiTabs[u.id] || 'code';
                  const varsText = typeof u.variablesJson === 'string' ? u.variablesJson : JSON.stringify(u.variables || {}, null, 2);
                  const varsObj = parseJsonSafe(varsText);
                  const compiledHtml = applyTemplate(u.html, varsObj);
                  const placeholders = detectPlaceholders(u.html);
                  const onInsertVar = (name) => {
                    updateUIField(u.id, 'html', `${u.html || ''}[${name}]`);
                  };
                  if (active === 'json') {
                    return (
                      <div className={styles.editorWrap}>
                        <Editor
                          height={editorHeights[`${u.id}:json`] || 280}
                          defaultLanguage="json"
                          language="json"
                          theme="vs-light"
                          value={varsText}
                          onChange={(val) => updateUIField(u.id, 'variablesJson', val ?? '')}
                          onMount={onMountAutoHeight(u.id, 'json')}
                          options={{ minimap: { enabled: false }, fontSize: 12, wordWrap: 'on' }}
                        />
                      </div>
                    );
                  }
                  if (active === 'preview') {
                    return (
                      <div className={styles.previewWrap}>
                        {placeholders && placeholders.length > 0 && (
                          <div className={styles.varsChips}>
                            {placeholders.map((name) => (
                              <button key={name} className={styles.varChip} onClick={() => onInsertVar(name)} title="Insertar en código">
                                [{name}]
                              </button>
                            ))}
                          </div>
                        )}
                        <div dangerouslySetInnerHTML={{ __html: compiledHtml }} />
                        <div className={styles.uiDescription}>Placeholders soportados: [clave]. Variables desde JSON.</div>
                      </div>
                    );
                  }
                  return (
                    <div className={styles.editorWrap}>
                      {placeholders && placeholders.length > 0 && (
                        <div className={styles.varsChips}>
                          {placeholders.map((name) => (
                            <button key={name} className={styles.varChip} onClick={() => onInsertVar(name)} title="Insertar en código">
                              [{name}]
                            </button>
                          ))}
                        </div>
                      )}
                      <Editor
                        height={editorHeights[`${u.id}:html`] || 280}
                        defaultLanguage="html"
                        language="html"
                        theme="vs-light"
                        value={u.html || ''}
                        onChange={(val) => updateUIField(u.id, 'html', val ?? '')}
                        onMount={onMountAutoHeight(u.id, 'html')}
                        options={{ minimap: { enabled: false }, fontSize: 12, wordWrap: 'on' }}
                      />
                    </div>
                  );
                })()}
              </div>
              <div className={styles.uiDescription}>Escribe en el chat @[label] para enviar esta UI. Puedes usar placeholders como [titulo] o [nombre].</div>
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
          <summary><b>Sistema generativo de agentes</b></summary>
          <p>
            FacturaGPT incorpora un <b>motor generativo de agentes</b>. Cada agente nace de una <i>semilla</i> (JSON) que define
            contexto, objetivo, UI, acciones, estado y tests. El sistema interpreta la semilla, genera interfaz y scripts,
            ejecuta acciones, evalúa resultados y evoluciona la semilla en ciclos de mejora continua.
          </p>
          <ul className={styles.docsList}>
            <li>Interpreta el contexto (<code>kpi</code>) y los objetivos (<code>seed</code>).</li>
            <li>Diseña la interfaz (<code>ui</code>) y planifica acciones (<code>action</code>).</li>
            <li>Evalúa progreso y resultados (<code>status</code>) y aplica pruebas (<code>test</code>).</li>
            <li>Combina resultados, crea variantes y selecciona las mejores para evolucionar.</li>
          </ul>
        </details>

        <details>
          <summary><b>Semilla JSON — estructura base</b></summary>
          <p>Ejemplo de semilla para un agente:</p>
          <pre><code>{`{
  "kpi": "Analizar datos de comportamiento de usuario para optimizar conversiones",
  "seed": {
    "description": "Script de análisis de comportamiento que identifica patrones y genera reportes automáticos",
    "objective": "Crear un modelo que mejore la conversión un 10% mediante recomendaciones automáticas"
  },
  "ui": {
    "layout": "dashboard",
    "elements": [
      { "type": "chart", "source": "userActivity", "style": "bar" },
      { "type": "card", "content": "recommendations", "interactive": true }
    ]
  },
  "action": {
    "scripts": [
      { "name": "analyzeBehavior", "input": "logs", "output": "insights" },
      { "name": "generateRecommendations", "input": "insights", "output": "suggestions" }
    ]
  },
  "status": {
    "goal": "Alcanzar una tasa de conversión del 10% superior al baseline",
    "metrics": ["conversionRate", "userRetention", "clickThroughRate"],
    "phase": "testing"
  },
  "test": {
    "questions": [
      "¿El sistema identifica correctamente los patrones de abandono?",
      "¿Las recomendaciones mejoran métricas reales?",
      "¿El UI responde correctamente a las acciones del usuario?"
    ],
    "validation": "manual y automática"
  }
}`}</code></pre>
        </details>

        <details>
          <summary><b>Ciclo de vida del agente</b></summary>
          <ol className={styles.docsList} style={{ paddingLeft: 16 }}>
            <li><b>Generación</b>: a partir de la semilla se crean UI, scripts y estado inicial.</li>
            <li><b>Ejecución</b>: el agente corre sus acciones y produce resultados medibles.</li>
            <li><b>Evaluación</b>: se comparan métricas con objetivos y tests.</li>
            <li><b>Mutación</b>: se generan variantes cambiando orden, parámetros y relaciones.</li>
            <li><b>Selección</b>: se escogen las variantes con mejores métricas.</li>
            <li><b>Retroalimentación</b>: el conocimiento se guarda para futuras generaciones.</li>
          </ol>
        </details>

        <details>
          <summary><b>Módulos internos</b></summary>
          <ul className={styles.docsList}>
            <li><code>parser()</code>: interpreta la semilla y construye objetivos.</li>
            <li><code>generator()</code>: produce código/UI a partir de la estructura.</li>
            <li><code>executor()</code>: ejecuta acciones y mide resultados.</li>
            <li><code>evaluator()</code>: evalúa contra <code>status</code> y <code>test</code>.</li>
            <li><code>mutator()</code>: crea nuevas semillas modificadas.</li>
            <li><code>selector()</code>: elige las mejores variantes por métricas.</li>
            <li><code>memory()</code>: persiste estados, métricas y configuraciones.</li>
          </ul>
        </details>

        <details>
          <summary><b>Bucle de mejora (pseudocódigo)</b></summary>
          <pre><code>{`while (true) {
  const seed = getCurrentSeed();
  const agent = generateAgent(seed);
  const result = execute(agent);
  const score = evaluate(result, seed.status);
  if (score >= threshold) saveSuccessfulAgent(agent);
  const newSeed = mutate(seed, result, score);
  updateMemory(newSeed);
}`}</code></pre>
          <p>Este ciclo produce una evolución adaptativa y continua del agente.</p>
        </details>

        <details>
          <summary><b>Extensiones recomendadas</b></summary>
          <ul className={styles.docsList}>
            <li><b>memory-context</b>: guarda contexto de interacciones previas.</li>
            <li><b>semantic-linking</b>: conecta agentes para colaboración.</li>
            <li><b>ui-feedback-loop</b>: ajusta UI con datos de uso reales.</li>
            <li><b>self-test builder</b>: genera tests automáticamente desde objetivos.</li>
            <li><b>auto-corrector</b>: revisa y corrige errores de código.</li>
            <li><b>graph-analyzer</b>: mapea relaciones entre semillas, resultados y objetivos.</li>
          </ul>
        </details>

        <details>
          <summary><b>Ejemplo de evolución</b></summary>
          <div>
            <p><b>Semilla 1</b></p>
            <ul className={styles.docsList}>
              <li>Objetivo: Analizar tráfico.</li>
              <li>UI: Tabla y gráfico.</li>
              <li>Script: <code>fetchLogs()</code> + <code>analyzeTraffic()</code>.</li>
            </ul>
            <p><b>Semilla 2 (derivada)</b></p>
            <ul className={styles.docsList}>
              <li>Agrega <code>predictTrends()</code> basado en resultados previos.</li>
              <li>Cambia el layout del UI a <i>dashboard</i>.</li>
              <li>Mejora tests con verificación de tendencias futuras.</li>
            </ul>
            <p><b>Resultado</b>: el sistema aprende combinaciones efectivas de UI + Action + Status.</p>
          </div>
        </details>

        <details>
          <summary><b>Conclusión</b></summary>
          <p>
            Esta herramienta <b>diseña, prueba y evoluciona</b> agentes accionables guiados por objetivos de negocio,
            integrándose con datos y APIs mediante MCP. Para un funcionamiento óptimo:
          </p>
          <ul className={styles.docsList}>
            <li>Define una <b>semilla JSON</b> de calidad.</li>
            <li>Permite que el sistema <b>interprete, ejecute y evalúe</b> automáticamente.</li>
            <li>Activa el <b>bucle adaptativo</b> de mejora basado en métricas.</li>
            <li>Usa <b>memoria</b> para aprender de éxitos y fracasos.</li>
          </ul>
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




const Connection = ({ }) => {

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
        <button onClick={() => removeLogin()}>
          <IconDelete />
        </button>
        <button onClick={() => setShowMore((prev) => !prev)}>
          {showMore ? 'Ver menos' : <IconMore />}
          
        </button>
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

const Messages = ({ view }) => {

  if (view.ui) return null;

  const {
    setView,
    message,
    // setMessage,
    messages,
    typingUsers,
    handleSendTextMessage,
    handleSendRealMessage,
    emitTyping,
    handleClearChat,
    handleDelete,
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

  // console.log('list', list)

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

  const listRef = useRef(null);
  const bottomRef = useRef(null);

  const scrollToBottom = useCallback((smooth = false) => {
    try {
      if (bottomRef.current) {
        bottomRef.current.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'end', inline: 'nearest' });
        return;
      }
      const el = listRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    } catch (_) { }
  }, []);

  useEffect(() => {
    scrollToBottom(false);
  }, []);

  useEffect(() => {
    // Wait for DOM to paint new messages before scrolling
    requestAnimationFrame(() => scrollToBottom(true));
  }, [messages, scrollToBottom]);

  return (
    <div className={styles.chats}>
      <div
        ref={listRef}
        className={styles.chatsContainer}
      >
        {sections.map((section, si) => (
          <div key={`day-${si}`}>
            <div className={styles.daySeparator}>
              <span className={styles.dayLabel}>{section.day}</span>
              </div>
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
        <div ref={bottomRef} />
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
              // dispatch(setView(next));
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSendTextMessage();
              setTimeout(() => scrollToBottom(true), 0);
            }
          }}
        />
        <div className={styles.buttons}>
          <span className={styles.counter}>
            {message?.length}
          </span>
          <button onClick={() => { handleSendTextMessage(); setTimeout(() => scrollToBottom(true), 0); }}>
            SendTextMessage
          </button>
          <button onClick={() => { handleClearChat && handleClearChat(); setTimeout(() => scrollToBottom(true), 50); }}>
            Vaciar chat
          </button>
          <button onClick={() => { handleDelete && handleDelete(); }}>
            Borrar chat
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






