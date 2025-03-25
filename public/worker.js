self.addEventListener('install', (event) => {
  console.log('Service Worker: Instalado');
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activado');
  event.waitUntil(clients.claim());
});

self.addEventListener('push', function(event) {
  console.log('event', event)
  if (event.data) {
    const data = event.data.json();
    
    const options = {
      body: data.body,
      icon: data.icon,
      badge: '/badge.png',
      vibrate: [100, 50, 100],
      data: data.data,
      actions: data.actions
    };

    event.waitUntil(
      self.registration.showNotification(data.title, options)
    );
  }
});

self.addEventListener('notificationclick', (event) => {
  console.log('Notificación clickeada');
  event.notification.close();
});

self.addEventListener('message', (event) => {
  console.log('Service Worker: Mensaje recibido', event.data);
});

