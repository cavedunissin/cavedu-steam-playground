# 🏖️ 比熱實驗：沙灘為何白天燙腳？（Specific Heat）

> **適合年級**：國中・生活熱學 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`比熱` `海陸風` `溫差`

同時曬海水、沙子與鐵塊！看沙灘白天秒飆高溫吹海風、夜晚降溫吹陸風的比熱秘密！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/specific-heat.html?embed=1" %}
CAVEDU STEAM 實驗室 — 比熱實驗：沙灘為何白天燙腳？
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/specific-heat.html](https://cavedunissin.github.io/cavedu-steam-playground/specific-heat.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🏖️ 布萊克（蘇格蘭化學家）

18 世紀蘇格蘭科學家布萊克發現不同物質升溫難度不同（比熱），而且他超會當好老師——他的實驗室助理兼好友，正是後來改良蒸汽機掀起工業革命的瓦特！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「比熱實驗：沙灘為何白天燙腳？」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

```javascript
// 物理狀態更新與 Canvas 向量渲染
const acc = netForce / mass;
vel += acc * dt; pos += vel * dt;
STEAM.drawArrow(ctx, x1, y1, x2, y2, '#2563eb');
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 防水溫度感測器與熱學數據收集模組](https://robotkingdom.com.tw/products/?q=%E6%BA%AB%E5%BA%A6)** — 同時測量水與沙子的溫度變化，親手驗證比熱差異與海陸風原理！
- **🔎 [逛 Boson 科學套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「比熱實驗：沙灘為何白天燙腳？」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🔥 熱傳導・對流・輻射（Heat Transfer）](heat_transfer.md)** — 銅鐵木棒傳導比賽、熱水上升冷水下降對流循環、黑衣 vs 白衣太陽輻射吸熱一次看懂！
- **[🌧️ 水循環與氣象製造機（Water Cycle）](water_cycle.md)** — 調高日照溫度看海水蒸發成雲、高山降溫變降雪或傾盆大雨，河流回大海完成水循環！
- **[🧊 物質三態與分子罐（States of Matter）](states_of_matter.md)** — 加熱或冷卻水、鐵、氧氣，用顯微鏡偷看分子從整齊排隊到自由飛翔的三態變化！
- **[🌍 地球溫室效應與 CO₂ 平衡（Greenhouse Effect）](carbon_footprint.md)** — 調整大氣 CO₂ 濃度 (180～800 ppm)，觀察紅外線熱能被溫室氣體困住與冰川融化！
