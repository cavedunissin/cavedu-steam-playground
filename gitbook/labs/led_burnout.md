# 🔥 LED 限流電阻與燒毀實驗（LED Burnout Lab）

> **適合年級**：國小・創客入門 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`LED燒毀` `限流電阻` `安全電流`

拿掉限流電阻直接接 9V 電池，親眼看 LED 爆閃冒黑煙燒黑，學會計算安全電阻！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/led-burnout.html?embed=1" %}
CAVEDU STEAM 實驗室 — LED 限流電阻與燒毀實驗
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/led-burnout.html](https://cavedunissin.github.io/cavedu-steam-playground/led-burnout.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：💡 中村修二（藍光 LED 之父）

紅光和綠光 LED 早就有了，但全世界卡關 30 年做不出亮藍光 LED。日本小公司工程師中村修二不顧老闆反對，每天自己土法煉鋼改機台，終於造出藍光 LED，拿了諾貝爾獎還點亮了所有手機螢幕！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以歐姆定律計算流經 LED 的限流電流 I = (Vs - Vf) / R，超過安全電流門檻即觸發燒毀冒煙動畫。

```javascript
const currentMa = ((vs - 2.0) / Math.max(1, resistorOhm)) * 1000;
if (currentMa > 45) { burned = true; spawnSmoke(); }
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 Grove Beginner Kit for Arduino（免焊接 10 合 1 創客入門套件）](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)** — 內建 Arduino 相容主控板與 10 種常用電子感測／LED／蜂鳴器模組，免焊接防呆接線，直接把螢幕上的電路實驗搬到桌上實作！
- **🔎 [逛更多 LED 與電阻零件](https://robotkingdom.com.tw/products/?q=LED)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「LED 限流電阻與燒毀實驗」後，推薦接著挑戰這 4 個相關互動實驗：

- **[💥 電容充放電與防爆實驗室（Capacitor Boom）](capacitor_boom.md)** — 安全模擬真實電解電容！正常充電點亮 LED，但電壓超標或正負極接反就會發燙膨脹大爆漿！
- **[⚡ 歐姆定律與電功率（Ohm Law）](ohms_law.md)** — 調整電壓 V 與電阻 R，即時繪製 V-I 直線並計算電功率 P，過載時電阻會發紅冒煙！
- **[🎨 RGB 混光與 PWM 調光台（RGB & PWM Mixer）](rgb_led_mixer.md)** — 拉動紅綠藍三色光混出 1600 萬色，同步看 Arduino analogWrite PWM 方波占空比！
- **[➡️ 二極體單向導通與整流（Diode Rectifier）](diode_rectifier.md)** — 測試直流正接／反接，再輸入交流電 (AC) 看示波器把負半波切平變身半波整流器！
