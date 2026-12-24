const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pilot", {
  level: (fn) => ipcRenderer.on("skydive:level", (_, level) => fn(level)),
  transcript: (fn) => ipcRenderer.on("skydive:transcript", (_, text) => fn(text)),
  send: (op, data) => ipcRenderer.invoke("skydive:action", op, data),
  watch: (fn) => ipcRenderer.on("skydive:event", (_, data) => fn(data)),
});
