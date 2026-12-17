# 🕯️ 燃燒三要素與滅火挑戰（Fire Triangle）

> **適合年級**：國小六年級 ｜ **學科分類**：🧪 基礎化學 ｜ **關鍵字**：`燃燒三要素` `氧氣` `滅火原理`

蓋玻璃罩隔絕氧氣、灑水降溫低於燃點、移走燃料——親手體驗消防滅火的科學原理！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/combustion-triangle.html?embed=1" %}
CAVEDU STEAM 實驗室 — 燃燒三要素與滅火挑戰
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/combustion-triangle.html](https://cavedunissin.github.io/cavedu-steam-playground/combustion-triangle.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🕯️ 拉瓦節（近代化學之父）

以前大家以為東西能燃燒是因為裡面藏著一種叫「燃素」的神秘幽靈，直到拉瓦節用超精密天平證明：燃燒其實只是物質和「氧氣」結合，直接把燃素幽靈送進歷史博物館！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「燃燒三要素與滅火挑戰」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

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

玩懂「燃燒三要素與滅火挑戰」後，推薦接著挑戰這 4 個相關互動實驗：

- **[⛓️ 鐵釘生鏽大對決（Rusting Lab）](rusting_lab.md)** — 4 根試管快轉 7 天對照實驗！驗證水與氧氣缺一不可，並幫鐵釘塗上防鏽油漆！
- **[🌋 火山爆發與泡泡反應爐（Chemical Reactions）](chemical_reaction.md)** — 小蘇打加醋吹氣球、雙氧水遇紅蘿蔔產生氧氣、糖在水中的溶解飽和度一次玩透！
- **[🎆 煙火焰色反應實驗室（Flame Test Fireworks）](fireworks_flame.md)** — 把鈉(黃)、銅(藍綠)、鍶(紅)、鋇(綠)、鉀(紫)射向夜空引爆，綻放真實金屬焰色煙火秀！
- **[🌍 地球溫室效應與 CO₂ 平衡（Greenhouse Effect）](carbon_footprint.md)** — 調整大氣 CO₂ 濃度 (180～800 ppm)，觀察紅外線熱能被溫室氣體困住與冰川融化！
