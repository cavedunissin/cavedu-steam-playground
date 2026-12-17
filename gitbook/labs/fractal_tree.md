# 🌳 遞迴分形魔法樹（Fractal Tree）

> **適合年級**：全齡・分形幾何 ｜ **學科分類**：📐 數學與藝術 ｜ **關鍵字**：`分形` `遞迴` `數學藝術`

調整分枝角度與遞迴層數 (1～11 層)，用簡單數學規則瞬間長出隨風搖曳的大橡樹與櫻花！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/fractal-tree.html?embed=1" %}
CAVEDU STEAM 實驗室 — 遞迴分形魔法樹
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/fractal-tree.html](https://cavedunissin.github.io/cavedu-steam-playground/fractal-tree.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🌳 曼德布洛特（分形幾何之父）

數學家曼德布洛特曾提出一個腦洞大開的問題：「英國的海岸線到底有多長？」答案竟然是——看你拿多小的尺量！尺越短量出來越長，這就是大自然裡花椰菜、閃電和樹枝都藏著的「分形」魔法！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：使用遞迴函數搭配 Canvas 座標旋轉 (ctx.rotate) 與長度縮放，僅 8 行程式即可長出對稱分形樹冠。

```javascript
function branch(len, depth) {
  ctx.lineTo(0, -len); ctx.translate(0, -len);
  if (depth <= 0) return;
  ctx.save(); ctx.rotate(angle); branch(len * 0.72, depth - 1); ctx.restore();
}
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 BBC micro:bit 創意數學與幾何互動套件](https://robotkingdom.com.tw/products/?q=microbit)** — 結合程式邏輯、LED 矩陣與感測器，讓數學規律、機率與幾何藝術在手上活起來！
- **🔎 [逛 Arduino 套件](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「遞迴分形魔法樹」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌀 萬花尺齒輪曲線藝術（Spirograph Art）](spirograph.md)** — 調整外圈與內齒輪齒數畫出彩虹幾何曼陀羅，發現最大公因數 (GCD) 如何決定花瓣數！
- **[🪞 平面鏡萬花筒反射角（Mirror Kaleidoscope）](mirror_kaleidoscope.md)** — 在畫布上隨手畫彩虹線！改變兩面鏡子夾角，即時反射出 4～12 份魔幻萬花筒花紋！
- **[💎 食鹽與明礬結晶養成（Crystal Growing）](crystal_growing.md)** — 比較慢慢冷卻 vs 急速冰鎮，親手養出巨大透亮的紫藍明礬八面體寶石結晶！
- **[👾 康威生命遊戲細胞自動機（Conway Game of Life）](game_of_life.md)** — 點擊格子畫細胞或放入飛行滑翔機！看 4 條超簡單規則如何湧現出如活物般的演化！
