import React, { createContext, useContext } from 'react';
import { useSelector } from 'react-redux';
import { useState, useRef, useEffect } from 'react';    
import { useNavigate, useParams } from 'react-router-dom';
import styles from './ChatViewInterface.module.css';

export const WrapperChatContext = createContext(null);

export const useWrapperChat = () => useContext(WrapperChatContext);

const WrapperChatView = ({ children, ...props }) => {

    const { user } = useSelector((state) => state.user);
    const { workspaceSelected } = useSelector((state) => state.workspace);
    const navigate = useNavigate();
    const { pluginId, chat } = useParams();

    const [chatId, setChatId] = useState(null);
    const clientIdRef = useRef(null);
    if (!clientIdRef.current) {
      try {
        const key = `fgpt_client_id_${chatId}`;
        let cid = sessionStorage.getItem(key);
        if (!cid) {
          // Prefer crypto.randomUUID when available
          const gen = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
          cid = gen;
          sessionStorage.setItem(key, cid);
        }
        clientIdRef.current = cid;
      } catch (e) {
        clientIdRef.current = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      }
    }
    const clientUser = { 
      id: user?.id, 
      name: user?.nombre, 
      email: '',
      agent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
      clientId: clientIdRef.current,
    };
    const workspaceId = (workspaceSelected && (workspaceSelected._id || workspaceSelected.id)) || user?.id || 'default';
  
    const [view, setView] = useState({
      logs: true,
      messages: true,
      connection: false,
      qr: false,
      ui: false,
      actions: false,
      docs: false,
      status: false,

      progressUI: false,
      progressDebug: false,
      progressPerformance: false,
    });
  
  
    const [logs, setLogs] = useState({
      messages: 0,
      responses: 0,
      errors: 0,
      uses: 0,
      downloads: 0,
      tests: 0,
      documentation: 0,
    })

  
  
  
    const [actions, setActions] = useState([{
      action: 'action 1',
      message: 'Action 1',
      timestamp: new Date().toISOString(),
    }, {
      action: 'action 2',
    }]);
  
    // UI templates registry (small HTML components to send via messages)
    const [uis, setUis] = useState([{
      id: `${Date.now()}-ui-1`,
      title: 'Tarjeta simple',
      label: 'tarjetaSimple',
      html: '<div style="padding:10px;border:1px solid #e5e7eb;border-radius:8px"><strong>Tarjeta</strong><div>Contenido de ejemplo</div></div>'
    }, {
      id: `${Date.now()}-ui-2`,
      title: 'Aviso destacado',
      label: 'avisoDestacado',
      html: '<div style="padding:10px;background:#fffbeb;border:1px solid #fcd34d;border-radius:8px">Aviso: texto importante</div>'
    }]);
  
    const [ws, setWs] = useState(null);
    const [wsConnected, setWsConnected] = useState(false);
    const [wsError, setWsError] = useState(null);
    const [auth, setAuth] = useState({ authorized: true, reason: null });
  
  
  
    const wsMessageIdsRef = useRef(new Set());
    const typingUsersMapRef = useRef(new Map());
    const [typingUsers, setTypingUsers] = useState([]);
    const isTypingRef = useRef(false);
    const typingTimeoutRef = useRef(null);
    const currentRoomIdRef = useRef(null);
    const isApplyingRemoteUpdateRef = useRef(false);
    const initializedRef = useRef(false);

    // Presence state for connections list
    const [connections, setConnections] = useState([]);
    const presenceMapRef = useRef(new Map());
  
    const MAX_CLIENT_SEEN = 2000;
  
    const rememberMessageId = (messageId) => {
      const set = wsMessageIdsRef.current;
      set.add(messageId);
      if (set.size > MAX_CLIENT_SEEN) {
        const trimmed = Array.from(set).slice(Math.floor(MAX_CLIENT_SEEN / 2));
        wsMessageIdsRef.current = new Set(trimmed);
      }
    };
  
    const emitBotUpdate = (payload) => {
      if (!ws || !wsConnected || !chatId) return;
      if (isApplyingRemoteUpdateRef.current) return;
      try {
        ws.send(JSON.stringify({ type: 'bot_update', roomId: chatId, payload, user: clientUser }));
      } catch (e) { }
    };
  
  
    const handleClean = () => {
      setLogs({
        messages: 0,
        responses: 0,
        errors: 0,
        uses: 0,
        downloads: 0,
        tests: 0,
        documentation: 0,
      });
      setActions([]);
      setStates([]);
      setMessages([]);
    }
  
    const handleClone = async () => {
      try {
        if (!workspaceId || !chatId) return;
        const res = await fetch(`/api/ide/${workspaceId}/chats/${chatId}/clone`, { method: 'POST', headers: { 'Content-Type': 'application/json' } });
        const data = await res.json();
        if (data && data.newId) {
          navigate(`/ide/${data.newId}`);
        }
      } catch (e) {}
    }
  
    const handleDownload = () => {
      setActions([...actions, ...actions]);
      setStates([...states, ...states]);
      setMessages([...messages, ...messages]);
    }
  
    const handleDelete = async () => {
      try {
        if (!workspaceId || !chatId) return;
        await fetch(`/api/ide/${workspaceId}/chats/${chatId}`, { method: 'DELETE' });
      } catch (e) {}
      setActions([]);
      setStates([]);
      setMessages([]);
      try {
        navigate('/ide');
      } catch (_) {}
    }
  
  
  
  
    const handleOpenUI = () => {
      alert(1);
    }




    
  // Sync chatId with route param; generate if missing
  useEffect(() => {
    const idFromRoute = pluginId || chat;
    if (!idFromRoute) {
      let newId = '';
      try { newId = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`; } catch { newId = `${Date.now()}-${Math.random().toString(36).slice(2)}`; }
      navigate(`/ide/${newId}`, { replace: true });
      return;
    }
    setChatId(idFromRoute);
  }, [pluginId]);

  const listChatsFromDB = async () => {
    try {
      if (!workspaceId) return [];
      const res = await fetch(`/api/ide/${workspaceId}/chats`);
      if (!res.ok) return [];
      const data = await res.json();
      setPluginChats(Array.isArray(data?.chats) ? data.chats : []);
      return data?.chats || [];
    } catch (e) { return []; }
  };

  const loadChatFromDB = async () => {
    try {
      if (!workspaceId || !chatId) return;
      const res = await fetch(`/api/ide/${workspaceId}/chats/${chatId}`);
      if (!res.ok) return;
      const data = await res.json();
      if (data?.messages) setMessages(data.messages);
      if (data?.logs) setLogs(data.logs);
    } catch (e) {}
  };

  const saveChatToDB = async (nextMessages, nextLogs) => {
    try {
      if (!workspaceId || !chatId) return;
      await fetch(`/api/ide/${workspaceId}/chats/${chatId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages, logs: nextLogs })
      });
    } catch (e) {}
  };

  const openChatIdFromList = (id) => {
    if (!id) return;
    navigate(`/ide/${id}`);
  };

  const cloneChatIdFromList = async (id) => {
    try {
      if (!workspaceId || !id) return;
      const res = await fetch(`/api/ide/${workspaceId}/chats/${id}/clone`, { method: 'POST', headers: { 'Content-Type': 'application/json' } });
      const data = await res.json();
      if (data?.newId) navigate(`/ide/${data.newId}`);
    } catch (e) {}
  };

  const deleteChatIdFromList = async (id) => {
    try {
      if (!workspaceId || !id) return;
      await fetch(`/api/ide/${workspaceId}/chats/${id}`, { method: 'DELETE' });
      await listChatsFromDB();
      if (id === chatId) navigate('/ide');
    } catch (e) {}
  };

  const [pluginChats, setPluginChats] = useState([]);

  /* */
  useEffect(() => {
    if (!chatId) return;
    if (initializedRef.current) return;
    initializedRef.current = true;
    console.log('useEffect-chatId', chatId)
    // const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
    // const socketUrl = `${protocol}://${window.location.host}/ws`;
    // const socket = new WebSocket(socketUrl);
    const socket = new WebSocket('ws://212.47.251.48:3004/ws');
    console.log('socket', socket)
    setWs(socket);


    socket.onmessage = (event) => {
      console.log('socket.onmessage', event)
      let data = null;
      try { data = JSON.parse(event.data); } catch (e) { return; }
      if (!data || !data.type) return;
      console.log('ee data', data)

      // auth/permission signals
      if (data.type === 'unauthorized' || data.type === 'forbidden' || data.code === 401 || data.code === 403) {
        setAuth({ authorized: false, reason: data.reason || 'unauthorized' });
        return;
      }

      if (data.type === 'typing' || data.type === 'stop_typing') {
        const userObj = data.user || data.payload?.user || {};
        const tUserId = data.userId || userObj.id || userObj.userId || userObj.clientId || data.clientId || data.connectionId;
        const tUserName = data.userName || userObj.name || userObj.userName || 'Usuario';
        const key = tUserId || tUserName || 'anon';
        const map = typingUsersMapRef.current;
        if (data.type === 'typing') {
          map.set(key, tUserName);
        } else {
          map.delete(key);
        }
        setTypingUsers(Array.from(map.values()));
        // Update connections immediately to reflect local typing overlay
        setConnections(prev => {
          const tMap = typingUsersMapRef.current;
          return Array.isArray(prev)
            ? prev.map(c => {
                const cKey = c.userId || c.userName || c.connectionId || 'anon';
                return { ...c, typing: !!(c.typing || tMap.has(cKey)) };
              })
            : prev;
        });
        return;
      }
      if (data.type === 'presence_snapshot' || data.type === 'presence_update') {
        const list = Array.isArray(data.connections) ? data.connections : [];
        const map = presenceMapRef.current;
        // merge snapshot/update into map by connectionId
        list.forEach(item => {
          if (!item || !item.connectionId) return;
          map.set(item.connectionId, item);
        });
        // build ordered list: active first, pending next, inactive last
        let all = Array.from(map.values());
        // overlay typing from local map
        const tMap = typingUsersMapRef.current;
        all = all.map(c => {
          const cKey = c.userId || c.userName || c.connectionId || 'anon';
          return { ...c, typing: !!(c.typing || tMap.has(cKey)) };
        });
        const statusRank = { active: 0, pending: 1, inactive: 2 };
        all.sort((a, b) => {
          const ra = statusRank[a.status] ?? 3;
          const rb = statusRank[b.status] ?? 3;
          if (ra !== rb) return ra - rb;
          // tie-break: typing first, visible first, recency
          if (!!b.typing - !!a.typing) return (b.typing ? 1 : 0) - (a.typing ? 1 : 0);
          if (!!b.visible - !!a.visible) return (b.visible ? 1 : 0) - (a.visible ? 1 : 0);
          return (b.lastSeenAt || 0) - (a.lastSeenAt || 0);
        });
        setConnections(all);
        return;
      }

      if (data.type === 'message') {
        const { messageId, payload } = data;
        if (messageId && wsMessageIdsRef.current.has(messageId)) return;
        if (messageId) rememberMessageId(messageId);
        if (!payload) return;
        const incomingTimestamp = payload?.timestamp;
        const enriched = {
          ...payload,
          messageId,
          userId: data.userId,
          userName: data.userName,
          serverTimestamp: data.serverTimestamp,
          status: 'delivered',
        };
        setMessages(prev => {
          // If we already have a local echo with same messageId, upgrade it
          const idx = messageId ? prev.findIndex(m => m.messageId === messageId) : -1;
          if (idx >= 0) {
            const copy = [...prev];
            copy[idx] = { ...copy[idx], ...enriched, status: 'delivered' };
            try { saveChatToDB(copy, logs); } catch(_) {}
            return copy;
          }
          // Avoid duplicates by timestamp heuristic
          if (incomingTimestamp && prev.some(m => m.timestamp === incomingTimestamp && m.text === payload?.text)) {
            return prev;
          }
          const next = [...prev, enriched];
          emitBotUpdate(enriched);
          try { saveChatToDB(next, logs); } catch(_) {}
          return next;
        });
        // Auto-mark as read if incoming and tab is visible
        try {
          if (data.userId !== clientUser.id && !document.hidden) {
            ws && ws.send(JSON.stringify({ type: 'read', roomId: chatId, messageId, user: clientUser }));
          }
        } catch (_) {}
        return;
      }

      if (data.type === 'delivered') {
        const { messageId } = data;
        if (!messageId) return;
        setMessages(prev => {
          const idx = prev.findIndex(m => m.messageId === messageId);
          if (idx === -1) return prev;
          const copy = [...prev];
          copy[idx] = { ...copy[idx], status: 'delivered' };
          try { saveChatToDB(copy, logs); } catch(_) {}
          return copy;
        });
        return;
      }

      if (data.type === 'read') {
        const { messageId } = data;
        if (!messageId) return;
        setMessages(prev => {
          const idx = prev.findIndex(m => m.messageId === messageId);
          if (idx === -1) return prev;
          const copy = [...prev];
          copy[idx] = { ...copy[idx], status: 'read', readAt: Date.now() };
          try { saveChatToDB(copy, logs); } catch(_) {}
          return copy;
        });
        return;
      }

      if (data.type === 'bot_update') {
        const { payload } = data;
        if (!payload) return;
        isApplyingRemoteUpdateRef.current = true;
        setMessages(prev => {
          const idx = payload?.timestamp ? prev.findIndex(m => m.timestamp === payload.timestamp) : -1;
          if (idx >= 0) {
            const copy = [...prev];
            copy[idx] = { ...copy[idx], ...payload };
            return copy;
          }
          return [...prev, payload];
        });
        setTimeout(() => { isApplyingRemoteUpdateRef.current = false; }, 0);
        try { saveChatToDB(messages, logs); } catch(_) {}
        return;
      }
    };

    socket.onopen = () => {
      console.log('socket.onopen')
      setWsConnected(true);
      setWsError(null);
      try {
        if (chatId) {
          currentRoomIdRef.current = chatId;
          socket.send(JSON.stringify({ type: 'join', roomId: chatId, user: clientUser }));
        }
      } catch (e) { }
      // send visibility state on connect
      try {
        socket.send(JSON.stringify({ type: 'visibility', roomId: chatId, payload: { visible: !document.hidden }, user: clientUser }));
      } catch (e) { }
      try { loadChatFromDB(); } catch(_) {}
      try { listChatsFromDB(); } catch(_) {}
    };

    socket.onerror = (error) => {
      console.log('socket.onerror', error)
      setWsConnected(false);
      setWsError(error);
      console.error('WebSocket error:', error);
    };

    socket.onclose = (evt) => {
      console.log('WebSocket close:', { code: evt.code, reason: evt.reason, wasClean: evt.wasClean });

      setWsConnected(false);
      // Common unauthorized/forbidden close codes: 4001/4003 custom, 4401/4403 (Socket), 1008 policy violation
      if ([4001, 4003, 4401, 4403, 1008].includes(evt.code)) {
        setAuth({ authorized: false, reason: evt.reason || 'unauthorized' });
      }
    };

    return () => socket.close();
  }, [chatId]);
  
  // Emit typing: send once on start, extend timer with each keystroke, stop after 3000ms inactivity
  const emitTyping = () => {
    if (!ws || !wsConnected || !chatId) return;
    const wasTyping = isTypingRef.current === true;
    if (!wasTyping) {
      isTypingRef.current = true;
      try { ws.send(JSON.stringify({ type: 'typing', roomId: chatId, user: clientUser })); } catch (e) {}
      // immediately reflect local typing in UI
      try {
        const key = clientUser.id || clientUser.name || clientUser.clientId || 'anon';
        const map = typingUsersMapRef.current;
        map.set(key, clientUser.name || 'Usuario');
        setTypingUsers(Array.from(map.values()));
        setConnections(prev => {
          const tMap = typingUsersMapRef.current;
          return Array.isArray(prev)
            ? prev.map(c => {
                const cKey = c.userId || c.userName || c.connectionId || 'anon';
                return { ...c, typing: !!(c.typing || tMap.has(cKey)) };
              })
            : prev;
        });
      } catch (_) {}
    }
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      isTypingRef.current = false;
      try { ws.send(JSON.stringify({ type: 'stop_typing', roomId: chatId, user: clientUser })); } catch (e) {}
      // clear local typing reflection after inactivity
      try {
        const key = clientUser.id || clientUser.name || clientUser.clientId || 'anon';
        const map = typingUsersMapRef.current;
        map.delete(key);
        setTypingUsers(Array.from(map.values()));
        setConnections(prev => {
          const tMap = typingUsersMapRef.current;
          return Array.isArray(prev)
            ? prev.map(c => {
                const cKey = c.userId || c.userName || c.connectionId || 'anon';
                return { ...c, typing: !!(c.typing || tMap.has(cKey)) };
              })
            : prev;
        });
      } catch (_) {}
  }, 3000);
  };

  // Track page visibility and notify server
  useEffect(() => {
    const onVisibility = () => {
      if (!ws || !wsConnected || !chatId) return;
      try {
        ws.send(JSON.stringify({ type: 'visibility', roomId: chatId, payload: { visible: !document.hidden }, user: clientUser }));
      } catch (e) {}
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [ws, wsConnected, chatId]);


  /* */

  const handleSendTextMessage = (props) => {
    console.log('handleSendTextMessage-ws', ws, wsConnected, chatId)
    if (!ws || !wsConnected || !chatId) return;
    console.log('handleSendTextMessage', message)

    let sendMessage = message;
    if (props) {
        console.log('handleSendTextMessage-props', props)
      sendMessage = props;
    }

    // Intercept @[title] to send a UI component message
    try {
      const match = (sendMessage || '').toString().match(/@\[(.+?)\]/);
      if (match && match[1]) {
        const titleOrLabel = match[1].trim();
        handleSendUI(titleOrLabel);
        setMessage('');
        return;
      }
    } catch (_) {}

    const messageId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const now = Date.now();
    const payload = { text: sendMessage || 'not-found', timestamp: now, userId: clientUser.id, userName: clientUser.name };
    // Optimistic local echo
    const localEcho = {
      ...payload,
      messageId,
      userId: clientUser.id,
      userName: clientUser.name,
      status: 'sent',
      local: true,
    };
    setMessages(prev => {
      const next = [...prev, localEcho];
      try { saveChatToDB(next, logs); } catch(_) {}
      return next;
    });
    ws.send(JSON.stringify({ type: 'message', roomId: chatId, messageId, payload, user: clientUser }));
    setMessage('');
};

  // Send a UI message (dangerouslySetInnerHTML will render on the receiver side)
  const handleSendUI = (uiOrLabel) => {
    if (!ws || !wsConnected || !chatId) return;
    const findBy = (val) => (val || '').toString().trim().toLowerCase();
    const pick = (item) => item && typeof item === 'object' ? item : null;
    let item = null;
    if (uiOrLabel && typeof uiOrLabel === 'object') {
      item = pick(uiOrLabel);
    } else {
      const key = findBy(uiOrLabel);
      item = (uis || []).find(u => findBy(u.title) === key || findBy(u.label) === key) || null;
    }
    if (!item) return;
    const messageId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const now = Date.now();
    const payload = {
      text: `[ui:${item.label}]`,
      timestamp: now,
      userId: clientUser.id,
      userName: clientUser.name,
      type: 'ui',
      ui: { title: item.title, label: item.label, html: item.html }
    };
    const localEcho = { ...payload, messageId, status: 'sent', local: true };
    setMessages(prev => {
      const next = [...prev, localEcho];
      try { saveChatToDB(next, logs); } catch(_) {}
      return next;
    });
    ws.send(JSON.stringify({ type: 'message', roomId: chatId, messageId, payload, user: clientUser }));
  };

  const handleSendRealMessage = () => {
    if (!ws || !wsConnected || !chatId) return;
    const messageId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const payload = { text: message || 'Hello, world!', timestamp: Date.now(), userId: clientUser.id, userName: clientUser.name };
    ws.send(JSON.stringify({ type: 'message', roomId: chatId, messageId, payload, user: clientUser }));
  };


  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);



  const removeLogin = () => {
    try {
      if (ws && wsConnected && chatId) {
        ws.send(JSON.stringify({ type: 'logout', roomId: chatId, user: clientUser }));
      }
    } catch (_) {}
    try { ws && ws.close(4001, 'logout'); } catch (_) {}
    setAuth({ authorized: false, reason: 'logout' });
  };

  const handleSendConnectionMessage = (text) => {
    if (!ws || !wsConnected || !chatId) return;
    const messageId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const now = Date.now();
    const payload = { text: text || '', timestamp: now, userId: clientUser.id, userName: clientUser.name, type: 'connection', meta: { scope: 'ide_connection' } };
    const localEcho = { ...payload, messageId, status: 'sent', local: true };
    setMessages(prev => {
      const next = [...prev, localEcho];
      try { saveChatToDB(next, logs); } catch(_) {}
      return next;
    });
    try {
      ws.send(JSON.stringify({ type: 'message', roomId: chatId, messageId, payload, user: clientUser }));
    } catch (_) {}
  };


  const handleView = (view) => {
    setView(prev => {
      const allFalse = Object.keys(prev).reduce((acc, key) => ({
        ...acc,
        [key]: false
      }), {});
      return {
        ...allFalse,
        [view]: true
      };
    });
  };

  const contextValue = {
    // visibility/state flags
    handleView,
    view,
    setView,
    logs,
    setLogs,
    actions,
    setActions,
    // message state
    message,
    setMessage,
    messages,
    setMessages,
    // websocket state
    ws,
    wsConnected,
    wsError,
    // wsMessages,
    messages,
    setMessages,
    typingUsers,
    connections,
    emitTyping,
    // auth state
    auth,
    removeLogin,
    // plugin chats management
    pluginChats,
    refreshChats: listChatsFromDB,
    openChatId: openChatIdFromList,
    cloneChatId: cloneChatIdFromList,
    deleteChatId: deleteChatIdFromList,
    // handlers
    handleSendTextMessage,
    handleSendRealMessage,
    handleSendConnectionMessage,
    handleClean,
    handleClone,
    handleDownload,
    handleDelete,
    handleOpenUI,
    // ui registry/handlers
    uis,
    setUis,
    handleSendUI,
    // expose ids
    chatId,
  };

  return (
    <WrapperChatContext.Provider value={contextValue}>
      <div 
      { ...props }
      className={styles.wrapperChatView}
      >
        {children}
      </div>
    </WrapperChatContext.Provider>
  );
};

export default WrapperChatView;