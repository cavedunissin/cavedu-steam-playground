# 🌿 葉片光合作用工廠（Photosynthesis Lab）

> **適合年級**：國小・國中生物 ｜ **學科分類**：🌱 生物 ｜ **關鍵字**：`光合作用` `葉綠體` `產氧氣泡`

調配陽光、CO₂ 與水分，看葉綠體工廠狂冒 O₂ 氧氣氣泡並生產葡萄糖！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/photosynthesis.html?embed=1" %}
CAVEDU STEAM 實驗室 — 葉片光合作用工廠
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/photosynthesis.html](https://cavedunissin.github.io/cavedu-steam-playground/photosynthesis.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🌿 英格豪斯（荷蘭醫師）

1779 年英格豪斯把植物泡在水裡曬太陽，做超過 500 次實驗，終於發現植物只有在「有陽光」的綠色葉片才會吐出氧氣泡泡；晚上關燈植物其實也跟我們一樣在呼吸喔！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以生理週期／族群耦合模型結合互動顯微繪圖呈現「葉片光合作用工廠」，讓生命現象的動態平衡一目了然。

```javascript
// 生物動態系統模擬
phase = (phase + rate * dt) % 1;
renderBioSystem(ctx, phase, intensity);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 智慧植栽：土壤濕度與光照感測套件](https://robotkingdom.com.tw/products/?q=%E5%9C%9F%E5%A3%A4)** — 用光照與土壤濕度感測器幫教室盆栽打造自動澆水與光合作用監測系統！
- **🔎 [逛 Boson 科學家套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「葉片光合作用工廠」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🔬 虛擬顯微鏡：動植物細胞（Virtual Microscope）](cell_microscope.md)** — 轉動調節輪把模糊玻片對焦到超高清！切換 40×～400× 比較植物細胞壁、葉綠體與動物細胞！
- **[🌍 地球溫室效應與 CO₂ 平衡（Greenhouse Effect）](carbon_footprint.md)** — 調整大氣 CO₂ 濃度 (180～800 ppm)，觀察紅外線熱能被溫室氣體困住與冰川融化！
- **[🌧️ 水循環與氣象製造機（Water Cycle）](water_cycle.md)** — 調高日照溫度看海水蒸發成雲、高山降溫變降雪或傾盆大雨，河流回大海完成水循環！
- **[🦊 草原生態系：狐狸與兔子（Predator-Prey Cycle）](predator_prey.md)** — 野放兔子或狐狸！觀察大草原上掠食者與獵物互相牽制的經典生態動態平衡波浪！
