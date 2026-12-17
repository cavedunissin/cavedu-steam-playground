# ☢️ 放射性衰變與半衰期（Half-Life Decay）

> **適合年級**：高三選修物理 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`半衰期` `近代物理` `碳14定年`

模擬 100 顆放射性原子核量子隨機衰變，對照理論指數曲線 N(t)=N₀(½)^(t/T)！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/radioactive-decay.html?embed=1" %}
CAVEDU STEAM 實驗室 — 放射性衰變與半衰期
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/radioactive-decay.html](https://cavedunissin.github.io/cavedu-steam-playground/radioactive-decay.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：☢️ 居禮夫人（瑪麗・居禮）

居禮夫人是史上第一位拿過兩次諾貝爾獎（物理＋化學）的傳奇人物！她的實驗筆記本到一百多年後的今天竟然還帶有放射性，必須鎖在法國圖書館的鉛盒裡，想看還得穿防護衣簽切結書！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「放射性衰變與半衰期」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

```javascript
// 物理狀態更新與 Canvas 向量渲染
const acc = netForce / mass;
vel += acc * dt; pos += vel * dt;
STEAM.drawArrow(ctx, x1, y1, x2, y2, '#2563eb');
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 DFRobot Boson 科學家實驗套件（中小學物理探究）](https://robotkingdom.com.tw/products/?q=Boson)** — 專為中小學科學實驗與科展設計的模組化感測套件，免寫程式也能收集真實物理數據！
- **🔎 [逛 Arduino 實驗套件](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「放射性衰變與半衰期」後，推薦接著挑戰這 4 個相關互動實驗：

- **[⚛️ 原子結構與元素建構器（Atom Builder）](bohr_atom.md)** — 自由增減質子、中子、電子組出 1～18 號元素，觀察電子殼層 (2, 8, 8) 與離子電荷！
- **[🎲 高爾頓釘板與常態分布（Galton Board）](galton_board.md)** — 一口氣倒下 200 顆鋼珠撞擊釘板，親眼見證完全隨機竟自動堆出完美高斯鐘形曲線！
- **[☀️ 愛因斯坦光電效應砲台（Photoelectric Effect）](photoelectric.md)** — 發射紅光到紫外光光子轟擊金屬板！親眼見證為何微弱紫光能打出電子、強紅光卻不行！
- **[⚖️ 化學平衡與勒沙特列原理（Le Chatelier Equilibrium）](chemical_equilibrium.md)** — 改變溫度與壓力擾動 N₂O₄(無色) ⇌ 2NO₂(紅棕) 平衡管，看氣體顏色即時深淺變化！
