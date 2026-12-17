# 🌍 地球溫室效應與 CO₂ 平衡（Greenhouse Effect）

> **適合年級**：全齡・氣候永續 ｜ **學科分類**：🚀 太空與地科 ｜ **關鍵字**：`溫室效應` `CO2` `氣候變遷`

調整大氣 CO₂ 濃度 (180～800 ppm)，觀察紅外線熱能被溫室氣體困住與冰川融化！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/carbon-footprint.html?embed=1" %}
CAVEDU STEAM 實驗室 — 地球溫室效應與 CO₂ 平衡
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/carbon-footprint.html](https://cavedunissin.github.io/cavedu-steam-playground/carbon-footprint.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🌍 尤妮絲・富特（美國女科學家）

早在 1856 年，美國女科學家尤妮絲・富特就在玻璃筒裡裝進二氧化碳拿去曬太陽，發現它比一般空氣吸熱快得多，成為史上第一個預言「大氣二氧化碳增加會讓地球變暖」的先驅！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：採用 IPCC 對數輻射強迫近似 ΔF = 5.35·ln(CO₂/280) 與平衡升溫模型，並以蒙地卡羅粒子模擬紅外線反射。

```javascript
const ratio = co2 / 280;
const rf = 5.35 * Math.log(ratio);
const tempC = 13.8 + 3.0 * Math.log2(ratio);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 CO₂ 二氧化碳與空氣品質感測模組](https://robotkingdom.com.tw/products/?q=CO2)** — 用實體 CO₂ 感測器量測教室與戶外的二氧化碳 ppm，打造校園氣象監測站！
- **🔎 [逛溫濕度感測器](https://robotkingdom.com.tw/products/?q=%E6%BA%AB%E6%BF%95%E5%BA%A6)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「地球溫室效應與 CO₂ 平衡」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🔥 熱傳導・對流・輻射（Heat Transfer）](heat_transfer.md)** — 銅鐵木棒傳導比賽、熱水上升冷水下降對流循環、黑衣 vs 白衣太陽輻射吸熱一次看懂！
- **[🌧️ 水循環與氣象製造機（Water Cycle）](water_cycle.md)** — 調高日照溫度看海水蒸發成雲、高山降溫變降雪或傾盆大雨，河流回大海完成水循環！
- **[🌿 葉片光合作用工廠（Photosynthesis Lab）](photosynthesis.md)** — 調配陽光、CO₂ 與水分，看葉綠體工廠狂冒 O₂ 氧氣氣泡並生產葡萄糖！
- **[🕯️ 燃燒三要素與滅火挑戰（Fire Triangle）](combustion_triangle.md)** — 蓋玻璃罩隔絕氧氣、灑水降溫低於燃點、移走燃料——親手體驗消防滅火的科學原理！
