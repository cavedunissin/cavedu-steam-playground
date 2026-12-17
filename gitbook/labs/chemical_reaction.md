# 🌋 火山爆發與泡泡反應爐（Chemical Reactions）

> **適合年級**：國小四～六年級 ｜ **主題分類**：基礎化學 #3 ｜ **關鍵字**：`二氧化碳` `氧氣` `助燃性` `溶解與飽和`

一次體驗三個最經典的國小化學實驗：小蘇打＋醋產生二氧化碳吹氣球、雙氧水＋紅蘿蔔造氧氣讓線香復燃、以及熱水提升砂糖溶解度！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/chemical-reaction.html?embed=1" %}
CAVEDU STEAM 實驗室 — 火山爆發與泡泡反應爐
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/chemical-reaction.html](https://cavedunissin.github.io/cavedu-steam-playground/chemical-reaction.html)

## 核心科學原理

- **小蘇打＋醋 → 二氧化碳 (CO₂)**：化學變化產生大量 CO₂ 氣體，能吹脹氣球、製造火山噴發效果，且不可燃、可滅火。
- **雙氧水＋紅蘿蔔 → 氧氣 (O₂)**：紅蘿蔔內的酵素加速雙氧水分解產生氧氣，氧氣具有**助燃性**，能讓快熄滅的線香重新劇烈燃燒！
- **溶解與飽和**：一定水溫下能溶解的砂糖有上限（飽和），但**提高水溫**能大幅增加砂糖的溶解量。

## 課堂動手觀察題

1. 如果只加很多小蘇打、卻只倒一點點白醋，氣球吹得起來嗎？為什麼兩者都要夠量？
2. 氧氣和二氧化碳都是無色無味的氣體，我們怎麼用「線香」區分它們？
3. 在 20°C 冷水裡加 7 匙糖會看到糖沉在杯底，把水溫升高到 80°C 會發生什麼變化？

## 📜 科學家小故事：🫧 普利斯特里（英國化學家）

你喝過氣泡水嗎？發現氧氣的普利斯特里當年住在啤酒廠隔壁，他常去偷接發酵桶冒出的二氧化碳氣體打進清水裡，結果意外發明了全世界第一杯「汽水」！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「火山爆發與泡泡反應爐」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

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

玩懂「火山爆發與泡泡反應爐」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🧪 紫色高麗菜酸鹼變色秀（Acid & Base pH）](acid_base.md)** — 把檸檬汁、汽水、小蘇打、肥皂水滴進紫色高麗菜汁與石蕊試紙，探索彩虹 pH 光譜！
- **[🕯️ 燃燒三要素與滅火挑戰（Fire Triangle）](combustion_triangle.md)** — 蓋玻璃罩隔絕氧氣、灑水降溫低於燃點、移走燃料——親手體驗消防滅火的科學原理！
- **[⚖️ 化學反應式平衡天平（Equation Balancer）](chemical_balancer.md)** — 調整係數平衡水的合成、甲烷燃燒與哈伯法製氨，視覺化驗證原子不滅與質量守恆！
- **[⚖️ 化學平衡與勒沙特列原理（Le Chatelier Equilibrium）](chemical_equilibrium.md)** — 改變溫度與壓力擾動 N₂O₄(無色) ⇌ 2NO₂(紅棕) 平衡管，看氣體顏色即時深淺變化！
