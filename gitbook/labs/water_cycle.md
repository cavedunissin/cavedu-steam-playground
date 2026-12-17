# 🌧️ 水循環與氣象製造機（Water Cycle）

> **適合年級**：國小・氣象水文 ｜ **學科分類**：🌍 地球科學 ｜ **關鍵字**：`水循環` `蒸發凝結` `降雨降雪`

調高日照溫度看海水蒸發成雲、高山降溫變降雪或傾盆大雨，河流回大海完成水循環！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/water-cycle.html?embed=1" %}
CAVEDU STEAM 實驗室 — 水循環與氣象製造機
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/water-cycle.html](https://cavedunissin.github.io/cavedu-steam-playground/water-cycle.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🌧️ 伯納德・帕利西（法國陶藝師）

中世紀歐洲人一直以為河水是從地底神祕無底洞湧出來的，直到 16 世紀一位愛觀察大自然的法國陶藝師帕利西勇敢反駁：「不對！河水全部都是雨水掉下來再流進海裡的！」

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以軌道幾何或大氣地質簡化數值模型模擬「水循環與氣象製造機」，把跨越數百公里與數十年的自然現象濃縮進互動畫布。

```javascript
// 天文軌道／地科系統即時步進
angle += angularVelocity * dt;
const x = cx + orbitR * Math.cos(angle), y = cy + orbitR * Math.sin(angle);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 溫濕度與氣象站感測套件](https://robotkingdom.com.tw/products/?q=%E6%BA%AB%E6%BF%95%E5%BA%A6)** — 接上溫濕度與氣壓感測器，親手組裝一台屬於自己的迷你校園氣象站！
- **🔎 [逛 Boson 科學家套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「水循環與氣象製造機」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🧊 物質三態與分子罐（States of Matter）](states_of_matter.md)** — 加熱或冷卻水、鐵、氧氣，用顯微鏡偷看分子從整齊排隊到自由飛翔的三態變化！
- **[🏖️ 比熱實驗：沙灘為何白天燙腳？（Specific Heat）](specific_heat.md)** — 同時曬海水、沙子與鐵塊！看沙灘白天秒飆高溫吹海風、夜晚降溫吹陸風的比熱秘密！
- **[🌍 地球溫室效應與 CO₂ 平衡（Greenhouse Effect）](carbon_footprint.md)** — 調整大氣 CO₂ 濃度 (180～800 ppm)，觀察紅外線熱能被溫室氣體困住與冰川融化！
- **[🌿 葉片光合作用工廠（Photosynthesis Lab）](photosynthesis.md)** — 調配陽光、CO₂ 與水分，看葉綠體工廠狂冒 O₂ 氧氣氣泡並生產葡萄糖！
