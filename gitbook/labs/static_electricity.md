# ⚡ 靜電氣球與電荷魔法（Static Electricity）

> **適合年級**：國小四～六年級 ｜ **學科分類**：⚡ 基礎物理 ｜ **關鍵字**：`摩擦起電` `正負電荷` `靜電感應`

用氣球在毛衣摩擦收集負電荷 (－)，靠異性相吸把滿桌小紙屑吸起來跳舞！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/static-electricity.html?embed=1" %}
CAVEDU STEAM 實驗室 — 靜電氣球與電荷魔法
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/static-electricity.html](https://cavedunissin.github.io/cavedu-steam-playground/static-electricity.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🪁 富蘭克林（美國科學家）

大家都聽過富蘭克林雷雨天放風箏抓閃電的故事，但其實千萬不能模仿！當年俄國有位物理學家照著做想測雷電，結果真的被閃電劈中，幸好後來富蘭克林發明避雷針救了無數人！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「靜電氣球與電荷魔法」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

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

玩懂「靜電氣球與電荷魔法」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🧲 磁鐵與電磁鐵基地（Electromagnet）](electromagnet.md)** — 調整線圈匝數、電池顆數與鐵釘鐵芯，吸起迴紋針並反接電池看指北針 180° 大反轉！
- **[💡 簡易電路串並聯（Series & Parallel）](circuits.md)** — 比較燈泡串聯與並聯亮度，還能直接拔掉一顆燈泡，親眼看串聯全滅 vs 並聯照常發光！
- **[⚛️ 原子結構與元素建構器（Atom Builder）](bohr_atom.md)** — 自由增減質子、中子、電子組出 1～18 號元素，觀察電子殼層 (2, 8, 8) 與離子電荷！
- **[💥 電容充放電與防爆實驗室（Capacitor Boom）](capacitor_boom.md)** — 安全模擬真實電解電容！正常充電點亮 LED，但電壓超標或正負極接反就會發燙膨脹大爆漿！
