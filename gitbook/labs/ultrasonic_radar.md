# 🦇 超音波雷達測距儀 HC-SR04（Ultrasonic Radar）

> **適合年級**：創客・自走車 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`HC-SR04` `雷達掃描` `避障`

拖動前方障礙物距離，看綠色雷達掃描畫面用微秒回波時間算出精準公分數！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/ultrasonic-radar.html?embed=1" %}
CAVEDU STEAM 實驗室 — 超音波雷達測距儀 HC-SR04
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/ultrasonic-radar.html](https://cavedunissin.github.io/cavedu-steam-playground/ultrasonic-radar.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🦇 朗之萬（法國物理學家）

1912 年鐵達尼號撞冰山沉沒後，法國物理學家朗之萬立志要造出能在水下偵測冰山的「超音波聲納」，這項技術後來一路進化成今天每台自走車頭上那兩顆可愛的 HC-SR04 眼睛！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：依聲速 340 m/s 換算往返微秒回波時間 t = 2d / 0.0343，搭配極座標掃描線渲染雷達畫面。

```javascript
const echoUs = Math.round((distanceCm * 2) / 0.0343);
const detectedDist = (echoUs * 0.0343) / 2;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 HC-SR04 / HC-SR04P 超音波測距模組](https://robotkingdom.com.tw/products/?q=HC-SR04)** — 自走車避障必備！親手接上超音波感測器實測距離並做倒車雷達！
- **🔎 [逛自走車套件](https://robotkingdom.com.tw/products/?q=%E8%87%AA%E8%B5%B0%E8%BB%8A)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「超音波雷達測距儀 HC-SR04」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🏔️ 山谷回音與聲速測距（Echo & Sonar）](echo_reverb.md)** — 對山谷大喊一聲聽見真實延遲回音，學會像蝙蝠和潛水艇一樣用回音算距離！
- **[🦾 伺服馬達角度控制 SG90（Servo Motor PWM）](servo_pwm.md)** — 拖動 0°～180° 轉動機械手臂，即時顯示 500～2500 µs 伺服脈衝寬度與 Arduino 程式碼！
- **[✈️ 都卜勒效應與音爆馬赫錐（Doppler & Sonic Boom）](doppler_effect.md)** — 加速救護車與噴射機！看前方聲波被擠密，衝破 1.0 馬赫炸出 V 字音爆馬赫錐！
- **[🚁 無人機 PID 懸停調參挑戰（Drone PID Controller）](pid_drone.md)** — 調整 Kp、Ki、Kd 三顆控制旋鈕抵抗強風干擾，讓無人機絲滑精準懸停在綠色目標線！
