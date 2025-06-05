const VERSION = 1;
const http = require("http");
const express = require("express");
const session = require('express-session')

const cors = require("cors");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const path = require("path");
const api = require(`./routers/index`);
const { validAutomate } = require("./services/automate/core");

const app = express();
const server = http.createServer(app);

const fs = require("fs");

// const fs = require("fs");
// const https = require("https");

// const { createSecureServer } = require("http2");

require("dotenv").config();

app.use(session({
  secret: 'super_secret_key_change_in_production',
  resave: true,
  saveUninitialized: false,
  cookie: {
    secure: false, // Cambiar a true en producción con HTTPS
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 horas
  }
}))

app.use(cors());
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS, PUT, PATCH, DELETE"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Credentials", "true");
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  next();
});

app.use(cookieParser());
app.use(bodyParser.urlencoded({ limit: "500mb", extended: true }));
app.use(bodyParser.json({ limit: "500mb" }));
app.use(bodyParser.raw({ type: "application/octet-stream", limit: "500mb" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", api);

app.use((req, res, next) => {
  next();
});

const pdfsPath = path.join(__dirname, "public", "pdfs");

// Hacer que solo la carpeta "pdfs" sea accesible dentro de "public"
app.use("/pdfs", express.static(pdfsPath));
//app.use("/api", api);

// https://facturagpt.com/public/assets/icon/file.svg
// app.use('/public', express.static('public'));

app.get("/api/worker.js", (req, res) => {
  // Corregimos la ruta: subimos un nivel menos ya que estamos en app/
  const workerPath = path.join(__dirname, "../public/worker.js");

  if (!fs.existsSync(workerPath)) {
    console.error("El archivo worker.js no existe en:", workerPath);
    return res.status(404).send("Worker not found");
  }

  res.setHeader("Content-Type", "application/javascript");
  res.setHeader("Service-Worker-Allowed", "/");
  res.sendFile(workerPath);
});

const PORT = 3006;
server.listen(PORT, () => {
  
  // Check if running in production mode
  const isProduction = process.argv.includes('-pro');
  
  if (isProduction) {
    // Start monitor with PM2
    const { exec } = require('child_process');
    
    validAutomate();

    // Start frontend with PM2
    exec('pm2 start backend -f', (error, stdout, stderr) => {
      if (error) {
        console.error(`Error starting frontend: ${error}`);
      }
    });

    // Check if monitor process already exists
    exec('pm2 list | grep monitor', (error, stdout, stderr) => {
      if (stdout.includes('online')) {
        return;
      }
      
      // Start monitor only if it doesn't exist
      exec('pm2 start monitor.js -f --name monitor', (error, stdout, stderr) => {
        if (error) {
          console.error(`Error starting monitor: ${error}`);
          return;
        }
      });
    });
  }
});
