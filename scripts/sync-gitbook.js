const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const sandbox = {
  window: { location: { search: '' } },
  document: { body: { classList: { add() {} } }, readyState: 'complete' },
  URLSearchParams
};
vm.runInNewContext(fs.readFileSync(path.join(root, 'catalog.js'), 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(root, 'steam-common.js'), 'utf8'), sandbox);
const catalog = sandbox.window.STEAM_CATALOG;
const getRelated = sandbox.window.STEAM.getRelatedLabs;
const getRk = sandbox.window.STEAM.getRobotKingdomRec;
const getTech = sandbox.window.STEAM.getKeyTech;
const stories = sandbox.window.STEAM.SCIENTIST_STORIES || {};
const baseUrl = 'https://cavedunissin.github.io/cavedu-steam-playground/';

let missingStories = 0;
let rkCount = 0;
for (const it of catalog) {
  const slug = it.id.replace(/-/g, '_');
  const mdPath = path.join(root, 'gitbook', 'labs', `${slug}.md`);
  const related = getRelated(it.id);
  const st = stories[it.id];
  const rk = getRk(it.id);
  const kt = getTech ? getTech(it.id) : null;
  if (rk && rk.url) rkCount++;
  if (!st) {
    console.error('MISSING SCIENTIST STORY FOR:', it.id);
    missingStories++;
  }
  const storyBlock = st
    ? `\n## 📜 科學家小故事：${st.emoji} ${st.who}\n\n${st.story}\n\n> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！\n`
    : '';
  const techBlock = kt
    ? `\n## 💻 關鍵技術與核心程式碼\n\n- **一句話看懂關鍵技術**：${kt.tech}\n\n\`\`\`javascript\n${kt.code}\n\`\`\`\n`
    : '';
  const rkBlock = rk
    ? `\n## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）\n\n想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：\n\n- **[🛒 ${rk.name}](${rk.url})** — ${rk.desc}\n` +
      (rk.browseUrl && rk.browseUrl !== rk.url ? `- **🔎 [${rk.browseLabel || '逛更多相關教具'}](${rk.browseUrl})**\n` : '')
    : '';
  const relatedBlock = `${storyBlock}${techBlock}${rkBlock}\n## 📚 延伸閱讀：我還可以做什麼？\n\n玩懂「${it.title}」後，推薦接著挑戰這 ${related.length} 個相關互動實驗：\n\n` +
    related.map((r) => `- **[${r.emoji} ${r.title}（${r.en}）](${r.id.replace(/-/g, '_')}.md)** — ${r.summary}`).join('\n') +
    '\n';

  if (!fs.existsSync(mdPath)) {
    const md = `# ${it.emoji} ${it.title}（${it.en}）

> **適合年級**：${it.grade} ｜ **學科分類**：${it.categoryLabel} ｜ **關鍵字**：${it.tags.map((t) => '`' + t + '`').join(' ')}

${it.summary}

## 即時互動實驗（GitBook 內嵌）

{% embed url="${baseUrl}${it.file}?embed=1" %}
CAVEDU STEAM 實驗室 — ${it.title}
{% endembed %}

- **全螢幕開啟（含 10 分鐘實驗數據紀錄表、惡搞彩蛋與隨堂測驗）**：[${baseUrl}${it.file}](${baseUrl}${it.file})

## 課堂 10 分鐘操作與觀察重點

1. 先以預設參數按「📸 記錄這組實驗數據」建立對照基準，再單獨改變 1 個變因記錄至少 3 組數據比較。
2. 挑戰極端數值或臨界狀態，完成頁面下方的「🧩 隨堂破關小測驗」並匯出 CSV 實驗紀錄。
${relatedBlock}`;
    fs.writeFileSync(mdPath, md, 'utf8');
  } else {
    let existing = fs.readFileSync(mdPath, 'utf8');
    const storyMarker = '\n## 📜 科學家小故事：';
    const relMarker = '\n## 📚 延伸閱讀：我還可以做什麼？';
    if (existing.includes(storyMarker)) {
      existing = existing.slice(0, existing.indexOf(storyMarker));
    } else if (existing.includes(relMarker)) {
      existing = existing.slice(0, existing.indexOf(relMarker));
    }
    fs.writeFileSync(mdPath, existing.trimEnd() + '\n' + relatedBlock, 'utf8');
  }
}

const groups = [
  { filter: (x) => x.category === 'sound', title: '🎵 聲音與音樂聲學合成' },
  { filter: (x) => x.category === 'tech', title: '⚙️ 生活科技與簡單機械' },
  { filter: (x) => x.category === 'electronics', title: '🔌 電路與電子（防爆・創客・邏輯閘）' },
  { filter: (x) => x.category === 'physics' && x.level === 'elementary', title: '⚡ 國小基礎物理' },
  { filter: (x) => x.category === 'physics' && x.level !== 'elementary', title: '⚡ 國高中物理與波動電磁' },
  { filter: (x) => x.category === 'chemistry' && x.level === 'elementary', title: '🧪 國小基礎化學' },
  { filter: (x) => x.category === 'chemistry' && x.level !== 'elementary', title: '🧪 國高中化學與電化學' },
  { filter: (x) => x.category === 'earth', title: '🚀 太空火箭與地球科學' },
  { filter: (x) => x.category === 'biology', title: '🌱 生物與顯微世界' },
  { filter: (x) => x.category === 'math', title: '📐 數學幾何、分形與機率' },
  { filter: (x) => x.category === 'ai', title: '🤖 AI 機器學習與資訊科學' }
];

let sum = '# Table of contents\n\n* [CAVEDU K-12 STEAM 互動科學實驗室](README.md)\n';
for (const g of groups) {
  const list = catalog.filter(g.filter);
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
errors += missingStories;
console.log(`Verified ${htmlFiles.length} HTML files, ${mdLinks.length} GitBook links, ${Object.keys(stories).length} Scientist Stories, ${rkCount} Robot Kingdom links, and ${catalog.length} Related-Reading graphs. Errors: ${errors}`);
process.exit(errors ? 1 : 0);
