import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const indexPath = path.join(rootDir, 'index.html');

const now = new Date();
const pad = (n) => String(n).padStart(2, '0');
const version = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}`;

const jsModules = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.js')) {
      const rel = `./${path.relative(rootDir, full).replace(/\\/g, '/')}`;
      jsModules.push(rel);
    }
  }
};
walk(srcDir);
jsModules.sort();

const imports = {};
for (const mod of jsModules) {
  imports[mod] = `${mod}?v=${version}`;
}

const importMapBlock = `<!-- IMPORTMAP-START -->
    <script type="importmap">
${JSON.stringify({ imports }, null, 2).split('\n').map((line) => `      ${line}`).join('\n')}
    </script>
    <!-- IMPORTMAP-END -->`;

let html = fs.readFileSync(indexPath, 'utf8');

// Bust all local stylesheet links
html = html.replace(/href="(\.\/src\/styles\/[^"?]+\.css)(?:\?v=[^"]*)?"/g, `href="$1?v=${version}"`);

// Bust module entry script
html = html.replace(/src="(\.\/src\/app\.js)(?:\?v=[^"]*)?"/g, `src="$1?v=${version}"`);

// Inject or replace import map cleanly right before ./src/app.js
html = html.replace(/\s*<!-- IMPORTMAP-START -->[\s\S]*?<!-- IMPORTMAP-END -->/g, '');
html = html.replace(/(\s*<script type="module" src="\.\/src\/app\.js\?v=[^"]+"><\/script>)/, `\n    ${importMapBlock}$1`);

fs.writeFileSync(indexPath, html, 'utf8');
console.log(`Stamped cache-bust version v=${version} across ${jsModules.length} JS modules and all local stylesheets.`);
