# 🚰 淨水過濾與混合物分離（Filtration）

> **適合年級**：國小四～六年級 ｜ **學科分類**：🧪 基礎化學 ｜ **關鍵字**：`磁吸` `過濾` `蒸發結晶`

依序用磁鐵吸走鐵粉、濾紙擋住泥沙、加熱蒸乾水分取回白色食鹽結晶！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/filtration-separation.html?embed=1" %}
CAVEDU STEAM 實驗室 — 淨水過濾與混合物分離
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/filtration-separation.html](https://cavedunissin.github.io/cavedu-steam-playground/filtration-separation.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🚰 希波克拉底（古希臘醫學之父）

兩千四百年前古希臘名醫希波克拉底就發現生水會讓人生病，他發明了「希波克拉底濾袋」，先把水煮沸再用麻布袋層層過濾雜質，可說是世界最早的濾水器！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「淨水過濾與混合物分離」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

```javascript
// 化學狀態與粒子模擬
particles.forEach((p) => { p.x += p.vx * tempFactor; p.y += p.vy * tempFactor; });
updateReactionColor(ctx, concentration, temperature);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 Gravity 水質與濁度檢測感測模組](https://robotkingdom.com.tw/products/?q=%E6%B0%B4%E8%B3%AA)** — 過濾完的水到底夠不夠乾淨？用實體濁度與水質感測器測出精準數據！
- **🔎 [逛 Boson 科學家套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「淨水過濾與混合物分離」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎨 彩色筆色層分析魔法（Chromatography）](chromatography.md)** — 把黑色彩色筆點在濾紙上浸水，看毛細現象把隱藏的紅、黃、藍三原色全部分開！
- **[💎 食鹽與明礬結晶養成（Crystal Growing）](crystal_growing.md)** — 比較慢慢冷卻 vs 急速冰鎮，親手養出巨大透亮的紫藍明礬八面體寶石結晶！
- **[🌈 七彩密度分層塔（Density Tower）](density_tower.md)** — 蜂蜜、洗碗精、藍水、油與酒精排成五層彩虹，丟進葡萄與螺絲看它們停在哪一層！
- **[🌧️ 水循環與氣象製造機（Water Cycle）](water_cycle.md)** — 調高日照溫度看海水蒸發成雲、高山降溫變降雪或傾盆大雨，河流回大海完成水循環！
