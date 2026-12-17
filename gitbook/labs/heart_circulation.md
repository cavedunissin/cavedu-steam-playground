# ❤️ 心臟跳動與血液循環（Heart & Circulation）

> **適合年級**：國中・人體生理 ｜ **學科分類**：🌱 生物 ｜ **關鍵字**：`心電圖` `肺循環` `體循環`

從熟睡切換到百米衝刺！看即時心電圖 (ECG) 狂飆、充氧紅血與缺氧藍血雙循環奔跑！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/heart-circulation.html?embed=1" %}
CAVEDU STEAM 實驗室 — 心臟跳動與血液循環
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/heart-circulation.html](https://cavedunissin.github.io/cavedu-steam-playground/heart-circulation.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：❤️ 哈維（英國醫師）

以前大家以為肝臟每天會製造新血然後被身體用光，直到 1628 年哈維算了一下：心臟一小時就能打出比體重還重的血！這才證明血液其實是在體內「不斷循環」的高速公路！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以生理週期／族群耦合模型結合互動顯微繪圖呈現「心臟跳動與血液循環」，讓生命現象的動態平衡一目了然。

```javascript
// 生物動態系統模擬
phase = (phase + rate * dt) % 1;
renderBioSystem(ctx, phase, intensity);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 心率脈搏感測器模組](https://robotkingdom.com.tw/products/?q=%E5%BF%83%E7%8E%87)** — 把手指輕放感測器上，親眼在電腦螢幕看到自己真實的心跳波形與 BPM！
- **🔎 [逛 Boson 科學家套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「心臟跳動與血液循環」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌊 液體壓力與帕斯卡千斤頂（Pascal Hydraulic）](fluid_pressure.md)** — 調整大小活塞面積比，靠帕斯卡液壓原理用小力氣輕鬆把重汽車頂起來！
- **[🦊 草原生態系：狐狸與兔子（Predator-Prey Cycle）](predator_prey.md)** — 野放兔子或狐狸！觀察大草原上掠食者與獵物互相牽制的經典生態動態平衡波浪！
- **[🔬 虛擬顯微鏡：動植物細胞（Virtual Microscope）](cell_microscope.md)** — 轉動調節輪把模糊玻片對焦到超高清！切換 40×～400× 比較植物細胞壁、葉綠體與動物細胞！
- **[🌊 簡諧運動與圓周投影機（SHM & Sine Wave）](shm_wave.md)** — 超療癒同步動畫！看轉盤紅點圓周運動如何投影出絲滑的正弦波 y = A sin(ωt)！
