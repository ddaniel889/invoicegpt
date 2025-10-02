import React, { useState } from 'react';
import styles from './ChatViewInterface.module.css';
import { useSelector } from 'react-redux';

import Footer from './Footer';
import WrapperChatView, { useWrapperChat } from './WrapperChatView';
import QRCodeGenerator from '../../components/QRCodeGenerator/QRCodeGenerator.jsx';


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
    setView,
    view,
    logs,
    wsConnected,
    wsError,
    auth,
    handleClean,
    handleClone,
    handleDownload,
    handleDelete,
  } = useWrapperChat();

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
      {!auth?.authorized && (
        <div className={styles.unauthorizedBox}>
          <div className={styles.unauthorizedTitle}>No tienes permisos</div>
          <div className={styles.unauthorizedDesc}>Tu sesión no está autorizada para ver este chat. {auth?.reason ? `(${auth.reason})` : ''}</div>
        </div>
      )}

<div className={styles.tabs}>
        <label>
          Pro
        </label>
        <button onClick={() => handleClean()}>
          Clean
        </button>
        <button onClick={() => handleClone()}>
          Clonar
        </button>
        <button onClick={() => handleDownload()}>
          Descargar
        </button>
        <button onClick={() => handleDelete()}>
          Borrar
        </button>
        
        ---

  
        <button
          onClick={() => setView({ ...view, actions: !view.actions })}
          className={view.actions ? styles.active : ''}
        >
          Actions
        </button>
        <button
          onClick={() => setView({ ...view, status: !view.status })}
          className={view.status ? styles.active : ''}
        >
          Status
        </button>
        <button
          onClick={() => setView({ ...view, ui: !view.ui })}
          className={view.ui ? styles.active : ''}
        >
          UI
        </button>
      
      --
      --
        <button
          className={view.progressUI ? styles.active : ''}
        >
          Historial 
        </button>
        <button
          onClick={() => setView({ ...view, progressDebug: !view.progressDebug })}
          className={view.progressDebug ? styles.active : ''}
        >
          Debug 
        </button>
        <button
          onClick={() => setView({ ...view, progressPerformance: !view.progressPerformance })}
          className={view.progressPerformance ? styles.active : ''}
        >
          Performance
        </button>

        --

        <button onClick={() => {
          // try {
          //   const chat = (view && view.chatId) ? view.chatId : null;
          //   const url = chat ? `/admin/ide-connection/${chat}` : window.location.pathname.replace('/admin/ide', '/admin/ide-connection');
          //   window.location.href = url;
          // } catch (_) {
          //   window.location.href = '/admin/ide-connection';
          // }

          // setView({ ...view, qr: !view.qr });
          handleView('qr');
        }}>
          QR
        </button>
        <button onClick={() => {
          // setView({ ...view, connection: !view.connection });
          handleView('connection');
        }}>
          Connection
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

      {view.logs && (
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
                Se ha conectado con exito
              </div>
            ) : (
              <div>
                icono false
                No se ha conectado con exito
                icono refresh
              </div>
            )}
            <div>
              Mensajes en el chat
              <span>{logs.messages || 0}</span>
            </div>
            <div>
              Respuestas programadas:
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
            <div>
              Documentacion:
              <span>{logs.documentation || 0}</span>
            </div>
          </div>
        </div>
      )}


      <Messages view={view} />
      <Connection view={view} />
      <Status view={view} />
      <Docs view={view} />
      <Ui view={view} />
      <Actions view={view} />
      <Qr view={view} />


      <Progress view={view} />

      <Footer />
    </>
  );
};


const Actions = ({ view }) => {
  if (!view.actions) return null;

  const [actions, setActions] = useState([{
    action: 'action 1',
    message: 'Action 1',
    timestamp: new Date().toISOString(),
  }, {
    action: 'action 2',
    message: 'Action 2',
    timestamp: new Date().toISOString(),
  }, {
    action: 'action 3',
    message: 'Action 3',
    timestamp: new Date().toISOString(),
  }]);
  return (
    <div className={styles.tabs}>
      <label>
        Plugin - Actions
      </label>
      {actions.map((item) => (
        <button key={item}>
          action ${JSON.stringify(item)}
        </button>
      ))}
    </div>
  )
}

const Ui = ({ view }) => {
  if (!view.ui) return null;

  const {
    setUis,
    uis,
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
    <div className={styles.tabs}>
      <label>
        Plugin - UI
      </label>
      <div style={{ width: '100%', background: '#fff', border: '1px solid #eee', borderRadius: 8, padding: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontWeight: 600 }}>Editor de UI</span>
          <button onClick={addUI}>Añadir UI</button>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {(uis || []).map((u) => (
            <li key={u.id} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 8, background: '#fff' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <input
                  type="text"
                  value={u.title}
                  onChange={(e) => updateUIField(u.id, 'title', e.target.value)}
                  placeholder="Título"
                  style={{ flex: 1 }}
                />
                <span style={{ fontSize: 12, color: '#666' }}>{u.label}</span>
                <button onClick={() => removeUI(u.id)} title="Eliminar">Eliminar</button>
                <button onClick={() => handleSendUI(u)} title="Enviar UI">Enviar</button>
              </div>
              <textarea
                value={u.html}
                onChange={(e) => updateUIField(u.id, 'html', e.target.value)}
                placeholder="HTML del componente"
                rows={3}
                style={{ width: '100%', resize: 'vertical', fontFamily: 'monospace', fontSize: 12 }}
              />
              <div style={{ marginTop: 6, fontSize: 12, color: '#666' }}>Escribe en el chat @[label] para enviar esta UI.</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}


const Docs = ({ view }) => {
  if (!view.docs) return null;

  return (
    <section className={styles.docs}>
      <div className={styles.docsHeader}>
        <h3 className={styles.docsTitle}>Docs</h3>
        <div className={styles.docsBadges}>
          <span className={styles.badge}>MCP</span>
          <span className={styles.badge}>Actions</span>
          <span className={styles.badge}>Flow</span>
          <span className={styles.badge}>Data</span>
        </div>
      </div>
      <div className={styles.docsBody}>
        <p>
          Integra el Protocolo de Contexto del Modelo (MCP) con Actions para construir, probar y publicar capacidades desde el propio chat. Minimalista, rápido y extensible.
        </p>
        <label>Ventajas</label>
        <ul className={styles.docsList}>
          <li>Construcción de Actions guiada por chat (esquemas, ejemplos, validación)</li>
          <li>Iteración veloz: probar/responder sin salir del hilo</li>
          <li>Automatización: scaffolding, validación y tests con un clic</li>
          <li>Escala horizontal con colas/polling; colaboración en tiempo real</li>
          <li>Publicación como plugins reutilizables por equipos/clients</li>
          <li>Observabilidad: logs, métricas y trazas por Action</li>
          <li>Seguridad: OAuth, scopes mínimos y secretos aislados</li>
          <li>Datos: conectar fuentes relacionales y vectoriales</li>
        </ul>

        <label>Flujo mínimo</label>
        <ol className={styles.docsList} style={{ paddingLeft: 16 }}>
          <li>Define el objetivo en el chat (qué resuelve tu Action)</li>
          <li>Genera el esquema (inputs/outputs) y ejemplos</li>
          <li>Conecta proveedor/endpoint y credenciales</li>
          <li>Prueba en el hilo; ajusta errores y contratos</li>
          <li>Activa automatizaciones (tests, validación, publish)</li>
          <li>Empaqueta y publica como plugin</li>
        </ol>

        <label>Automatizaciones</label>
        <ul className={styles.docsList}>
          <li>Scaffolding de código y handlers</li>
          <li>Validación de esquemas y tipos</li>
          <li>Polling/Webhooks y reintentos idempotentes</li>
          <li>Versionado, changelog y promoción a entornos</li>
          <li>Checks de seguridad (tokens, scopes, PII)</li>
        </ul>

        <label>Plugins del chat</label>
        <ol className={styles.docsList} style={{ paddingLeft: 16 }}>
          <li>Genera el manifiesto del plugin desde el chat</li>
          <li>Adjunta Actions seleccionadas con permisos mínimos</li>
          <li>Publica y comparte el enlace de instalación</li>
        </ol>

        <label>Buenas prácticas</label>
        <ul className={styles.docsList}>
          <li>Diseña inputs claros y con validaciones estrictas</li>
          <li>Haz idempotente cada Action y maneja timeouts</li>
          <li>Registra métricas por intento y por usuario</li>
          <li>Evita filtrar secretos en logs/respuestas</li>
        </ul>

        <div>
          <a className={styles.docsLink} href="https://modelcontextprotocol.io" target="_blank" rel="noreferrer">MCP — Sitio oficial</a>
          {' · '}
          <a className={styles.docsLink} href="https://platform.openai.com/docs/actions/getting-started" target="_blank" rel="noreferrer">OpenAI Actions — Inicio</a>
          {' · '}
          <a className={styles.docsLink} href="https://chat.openai.com/aip/[id]/oauth/callback" target="_blank" rel="noreferrer">OAuth callback</a>
        </div>
      </div>
    </section>
  )
}

const Connection = ({ view }) => {
  if (!view.connection) return null;


  const {
    ws,
    wsConnected,
    wsError,
    connections,
    typingUsers,
    removeLogin,
  } = useWrapperChat();

  return (
    <div>
      <label>
        Connection
      </label>
      <div className={styles.tabs}>
        <button onClick={() => removeLogin()}>Quitar login</button>
      </div>
      {JSON.stringify(typingUsers)}
      <ul>
        {connections.map((c) => (
          <li key={c.connectionId}>
            {c.userName || c.userId || 'Anon'} - {c.agentName}{c.agentIndex ? ` x[${c.agentIndex}]` : ''}
            {' '}| status: {c.status}
            {' '}| {(c.typing || (typingUsers || []).includes(c.userName || '')) ? 'typing' : 'idle'}
            {' '}| {c.visible ? 'visible' : 'hidden'}
            {' '}| conectado: {Math.max(0, Math.floor((Date.now() - (c.connectedAt || Date.now())) / 1000))}s
          </li>
        ))}
      </ul>
    </div>
  )
}

const Messages = ({ view }) => {
  const {
    message,
    setMessage,
    messages,
    typingUsers,
    handleSendTextMessage,
    handleSendRealMessage,
    emitTyping,
  } = useWrapperChat();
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

  if (!view.messages) return null;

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
            setMessage(e.target.value);
            if (e.target.value && e.target.value.trim().length > 0) {
              emitTyping();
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

const Status = ({ view }) => {
  if (!view.status) return null;
  // if (!view.states) return null;

  const {
    handleSendTextMessage,
  } = useWrapperChat();



  const [status, setStatus] = useState([{
    status: 'connected',
    message: 'Connected to the websocket',
    timestamp: new Date().toISOString(),
  }, {
    status: 'disconnected',
    message: 'Disconnected from the websocket',
    timestamp: new Date().toISOString(),
  }, {
    status: 'error',
    message: 'Error connecting to the websocket',
    timestamp: new Date().toISOString(),
  }, {
    status: 'typing',
    message: 'Typing',
    timestamp: new Date().toISOString(),
  }, {
    status: 'stopped typing',
    message: 'Stopped typing',
    timestamp: new Date().toISOString(),
  }, {
    status: 'bot_update',
    message: 'Bot update',
    timestamp: new Date().toISOString(),
  }, {
    status: 'join',
    message: 'Join',
    timestamp: new Date().toISOString(),
  }, {
    status: 'leave',
    message: 'Leave',
    timestamp: new Date().toISOString(),
  }, {
    status: 'send text message',
    message: 'Send text message',
    timestamp: new Date().toISOString(),
  }, {
    status: 'send real message',
    message: 'Send real message',
    timestamp: new Date().toISOString(),
  }]);



  const [states, setStates] = useState([{
    variable: 'variable 1',
    value: 'value 1',
  }, {
    variable: 'variable 2',
    value: 'value 2',
  }]);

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
    <div className={styles.tabs}>
      <label>
        Plugin - States
      </label>
      {states.map((item) => (
        <button key={item}>
          state ${JSON.stringify(item)}
        </button>
      ))}
    </div>
    </>
  )


 


}

const Qr = ({ view }) => {
  if (!view.qr) return null;

  const { chatId } = useWrapperChat();
  const url = chatId ? `https://facturagpt.com/admin/ide/connect/${encodeURIComponent(chatId)}` : null;

  return (
    <div className={styles.qr}>
      {url ? (
        <QRCodeGenerator url={url} littleSize={true} />
      ) : (
        <p>QR</p>
      )}
    </div>
  )
}


const Progress = ({ view }) => {

  if (view.progressUI) {
    return (
      <div className={styles.progressUI}>
        <p>
          Indica el progreso del chat
        </p>
        <label>
          progreso:
        </label>
        <ul className={styles.progressList}>
          <li>
            1
          </li>
          <li>
            2
          </li>
          <li>
            3
          </li>
          <li>
            4
          </li>
          <li>
            5
          </li>
        </ul>
        <div className={styles.progressVotes}>
          <span>
            3/5
          </span>
          <div>
            sobre
            <b>
              6
            </b>
            votos
          </div>
        </div>
      </div>
    )
  } else if (view.progressDebug) {
    return (
      <div className={styles.debugUI}>
        <p>
          Debuga todo el codigo para crear un contexto perfecto
          del chat que se mantienee
        </p>
        <ul>
          <li>
            <label>
              13 de novuembre
            </label>
            <div>
              <p>
                Este debugging es espeical como el del chat
              </p>
              <ul>
                <li>
                  hace graff
                  lee archivos
                </li>
              </ul>
              {['make graph', 'read files'].map(item => (
                <small>
                  {item} - mentiene codigo
                </small>
              ))}
            </div>
          </li>
        </ul>
      </div>
    )
  } else if (view.progressPerformance) {
    return (
      <div className={styles.performanceUI}>
        <span>
          Indica el rendimiento del chat
        </span>
        <ul className={styles.performanceList}>
          <li>
            <label>
              ping:
            </label>
            <span>
              100ms
            </span>
          </li>
          <li>
            <label>
              paquete enviado:
            </label>
            <span>
              100ms
            </span>
          </li>
          <li>
            <label>
              paquete recibido:
            </label>
            <span>
              123s
            </span>
          </li>
          <li>
            <label>
              latencia del servidor:
            </label>
            <span>
              123s
            </span>
          </li>
        </ul>
      </div>
    )
  } else {
    return (
      <div>
        hello world
      </div>
    )
  }

}






