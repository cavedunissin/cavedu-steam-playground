# 🧠 邏輯閘遊樂場 AND/OR/XOR（Logic Gates）

> **適合年級**：國中・數位邏輯 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`AND/OR/XOR` `數位邏輯` `真值表`

切換 A/B 開關（0 或 1）點亮輸出燈泡與動態真值表，秒懂電腦 CPU 運算核心！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/logic-gates.html?embed=1" %}
CAVEDU STEAM 實驗室 — 邏輯閘遊樂場 AND/OR/XOR
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/logic-gates.html](https://cavedunissin.github.io/cavedu-steam-playground/logic-gates.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🧠 布林與香農（數位時代之父）

1937 年才 21 歲的研究生香農寫了一篇碩士論文，把 19 世紀數學家布林的「真／假邏輯」和電路開關結合，這篇被譽為「史上最偉大碩士論文」的點子，直接誕生了現代所有電腦與手機！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以 JavaScript 位元與布林邏輯運算子即時求值 AND / OR / NOT / XOR / NAND，同步高亮真值表列。

```javascript
const gates = { AND: a & b, OR: a | b, XOR: a ^ b, NAND: (a & b) ^ 1 };
const out = gates[selectedGate];
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 BBC micro:bit 數位邏輯與互動開發套件](https://robotkingdom.com.tw/products/?q=microbit)** — 用實體 micro:bit 按鈕與 LED 矩陣親手寫出 AND / OR / XOR 數位邏輯！
- **🔎 [看 Grove Arduino 入門套件](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「邏輯閘遊樂場 AND/OR/XOR」後，推薦接著挑戰這 4 個相關互動實驗：

- **[💻 二進位燈泡與 ASCII 轉換器（Binary 8-Bit Lab）](binary_counter.md)** — 點擊 8 顆二進位燈泡 (128~1) 拼出十進位數字與 ASCII 字母，挑戰隨機目標數字！
- **[🎛️ 電晶體：小電流控大馬達（Transistor Amplifier）](transistor_switch.md)** — 用微弱基極電流 (Ib) 打開電晶體閥門，放大 100 倍電流驅動大馬達全速狂轉！
- **[💡 簡易電路串並聯（Series & Parallel）](circuits.md)** — 比較燈泡串聯與並聯亮度，還能直接拔掉一顆燈泡，親眼看串聯全滅 vs 並聯照常發光！
- **[🧠 AI 神經元分類器遊樂場（AI Perceptron）](neural_perceptron.md)** — 調整權重與偏差值，或點「✨ 自動訓練」看 AI 神經元畫出決策線把貓咪與狗狗完美分開！
