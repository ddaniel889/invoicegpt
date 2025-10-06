import React, { createContext, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

import styles from './ChatViewInterface.module.css';

import { 
  clonePlugin 
} from '../../../../actions/plugins';

import { 
  setWs,
  setWsConnected,
  setWsError,
  setAuth,
  setTypingUsers,
  setConnections,
  setPluginChats,
  setMessage,
  setMessages,
  setUis,
  setActions,
  setView,
  setLogs,
  setStates,
  setStatus,
 } from '../../../../slices/pluginsSlices';

export const WrapperChatContext = createContext(null);

export const useWrapperChat = () => useContext(WrapperChatContext);

const WrapperChatView = ({ children, ...props }) => {
  const { pluginId, chat } = useParams();

  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.user);
  const { workspaceSelected } = useSelector((state) => state.workspace);
  const { 
    ws,
    wsConnected,
    wsError,
    auth,
    typingUsers,
    connections,
    pluginChats,
    message,
    messages,
    uis,
    actions,
    view,
    logs,
    states,
    status,
   } = useSelector((state) => state.plugins);

  const navigate = useNavigate();

  // const [chatId, setChatId] = useState(null);

  const clientIdRef = useRef(null);
  if (!clientIdRef.current) {
    try {
      const key = `fgpt_client_id_${pluginId}`;
      let cid = sessionStorage.getItem(key);
      if (!cid) {
        // Prefer crypto.randomUUID when available
        // const gen = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
        cid = uuidv4();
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

  /* const [view, setView] = useState();*/

/*
  const [logs, setLogs] = useState()
*/



  /* const [actions, setActions] = useState(); */

  // UI templates registry (small HTML components to send via messages)
  /* const [uis, setUis] = useState(); */

  /* const [ws, setWs] = useState(null); */
  /* const [wsConnected, setWsConnected] = useState(false); */
  /* const [wsError, setWsError] = useState(null); */
  /* const [auth, setAuth] = useState({ authorized: true, reason: null }); */



  const wsMessageIdsRef = useRef(new Set());
  const typingUsersMapRef = useRef(new Map());
  // const [typingUsers, setTypingUsers] = useState([]);
  const isTypingRef = useRef(false);
  const typingTimeoutRef = useRef(null);
  const currentRoomIdRef = useRef(null);
  const isApplyingRemoteUpdateRef = useRef(false);
  const initializedRef = useRef(false);

  // Presence state for connections list
  /*const [connections, setConnections] = useState([]);*/

  /* const [pluginChats, setPluginChats] = useState([]); */

  /* const [message, setMessage] = useState(''); */
  /* const [messages, setMessages] = useState([]); */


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
    if (!ws || !wsConnected || !pluginId) return;
    if (isApplyingRemoteUpdateRef.current) return;
    try {
      ws.send(JSON.stringify({ type: 'bot_update', roomId: pluginId, payload, user: clientUser }));
    } catch (e) { }
  };


  const handleClone = async () => {
    try {
      if (!workspaceId || !pluginId) return;
      // const res = await fetch(`/api/ide/${workspaceId}/chats/${pluginId}/clone`, { method: 'POST', headers: { 'Content-Type': 'application/json' } });
      // const data = await res.json();
      if (data && data.newId) {
        navigate(`/admin/ide/${data.newId}`);
      }
    } catch (e) { }
  }

  const handleDownload = () => {
    dispatch(setActions([...actions, ...actions]));
    dispatch(setMessages([...messages, ...messages]));
  }

  const handleDelete = async () => {
    try {
      if (!workspaceId || !pluginId) return;
      await fetch(`/api/ide/${workspaceId}/chats/${pluginId}`, { method: 'DELETE' });
    } catch (e) { }
    dispatch(setActions([]));
    dispatch(setMessages([]));
    try {
      navigate('/admin/ide');
    } catch (_) { }
  }




  const listChatsFromDB = async () => {
    try {
      if (!workspaceId) return [];
      const res = await fetch(`/api/ide/${workspaceId}/chats`);
      if (!res.ok) return [];
      const data = await res.json();
      dispatch(setPluginChats(Array.isArray(data?.chats) ? data.chats : []));
      return data?.chats || [];
    } catch (e) { return []; }
  };

  const loadChatFromDB = async () => {
    try {
      if (!workspaceId || !pluginId) return;
      const res = await fetch(`/api/ide/${workspaceId}/chats/${pluginId}`);
      if (!res.ok) return;
      const data = await res.json();
      if (data?.messages) dispatch(setMessages(data.messages));
      if (data?.logs) dispatch(setLogs(data.logs));
    } catch (e) { }
  };

  const saveChatToDB = async (nextMessages, nextLogs) => {
    try {
      if (!workspaceId || !pluginId) return;
      // await fetch(`/api/ide/${workspaceId}/chats/${pluginId}`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ messages: nextMessages, logs: nextLogs })
      // });

      alert('saveChatToDB')
      /*actions */
    } catch (e) { }
  };

  const openChatIdFromList = (id) => {
    if (!id) return;
    navigate(`/admin/ide/${id}`);
  };

  const cloneChatIdFromList = async (id) => {
    try {
      if (!workspaceId || !id) return;
      alert('cloneChatIdFromList')
      // const res = await fetch(`/api/ide/${workspaceId}/chats/${id}/clone`, { method: 'POST', headers: { 'Content-Type': 'application/json' } });
      // const data = await res.json();
      if (data?.newId) navigate(`/admin/ide/${data.newId}`);
    } catch (e) { }
  };

  const deleteChatIdFromList = async (id) => {
    try {
      if (!workspaceId || !id) return;
      alert('deleteChatIdFromList')
      // await fetch(`/api/ide/${workspaceId}/chats/${id}`, { method: 'DELETE' });
      // await listChatsFromDB();
      if (id === pluginId) navigate('/admin/ide');
    } catch (e) { }
  };



  // Emit typing: send once on start, extend timer with each keystroke, stop after 3000ms inactivity
  const emitTyping = () => {
    if (!ws || !wsConnected || !pluginId) return;
    const wasTyping = isTypingRef.current === true;
    if (!wasTyping) {
      isTypingRef.current = true;
      try { ws.send(JSON.stringify({ type: 'typing', roomId: pluginId, user: clientUser })); } catch (e) { }
      // immediately reflect local typing in UI
      try {
        const key = clientUser.id || clientUser.name || clientUser.clientId || 'anon';
        const map = typingUsersMapRef.current;
        map.set(key, clientUser.name || 'Usuario');
        dispatch(setTypingUsers(Array.from(map.values())));
        dispatch(setConnections(prev => {
          const tMap = typingUsersMapRef.current;
          return Array.isArray(prev)
            ? prev.map(c => {
              const cKey = c.userId || c.userName || c.connectionId || 'anon';
              return { ...c, typing: !!(c.typing || tMap.has(cKey)) };
            })
            : prev;
        }));
      } catch (_) { }
    }
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      isTypingRef.current = false;
      try { ws.send(JSON.stringify({ type: 'stop_typing', roomId: pluginId, user: clientUser })); } catch (e) { }
      // clear local typing reflection after inactivity
      try {
        const key = clientUser.id || clientUser.name || clientUser.clientId || 'anon';
        const map = typingUsersMapRef.current;
        map.delete(key);
        dispatch(setTypingUsers(Array.from(map.values())));
        dispatch(setConnections(prev => {
          const tMap = typingUsersMapRef.current;
          return Array.isArray(prev)
            ? prev.map(c => {
              const cKey = c.userId || c.userName || c.connectionId || 'anon';
              return { ...c, typing: !!(c.typing || tMap.has(cKey)) };
            })
            : prev;
        }));
      } catch (_) { }
    }, 3000);
  };


  /* */

  const handleSendTextMessage = (props) => {
      console.log('handleSendTextMessage-ws', ws, wsConnected, pluginId)
      if (!ws || !wsConnected || !pluginId) return;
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
        dispatch(setMessage(''));
        return;
      }
    } catch (_) { }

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
    dispatch(setMessages(prev => {
      const next = [...prev, localEcho];
      try { saveChatToDB(next, logs); } catch (_) { }
      return next;
    }));
    ws.send(JSON.stringify({ type: 'message', roomId: pluginId, messageId, payload, user: clientUser }));
    dispatch(setMessage(''));
  };

  // Send a UI message (dangerouslySetInnerHTML will render on the receiver side)
  const handleSendUI = (uiOrLabel) => {
    if (!ws || !wsConnected || !pluginId) return;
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
    dispatch(setMessages(prev => {
      const next = [...prev, localEcho];
      try { saveChatToDB(next, logs); } catch (_) { }
      return next;
    }));
    ws.send(JSON.stringify({ type: 'message', roomId: pluginId, messageId, payload, user: clientUser }));
  };

  const handleSendRealMessage = () => {
    if (!ws || !wsConnected || !pluginId) return;
    const messageId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const payload = { text: message || 'Hello, world!', timestamp: Date.now(), userId: clientUser.id, userName: clientUser.name };
    ws.send(JSON.stringify({ type: 'message', roomId: pluginId, messageId, payload, user: clientUser }));
  };




  const removeLogin = () => {
    try {
      if (ws && wsConnected && pluginId) {
        ws.send(JSON.stringify({ type: 'logout', roomId: pluginId, user: clientUser }));
      }
    } catch (_) { }
    try { ws && ws.close(4001, 'logout'); } catch (_) { }
    dispatch(setAuth({ authorized: false, reason: 'logout' }));
  };

  const handleSendConnectionMessage = (text) => {
    if (!ws || !wsConnected || !pluginId) return;
    const messageId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const now = Date.now();
    const payload = { text: text || '', timestamp: now, userId: clientUser.id, userName: clientUser.name, type: 'connection', meta: { scope: 'ide_connection' } };
    const localEcho = { ...payload, messageId, status: 'sent', local: true };
    dispatch(setMessages(prev => {
      const next = [...prev, localEcho];
      try { saveChatToDB(next, logs); } catch (_) { }
      return next;
    }));
    try {
      ws.send(JSON.stringify({ type: 'message', roomId: pluginId, messageId, payload, user: clientUser }));
    } catch (_) { }
  };


  const handleView = (viewKey) => {
    const keys = Object.keys(view || {});
    const next = keys.reduce((acc, key) => ({ ...acc, [key]: false }), {});
    next[viewKey] = true;
    dispatch(setView(next));
  };


  
  // Sync chatId with route param; generate if missing
  useEffect(() => {
    const idFromRoute = pluginId || chat;
    console.log('idFromRoute', idFromRoute)
    if (!idFromRoute) {
      let newId = uuidv4();
      alert(`/admin/ide/${newId}`)
      navigate(`/admin/ide/${newId}`);
      return;
    }
    // setChatId(idFromRoute);
  }, [pluginId]);


  /* */
  useEffect(() => {
    if (!pluginId) return;
    if (initializedRef.current) return;
    initializedRef.current = true;
    console.log('useEffect-chatId', pluginId)
    // const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
    // const socketUrl = `${protocol}://${window.location.host}/ws`;
    // const socket = new WebSocket(socketUrl);
    const socket = new WebSocket('ws://212.47.251.48:3004/ws');
    console.log('socket', socket)
    dispatch(setWs(socket));


    socket.onmessage = (event) => {
      console.log('socket.onmessage', event)
      let data = null;
      try { data = JSON.parse(event.data); } catch (e) { return; }
      if (!data || !data.type) return;
      console.log('ee data', data)

      // auth/permission signals
      if (data.type === 'unauthorized' || data.type === 'forbidden' || data.code === 401 || data.code === 403) {
        dispatch(setAuth({ authorized: false, reason: data.reason || 'unauthorized' }));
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
        dispatch(setTypingUsers(Array.from(map.values())));
        // Update connections immediately to reflect local typing overlay
        dispatch(setConnections(prev => {
          const tMap = typingUsersMapRef.current;
          return Array.isArray(prev)
            ? prev.map(c => {
              const cKey = c.userId || c.userName || c.connectionId || 'anon';
              return { ...c, typing: !!(c.typing || tMap.has(cKey)) };
            })
            : prev;
        }));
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
        dispatch(setConnections(all));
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
        dispatch(setMessages(prev => {
          // If we already have a local echo with same messageId, upgrade it
          const idx = messageId ? prev.findIndex(m => m.messageId === messageId) : -1;
          if (idx >= 0) {
            const copy = [...prev];
            copy[idx] = { ...copy[idx], ...enriched, status: 'delivered' };
            try { saveChatToDB(copy, logs); } catch (_) { }
            return copy;
          }
          // Avoid duplicates by timestamp heuristic
          if (incomingTimestamp && prev.some(m => m.timestamp === incomingTimestamp && m.text === payload?.text)) {
            return prev;
          }
          const next = [...prev, enriched];
          emitBotUpdate(enriched);
          try { saveChatToDB(next, logs); } catch (_) { }
          return next;
        }));
        // Auto-mark as read if incoming and tab is visible
        try {
          if (data.userId !== clientUser.id && !document.hidden) {
            ws && ws.send(JSON.stringify({ type: 'read', roomId: pluginId, messageId, user: clientUser }));
          }
        } catch (_) { }
        return;
      }

      if (data.type === 'delivered') {
        const { messageId } = data;
        if (!messageId) return;
        dispatch(setMessages(prev => {
          const idx = prev.findIndex(m => m.messageId === messageId);
          if (idx === -1) return prev;
          const copy = [...prev];
          copy[idx] = { ...copy[idx], status: 'delivered' };
          try { saveChatToDB(copy, logs); } catch (_) { }
          return copy;
        }));
        return;
      }

      if (data.type === 'read') {
        const { messageId } = data;
        if (!messageId) return;
        dispatch(setMessages(prev => {
          const idx = prev.findIndex(m => m.messageId === messageId);
          if (idx === -1) return prev;
          const copy = [...prev];
          copy[idx] = { ...copy[idx], status: 'read', readAt: Date.now() };
          try { saveChatToDB(copy, logs); } catch (_) { }
          return copy;
        }));
        return;
      }

      if (data.type === 'bot_update') {
        const { payload } = data;
        if (!payload) return;
        isApplyingRemoteUpdateRef.current = true;
        dispatch(setMessages(prev => {
          const idx = payload?.timestamp ? prev.findIndex(m => m.timestamp === payload.timestamp) : -1;
          if (idx >= 0) {
            const copy = [...prev];
            copy[idx] = { ...copy[idx], ...payload };
            return copy;
          }
          return [...prev, payload];
        }));
        setTimeout(() => { isApplyingRemoteUpdateRef.current = false; }, 0);
        try { saveChatToDB(messages, logs); } catch (_) { }
        return;
      }
    };

    socket.onopen = () => {
      console.log('socket.onopen')
      dispatch(setWsConnected(true));
      dispatch(setWsError(null));
      try {
        if (pluginId) {
          currentRoomIdRef.current = pluginId;
          socket.send(JSON.stringify({ type: 'join', roomId: pluginId, user: clientUser }));
        }
      } catch (e) { }
      // send visibility state on connect
      try {
        socket.send(JSON.stringify({ type: 'visibility', roomId: pluginId, payload: { visible: !document.hidden }, user: clientUser }));
      } catch (e) { }
      try { loadChatFromDB(); } catch (_) { }
      try { listChatsFromDB(); } catch (_) { }
    };

    socket.onerror = (error) => {
      console.log('socket.onerror', error)
      dispatch(setWsConnected(false));
      dispatch(setWsError(error));
      console.error('WebSocket error:', error);
    };

    socket.onclose = (evt) => {
      console.log('WebSocket close:', { code: evt.code, reason: evt.reason, wasClean: evt.wasClean });

      dispatch(setWsConnected(false));
      // Common unauthorized/forbidden close codes: 4001/4003 custom, 4401/4403 (Socket), 1008 policy violation
      if ([4001, 4003, 4401, 4403, 1008].includes(evt.code)) {
        dispatch(setAuth({ authorized: false, reason: evt.reason || 'unauthorized' }));
      }
    };

    return () => socket.close();
  }, [pluginId]);

  // Track page visibility and notify server
  useEffect(() => {
    const onVisibility = () => {
      if (!ws || !wsConnected || !pluginId) return;
      try {
        ws.send(JSON.stringify({ type: 'visibility', roomId: pluginId, payload: { visible: !document.hidden }, user: clientUser }));
      } catch (e) { }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [ws, wsConnected, pluginId]);




  const contextValue = {
    // visibility/state flags
    handleView,
    view,
    setView,
    logs,
    // setLogs,
    actions,
    // setActions,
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
    handleClone,
    handleDownload,
    handleDelete,
    // ui registry/handlers
    uis,
    setUis,
    handleSendUI,
    // expose ids
    pluginId,

    states,
    status,
  };

  return (
    <WrapperChatContext.Provider value={contextValue}>
      <div
        {...props}
        className={styles.wrapperChatView}
      >
        {children}
      </div>
    </WrapperChatContext.Provider>
  );
};

export default WrapperChatView;