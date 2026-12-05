import { app, BrowserWindow, Menu, ipcMain } from 'electron'
import { fileURLToPath } from 'url'
import path from 'path'
import { startServer } from './api.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
let mainWindow = null
let apiServer = null

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false
    },
    icon: path.join(__dirname, '../assets/icon.png')
  })

  const indexPath = path.join(__dirname, '../index.html')
  mainWindow.loadFile(indexPath)

  mainWindow.webContents.openDevTools()

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

ipcMain.handle('start-server', async (event, port) => {
  try {
    apiServer = await startServer(port)
    return { success: true, url: `http://localhost:${port}` }
  } catch (error) {
    return { success: false, error: error.message }
  }
})

ipcMain.handle('stop-server', async (event) => {
  try {
    if (apiServer) {
      apiServer.close()
      apiServer = null
    }
    return { success: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
})

ipcMain.handle('send-captcha', async (event, imageBuffer, port) => {
  try {
    const response = await fetch(`http://localhost:${port}/solve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: imageBuffer
    })
    return await response.json()
  } catch (error) {
    return { success: false, error: error.message }
  }
})

app.on('ready', createWindow)

app.on('window-all-closed', () => {
  if (apiServer) {
    apiServer.close()
  }
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow()
  }
})

const menu = Menu.buildFromTemplate([
  {
    label: 'File',
    submenu: [
      { role: 'quit' }
    ]
  },
  {
    label: 'Edit',
    submenu: [
      { role: 'undo' },
      { role: 'redo' }
    ]
  },
  {
    label: 'View',
    submenu: [
      { role: 'reload' },
      { role: 'toggleDevTools' }
    ]
  }
])

Menu.setApplicationMenu(menu)
