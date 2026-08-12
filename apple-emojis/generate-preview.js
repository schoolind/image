const fs = require('fs');
const path = require('path');

const metadata = JSON.parse(fs.readFileSync(path.join(__dirname, 'metadata.json'), 'utf8'));

const emojisByGroup = {};
for (const [id, data] of Object.entries(metadata)) {
  const group = data.group || 'Unknown';
  if (!emojisByGroup[group]) emojisByGroup[group] = [];
  emojisByGroup[group].push({ id, ...data });
}

let html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Apple Emojis Preview</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, sans-serif; background: #1a1a2e; color: #eee; padding: 20px; }
    h1 { text-align: center; margin-bottom: 20px; }
    .group { margin-bottom: 40px; }
    .group h2 { color: #e94560; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid #e94560; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(80px, 1fr)); gap: 10px; }
    .card { background: #16213e; border-radius: 10px; padding: 10px; text-align: center; transition: transform 0.2s; cursor: pointer; }
    .card:hover { transform: translateY(-5px); box-shadow: 0 5px 20px rgba(233,69,96,0.3); }
    .card img { width: 48px; height: 48px; }
    .card .name { font-size: 0.65rem; color: #a0a0a0; margin-top: 5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  </style>
</head>
<body>
  <h1>🍎 Apple Emojis</h1>
  <p style="text-align:center;color:#a0a0a0;margin-bottom:30px">${Object.keys(metadata).length} emojis</p>
`;

for (const [group, emojis] of Object.entries(emojisByGroup).sort()) {
  html += `<div class="group"><h2>${group}</h2><div class="grid">`;
  for (const e of emojis) {
    html += `<div class="card" title="${e.name}"><img src="${e.id}.png" alt="${e.name}" loading="lazy"><div class="name">${e.name}</div></div>`;
  }
  html += `</div></div>`;
}

html += `</body></html>`;
fs.writeFileSync(path.join(__dirname, 'preview.html'), html);
console.log('Preview created!');
