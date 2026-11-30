// 944 Shop Companion for Windows: the same offline web app, in its own window.
// Every file is bundled in ./www and served from app://shop/ so nothing needs the internet.
const { app, BrowserWindow, protocol, net, shell, Menu } = require("electron");
const path = require("path");
const { pathToFileURL } = require("url");

protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } }
]);

const WWW = path.join(__dirname, "www");
let win = null;

function serve(req) {
  let p = decodeURIComponent(new URL(req.url).pathname);
  if (p === "/" || p === "") p = "/index.html";
  const file = path.normalize(path.join(WWW, p));
  if (!file.startsWith(WWW)) return new Response("Not found", { status: 404 });
  return net.fetch(pathToFileURL(file).toString()).catch(() => new Response("Not found", { status: 404 }));
}

function external(url) { if (/^(https?|mailto):/i.test(url)) shell.openExternal(url); }

function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 900, minWidth: 360, minHeight: 480,
    backgroundColor: "#eceef1", autoHideMenuBar: true, show: false,
    title: "944 Shop Companion",
    icon: path.join(__dirname, "build", "icon.png"),
    webPreferences: { contextIsolation: true, sandbox: true, spellcheck: true }
  });
  win.webContents.setUserAgent(win.webContents.getUserAgent() + " 944ShopDesktop");
  // Parts catalog PDFs open in their own window (Chromium's PDF viewer); web links go to the default browser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("app://")) return { action: "allow", overrideBrowserWindowOptions: { autoHideMenuBar: true, width: 1000, height: 900 } };
    external(url); return { action: "deny" };
  });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("app://")) { e.preventDefault(); external(url); } });
  win.once("ready-to-show", () => win.show());
  win.loadURL("app://shop/index.html");
}

const single = app.requestSingleInstanceLock();
if (!single) app.quit();
else {
  app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    protocol.handle("app", serve);
    createWindow();
  });
  app.on("window-all-closed", () => app.quit());
}
