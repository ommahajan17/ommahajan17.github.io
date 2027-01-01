import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const assetsDir = path.join(rootDir, 'assets');
const manifestPath = path.join(assetsDir, 'manifest.json');

const allowedExtensions = ['.webp', '.avif', '.png', '.jpg', '.jpeg', '.svg'];

const assetSlots = [
  { key: 'profile', dir: 'profile', baseNames: ['om-portrait', 'om', 'portrait', 'profile', 'avatar'] },
  { key: 'walletx', dir: 'projects', baseNames: ['walletx'] },
  { key: 'societysync', dir: 'projects', baseNames: ['societysync', 'society-sync', 'sociteysync'] },
  { key: 'codexepert', dir: 'projects', baseNames: ['codexepert', 'code-xepert', 'codexpert'] },
  { key: 'pashuarogya', dir: 'projects', baseNames: ['pashuarogya'] },
  { key: 'curopilot', dir: 'projects', baseNames: ['curopilot'] },
  { key: 'civic-connect', dir: 'projects', baseNames: ['civic-connect', 'civic_connect'] },
  { key: 'vortex', dir: 'projects', baseNames: ['vortex', 'v-o-r-t-e-x'] },
  { key: 'sahyog-setu', dir: 'projects', baseNames: ['sahyog-setu', 'sahyogsetu'] },
  { key: 'token-optimizer', dir: 'projects', baseNames: ['token-optimizer', 'token_optimizer'] },
  { key: 'todo-app', dir: 'projects', baseNames: ['todo-app', 'todo_app', 'todoapp'] },
  { key: 'arde-drdo', dir: 'experience', baseNames: ['arde-drdo', 'drdo'], preferredExt: '.png' },
  { key: 'incubators-systems', dir: 'experience', baseNames: ['incubators-systems', 'incubators'], preferredExt: '.png' },
  { key: 'publication', dir: 'publication', baseNames: ['pashuarogya-paper', 'publication', 'paper'] },
  { key: 'zeal-avishkar', dir: 'achievements', baseNames: ['zeal-avishkar', 'avishkar'] },
  { key: 'sih-2025', dir: 'achievements', baseNames: ['sih-2025', 'sih'] },
  { key: 'prompt-engineering', dir: 'achievements', baseNames: ['prompt-engineering', 'prompt'] }
];

const manifest = {};
const found = [];
const missing = [];

for (const slot of assetSlots) {
  const folderPath = path.join(assetsDir, slot.dir);
  let matched = null;

  if (fs.existsSync(folderPath)) {
    const entries = fs.readdirSync(folderPath);
    for (const baseName of slot.baseNames) {
      for (const ext of allowedExtensions) {
        const candidate = entries.find((file) => file.toLowerCase() === `${baseName}${ext}`.toLowerCase());
        if (candidate) {
          matched = `./assets/${slot.dir}/${candidate}`;
          break;
        }
      }
      if (matched) break;
    }
  }

  if (matched) {
    manifest[slot.key] = matched;
    found.push(`${slot.key} -> ${matched}`);
  } else {
    missing.push(`${slot.key} -> assets/${slot.dir}/${slot.baseNames[0]}${slot.preferredExt || '.jpg'}`);
  }
}

fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

console.log(`Updated assets/manifest.json (${found.length} found, ${missing.length} optional slots remaining).`);
if (found.length) {
  console.log('\nConnected images:');
  found.forEach((line) => console.log(`  [OK] ${line}`));
}
if (missing.length) {
  console.log('\nReady to add whenever you like:');
  missing.forEach((line) => console.log(`  [  ] ${line}`));
}
