const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("readPulse", (fn) =>
  ipcRenderer.on("skydive:pulse", (_, event) => fn(event)),
);
contextBridge.exposeInMainWorld("readChime", (fn) =>
  ipcRenderer.on("skydive:chime", (_, kind) => fn(kind)),
);
