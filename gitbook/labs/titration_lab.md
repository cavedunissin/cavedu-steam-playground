# 🧪 酸鹼滴定與 pH 曲線（Acid-Base Titration）

> **適合年級**：國中八年級 ｜ **學科分類**：🧪 化學 ｜ **關鍵字**：`滴定曲線` `當量點` `酚酞`

把 NaOH 滴入 HCl 繪製經典 S 型 pH 滴定曲線，捕捉酚酞瞬間變粉紅的當量點！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/titration-lab.html?embed=1" %}
CAVEDU STEAM 實驗室 — 酸鹼滴定與 pH 曲線
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/titration-lab.html](https://cavedunissin.github.io/cavedu-steam-playground/titration-lab.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🧪 蓋-呂薩克（法國化學家）

化學家蓋-呂薩克不只發明滴定管，還是超狂熱氣球玩家！1804 年他獨自搭氫氣球飛上 7000 公尺高空採集空氣樣本，差點冷到昏倒，只為了證明高空的空氣比例跟地面一樣！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「酸鹼滴定與 pH 曲線」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

```javascript
// 化學狀態與粒子模擬
particles.forEach((p) => { p.x += p.vx * tempFactor; p.y += p.vy * tempFactor; });
updateReactionColor(ctx, concentration, temperature);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 數位 pH 酸鹼感測與水質檢測模組](https://robotkingdom.com.tw/products/?q=pH)** — 把酸鹼滴定接上數位 pH 感測器與開發板，親手畫出真實的 S 型滴定曲線！
- **🔎 [逛 Boson 科學家套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「酸鹼滴定與 pH 曲線」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🧪 紫色高麗菜酸鹼變色秀（Acid & Base pH）](acid_base.md)** — 把檸檬汁、汽水、小蘇打、肥皂水滴進紫色高麗菜汁與石蕊試紙，探索彩虹 pH 光譜！
- **[⚖️ 化學反應式平衡天平（Equation Balancer）](chemical_balancer.md)** — 調整係數平衡水的合成、甲烷燃燒與哈伯法製氨，視覺化驗證原子不滅與質量守恆！
- **[⚖️ 化學平衡與勒沙特列原理（Le Chatelier Equilibrium）](chemical_equilibrium.md)** — 改變溫度與壓力擾動 N₂O₄(無色) ⇌ 2NO₂(紅棕) 平衡管，看氣體顏色即時深淺變化！
- **[🌋 火山爆發與泡泡反應爐（Chemical Reactions）](chemical_reaction.md)** — 小蘇打加醋吹氣球、雙氧水遇紅蘿蔔產生氧氣、糖在水中的溶解飽和度一次玩透！
