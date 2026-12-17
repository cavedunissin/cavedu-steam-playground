# 🎡 陀螺儀進動與角動量（Gyroscope & Precession）

> **適合年級**：國高中・轉動力學 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`陀螺儀` `角動量` `進動`

滿速抽轉陀螺看它神奇直立抵抗重力，放手減速後觀察搖晃進動最後倒地！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/gyroscope-spin.html?embed=1" %}
CAVEDU STEAM 實驗室 — 陀螺儀進動與角動量
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/gyroscope-spin.html](https://cavedunissin.github.io/cavedu-steam-playground/gyroscope-spin.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎡 傅科（法國物理學家）

1852 年法國物理學家傅科為了用更小的裝置證明地球在自轉，親手發明並命名了「陀螺儀 (Gyroscope)」。今天不只火箭和無人機靠它定位，連你手機裡都有比米粒還小的微型陀螺儀！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「陀螺儀進動與角動量」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

```javascript
// 物理狀態更新與 Canvas 向量渲染
const acc = netForce / mass;
vel += acc * dt; pos += vel * dt;
STEAM.drawArrow(ctx, x1, y1, x2, y2, '#2563eb');
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 六軸陀螺儀與加速度感測模組 (MPU6050)](https://robotkingdom.com.tw/products/?q=%E9%99%80%E8%9E%BA%E5%84%80)** — 用實體陀螺儀感測器讀取三軸角速度，打造平衡車與姿態偵測專題！
- **🔎 [逛 Arduino 套件](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「陀螺儀進動與角動量」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎡 輪軸大力士（Wheel & Axle）](wheel_axle.md)** — 調整大輪與小軸的半徑，體驗方向盤、水龍頭（省力）與電風扇（省時）的轉動奧秘！
- **[🎢 雲霄飛車大迴環向心力（Loop-the-Loop Coaster）](centripetal_loop.md)** — 調整出發坡道高度挑戰 360° 垂直大迴環，驗證 H ≥ 2.5R 才不會從頂端掉落！
- **[🛰️ 衛星軌道與宇宙速度（Orbital Mechanics）](orbital_slingshot.md)** — 調整衛星切線速度，體驗墜毀地球、7.9 km/s 圓形軌道與衝破 11.2 km/s 飛向深空！
- **[🎱 一維彈性與非彈性碰撞（Momentum & Collision）](momentum_collision.md)** — 調整質量與恢復係數 e，即時驗證總動量守恆與完全彈性 (e=1)／非彈性 (e=0) 動能差異！
