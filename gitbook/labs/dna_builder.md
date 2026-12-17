# 🧬 DNA 雙股螺旋配對遊戲（DNA Base Pairing）

> **適合年級**：國中・遺傳密碼 ｜ **學科分類**：🌱 生物 ｜ **關鍵字**：`DNA` `鹼基配對` `雙股螺旋`

按 A↔T、C↔G 互補規則親手接起整條旋轉中的 DNA 雙股螺旋，解鎖生命複製密碼！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/dna-builder.html?embed=1" %}
CAVEDU STEAM 實驗室 — DNA 雙股螺旋配對遊戲
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/dna-builder.html](https://cavedunissin.github.io/cavedu-steam-playground/dna-builder.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🧬 羅莎琳・富蘭克林（英國化學家）

解開 DNA 雙股螺旋結構最關鍵的證據，是女科學家羅莎琳・富蘭克林拍出的經典 X 光繞射「第 51 號照片」。如果把你身體裡所有細胞的 DNA 接成一條線，長度竟然可以從地球來回太陽超過 60 趟！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以正弦相位差繪製旋轉雙股螺旋骨架，並用查表字典 {A:T, T:A, C:G, G:C} 即時檢核鹼基互補配對。

```javascript
const PAIR = { A: 'T', T: 'A', C: 'G', G: 'C' };
const isCorrect = pickedBase === PAIR[templateSeq[idx]];
const y1 = cy - sep, y2 = cy + sep;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 DFRobot Boson 生物與自然科學感測套件](https://robotkingdom.com.tw/products/?q=Boson)** — 用心率、光照、土壤濕度等安全模組，親手量測動植物與人體的生命現象數據！
- **🔎 [逛感測器專區](https://robotkingdom.com.tw/products/?q=%E6%84%9F%E6%B8%AC%E5%99%A8)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「DNA 雙股螺旋配對遊戲」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🔬 虛擬顯微鏡：動植物細胞（Virtual Microscope）](cell_microscope.md)** — 轉動調節輪把模糊玻片對焦到超高清！切換 40×～400× 比較植物細胞壁、葉綠體與動物細胞！
- **[💻 二進位燈泡與 ASCII 轉換器（Binary 8-Bit Lab）](binary_counter.md)** — 點擊 8 顆二進位燈泡 (128~1) 拼出十進位數字與 ASCII 字母，挑戰隨機目標數字！
- **[👾 康威生命遊戲細胞自動機（Conway Game of Life）](game_of_life.md)** — 點擊格子畫細胞或放入飛行滑翔機！看 4 條超簡單規則如何湧現出如活物般的演化！
- **[🌳 遞迴分形魔法樹（Fractal Tree）](fractal_tree.md)** — 調整分枝角度與遞迴層數 (1～11 層)，用簡單數學規則瞬間長出隨風搖曳的大橡樹與櫻花！
