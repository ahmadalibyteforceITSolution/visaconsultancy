import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const file of ["index.html", "style.css", "script.js", "admin.html", "config.json"]) {
  fs.copyFileSync(path.join(root, file), path.join(dist, file));
}

if (fs.existsSync(path.join(root, "_headers"))) {
  fs.copyFileSync(path.join(root, "_headers"), path.join(dist, "_headers"));
}

fs.cpSync(path.join(root, "images"), path.join(dist, "images"), { recursive: true });
if (fs.existsSync(path.join(root, "videos"))) {
  fs.cpSync(path.join(root, "videos"), path.join(dist, "videos"), { recursive: true });
}
fs.copyFileSync(path.join(root, "index.html"), path.join(dist, "404.html"));

console.log("Static production build created in dist/");
