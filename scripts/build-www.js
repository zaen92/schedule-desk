// Copies the web app into www/ for Capacitor. The app itself lives at the repo root so GitHub Pages keeps working.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), out = path.join(root, "www");
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
for (const f of ["index.html", "firebase-config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"]) fs.copyFileSync(path.join(root, f), path.join(out, f));
fs.cpSync(path.join(root, "vendor"), path.join(out, "vendor"), { recursive: true });
// no service worker inside the native app: Capacitor serves files locally and the worker would only get in the way of updates
console.log("www/ ready");
