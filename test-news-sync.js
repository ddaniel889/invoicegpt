// test-news-sync.js
const { fetchAndSyncNews } = require('./app/services/newsSyncService');

console.log('🧪 Iniciando prueba manual de sincronización de noticias...');

fetchAndSyncNews()
  .then(() => {
    console.log('✅ Prueba completada con éxito.');
    process.exit(0); // Termina el script
  })
  .catch((err) => {
    console.error('❌ Error en prueba:', err.message);
    process.exit(1); // Termina con error
  });