# 🦾 伺服馬達角度控制 SG90（Servo Motor PWM）

> **適合年級**：創客・機器人 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`伺服馬達` `SG90` `PWM脈寬`

拖動 0°～180° 轉動機械手臂，即時顯示 500～2500 µs 伺服脈衝寬度與 Arduino 程式碼！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/servo-pwm.html?embed=1" %}
CAVEDU STEAM 實驗室 — 伺服馬達角度控制 SG90
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/servo-pwm.html](https://cavedunissin.github.io/cavedu-steam-playground/servo-pwm.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🦾 創客與機器人關節

小小一顆藍色的 SG90 伺服馬達裡其實藏著一套完整的「閉迴路大腦」：馬達＋減速齒輪＋角度感測電位器！只要給它 1.5 毫秒的脈衝寬度，它不管被誰推都會拼命把自己推回正中央 90°！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：將目標角度 (0°~180°) 線性映射到標準伺服機脈衝寬度 (500~2500 µs)，驅動機械臂平滑旋轉。

```javascript
const pulseUs = Math.round(500 + (angle / 180) * 2000);
ctx.rotate((angle - 90) * Math.PI / 180);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 SG90 微型伺服馬達與機械手臂套件](https://robotkingdom.com.tw/products/?q=SG90)** — 買一顆超人氣 SG90 伺服機，親手用 PWM 訊號控制 0°～180° 機械關節！
- **🔎 [看 Grove Arduino 入門套件](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「伺服馬達角度控制 SG90」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎨 RGB 混光與 PWM 調光台（RGB & PWM Mixer）](rgb_led_mixer.md)** — 拉動紅綠藍三色光混出 1600 萬色，同步看 Arduino analogWrite PWM 方波占空比！
- **[🦇 超音波雷達測距儀 HC-SR04（Ultrasonic Radar）](ultrasonic_radar.md)** — 拖動前方障礙物距離，看綠色雷達掃描畫面用微秒回波時間算出精準公分數！
- **[🚁 無人機 PID 懸停調參挑戰（Drone PID Controller）](pid_drone.md)** — 調整 Kp、Ki、Kd 三顆控制旋鈕抵抗強風干擾，讓無人機絲滑精準懸停在綠色目標線！
- **[⚙️ 齒輪魔法工坊（Gears）](gears.md)** — 自由組合 2～4 顆大小齒輪，觀察轉向交替、齒輪比、轉速變快與扭力放大！
