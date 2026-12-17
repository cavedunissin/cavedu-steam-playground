# 🕳️ 黑洞重力井與光線彎曲（Black Hole Lensing）

> **適合年級**：高中・廣義相對論 ｜ **學科分類**：🚀 太空與地科 ｜ **關鍵字**：`黑洞` `重力透鏡` `事件視界`

發射雷射光束擦過超大質量黑洞，見證時空彎曲重力透鏡與事件視界吞噬奇觀！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/gravity-well.html?embed=1" %}
CAVEDU STEAM 實驗室 — 黑洞重力井與光線彎曲
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/gravity-well.html](https://cavedunissin.github.io/cavedu-steam-playground/gravity-well.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🕳️ 史瓦西（德國物理學家）

愛因斯坦 1915 年發表廣義相對論後，以為方程式太複雜沒人解得出來。沒想到才過一個月，正在一戰前線戰壕裡躲砲彈的德國物理學家史瓦西，竟寄來黑洞半徑的精確解！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以固定光速向量步進積分模擬光束經過黑洞重力井的彎折軌跡，並判斷是否跌入事件視界 Rs。

```javascript
const f = (mass * 420) / (r * r * r);
vx += dx * f; vy += dy * f;
const spd = Math.hypot(vx, vy);
vx = (vx / spd) * c; vy = (vy / spd) * c;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 地球科學、環境感測與綠能創客套件](https://robotkingdom.com.tw/products/?q=%E5%A4%AA%E9%99%BD%E8%83%BD)** — 結合溫濕度、太陽能與環境感測模組，把天文氣象與永續議題變成動手做專題！
- **🔎 [逛 Boson 科學套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「黑洞重力井與光線彎曲」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🛰️ 衛星軌道與宇宙速度（Orbital Mechanics）](orbital_slingshot.md)** — 調整衛星切線速度，體驗墜毀地球、7.9 km/s 圓形軌道與衝破 11.2 km/s 飛向深空！
- **[🪐 太陽系八大行星運行儀（Solar System Orrery）](solar_system.md)** — 啟動太陽系時光機，看八大行星繞日公轉並點選驗證克卜勒第三定律 T² = R³！
- **[🌈 光學折射與三稜鏡（Optics & Prism）](optics.md)** — 發射雷射觀察水面折射、鑽石閃亮與光纖全反射，再用牛頓三稜鏡拆出七色彩虹！
- **[🚀 斜向拋射與軌跡分析（Projectile Motion）](projectile_motion.md)** — 調整初速與仰角繪製多條拋物線軌跡與速度分向量，驗證 45° 最遠射程與互餘角同落點！
