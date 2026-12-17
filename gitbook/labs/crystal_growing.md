# 💎 食鹽與明礬結晶養成（Crystal Growing）

> **適合年級**：國小五～六年級 ｜ **學科分類**：🧪 基礎化學 ｜ **關鍵字**：`結晶` `過飽和` `冷卻速率`

比較慢慢冷卻 vs 急速冰鎮，親手養出巨大透亮的紫藍明礬八面體寶石結晶！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/crystal-growing.html?embed=1" %}
CAVEDU STEAM 實驗室 — 食鹽與明礬結晶養成
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/crystal-growing.html](https://cavedunissin.github.io/cavedu-steam-playground/crystal-growing.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：💎 開普勒（德國天文學家）

天文學家克卜勒有天走在雪地裡，突然被飄在大衣上的六角形雪花迷住，寫了一篇《論六角雪花》送給朋友當新年禮物，意外成為現代結晶學的開山之作！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「食鹽與明礬結晶養成」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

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

玩懂「食鹽與明礬結晶養成」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🧊 物質三態與分子罐（States of Matter）](states_of_matter.md)** — 加熱或冷卻水、鐵、氧氣，用顯微鏡偷看分子從整齊排隊到自由飛翔的三態變化！
- **[🚰 淨水過濾與混合物分離（Filtration）](filtration_separation.md)** — 依序用磁鐵吸走鐵粉、濾紙擋住泥沙、加熱蒸乾水分取回白色食鹽結晶！
- **[🌳 遞迴分形魔法樹（Fractal Tree）](fractal_tree.md)** — 調整分枝角度與遞迴層數 (1～11 層)，用簡單數學規則瞬間長出隨風搖曳的大橡樹與櫻花！
- **[🌋 火山爆發與泡泡反應爐（Chemical Reactions）](chemical_reaction.md)** — 小蘇打加醋吹氣球、雙氧水遇紅蘿蔔產生氧氣、糖在水中的溶解飽和度一次玩透！
