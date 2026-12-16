const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'catalog.js'), 'utf8'), sandbox);
const catalog = sandbox.window.STEAM_CATALOG;
const baseUrl = 'https://cavedunissin.github.io/cavedu-steam-playground/';

for (const it of catalog) {
  const slug = it.id.replace(/-/g, '_');
  const mdPath = path.join(root, 'gitbook', 'labs', `${slug}.md`);
  if (!fs.existsSync(mdPath)) {
    const md = `# ${it.emoji} ${it.title}（${it.en}）

> **適合年級**：${it.grade} ｜ **學科分類**：${it.categoryLabel} ｜ **關鍵字**：${it.tags.map((t) => '`' + t + '`').join(' ')}

${it.summary}

## 即時互動實驗（GitBook 內嵌）

{% embed url="${baseUrl}${it.file}?embed=1" %}
CAVEDU STEAM 實驗室 — ${it.title}
{% endembed %}

- **全螢幕開啟**：[${baseUrl}${it.file}](${baseUrl}${it.file})

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。
`;
    fs.writeFileSync(mdPath, md, 'utf8');
  }
}

const groups = [
  { key: 'tech', title: '⚙️ 生活科技' },
  { key: 'physics', title: '⚡ 基礎物理' },
  { key: 'electronics', title: '🔌 電路與電子' },
  { key: 'chemistry', title: '🧪 基礎化學' }
];

let sum = '# Table of contents\n\n* [CAVEDU 小小科學家 STEAM 互動實驗室](README.md)\n';
for (const g of groups) {
  const list = catalog.filter((x) => x.category === g.key);
  if (!list.length) continue;
  sum += `\n## ${g.title}（${list.length}）\n\n`;
  for (const it of list) {
    sum += `* [${it.title}（${it.en}）](labs/${it.id.replace(/-/g, '_')}.md)\n`;
  }
}
fs.writeFileSync(path.join(root, 'gitbook', 'SUMMARY.md'), sum, 'utf8');

// Verify all HTML inline scripts, JS files, and GitBook links
const htmlFiles = fs.readdirSync(root).filter((f) => f.endsWith('.html'));
let errors = 0;
for (const f of htmlFiles) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m, i) => {
    try {
      new vm.Script(m[1], { filename: `${f}#script${i}` });
    } catch (e) {
      console.error('SYNTAX ERROR in', f, e.message);
      errors++;
    }
  });
}
for (const js of ['catalog.js', 'steam-common.js']) {
  try {
    new vm.Script(fs.readFileSync(path.join(root, js), 'utf8'), { filename: js });
  } catch (e) {
    console.error('SYNTAX ERROR in', js, e.message);
    errors++;
  }
}
const mdLinks = [...sum.matchAll(/\(([^)]+\.md)\)/g)].map((m) => m[1]);
for (const rel of mdLinks) {
  if (!fs.existsSync(path.join(root, 'gitbook', rel))) {
    console.error('MISSING MD:', rel);
    errors++;
  }
}
console.log(`Verified ${htmlFiles.length} HTML files and ${mdLinks.length} GitBook links. Errors: ${errors}`);
process.exit(errors ? 1 : 0);
