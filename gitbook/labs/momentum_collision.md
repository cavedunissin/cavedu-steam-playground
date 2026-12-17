# 🎱 一維彈性與非彈性碰撞（Momentum & Collision）

> **適合年級**：高二選修物理 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`動量守恆` `彈性碰撞` `恢復係數`

調整質量與恢復係數 e，即時驗證總動量守恆與完全彈性 (e=1)／非彈性 (e=0) 動能差異！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/momentum-collision.html?embed=1" %}
CAVEDU STEAM 實驗室 — 一維彈性與非彈性碰撞
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/momentum-collision.html](https://cavedunissin.github.io/cavedu-steam-playground/momentum-collision.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎱 牛頓擺的命名趣事

桌上常見那組「咔噠、咔噠」互撞的鋼珠玩具叫「牛頓擺」，但它其實不是牛頓發明的！而是 1967 年一位英國演員西蒙・普雷布爾發明並拿牛頓的名字當品牌行銷，結果賣翻全世界！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「一維彈性與非彈性碰撞」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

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

玩懂「一維彈性與非彈性碰撞」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🏎️ 牛頓第二運動定律 F=ma（Newton 2nd Law）](newton_second_law.md)** — 改變推進合力 F 與滑車質量 m，同步繪製即時 v-t 速度時間圖驗證加速度斜率！
- **[🚀 多節火箭發射與反作用力（Rocket Staging）](rocket_launch.md)** — 3-2-1 點火升空！看牛頓第三定律噴氣推力，第一節燃料燒完自動拋棄減重衝上 100km 太空！
- **[🎡 陀螺儀進動與角動量（Gyroscope & Precession）](gyroscope_spin.md)** — 滿速抽轉陀螺看它神奇直立抵抗重力，放手減速後觀察搖晃進動最後倒地！
- **[🎢 雲霄飛車大迴環向心力（Loop-the-Loop Coaster）](centripetal_loop.md)** — 調整出發坡道高度挑戰 360° 垂直大迴環，驗證 H ≥ 2.5R 才不會從頂端掉落！
