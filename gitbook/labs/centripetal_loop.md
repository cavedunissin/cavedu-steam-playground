# 🎢 雲霄飛車大迴環向心力（Loop-the-Loop Coaster）

> **適合年級**：高中・圓周運動 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`雲霄飛車` `向心力` `能量守恆`

調整出發坡道高度挑戰 360° 垂直大迴環，驗證 H ≥ 2.5R 才不會從頂端掉落！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/centripetal-loop.html?embed=1" %}
CAVEDU STEAM 實驗室 — 雲霄飛車大迴環向心力
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/centripetal-loop.html](https://cavedunissin.github.io/cavedu-steam-playground/centripetal-loop.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎢 世界上第一座迴環雲霄飛車

1846 年巴黎建了世界第一座 360° 迴環雲霄飛車，但當時設計成正圓形，乘客在底部會承受高達 12 倍重力差點扭傷脖子！後來工程師改用「水滴形布洛索曲線」，才變得既刺激又安全！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「雲霄飛車大迴環向心力」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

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

玩懂「雲霄飛車大迴環向心力」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🚀 斜向拋射與軌跡分析（Projectile Motion）](projectile_motion.md)** — 調整初速與仰角繪製多條拋物線軌跡與速度分向量，驗證 45° 最遠射程與互餘角同落點！
- **[🛰️ 衛星軌道與宇宙速度（Orbital Mechanics）](orbital_slingshot.md)** — 調整衛星切線速度，體驗墜毀地球、7.9 km/s 圓形軌道與衝破 11.2 km/s 飛向深空！
- **[🎡 陀螺儀進動與角動量（Gyroscope & Precession）](gyroscope_spin.md)** — 滿速抽轉陀螺看它神奇直立抵抗重力，放手減速後觀察搖晃進動最後倒地！
- **[🪶 自由落體與真空管（Gravity & Vacuum）](gravity_drop.md)** — 把玻璃管抽成真空或飛上月球，見證 5 kg 鐵球與輕飄飄羽毛毫秒不差同時落地！
