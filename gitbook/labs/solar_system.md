# 🪐 太陽系八大行星運行儀（Solar System Orrery）

> **適合年級**：國小・國中天文 ｜ **學科分類**：🚀 太空與地科 ｜ **關鍵字**：`太陽系` `八大行星` `克卜勒`

啟動太陽系時光機，看八大行星繞日公轉並點選驗證克卜勒第三定律 T² = R³！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/solar-system.html?embed=1" %}
CAVEDU STEAM 實驗室 — 太陽系八大行星運行儀
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/solar-system.html](https://cavedunissin.github.io/cavedu-steam-playground/solar-system.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🪐 克卜勒（德國天文學家）

克卜勒算行星軌道時原本堅信軌道一定是完美圓形，但火星數據總是差了那麼 0.13 度！他沒有把誤差當作算錯而忽略，硬是重算好幾年，才發現行星軌道其實是「橢圓」的！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以軌道幾何或大氣地質簡化數值模型模擬「太陽系八大行星運行儀」，把跨越數百公里與數十年的自然現象濃縮進互動畫布。

```javascript
// 天文軌道／地科系統即時步進
angle += angularVelocity * dt;
const x = cx + orbitR * Math.cos(angle), y = cy + orbitR * Math.sin(angle);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 地球科學、環境感測與綠能創客套件](https://robotkingdom.com.tw/products/?q=%E5%A4%AA%E9%99%BD%E8%83%BD)** — 結合溫濕度、太陽能與環境感測模組，把天文氣象與永續議題變成動手做專題！
- **🔎 [逛 Boson 科學套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「太陽系八大行星運行儀」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🛰️ 衛星軌道與宇宙速度（Orbital Mechanics）](orbital_slingshot.md)** — 調整衛星切線速度，體驗墜毀地球、7.9 km/s 圓形軌道與衝破 11.2 km/s 飛向深空！
- **[🌑 日食與月食天文台（Solar & Lunar Eclipse）](eclipse_sim.md)** — 轉動月球繞地球公轉，一鍵欣賞日全食鑽石環與月全食「紅月亮血月」地球仰望視角！
- **[🌙 月相盈虧與潮汐大潮小潮（Moon Phases & Tides）](moon_phases.md)** — 拉動農曆初一到三十，同步看月亮眉月變滿月與月球引力拉出的海洋大潮／小潮！
- **[🕳️ 黑洞重力井與光線彎曲（Black Hole Lensing）](gravity_well.md)** — 發射雷射光束擦過超大質量黑洞，見證時空彎曲重力透鏡與事件視界吞噬奇觀！
