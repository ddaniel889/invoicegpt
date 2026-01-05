import React, { useMemo, useState } from 'react';
import styles from './ChatViewInterface.module.css';
import WrapperChatView, { useWrapperChat } from './WrapperChatView';


const ConenctionView = () => {
  return (
    <WrapperChatView>
      <ConectionContent />
    </WrapperChatView>
  );
};


const ConectionContent = () => {
  const {
    pluginId,
    wsConnected,
    wsError,
    connections,
    messages,
    typingUsers,
    message,
    setMessage,
    emitTyping,
    handleSendConnectionMessage,
  } = useWrapperChat();

  const [statusPresets] = useState([
    { status: 'connect', message: 'Connect to backend (axios + ChatGPT)' },
    { status: 'disconnect', message: 'Disconnect' },
    { status: 'health', message: 'Healthcheck' },
  ]);

  const onSend = () => {
    if (!message || !message.trim()) return;
    handleSendConnectionMessage(message.trim());
    setMessage('');
  };

  const sections = useMemo(() => {
    const list = Array.isArray(messages) ? messages : [];
    const onlyConnection = list.filter(m => m?.type === 'connection' || !m?.type);
    return onlyConnection;
  }, [messages]);

  return (
    <div className={styles.chats}>
      <div className={styles.tabs}>
        <label>IDE Connection</label>
        <div
          style={{
            display: 'flex',
            gap: 8,
            alignItems: 'center'
          }}
        >
          <span>room:</span>
          <code>{pluginId}</code>
          <span>ws:</span>
          <span
            style={{ color: wsConnected ? '#10b981' : '#ef4444' }}
          >
            {wsConnected ? 'connected' : 'disconnected'}
          </span>
          {wsError && <span style={{ color: '#ef4444' }}>
            {String(wsError)}
          </span>}
        </div>
      </div>

      <div className={styles.tabs}>
        <label>Status</label>
        <div className={styles.buttons}>
          {statusPresets.map(s => (
            <button
              key={s.status}
              onClick={() => handleSendConnectionMessage(JSON.stringify({ type: 'status', action: s.status }))}
            >
              {s.status}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.chatsContainer}>
        <div className={styles.chatList}>
          {sections.map((m, i) => (
            <div
              key={m.messageId || `${m.timestamp}-${i}`}
              className={`${styles.messageRow} ${styles.mine}`}
            >
              <div className={`${styles.bubble} ${styles.bubbleFirst} ${styles.bubbleLast}`}>
                <div className={styles.text}>
                  {m.text}
                </div>
                <div className={styles.meta}>
                  <span className={styles.time}>
                    {new Date(m.timestamp || Date.now()).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {(typingUsers || []).length > 0 && (
          <div className={styles.typingRow}>
            <div className={styles.avatar}>
              <div className={styles.avatarFallback}>…</div>
            </div>
            <div className={styles.typingBubble}>
              <span className={styles.typingDot}></span>
              <span className={styles.typingDot}></span>
              <span className={styles.typingDot}></span>
            </div>
          </div>
        )}
      </div>

      <div className={styles.tabs}>
        <label>Enviar</label>
        <textarea
          value={message || ''}
          onChange={(e) => { setMessage(e.target.value); if (e.target.value.trim()) emitTyping(); }}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onSend(); } }}
        />
        <div className={styles.buttons}>
          <button onClick={onSend}>Enviar</button>
        </div>
      </div>
    </div>
  );
};


export default ConenctionView;


