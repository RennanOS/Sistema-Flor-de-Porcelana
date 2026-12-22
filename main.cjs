const { app, BrowserWindow, shell } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

app.setName('Flor de Porcelana');
app.setPath('userData', path.join(app.getPath('appData'), 'Flor de Porcelana'));

function createWindow() {
  const localPage = pathToFileURL(path.join(__dirname, 'index.html')).href;
  const window = new BrowserWindow({
    width: 1360,
    height: 900,
    minWidth: 900,
    minHeight: 620,
    title: 'Flor de Porcelana — Gestão da loja',
    autoHideMenuBar: true,
    backgroundColor: '#faf8f5',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  window.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const target = new URL(url);
      if (target.protocol === 'https:' && target.hostname === 'wa.me') {
        shell.openExternal(target.href);
      }
    } catch {
      // Ignore malformed or unsupported external links.
    }
    return { action: 'deny' };
  });

  window.webContents.on('will-navigate', (event, url) => {
    if (url !== localPage) event.preventDefault();
  });

  window.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
