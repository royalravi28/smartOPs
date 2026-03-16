import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5294/api",
});

// ── Devices ──────────────────────────────
export const getDevices = ()      => API.get("/Device");
export const addDevice  = (data)  => API.post("/Device", data);

// ── Logs ─────────────────────────────────
export const getLogs    = ()      => API.get("/Logs");   // ✅ capital L, plural
export const addLog     = (data)  => API.post("/Logs", data);

// ── Commands ─────────────────────────────
export const getCommands  = ()    => API.get("/Command");
export const sendCommand  = (data)=> API.post("/Command", data);