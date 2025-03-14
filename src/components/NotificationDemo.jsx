import { useState, useEffect } from 'react';
import styles from './NotificationDemo.module.css';

export function NotificationDemo() {
  const [permission, setPermission] = useState(Notification.permission);
  const [loading, setLoading] = useState(false);
  const [subscription, setSubscription] = useState(null);

  const demoNotifications = [
    {
      title: "Nueva Factura",
      body: "Se ha generado una nueva factura #F-2024-001",
      icon: "https://cdn-icons-png.flaticon.com/512/1024/1024914.png" // Icono de factura
    },
    {
      title: "Recordatorio de Pago",
      body: "Tienes un pago pendiente que vence mañana",
      icon: "https://cdn-icons-png.flaticon.com/512/2489/2489756.png" // Icono de pago
    },
    {
      title: "Documento Procesado",
      body: "Tu documento ha sido procesado exitosamente",
      icon: "https://cdn-icons-png.flaticon.com/512/3767/3767084.png" // Icono de documento
    }
  ];

  const requestPermission = async () => {
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
    } catch (error) {
      console.error('Error solicitando permiso:', error);
    }
  };

  const showNotification = async (notification) => {
    setLoading(true);
    try {
      if (permission === 'granted') {
        const registration = await navigator.serviceWorker.ready;
        await registration.showNotification(notification.title, {
          body: notification.body,
          icon: notification.icon,
          vibrate: [200, 100, 200],
          actions: [
            {
              action: 'open',
              title: 'Ver más'
            },
            {
              action: 'close',
              title: 'Cerrar'
            }
          ]
        });
      }
    } catch (error) {
      console.error('Error mostrando notificación:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendTestNotification = async () => {
    try {
      // Primero obtenemos la suscripción
      const registration = await navigator.serviceWorker.ready;
      let sub = await registration.pushManager.getSubscription();
      
      console.log('sub,', sub)
      if (!sub) {
        // Si no hay suscripción, creamos una nueva
        const response = await fetch('/api/notifications/vapidPublicKey');
        const vapidPublicKey = await response.text();
        
        sub = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: vapidPublicKey
        });
        
        setSubscription(sub);
      }

      // Enviamos la notificación de prueba
      await fetch('/api/notifications/send-test', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          subscription: sub,
          title: "¡Prueba de Notificación!",
          body: "Esta es una notificación de prueba desde FacturaGPT",
          icon: "/logo192.png"
        })
      });
    } catch (error) {
      console.error('Error enviando notificación:', error);
      alert('Error al enviar la notificación');
    }
  };

  useEffect(() => {
    // Registrar el service worker si no está registrado
    async function registerSW() {
      try {
        if ('serviceWorker' in navigator) {
          const registration = await navigator.serviceWorker.register('/api/worker.js');
          console.log('Service Worker registrado:', registration);
        }
      } catch (error) {
        console.error('Error registrando Service Worker:', error);
      }
    }
    registerSW();
  }, []);

  return (
    <div className={styles.container}>
      <h2>Demo de Notificaciones</h2>
      
      {permission !== 'granted' && (
        <div className={styles.permissionSection}>
          <p>Para ver las demos, necesitamos tu permiso para mostrar notificaciones</p>
          <button 
            onClick={requestPermission}
            className={styles.permissionButton}
          >
            Permitir Notificaciones
          </button>
        </div>
      )}

      {permission === 'granted' && (
        <div className={styles.demoSection}>
          <p>Haz clic en cualquier ejemplo para ver la notificación:</p>
          <div className={styles.notificationGrid}>
            {demoNotifications.map((notification, index) => (
              <button
                key={index}
                onClick={() => showNotification(notification)}
                disabled={loading}
                className={styles.demoButton}
              >
                <img src={notification.icon} alt="" className={styles.demoIcon} />
                <h3>{notification.title}</h3>
                <p>{notification.body}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <button onClick={sendTestNotification}>
          Enviar Notificación de Prueba
        </button>
      </div>
    </div>
  );
} 