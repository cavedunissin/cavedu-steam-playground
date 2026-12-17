# 🌀 萬花尺齒輪曲線藝術（Spirograph Art）

> **適合年級**：全齡・幾何藝術 ｜ **學科分類**：📐 數學與藝術 ｜ **關鍵字**：`萬花尺` `最大公因數` `曼陀羅`

調整外圈與內齒輪齒數畫出彩虹幾何曼陀羅，發現最大公因數 (GCD) 如何決定花瓣數！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/spirograph.html?embed=1" %}
CAVEDU STEAM 實驗室 — 萬花尺齒輪曲線藝術
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/spirograph.html](https://cavedunissin.github.io/cavedu-steam-playground/spirograph.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🌀 丹尼斯・費雪（英國工程師）

萬花尺原本是英國工程師丹尼斯・費雪在 1965 年為了幫自己畫精密機械圖而發明的工具，結果他拿回家給小朋友試畫，小孩玩到不肯睡覺，最後變成賣出數千萬套的世紀經典玩具！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以內擺線參數方程式 (R−r)cosθ + d·cos((R−r)θ/r) 逐點繪製齒輪萬花尺曲線，並用最大公因數計算花瓣週期。

```javascript
const k = (R - r) / r;
const x = cx + (R - r) * Math.cos(t) + d * Math.cos(k * t);
const y = cy + (R - r) * Math.sin(t) - d * Math.sin(k * t);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 BBC micro:bit 創意數學與幾何互動套件](https://robotkingdom.com.tw/products/?q=microbit)** — 結合程式邏輯、LED 矩陣與感測器，讓數學規律、機率與幾何藝術在手上活起來！
- **🔎 [逛 Arduino 套件](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「萬花尺齒輪曲線藝術」後，推薦接著挑戰這 4 個相關互動實驗：

- **[⚙️ 齒輪魔法工坊（Gears）](gears.md)** — 自由組合 2～4 顆大小齒輪，觀察轉向交替、齒輪比、轉速變快與扭力放大！
- **[🎸 和弦共振與利薩如幾何（Chord Lissajous）](chord_harmony.md)** — 彈奏八度、五度、大三度與不協和音程，看利薩如曲線如何揭開和諧的整數比之美！
- **[🌳 遞迴分形魔法樹（Fractal Tree）](fractal_tree.md)** — 調整分枝角度與遞迴層數 (1～11 層)，用簡單數學規則瞬間長出隨風搖曳的大橡樹與櫻花！
- **[🪞 平面鏡萬花筒反射角（Mirror Kaleidoscope）](mirror_kaleidoscope.md)** — 在畫布上隨手畫彩虹線！改變兩面鏡子夾角，即時反射出 4～12 份魔幻萬花筒花紋！
