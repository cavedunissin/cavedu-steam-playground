# 🛫 機翼升力與白努利定律（Bernoulli Airfoil）

> **適合年級**：高中・流體風洞 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`白努利定律` `機翼升力` `失速`

調大風洞空速與攻角看飛機產生強大升力起飛，抬太高超過 18° 還會觸發失速亂流！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/bernoulli-wing.html?embed=1" %}
CAVEDU STEAM 實驗室 — 機翼升力與白努利定律
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/bernoulli-wing.html](https://cavedunissin.github.io/cavedu-steam-playground/bernoulli-wing.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🛫 萊特兄弟（美國單車店老闆）

造出世界第一架飛機的萊特兄弟原本只是開腳踏車店的！他們嫌當時科學家的飛行數據都錯的，乾脆在單車店後面自己用木箱和電風扇造了一座「迷你風洞」，測了 200 種機翼才飛上藍天！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「機翼升力與白努利定律」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

```javascript
// 物理狀態更新與 Canvas 向量渲染
const acc = netForce / mass;
vel += acc * dt; pos += vel * dt;
STEAM.drawArrow(ctx, x1, y1, x2, y2, '#2563eb');
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 DFRobot Boson 科學家實驗套件（中小學物理探究）](https://robotkingdom.com.tw/products/?q=Boson)** — 專為中小學科學實驗與科展設計的模組化感測套件，免寫程式也能收集真實物理數據！
- **🔎 [逛 Arduino 實驗套件](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「機翼升力與白努利定律」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌊 液體壓力與帕斯卡千斤頂（Pascal Hydraulic）](fluid_pressure.md)** — 調整大小活塞面積比，靠帕斯卡液壓原理用小力氣輕鬆把重汽車頂起來！
- **[✈️ 都卜勒效應與音爆馬赫錐（Doppler & Sonic Boom）](doppler_effect.md)** — 加速救護車與噴射機！看前方聲波被擠密，衝破 1.0 馬赫炸出 V 字音爆馬赫錐！
- **[🚀 多節火箭發射與反作用力（Rocket Staging）](rocket_launch.md)** — 3-2-1 點火升空！看牛頓第三定律噴氣推力，第一節燃料燒完自動拋棄減重衝上 100km 太空！
- **[🚁 無人機 PID 懸停調參挑戰（Drone PID Controller）](pid_drone.md)** — 調整 Kp、Ki、Kd 三顆控制旋鈕抵抗強風干擾，讓無人機絲滑精準懸停在綠色目標線！
