# 🎨 彩色筆色層分析魔法（Chromatography）

> **適合年級**：國小四～六年級 ｜ **學科分類**：🧪 基礎化學 ｜ **關鍵字**：`色層分析` `毛細現象` `色素分離`

把黑色彩色筆點在濾紙上浸水，看毛細現象把隱藏的紅、黃、藍三原色全部分開！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/chromatography.html?embed=1" %}
CAVEDU STEAM 實驗室 — 彩色筆色層分析魔法
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/chromatography.html](https://cavedunissin.github.io/cavedu-steam-playground/chromatography.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎨 茨維特（俄國植物學家）

「色層分析 (Chromatography)」是俄國科學家茨維特發明的，最巧的是他的俄文姓氏「Tsvet」翻譯成中文正好就是「顏色」的意思，根本天生注定要研究色素分離！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「彩色筆色層分析魔法」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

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

玩懂「彩色筆色層分析魔法」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🚰 淨水過濾與混合物分離（Filtration）](filtration_separation.md)** — 依序用磁鐵吸走鐵粉、濾紙擋住泥沙、加熱蒸乾水分取回白色食鹽結晶！
- **[🧪 紫色高麗菜酸鹼變色秀（Acid & Base pH）](acid_base.md)** — 把檸檬汁、汽水、小蘇打、肥皂水滴進紫色高麗菜汁與石蕊試紙，探索彩虹 pH 光譜！
- **[🌈 光學折射與三稜鏡（Optics & Prism）](optics.md)** — 發射雷射觀察水面折射、鑽石閃亮與光纖全反射，再用牛頓三稜鏡拆出七色彩虹！
- **[💎 食鹽與明礬結晶養成（Crystal Growing）](crystal_growing.md)** — 比較慢慢冷卻 vs 急速冰鎮，親手養出巨大透亮的紫藍明礬八面體寶石結晶！
