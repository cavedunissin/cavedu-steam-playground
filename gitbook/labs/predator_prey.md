# 🦊 草原生態系：狐狸與兔子（Predator-Prey Cycle）

> **適合年級**：國中・生態平衡 ｜ **學科分類**：🌱 生物 ｜ **關鍵字**：`生態平衡` `食物鏈` `族群消長`

野放兔子或狐狸！觀察大草原上掠食者與獵物互相牽制的經典生態動態平衡波浪！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/predator-prey.html?embed=1" %}
CAVEDU STEAM 實驗室 — 草原生態系：狐狸與兔子
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/predator-prey.html](https://cavedunissin.github.io/cavedu-steam-playground/predator-prey.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🦊 洛特卡與沃爾泰拉

數學家沃爾泰拉當年發現一戰期間停戰不捕魚，海裡反而是「兇猛鯊魚變多、食用小魚變少」！他算出一套掠食者與獵物方程式，後來發現這組波浪也完美解釋了加拿大百年兔子和山貓的毛皮交易紀錄！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以生理週期／族群耦合模型結合互動顯微繪圖呈現「草原生態系：狐狸與兔子」，讓生命現象的動態平衡一目了然。

```javascript
// 生物動態系統模擬
phase = (phase + rate * dt) % 1;
renderBioSystem(ctx, phase, intensity);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 DFRobot Boson 生物與自然科學感測套件](https://robotkingdom.com.tw/products/?q=Boson)** — 用心率、光照、土壤濕度等安全模組，親手量測動植物與人體的生命現象數據！
- **🔎 [逛感測器專區](https://robotkingdom.com.tw/products/?q=%E6%84%9F%E6%B8%AC%E5%99%A8)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「草原生態系：狐狸與兔子」後，推薦接著挑戰這 4 個相關互動實驗：

- **[⚖️ 化學平衡與勒沙特列原理（Le Chatelier Equilibrium）](chemical_equilibrium.md)** — 改變溫度與壓力擾動 N₂O₄(無色) ⇌ 2NO₂(紅棕) 平衡管，看氣體顏色即時深淺變化！
- **[👾 康威生命遊戲細胞自動機（Conway Game of Life）](game_of_life.md)** — 點擊格子畫細胞或放入飛行滑翔機！看 4 條超簡單規則如何湧現出如活物般的演化！
- **[🌿 葉片光合作用工廠（Photosynthesis Lab）](photosynthesis.md)** — 調配陽光、CO₂ 與水分，看葉綠體工廠狂冒 O₂ 氧氣氣泡並生產葡萄糖！
- **[❤️ 心臟跳動與血液循環（Heart & Circulation）](heart_circulation.md)** — 從熟睡切換到百米衝刺！看即時心電圖 (ECG) 狂飆、充氧紅血與缺氧藍血雙循環奔跑！
