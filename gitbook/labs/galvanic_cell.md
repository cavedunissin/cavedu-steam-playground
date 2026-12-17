# 🔋 鋅銅電池與電化學（Daniell Galvanic Cell）

> **適合年級**：高三選修化學 ｜ **學科分類**：🧪 化學 ｜ **關鍵字**：`鋅銅電池` `鹽橋` `氧化還原`

觀察 Zn/Cu 電池電子流向、鋅片變薄與銅片變厚，拔除鹽橋立即斷路歸零！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/galvanic-cell.html?embed=1" %}
CAVEDU STEAM 實驗室 — 鋅銅電池與電化學
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/galvanic-cell.html](https://cavedunissin.github.io/cavedu-steam-playground/galvanic-cell.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🐸 伽伐尼與伏打（義大利）

電池竟然是從「青蛙腿」誕生的！解剖學家伽伐尼用銅鉤和鐵刀碰到死青蛙腿時，青蛙竟然踢腿了！伏打研究後證明不是青蛙有魔法，而是「兩種不同金屬＋電解液」能發電，進而發明電池！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「鋅銅電池與電化學」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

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

玩懂「鋅銅電池與電化學」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🫧 水的電解實驗（Electrolysis of Water）](electrolysis_water.md)** — 通電分解水分子，親眼驗證「正氧負氫、氫二氧一」2:1 體積比並點火／線香檢驗！
- **[⛓️ 鐵釘生鏽大對決（Rusting Lab）](rusting_lab.md)** — 4 根試管快轉 7 天對照實驗！驗證水與氧氣缺一不可，並幫鐵釘塗上防鏽油漆！
- **[💡 簡易電路串並聯（Series & Parallel）](circuits.md)** — 比較燈泡串聯與並聯亮度，還能直接拔掉一顆燈泡，親眼看串聯全滅 vs 並聯照常發光！
- **[⚡ 歐姆定律與電功率（Ohm Law）](ohms_law.md)** — 調整電壓 V 與電阻 R，即時繪製 V-I 直線並計算電功率 P，過載時電阻會發紅冒煙！
