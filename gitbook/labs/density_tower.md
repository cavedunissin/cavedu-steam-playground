# 🌈 七彩密度分層塔（Density Tower）

> **適合年級**：國小四～六年級 ｜ **學科分類**：🧪 基礎化學 ｜ **關鍵字**：`密度分層` `液體` `沉浮`

蜂蜜、洗碗精、藍水、油與酒精排成五層彩虹，丟進葡萄與螺絲看它們停在哪一層！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/density-tower.html?embed=1" %}
CAVEDU STEAM 實驗室 — 七彩密度分層塔
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/density-tower.html](https://cavedunissin.github.io/cavedu-steam-playground/density-tower.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🌈 死海的漂浮秘密

在以色列與約旦交界的「死海」，鹽分是一般海水的將近 10 倍，密度高到就算你完全不會游泳，也能直接躺在海面上悠哉看報紙——但千萬別讓海水跑進眼睛裡！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「七彩密度分層塔」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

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

玩懂「七彩密度分層塔」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🚢 浮力與沉浮大解密（Buoyancy）](buoyancy.md)** — 把木塊、蘋果、雞蛋放進水、鹽水、油或蜂蜜，還能將同一份 7.8 kg 鐵材製成不同容量的密封船殼，親手驗證阿基米德原理！
- **[🚰 淨水過濾與混合物分離（Filtration）](filtration_separation.md)** — 依序用磁鐵吸走鐵粉、濾紙擋住泥沙、加熱蒸乾水分取回白色食鹽結晶！
- **[🥚 滲透作用與彈跳蛋（Osmosis Lab）](osmosis_egg.md)** — 去殼雞蛋泡純水吸水變大、泡濃鹽水脫水變皺，看水分子穿過半透膜的神奇旅行！
- **[🌊 液體壓力與帕斯卡千斤頂（Pascal Hydraulic）](fluid_pressure.md)** — 調整大小活塞面積比，靠帕斯卡液壓原理用小力氣輕鬆把重汽車頂起來！
