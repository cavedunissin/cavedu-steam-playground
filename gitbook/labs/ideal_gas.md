# 💨 理想氣體方程式 PV=nRT（Ideal Gas Law）

> **適合年級**：高二選修化學 ｜ **學科分類**：🧪 化學 ｜ **關鍵字**：`PV=nRT` `波以耳定律` `查理定律`

壓縮體積 V、加熱溫度 T、增減莫耳數 n，透過分子碰撞與壓力表即時驗證 PV=nRT！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/ideal-gas.html?embed=1" %}
CAVEDU STEAM 實驗室 — 理想氣體方程式 PV=nRT
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/ideal-gas.html](https://cavedunissin.github.io/cavedu-steam-playground/ideal-gas.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：💨 波以耳與查理

查理定律的發現者雅克・查理本人就是個熱氣球狂熱者！1783 年他搭自己做的氫氣球降落在法國鄉下，結果農民以為那是從天而降的恐怖大怪獸，竟然拿草叉衝上去把氣球戳破！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「理想氣體方程式 PV=nRT」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

```javascript
// 化學狀態與粒子模擬
particles.forEach((p) => { p.x += p.vx * tempFactor; p.y += p.vy * tempFactor; });
updateReactionColor(ctx, concentration, temperature);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 DFRobot Boson 科學家套件（酸鹼・導電・水質實驗）](https://robotkingdom.com.tw/products/?q=Boson)** — 內含 pH、導電度、溫度等科學感測模組，讓自然與化學實驗升級成數位科展等級！
- **🔎 [逛水質與環境感測器](https://robotkingdom.com.tw/products/?q=%E6%B0%B4%E8%B3%AA)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「理想氣體方程式 PV=nRT」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🧊 物質三態與分子罐（States of Matter）](states_of_matter.md)** — 加熱或冷卻水、鐵、氧氣，用顯微鏡偷看分子從整齊排隊到自由飛翔的三態變化！
- **[⚖️ 化學平衡與勒沙特列原理（Le Chatelier Equilibrium）](chemical_equilibrium.md)** — 改變溫度與壓力擾動 N₂O₄(無色) ⇌ 2NO₂(紅棕) 平衡管，看氣體顏色即時深淺變化！
- **[🌊 液體壓力與帕斯卡千斤頂（Pascal Hydraulic）](fluid_pressure.md)** — 調整大小活塞面積比，靠帕斯卡液壓原理用小力氣輕鬆把重汽車頂起來！
- **[🔥 熱傳導・對流・輻射（Heat Transfer）](heat_transfer.md)** — 銅鐵木棒傳導比賽、熱水上升冷水下降對流循環、黑衣 vs 白衣太陽輻射吸熱一次看懂！
