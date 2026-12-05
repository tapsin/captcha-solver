const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  startServer: (port) => ipcRenderer.invoke('start-server', port),
  stopServer: () => ipcRenderer.invoke('stop-server'),
  sendCaptcha: (imageBuffer, port) => ipcRenderer.invoke('send-captcha', imageBuffer, port)
})
