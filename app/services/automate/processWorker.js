const { parentPort } = require('worker_threads');
const { getGPTDataTelematel } = require('./gpt');

// Suprimir mensajes de AWS SDK
process.env.AWS_SDK_JS_SUPPRESS_MAINTENANCE_MODE_MESSAGE = '1';

// Configurar console.log para que solo muestre mensajes importantes
const originalConsoleLog = console.log;
console.log = function(...args) {
  // Solo mostrar logs que empiecen con emojis o sean errores
  if (args[0]?.startsWith('\n') || args[0]?.includes('❌')) {
    originalConsoleLog.apply(console, args);
  }
};

// Procesar tareas recibidas
parentPort.on('message', async (message) => {
  try {
    switch (message.type) {
      case 'NEW_TASKS':
        for (const task of message.tasks) {
          console.log(`\n🔄 Procesando tarea ${task.id}`);
          
          if (task.type === 'AUTOMATION') {
            const { result, tokenGPT, auth } = task.data;
            
            // Procesar el documento con GPT
            const processedData = await getGPTDataTelematel({
              attach: result,
              token: tokenGPT
            });

            // Enviar resultado al proceso principal
            parentPort.postMessage({
              type: 'TASK_COMPLETED',
              taskId: task.id,
              result: processedData
            });

            // Enviar métricas de memoria
            const memoryUsage = process.memoryUsage();
            parentPort.postMessage({
              type: 'MEMORY_UPDATE',
              memoryUsage: memoryUsage.heapUsed / 1024 / 1024 // Convertir a MB
            });
          }
        }
        break;
    }
  } catch (error) {
    console.log(`\n❌ Error en worker: ${error.message}`);
    parentPort.postMessage({
      type: 'ERROR',
      error: error.message
    });
  }
}); 