# 🥚 滲透作用與彈跳蛋（Osmosis Lab）

> **適合年級**：國小五～六年級 ｜ **學科分類**：🧪 基礎化學 ｜ **關鍵字**：`滲透作用` `半透膜` `濃度差`

去殼雞蛋泡純水吸水變大、泡濃鹽水脫水變皺，看水分子穿過半透膜的神奇旅行！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/osmosis-egg.html?embed=1" %}
CAVEDU STEAM 實驗室 — 滲透作用與彈跳蛋
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/osmosis-egg.html](https://cavedunissin.github.io/cavedu-steam-playground/osmosis-egg.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🥚 諾萊特神父（法國物理學家）

1748 年法國物理學家諾萊特用豬膀胱封住裝滿酒精的瓶口再泡進水裡，結果豬膀胱竟然越鼓越大最後「砰」一聲爆掉！這場有點味道的實驗，成了人類史上第一次記錄到滲透作用！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「滲透作用與彈跳蛋」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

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

玩懂「滲透作用與彈跳蛋」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🔬 虛擬顯微鏡：動植物細胞（Virtual Microscope）](cell_microscope.md)** — 轉動調節輪把模糊玻片對焦到超高清！切換 40×～400× 比較植物細胞壁、葉綠體與動物細胞！
- **[🌈 七彩密度分層塔（Density Tower）](density_tower.md)** — 蜂蜜、洗碗精、藍水、油與酒精排成五層彩虹，丟進葡萄與螺絲看它們停在哪一層！
- **[🌿 葉片光合作用工廠（Photosynthesis Lab）](photosynthesis.md)** — 調配陽光、CO₂ 與水分，看葉綠體工廠狂冒 O₂ 氧氣氣泡並生產葡萄糖！
- **[🧊 物質三態與分子罐（States of Matter）](states_of_matter.md)** — 加熱或冷卻水、鐵、氧氣，用顯微鏡偷看分子從整齊排隊到自由飛翔的三態變化！
