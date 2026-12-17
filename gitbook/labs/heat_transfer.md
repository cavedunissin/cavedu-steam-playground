# 🔥 熱傳導・對流・輻射（Heat Transfer）

> **適合年級**：國小五年級 ｜ **學科分類**：⚡ 基礎物理 ｜ **關鍵字**：`熱傳導` `熱對流` `熱輻射`

銅鐵木棒傳導比賽、熱水上升冷水下降對流循環、黑衣 vs 白衣太陽輻射吸熱一次看懂！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/heat-transfer.html?embed=1" %}
CAVEDU STEAM 實驗室 — 熱傳導・對流・輻射
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/heat-transfer.html](https://cavedunissin.github.io/cavedu-steam-playground/heat-transfer.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🧣 傅立葉（法國數學家）

研究熱傳導方程式的傅立葉超怕冷！他常年在夏天也穿著厚重毛大衣、把房間烤得像三溫暖，因為他堅信高溫能治百病——結果每天把自己悶得滿頭大汗還是寫出了偉大熱力學！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「熱傳導・對流・輻射」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

```javascript
// 物理狀態更新與 Canvas 向量渲染
const acc = netForce / mass;
vel += acc * dt; pos += vel * dt;
STEAM.drawArrow(ctx, x1, y1, x2, y2, '#2563eb');
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 溫度感測器與熱學實驗模組](https://robotkingdom.com.tw/products/?q=%E6%BA%AB%E5%BA%A6)** — 用數位溫度感測器即時記錄不同材質的升溫曲線，做一場真正的科學對照實驗！
- **🔎 [逛 Boson 科學套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「熱傳導・對流・輻射」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🏖️ 比熱實驗：沙灘為何白天燙腳？（Specific Heat）](specific_heat.md)** — 同時曬海水、沙子與鐵塊！看沙灘白天秒飆高溫吹海風、夜晚降溫吹陸風的比熱秘密！
- **[🧊 物質三態與分子罐（States of Matter）](states_of_matter.md)** — 加熱或冷卻水、鐵、氧氣，用顯微鏡偷看分子從整齊排隊到自由飛翔的三態變化！
- **[🌍 地球溫室效應與 CO₂ 平衡（Greenhouse Effect）](carbon_footprint.md)** — 調整大氣 CO₂ 濃度 (180～800 ppm)，觀察紅外線熱能被溫室氣體困住與冰川融化！
- **[💨 理想氣體方程式 PV=nRT（Ideal Gas Law）](ideal_gas.md)** — 壓縮體積 V、加熱溫度 T、增減莫耳數 n，透過分子碰撞與壓力表即時驗證 PV=nRT！
