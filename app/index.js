const VERSION = 1;
const http = require("http");
const express = require("express");
// const session = require('express-session')

const cors = require("cors");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const path = require("path");
const api = require(`./routers/index`);
const { validAutomate } = require("./services/automate/core");

const app = express();
const server = http.createServer(app);

const fs = require("fs");

require("dotenv").config();

// app.use(session({
//   secret: 'super_secret_key_change_in_production',
//   resave: true,
//   saveUninitialized: false,
//   cookie: {
//     secure: false, 
//     httpOnly: true,
//     maxAge: 24 * 60 * 60 * 1000 
//   }
// }))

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

app.use("/pdfs", express.static(pdfsPath));

app.get("/api/worker.js", (req, res) => {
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

  console.log("Server is running on port 3006");  
  const isProduction = process.argv.includes('-pro');

  // if (isProduction) {
  if (true) {
    // const { exec } = require('child_process');

    // validAutomate();

    // exec('pm2 start backend -f', (error, stdout, stderr) => {
    //   if (error) {
    //     console.error(`Error starting frontend: ${error}`);
    //   }
    // });

    // exec('pm2 list | grep monitor', (error, stdout, stderr) => {
    //   if (stdout.includes('online')) {
    //     return;
    //   }

    //   exec('pm2 start monitor.js -f --name monitor', (error, stdout, stderr) => {
    //     if (error) {
    //       console.error(`Error starting monitor: ${error}`);
    //       return;
    //     }
    //   });
    // });
  }
});
