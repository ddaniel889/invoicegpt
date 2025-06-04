const axios = require('axios');
const http = require('http');
const express = require('express');
const { sendEmail } = require('./services/email');
const { exec } = require('child_process');

const app = express();
const server = http.createServer(app);

const checkApiStatus = async () => {
  try {
    const response = await axios.get('https://facturagpt.com/api/user/db');
    
    if (response.status !== 200) {
      console.error('API Status Error:', response.status);
      await sendEmail(
        'info@aythen.com',
        'api-status-error',
        {
          status: response.status,
          timestamp: new Date().toISOString(),
          url: 'https://facturagpt.com/api/user/db'
        }
      );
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
  setInterval(checkApiStatus, 3600000);
};

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Backend process monitoring endpoint
app.get('/monitor', (req, res) => {
  console.log('Checking backend process...');
  exec('pm2 list | grep backend', (error, stdout, stderr) => {
    if (error) {
      // Si no encuentra el proceso (error code 1)
      if (error.code === 1) {
        exec('cd /var/www/facturagpt/app && pm2 start index.js -f --name backend', (startError) => {
          if (startError) {
            return res.status(500).json({
              success: false,
              message: 'Error creating backend process',
              error: startError.message,
              timestamp: new Date().toISOString()
            });
          }
          return res.status(200).json({
            success: true,
            message: 'Backend process not found. Created successfully.',
            timestamp: new Date().toISOString()
          });
        });
        return;
      }
      return res.status(500).json({
        success: false,
        message: 'Error checking backend process',
        error: error.message,
        timestamp: new Date().toISOString()
      });
    }

    if (stdout.includes('stopped')) {
      exec('pm2 start backend', (startError) => {
        if (startError) {
          return res.status(500).json({
            success: false,
            message: 'Error starting backend process',
            error: startError.message,
            timestamp: new Date().toISOString()
          });
        }
        return res.status(200).json({
          success: true,
          message: 'Backend process was stopped. Started successfully.',
          timestamp: new Date().toISOString()
        });
      });
      return;
    }

    if (stdout.includes('online')) {
      return res.status(200).json({
        success: true,
        message: 'Backend process is running properly',
        timestamp: new Date().toISOString()
      });
    }

    // Si el proceso existe pero no está en ninguno de los estados anteriores
    exec('pm2 restart backend', (restartError) => {
      if (restartError) {
        return res.status(500).json({
          success: false,
          message: 'Error restarting backend process',
          error: restartError.message,
          timestamp: new Date().toISOString()
        });
      }
      return res.status(200).json({
        success: true,
        message: 'Backend process was in an invalid state. Restarted successfully.',
        timestamp: new Date().toISOString()
      });
    });
  });
});

// Start server on port 3001
server.listen(3001, () => {
  console.log('Monitoring server running on port 3001');
  startMonitoring();
});

module.exports = {
  startMonitoring,
}; 