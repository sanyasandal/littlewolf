// Append accepted-change entries to stardust/replica/accepted.json under a mkdir lock
// (parallel archetype agents share the file). Usage: node stardust/scripts/replica-accept.mjs '<json array of entries>'
import fs from 'fs';
const file = 'stardust/replica/accepted.json';
const lock = `${file}.lock`;
const entries = JSON.parse(process.argv[2] || '[]');
for (let i = 0; ; i += 1) {
  try { fs.mkdirSync(lock); break; } catch { if (i > 200) throw new Error('lock timeout'); await new Promise((r) => setTimeout(r, 50)); }
}
try {
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  const key = (e) => `${e.probe || ''}|${e.kind}|${e.text || ''}|${e.root || ''}`;
  const seen = new Set(d.accepted.map(key));
  let added = 0;
  entries.forEach((e) => { if (!seen.has(key(e))) { d.accepted.push(e); added += 1; } });
  fs.writeFileSync(file, `${JSON.stringify(d, null, 2)}\n`);
  console.log(`accepted.json: +${added} (${d.accepted.length} total)`);
} finally { fs.rmdirSync(lock); }
