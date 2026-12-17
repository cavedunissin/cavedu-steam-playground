# ⚖️ 化學平衡與勒沙特列原理（Le Chatelier Equilibrium）

> **適合年級**：高三選修化學 ｜ **學科分類**：🧪 化學 ｜ **關鍵字**：`化學平衡` `勒沙特列` `NO2`

改變溫度與壓力擾動 N₂O₄(無色) ⇌ 2NO₂(紅棕) 平衡管，看氣體顏色即時深淺變化！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/chemical-equilibrium.html?embed=1" %}
CAVEDU STEAM 實驗室 — 化學平衡與勒沙特列原理
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/chemical-equilibrium.html](https://cavedunissin.github.io/cavedu-steam-playground/chemical-equilibrium.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：⚖️ 勒沙特列（法國化學家）

勒沙特列原理說白話就是「化學系統超叛逆」：你加熱它就想吸熱降溫、你加壓它就想縮體積，永遠跟你唱反調！據說勒沙特列本人也超固執，很符合自己發明的定律！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以凡特荷夫方程式計算溫度對應的平衡常數 Kp(T)，再由解離度 α = √[Kp/(Kp+4P)] 精準求得 NO₂ 莫耳分率。

```javascript
const kp = 0.145 * Math.exp((-57200 / 8.314) * (1 / T - 1 / 298.15));
const alpha = Math.sqrt(kp / (kp + 4 * pressure));
const xNO2 = (2 * alpha) / (1 + alpha);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 DFRobot Boson 科學家套件（酸鹼・導電・水質實驗）](https://robotkingdom.com.tw/products/?q=Boson)** — 內含 pH、導電度、溫度等科學感測模組，讓自然與化學實驗升級成數位科展等級！
- **🔎 [逛水質與環境感測器](https://robotkingdom.com.tw/products/?q=%E6%B0%B4%E8%B3%AA)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「化學平衡與勒沙特列原理」後，推薦接著挑戰這 4 個相關互動實驗：

- **[💨 理想氣體方程式 PV=nRT（Ideal Gas Law）](ideal_gas.md)** — 壓縮體積 V、加熱溫度 T、增減莫耳數 n，透過分子碰撞與壓力表即時驗證 PV=nRT！
- **[🧪 酸鹼滴定與 pH 曲線（Acid-Base Titration）](titration_lab.md)** — 把 NaOH 滴入 HCl 繪製經典 S 型 pH 滴定曲線，捕捉酚酞瞬間變粉紅的當量點！
- **[🌋 火山爆發與泡泡反應爐（Chemical Reactions）](chemical_reaction.md)** — 小蘇打加醋吹氣球、雙氧水遇紅蘿蔔產生氧氣、糖在水中的溶解飽和度一次玩透！
- **[🦊 草原生態系：狐狸與兔子（Predator-Prey Cycle）](predator_prey.md)** — 野放兔子或狐狸！觀察大草原上掠食者與獵物互相牽制的經典生態動態平衡波浪！
