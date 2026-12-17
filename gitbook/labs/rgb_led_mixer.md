# 🎨 RGB 混光與 PWM 調光台（RGB & PWM Mixer）

> **適合年級**：國小・Arduino入門 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`光三原色` `PWM` `Arduino`

拉動紅綠藍三色光混出 1600 萬色，同步看 Arduino analogWrite PWM 方波占空比！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/rgb-led-mixer.html?embed=1" %}
CAVEDU STEAM 實驗室 — RGB 混光與 PWM 調光台
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/rgb-led-mixer.html](https://cavedunissin.github.io/cavedu-steam-playground/rgb-led-mixer.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎨 馬克士威（蘇格蘭物理學家）

人類史上第一張彩色照片竟然是物理學家馬克士威在 1861 年拍的！他對著一條彩色格子緞帶，分別用紅、綠、藍三片濾鏡各拍一次再疊起來投影，就變出了世界第一張彩色照片！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：將 RGB 8-bit 數值 (0~255) 對應為光三原色加色混合，並同步繪製 Arduino analogWrite PWM 方波占空比。

```javascript
const dutyPct = Math.round((pwmVal / 255) * 100);
const cssColor = `rgb(${r}, ${g}, ${b})`;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 RGB 全彩 LED 模組與 Arduino PWM 調光套件](https://robotkingdom.com.tw/products/?q=RGB)** — 用實體 RGB LED 模組搭配 Arduino 或 micro:bit 寫出 1600 萬色呼吸燈！
- **🔎 [看 Grove Arduino 入門套件](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「RGB 混光與 PWM 調光台」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌈 光學折射與三稜鏡（Optics & Prism）](optics.md)** — 發射雷射觀察水面折射、鑽石閃亮與光纖全反射，再用牛頓三稜鏡拆出七色彩虹！
- **[🔥 LED 限流電阻與燒毀實驗（LED Burnout Lab）](led_burnout.md)** — 拿掉限流電阻直接接 9V 電池，親眼看 LED 爆閃冒黑煙燒黑，學會計算安全電阻！
- **[🦾 伺服馬達角度控制 SG90（Servo Motor PWM）](servo_pwm.md)** — 拖動 0°～180° 轉動機械手臂，即時顯示 500～2500 µs 伺服脈衝寬度與 Arduino 程式碼！
- **[🪞 平面鏡萬花筒反射角（Mirror Kaleidoscope）](mirror_kaleidoscope.md)** — 在畫布上隨手畫彩虹線！改變兩面鏡子夾角，即時反射出 4～12 份魔幻萬花筒花紋！
