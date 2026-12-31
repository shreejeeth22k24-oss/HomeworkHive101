const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { app, BrowserWindow } = require('electron');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.map': 'application/json',
};

let server = null;

function resolveDistDir() {
  return path.join(__dirname, '..', 'dist');
}

function startStaticServer(distDir) {
  return new Promise((resolve, reject) => {
    const httpServer = http.createServer((req, res) => {
      const requestUrl = (req.url || '/').split('?')[0];
      const safePath = path.normalize(requestUrl).replace(/^(\.\.(\/|\\|$))+/, '');
      let filePath = path.join(distDir, safePath === path.sep ? 'index.html' : safePath);

      if (!filePath.startsWith(distDir)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }

      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(distDir, 'index.html');
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });

    httpServer.on('error', reject);
    httpServer.listen(0, '127.0.0.1', () => {
      const addr = httpServer.address();
      resolve({ httpServer, port: addr.port });
    });
  });
}

async function createWindow() {
  const distDir = resolveDistDir();
  const started = await startStaticServer(distDir);
  server = started.httpServer;

  const iconPath = path.join(__dirname, '..', 'assets', 'icon.png');
  const win = new BrowserWindow({
    title: 'HomeworkHive',
    width: 1080,
    height: 760,
    minWidth: 400,
    minHeight: 600,
    autoHideMenuBar: true,
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  await win.loadURL(`http://127.0.0.1:${started.port}`);
}

app.whenReady().then(() => {
  createWindow().catch((err) => {
    console.error('Failed to launch HomeworkHive desktop window:', err);
    app.quit();
  });
});

app.on('window-all-closed', () => {
  if (server) {
    server.close();
    server = null;
  }
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
