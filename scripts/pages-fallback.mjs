// GitHub Pages has no "send every URL to index.html" rule, which this React Router site needs.
// So after `vite build` we copy index.html into a folder for each route (served as HTTP 200),
// and to 404.html for anything unknown (the app then shows its own "Not found" page).
// shortcut: route list is hand-written; when you add a route in src/App.tsx, add it here too
// (a missing one still works via 404.html, it just answers with status 404).
import { copyFileSync, existsSync, mkdirSync } from "node:fs";

const ROUTES = [
  "showcase",
  "investors",
  "admin",
  "unsubscribe",
  "support",
  "child-safety",
  "delete-account",
  "legal/terms",
  "legal/privacy",
];

if (!existsSync("dist/index.html")) throw new Error("dist/index.html missing: run `npm run build` first");

copyFileSync("dist/index.html", "dist/404.html");
for (const route of ROUTES) {
  mkdirSync(`dist/${route}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${route}/index.html`);
}
console.log(`pages-fallback: 404.html + ${ROUTES.length} route folders created`);
