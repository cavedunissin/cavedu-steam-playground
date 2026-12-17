# 🎚️ 麵包板分壓器與自動小夜燈（Voltage Divider）

> **適合年級**：國中・Arduino感測 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`分壓器` `光敏電阻` `自動路燈`

用光敏電阻 (LDR) 搭分壓電路，把天空從白天拉成黑夜看路燈自動亮起！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/voltage-divider.html?embed=1" %}
CAVEDU STEAM 實驗室 — 麵包板分壓器與自動小夜燈
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/voltage-divider.html](https://cavedunissin.github.io/cavedu-steam-playground/voltage-divider.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎚️ 阿杜諾 (Arduino) 創客精神

光敏電阻分壓電路是全宇宙創客的第一堂感測課！據說 Arduino 這個名字其實來自義大利一間小酒吧的名字，創辦人們當年就是天天在那間酒吧邊聊天邊設計出讓小朋友都能玩的電路板！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以即時節點電壓／電流公式計算「麵包板分壓器與自動小夜燈」電路狀態，搭配動態粒子與安全門檻判斷呈現電子訊號變化。

```javascript
// 即時電路狀態與安全門檻運算
const current = voltage / Math.max(1, resistance);
const isSafe = current <= maxRatedCurrent;
renderCircuit(ctx, current, isSafe);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 Grove Beginner Kit for Arduino（免焊接 10 合 1 創客入門套件）](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)** — 內建 Arduino 相容主控板與 10 種常用電子感測／LED／蜂鳴器模組，免焊接防呆接線，直接把螢幕上的電路實驗搬到桌上實作！
- **🔎 [逛光敏電阻／光感測模組](https://robotkingdom.com.tw/products/?q=%E5%85%89%E6%84%9F%E6%B8%AC)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「麵包板分壓器與自動小夜燈」後，推薦接著挑戰這 4 個相關互動實驗：

- **[⚡ 歐姆定律與電功率（Ohm Law）](ohms_law.md)** — 調整電壓 V 與電阻 R，即時繪製 V-I 直線並計算電功率 P，過載時電阻會發紅冒煙！
- **[⚖️ 惠斯登電橋平衡偵測（Wheatstone Bridge）](wheatstone_bridge.md)** — 調整可變電阻讓中間檢流計歸零 (0.00V)，像電子磅秤一樣破解未知神祕電阻 Rx！
- **[🔥 LED 限流電阻與燒毀實驗（LED Burnout Lab）](led_burnout.md)** — 拿掉限流電阻直接接 9V 電池，親眼看 LED 爆閃冒黑煙燒黑，學會計算安全電阻！
- **[🎛️ 電晶體：小電流控大馬達（Transistor Amplifier）](transistor_switch.md)** — 用微弱基極電流 (Ib) 打開電晶體閥門，放大 100 倍電流驅動大馬達全速狂轉！
