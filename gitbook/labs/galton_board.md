# 🎲 高爾頓釘板與常態分布（Galton Board）

> **適合年級**：國高中・機率統計 ｜ **學科分類**：📐 數學與藝術 ｜ **關鍵字**：`高爾頓釘板` `常態分布` `機率`

一口氣倒下 200 顆鋼珠撞擊釘板，親眼見證完全隨機竟自動堆出完美高斯鐘形曲線！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/galton-board.html?embed=1" %}
CAVEDU STEAM 實驗室 — 高爾頓釘板與常態分布
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/galton-board.html](https://cavedunissin.github.io/cavedu-steam-playground/galton-board.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎲 法蘭西斯・高爾頓（英國學者）

達爾文的表弟高爾頓是個超級「量測狂人」：他不只發明釘板展示常態分布，還曾拿小針在口袋裡偷偷戳紙洞，統計演講廳裡觀眾「每分鐘坐立不安幾次」來幫無聊程度打分數！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：讓每顆鋼珠在每層釘子進行 50/50 伯努利隨機左右分支，累積 200 顆後自然收斂成高斯鐘形分布。

```javascript
for (let row = 0; row < ROWS; row++) {
  slot += Math.random() < 0.5 ? 0 : 1;
}
bins[slot]++; // 二項分布逼近常態分布
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 BBC micro:bit 創意數學與幾何互動套件](https://robotkingdom.com.tw/products/?q=microbit)** — 結合程式邏輯、LED 矩陣與感測器，讓數學規律、機率與幾何藝術在手上活起來！
- **🔎 [逛 Arduino 套件](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「高爾頓釘板與常態分布」後，推薦接著挑戰這 4 個相關互動實驗：

- **[☢️ 放射性衰變與半衰期（Half-Life Decay）](radioactive_decay.md)** — 模擬 100 顆放射性原子核量子隨機衰變，對照理論指數曲線 N(t)=N₀(½)^(t/T)！
- **[👾 康威生命遊戲細胞自動機（Conway Game of Life）](game_of_life.md)** — 點擊格子畫細胞或放入飛行滑翔機！看 4 條超簡單規則如何湧現出如活物般的演化！
- **[📊 音樂排序演算法競速（Musical Sorting Race）](sorting_race.md)** — 邊聽清脆音階邊看「氣泡排序 O(N²)」與「快速排序 O(N log N)」把彩虹柱子排得整整齊齊！
- **[🧠 AI 神經元分類器遊樂場（AI Perceptron）](neural_perceptron.md)** — 調整權重與偏差值，或點「✨ 自動訓練」看 AI 神經元畫出決策線把貓咪與狗狗完美分開！
