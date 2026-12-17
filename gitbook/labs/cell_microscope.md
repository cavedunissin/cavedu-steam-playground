# 🔬 虛擬顯微鏡：動植物細胞（Virtual Microscope）

> **適合年級**：國中・顯微觀察 ｜ **學科分類**：🌱 生物 ｜ **關鍵字**：`顯微鏡對焦` `植物細胞` `動物細胞`

轉動調節輪把模糊玻片對焦到超高清！切換 40×～400× 比較植物細胞壁、葉綠體與動物細胞！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/cell-microscope.html?embed=1" %}
CAVEDU STEAM 實驗室 — 虛擬顯微鏡：動植物細胞
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/cell-microscope.html](https://cavedunissin.github.io/cavedu-steam-playground/cell-microscope.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🔬 虎克（英國科學家）

1665 年虎克用自製顯微鏡看軟木塞薄片，看到一格格像修道院小房間的構造，於是借用「小房間 (Cell)」這個字來命名——這就是「細胞」英文名字的由來！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以生理週期／族群耦合模型結合互動顯微繪圖呈現「虛擬顯微鏡：動植物細胞」，讓生命現象的動態平衡一目了然。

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

玩懂「虛擬顯微鏡：動植物細胞」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🥚 滲透作用與彈跳蛋（Osmosis Lab）](osmosis_egg.md)** — 去殼雞蛋泡純水吸水變大、泡濃鹽水脫水變皺，看水分子穿過半透膜的神奇旅行！
- **[🌿 葉片光合作用工廠（Photosynthesis Lab）](photosynthesis.md)** — 調配陽光、CO₂ 與水分，看葉綠體工廠狂冒 O₂ 氧氣氣泡並生產葡萄糖！
- **[🧬 DNA 雙股螺旋配對遊戲（DNA Base Pairing）](dna_builder.md)** — 按 A↔T、C↔G 互補規則親手接起整條旋轉中的 DNA 雙股螺旋，解鎖生命複製密碼！
- **[🔎 凸透鏡與凹透鏡成像（Thin Lens Optics）](lens_optics.md)** — 拖曳物距即時繪製主光線，一眼秒懂五大成像區間、實像／虛像與放大倍率！
