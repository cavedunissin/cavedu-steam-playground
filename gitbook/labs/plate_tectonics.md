# 🌋 板塊運動與地震模擬器（Plate Tectonics）

> **適合年級**：國中・台灣地質 ｜ **學科分類**：🌍 地球科學 ｜ **關鍵字**：`板塊運動` `造山` `地震波`

親手推擠板塊造出台灣玉山高山、拉開中洋脊湧出岩漿，或觸發錯動斷層大地震波！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/plate-tectonics.html?embed=1" %}
CAVEDU STEAM 實驗室 — 板塊運動與地震模擬器
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/plate-tectonics.html](https://cavedunissin.github.io/cavedu-steam-playground/plate-tectonics.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🌋 韋格納（德國氣象學家）

1912 年韋格納看著世界地圖覺得南美洲和非洲像拼圖一樣能合起來，提出「大陸漂移說」。當時地質學界全場嘲笑他，直到他過世 30 年後海底探測才證明：他是對的！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以軌道幾何或大氣地質簡化數值模型模擬「板塊運動與地震模擬器」，把跨越數百公里與數十年的自然現象濃縮進互動畫布。

```javascript
// 天文軌道／地科系統即時步進
angle += angularVelocity * dt;
const x = cx + orbitR * Math.cos(angle), y = cy + orbitR * Math.sin(angle);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 震動與加速度地震警報實驗模組](https://robotkingdom.com.tw/products/?q=%E9%9C%87%E5%8B%95)** — 用震動感測器與蜂鳴器，打造桌面上會即時響鈴的迷你地震警報器！
- **🔎 [逛 micro:bit 套件](https://robotkingdom.com.tw/products/?q=microbit)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「板塊運動與地震模擬器」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌉 塔科馬共振吊橋實驗（Resonance Bridge）](resonance_bridge.md)** — 調整陣風脈動頻率對準 2.5 Hz 自然頻率，親眼見證微風也能讓鋼鐵吊橋劇烈共振！
- **[🌧️ 水循環與氣象製造機（Water Cycle）](water_cycle.md)** — 調高日照溫度看海水蒸發成雲、高山降溫變降雪或傾盆大雨，河流回大海完成水循環！
- **[🌍 地球溫室效應與 CO₂ 平衡（Greenhouse Effect）](carbon_footprint.md)** — 調整大氣 CO₂ 濃度 (180～800 ppm)，觀察紅外線熱能被溫室氣體困住與冰川融化！
- **[🕳️ 黑洞重力井與光線彎曲（Black Hole Lensing）](gravity_well.md)** — 發射雷射光束擦過超大質量黑洞，見證時空彎曲重力透鏡與事件視界吞噬奇觀！
