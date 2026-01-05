import axios from "axios";

const axiosInstance = axios.create({
  //baseURL: "https://facturagpt.com/api",
    //baseURL: "http://212.47.251.48:3006/api",
    baseURL: "http://localhost:3006/api",
  
  maxContentLength: Infinity,
  maxBodyLength: Infinity,
});

export const axiosMonitor = axios.create({
  //baseURL: "https://facturagpt.com/monitor",
  baseURL: "http://localhost:3006/monitor",
  // baseURL: "http://212.47.251.48:3006/monitor",
    //baseURL: "http://localhost:3004/monitor",
  maxContentLength: Infinity,
  maxBodyLength: Infinity,
});

export default axiosInstance;


//export const apiUrl = "https://facturagpt.com";
export const apiUrl =  "http://localhost:3004";
// export const apiUrl = "http://212.47.251.48:3004";
// export const apiUrl = "http://localhost:3004";

export const googleClientId =
  "949239713939-qekjnevrr2ajimi3ime831ud32regoac.apps.googleusercontent.com";

