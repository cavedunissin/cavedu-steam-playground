# 👾 康威生命遊戲細胞自動機（Conway Game of Life）

> **適合年級**：全齡・人工生命 ｜ **學科分類**：🤖 AI 與資訊 ｜ **關鍵字**：`生命遊戲` `細胞自動機` `湧現現象`

點擊格子畫細胞或放入飛行滑翔機！看 4 條超簡單規則如何湧現出如活物般的演化！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/game-of-life.html?embed=1" %}
CAVEDU STEAM 實驗室 — 康威生命遊戲細胞自動機
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/game-of-life.html](https://cavedunissin.github.io/cavedu-steam-playground/game-of-life.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：👾 約翰・康威（英國數學家）

數學家康威 1970 年和學生在休息室用「圍棋棋盤和茶杯」手擺出生命遊戲！最搞笑的是，康威晚年一度有點討厭這遊戲，因為大家每次見到他都只聊生命遊戲，忽略他其他更深奧的數學研究！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以雙緩衝二維陣列同步計算每格 8 鄰居存活數，嚴格套用康威 4 條演化規則湧現滑翔機與振盪器。

```javascript
const alive = grid[r][c];
next[r][c] = alive ? (neighbors === 2 || neighbors === 3 ? 1 : 0)
                   : (neighbors === 3 ? 1 : 0);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 BBC micro:bit LED 矩陣與創意程式套件](https://robotkingdom.com.tw/products/?q=microbit)** — 在 micro:bit 的 5×5 LED 燈陣列上跑起迷你康威生命遊戲！
- **🔎 [逛樹莓派專區](https://robotkingdom.com.tw/products/?q=Raspberry%20Pi)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「康威生命遊戲細胞自動機」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🦊 草原生態系：狐狸與兔子（Predator-Prey Cycle）](predator_prey.md)** — 野放兔子或狐狸！觀察大草原上掠食者與獵物互相牽制的經典生態動態平衡波浪！
- **[🌳 遞迴分形魔法樹（Fractal Tree）](fractal_tree.md)** — 調整分枝角度與遞迴層數 (1～11 層)，用簡單數學規則瞬間長出隨風搖曳的大橡樹與櫻花！
- **[🧬 DNA 雙股螺旋配對遊戲（DNA Base Pairing）](dna_builder.md)** — 按 A↔T、C↔G 互補規則親手接起整條旋轉中的 DNA 雙股螺旋，解鎖生命複製密碼！
- **[💻 二進位燈泡與 ASCII 轉換器（Binary 8-Bit Lab）](binary_counter.md)** — 點擊 8 顆二進位燈泡 (128~1) 拼出十進位數字與 ASCII 字母，挑戰隨機目標數字！
