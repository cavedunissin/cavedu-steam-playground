# 🚁 無人機 PID 懸停調參挑戰（Drone PID Controller）

> **適合年級**：高中・機器人控制 ｜ **學科分類**：⚙️ 生活科技 ｜ **關鍵字**：`PID控制` `無人機` `機器人工程`

調整 Kp、Ki、Kd 三顆控制旋鈕抵抗強風干擾，讓無人機絲滑精準懸停在綠色目標線！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/pid-drone.html?embed=1" %}
CAVEDU STEAM 實驗室 — 無人機 PID 懸停調參挑戰
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/pid-drone.html](https://cavedunissin.github.io/cavedu-steam-playground/pid-drone.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🧭 米諾爾斯基（船舶自動舵先驅）

1922 年俄裔工程師米諾爾斯基在美國戰艦上觀察「老船長怎麼握方向盤」，發現人類直覺其實就是在算「現在偏多少 (P)、過去累積偏多少 (I)、未來會衝多快 (D)」，於是寫出造福所有無人機的 PID 公式！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以真實時間步長 dt 執行閉迴路 PID 控制，結合比例 P、積分 I 抗重力與微分 D 阻尼抑制震盪。

```javascript
const err = TARGET_Y - y;
integ = clamp(integ + err * dt, -25, 25);
const thrust = clamp(9.8 + kp * err + ki * integ - kd * vy, 0, 28);
vy += (thrust - 9.8) * dt; y += vy * dt;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 教育編程無人機與飛控套件](https://robotkingdom.com.tw/products/?q=%E7%84%A1%E4%BA%BA%E6%A9%9F)** — 從模擬器進階到實體編程無人機，親身體驗姿態控制與自動懸停！
- **🔎 [逛陀螺儀感測器](https://robotkingdom.com.tw/products/?q=%E9%99%80%E8%9E%BA%E5%84%80)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「無人機 PID 懸停調參挑戰」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🦾 伺服馬達角度控制 SG90（Servo Motor PWM）](servo_pwm.md)** — 拖動 0°～180° 轉動機械手臂，即時顯示 500～2500 µs 伺服脈衝寬度與 Arduino 程式碼！
- **[🦇 超音波雷達測距儀 HC-SR04（Ultrasonic Radar）](ultrasonic_radar.md)** — 拖動前方障礙物距離，看綠色雷達掃描畫面用微秒回波時間算出精準公分數！
- **[🏎️ 牛頓第二運動定律 F=ma（Newton 2nd Law）](newton_second_law.md)** — 改變推進合力 F 與滑車質量 m，同步繪製即時 v-t 速度時間圖驗證加速度斜率！
- **[⛰️ AI 梯度下降滾球找最低點（Gradient Descent）](gradient_descent.md)** — 調整學習率看 AI 小球滾下誤差山谷！太小龜速、太大震盪飛出山谷、剛剛好完美收斂！
