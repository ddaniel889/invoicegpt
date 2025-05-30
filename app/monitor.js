const schedule = require('node-schedule');
const axios = require('axios');
const http = require('http');
const { sendEmail } = require('./services/email');

const checkApiStatus = async () => {
  try {
    const response = await axios.get('https://facturagpt.com/api/user/db');
    
    if (response.status !== 200) {
      console.error('API Status Error:', response.status);
      // await sendEmail(
      //   'info@aythen.com',
      //   'api-status-error',
      //   {
      //     status: response.status,
      //     timestamp: new Date().toISOString(),
      //     url: 'https://facturagpt.com/api/user/db'
      //   }
      // );
    } else {
      console.log('API Status OK:', new Date().toISOString());
    }
  } catch (error) {
    console.error('API Check Failed:', error.message);
    await sendEmail(
      'info@aythen.com',
      'api-status-error',
      {
        error: error.message,
        timestamp: new Date().toISOString(),
        url: 'https://facturagpt.com/api/user/db'
      }
    );
    // Shut down the server and monitoring
    console.error('Shutting down server due to API error');
    server.close(() => {
      console.log('Server closed');
      process.exit(1);
    });
  }
};

// Schedule the check to run every minute
const startMonitoring = () => {
  console.log('Starting API monitoring...');
  
  // Run immediately on startup
  checkApiStatus();
  
  // Schedule to run every minute
  // schedule.scheduleJob('* * * * *', checkApiStatus);
  // Check every 2 seconds
  setInterval(checkApiStatus, 30000);
};

// Create HTTP server
const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }));
  } else {
    res.writeHead(404);
    res.end();
  }
});

// Start server on port 3001
server.listen(3001, () => {
  console.log('Monitoring server running on port 3001');
  startMonitoring();
});

module.exports = {
  startMonitoring,
  server
}; 