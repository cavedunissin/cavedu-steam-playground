# 🎛️ 電晶體：小電流控大馬達（Transistor Amplifier）

> **適合年級**：國中・創客電子 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`電晶體` `電流放大` `晶片核心`

用微弱基極電流 (Ib) 打開電晶體閥門，放大 100 倍電流驅動大馬達全速狂轉！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/transistor-switch.html?embed=1" %}
CAVEDU STEAM 實驗室 — 電晶體：小電流控大馬達
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/transistor-switch.html](https://cavedunissin.github.io/cavedu-steam-playground/transistor-switch.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎛️ 巴丁、布拉頓與蕭克利

1947 年貝爾實驗室發明世界第一顆電晶體，長得像歪七扭八的金屬迴紋針！沒想到今天你口袋裡的一支手機晶片裡，竟然塞進了超過 100 億顆微縮電晶體！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以即時節點電壓／電流公式計算「電晶體：小電流控大馬達」電路狀態，搭配動態粒子與安全門檻判斷呈現電子訊號變化。

```javascript
// 即時電路狀態與安全門檻運算
const current = voltage / Math.max(1, resistance);
const isSafe = current <= maxRatedCurrent;
renderCircuit(ctx, current, isSafe);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 直流馬達與驅動控制模組](https://robotkingdom.com.tw/products/?q=%E9%A6%AC%E9%81%94)** — 用微控制器與馬達驅動模組，實作小電流控制大馬達正反轉與調速！
- **🔎 [看 Grove Arduino 入門套件](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「電晶體：小電流控大馬達」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🧠 邏輯閘遊樂場 AND/OR/XOR（Logic Gates）](logic_gates.md)** — 切換 A/B 開關（0 或 1）點亮輸出燈泡與動態真值表，秒懂電腦 CPU 運算核心！
- **[🦾 伺服馬達角度控制 SG90（Servo Motor PWM）](servo_pwm.md)** — 拖動 0°～180° 轉動機械手臂，即時顯示 500～2500 µs 伺服脈衝寬度與 Arduino 程式碼！
- **[💥 電容充放電與防爆實驗室（Capacitor Boom）](capacitor_boom.md)** — 安全模擬真實電解電容！正常充電點亮 LED，但電壓超標或正負極接反就會發燙膨脹大爆漿！
- **[⚡ 歐姆定律與電功率（Ohm Law）](ohms_law.md)** — 調整電壓 V 與電阻 R，即時繪製 V-I 直線並計算電功率 P，過載時電阻會發紅冒煙！
