# ➡️ 二極體單向導通與整流（Diode Rectifier）

> **適合年級**：國中・創客電子 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`二極體` `單向導通` `半波整流`

測試直流正接／反接，再輸入交流電 (AC) 看示波器把負半波切平變身半波整流器！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/diode-rectifier.html?embed=1" %}
CAVEDU STEAM 實驗室 — 二極體單向導通與整流
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/diode-rectifier.html](https://cavedunissin.github.io/cavedu-steam-playground/diode-rectifier.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：➡️ 弗萊明（英國電機工程師）

第一顆電子二極體（真空管）是 1904 年弗萊明發明的，當時大家叫它「弗萊明閥門」，因為它就像單行道柵欄一樣，只准電流往單一方向通行、反方向直接吃閉門羹！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以即時節點電壓／電流公式計算「二極體單向導通與整流」電路狀態，搭配動態粒子與安全門檻判斷呈現電子訊號變化。

```javascript
// 即時電路狀態與安全門檻運算
const current = voltage / Math.max(1, resistance);
const isSafe = current <= maxRatedCurrent;
renderCircuit(ctx, current, isSafe);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 Grove Beginner Kit for Arduino（免焊接 10 合 1 創客入門套件）](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)** — 內建 Arduino 相容主控板與 10 種常用電子感測／LED／蜂鳴器模組，免焊接防呆接線，直接把螢幕上的電路實驗搬到桌上實作！
- **🔎 [逛更多 Arduino 教具](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「二極體單向導通與整流」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🔥 LED 限流電阻與燒毀實驗（LED Burnout Lab）](led_burnout.md)** — 拿掉限流電阻直接接 9V 電池，親眼看 LED 爆閃冒黑煙燒黑，學會計算安全電阻！
- **[💥 電容充放電與防爆實驗室（Capacitor Boom）](capacitor_boom.md)** — 安全模擬真實電解電容！正常充電點亮 LED，但電壓超標或正負極接反就會發燙膨脹大爆漿！
- **[🎛️ 電晶體：小電流控大馬達（Transistor Amplifier）](transistor_switch.md)** — 用微弱基極電流 (Ib) 打開電晶體閥門，放大 100 倍電流驅動大馬達全速狂轉！
- **[💡 簡易電路串並聯（Series & Parallel）](circuits.md)** — 比較燈泡串聯與並聯亮度，還能直接拔掉一顆燈泡，親眼看串聯全滅 vs 並聯照常發光！
