# ⚡ 歐姆定律與電功率（Ohm Law）

> **適合年級**：國中九年級 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`V=IR` `電功率` `焦耳熱`

調整電壓 V 與電阻 R，即時繪製 V-I 直線並計算電功率 P，過載時電阻會發紅冒煙！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/ohms-law.html?embed=1" %}
CAVEDU STEAM 實驗室 — 歐姆定律與電功率
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/ohms-law.html](https://cavedunissin.github.io/cavedu-steam-playground/ohms-law.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：⚡ 歐姆（德國物理學家）

歐姆當年發表超偉大的「V = IR」定律時，德國教育部長竟然痛批他是「胡說八道的異端邪說」，害他氣到辭掉中學老師工作窮了好幾年，直到 14 年後英國皇家學會頒獎才幫他平反！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：即時求解歐姆定律 I = V / R 與焦耳電功率 P = V × I，並將每組操作點繪製於 V-I 特性圖。

```javascript
const currentA = voltage / resistance;
const powerW = voltage * currentA;
const overheat = powerW > 2.5;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 Grove Beginner Kit for Arduino（免焊接 10 合 1 創客入門套件）](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)** — 內建 Arduino 相容主控板與 10 種常用電子感測／LED／蜂鳴器模組，免焊接防呆接線，直接把螢幕上的電路實驗搬到桌上實作！
- **🔎 [逛更多 Arduino 教具](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「歐姆定律與電功率」後，推薦接著挑戰這 4 個相關互動實驗：

- **[💡 簡易電路串並聯（Series & Parallel）](circuits.md)** — 比較燈泡串聯與並聯亮度，還能直接拔掉一顆燈泡，親眼看串聯全滅 vs 並聯照常發光！
- **[🔥 LED 限流電阻與燒毀實驗（LED Burnout Lab）](led_burnout.md)** — 拿掉限流電阻直接接 9V 電池，親眼看 LED 爆閃冒黑煙燒黑，學會計算安全電阻！
- **[🎚️ 麵包板分壓器與自動小夜燈（Voltage Divider）](voltage_divider.md)** — 用光敏電阻 (LDR) 搭分壓電路，把天空從白天拉成黑夜看路燈自動亮起！
- **[⚖️ 惠斯登電橋平衡偵測（Wheatstone Bridge）](wheatstone_bridge.md)** — 調整可變電阻讓中間檢流計歸零 (0.00V)，像電子磅秤一樣破解未知神祕電阻 Rx！
