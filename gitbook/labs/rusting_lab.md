# ⛓️ 鐵釘生鏽大對決（Rusting Lab）

> **適合年級**：國小六年級 ｜ **學科分類**：🧪 基礎化學 ｜ **關鍵字**：`氧化生鏽` `對照實驗` `防鏽`

4 根試管快轉 7 天對照實驗！驗證水與氧氣缺一不可，並幫鐵釘塗上防鏽油漆！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/rusting-lab.html?embed=1" %}
CAVEDU STEAM 實驗室 — 鐵釘生鏽大對決
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/rusting-lab.html](https://cavedunissin.github.io/cavedu-steam-playground/rusting-lab.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：⛓️ 德里鐵柱古印度鐵匠

印度新德里有一根 1600 年前打造的「德里鐵柱」，風吹雨打一千多年竟然幾乎沒生鏽！科學家化驗後才發現，古鐵匠煉鐵時留下高含量磷，在表面形成超薄保護膜幫它防鏽！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「鐵釘生鏽大對決」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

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

玩懂「鐵釘生鏽大對決」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🕯️ 燃燒三要素與滅火挑戰（Fire Triangle）](combustion_triangle.md)** — 蓋玻璃罩隔絕氧氣、灑水降溫低於燃點、移走燃料——親手體驗消防滅火的科學原理！
- **[🔋 鋅銅電池與電化學（Daniell Galvanic Cell）](galvanic_cell.md)** — 觀察 Zn/Cu 電池電子流向、鋅片變薄與銅片變厚，拔除鹽橋立即斷路歸零！
- **[⚖️ 化學反應式平衡天平（Equation Balancer）](chemical_balancer.md)** — 調整係數平衡水的合成、甲烷燃燒與哈伯法製氨，視覺化驗證原子不滅與質量守恆！
- **[🫧 水的電解實驗（Electrolysis of Water）](electrolysis_water.md)** — 通電分解水分子，親眼驗證「正氧負氫、氫二氧一」2:1 體積比並點火／線香檢驗！
