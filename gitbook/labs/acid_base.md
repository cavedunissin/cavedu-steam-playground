# 🧪 紫色高麗菜酸鹼變色秀（Acid & Base pH）

> **適合年級**：國小五年級 ｜ **主題分類**：基礎化學 #2 ｜ **關鍵字**：`酸鹼性` `紫色高麗菜汁` `石蕊試紙` `酸鹼中和`

台灣國小五年級自然科最經典實驗！把檸檬汁、白醋、汽水、小蘇打水、肥皂水滴進紫色高麗菜汁與紅藍石蕊試紙，並挑戰用滴管完成「酸鹼中和」！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/acid-base.html?embed=1" %}
CAVEDU STEAM 實驗室 — 紫色高麗菜酸鹼變色秀
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/acid-base.html](https://cavedunissin.github.io/cavedu-steam-playground/acid-base.html)

## 核心科學原理

- **紫色高麗菜花青素**：天然酸鹼指示劑！遇酸變紅／粉紅、中性呈紫色、遇鹼變藍／綠／黃。
- **石蕊試紙口訣**：**酸變紅（藍試紙變紅）、鹼變藍（紅試紙變藍）**、中性都不變色！
- **酸鹼中和**：在酸性溶液中慢慢加入鹼性溶液，pH 值會逐漸往 7 靠近，最後回到中性。

## 課堂動手觀察題

1. 測試 7 種生活中的水溶液，把它們分類成「酸性」、「中性」、「鹼性」三大組！
2. 為什麼檸檬汁和白醋都會讓藍色石蕊試紙變紅？
3. 先點「檸檬汁」，再按幾次「滴入鹼性小蘇打」按鈕，觀察顏色如何一路變回神秘紫（pH 7）！

## 📜 科學家小故事：🧪 波以耳（英國化學家）

酸鹼試紙竟然也是意外發明的！17 世紀化學家波以耳不小心把鹽酸濺到剛摘的紫羅蘭花瓣上，花瓣瞬間變紅！他靈機一動把花汁泡在紙上，世界第一張酸鹼指示試紙就此誕生！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：將連續 pH 值 (1~13.5) 透過分段 HSL 色彩插值映射為紫色高麗菜花青素光譜，並同步判定石蕊試紙變色。

```javascript
const type = ph < 6.8 ? '酸性' : ph > 7.2 ? '鹼性' : '中性';
const hue = ph < 7 ? 330 - (7 - ph) * 12 : 250 - (ph - 7) * 28;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 pH 酸鹼度感測器與科學實驗模組](https://robotkingdom.com.tw/products/?q=pH)** — 除了紫色高麗菜汁，還能用數位 pH 感測器精準量出各種飲料的酸鹼值！
- **🔎 [逛 Boson 科學家套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「紫色高麗菜酸鹼變色秀」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🧪 酸鹼滴定與 pH 曲線（Acid-Base Titration）](titration_lab.md)** — 把 NaOH 滴入 HCl 繪製經典 S 型 pH 滴定曲線，捕捉酚酞瞬間變粉紅的當量點！
- **[🌋 火山爆發與泡泡反應爐（Chemical Reactions）](chemical_reaction.md)** — 小蘇打加醋吹氣球、雙氧水遇紅蘿蔔產生氧氣、糖在水中的溶解飽和度一次玩透！
- **[🎨 彩色筆色層分析魔法（Chromatography）](chromatography.md)** — 把黑色彩色筆點在濾紙上浸水，看毛細現象把隱藏的紅、黃、藍三原色全部分開！
- **[🫧 水的電解實驗（Electrolysis of Water）](electrolysis_water.md)** — 通電分解水分子，親眼驗證「正氧負氫、氫二氧一」2:1 體積比並點火／線香檢驗！
