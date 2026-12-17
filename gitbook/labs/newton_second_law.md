# 🏎️ 牛頓第二運動定律 F=ma（Newton 2nd Law）

> **適合年級**：國中九年級 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`F=ma` `v-t圖` `加速度`

改變推進合力 F 與滑車質量 m，同步繪製即時 v-t 速度時間圖驗證加速度斜率！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/newton-second-law.html?embed=1" %}
CAVEDU STEAM 實驗室 — 牛頓第二運動定律 F=ma
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/newton-second-law.html](https://cavedunissin.github.io/cavedu-steam-playground/newton-second-law.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🍎 牛頓（英國物理學家）

牛頓寫出《自然哲學的數學原理》奠定 F = ma，但他其實超宅又社恐，寫完還懶得出版！多虧好友哈雷（就是哈雷彗星那位！）自掏腰包出錢幫他印刷，人類才看到這本神書！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「牛頓第二運動定律 F=ma」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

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

玩懂「牛頓第二運動定律 F=ma」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🛷 摩擦力與冰壺滑行（Friction & Inertia）](friction_slide.md)** — 在冰面、木板、草地與沙灘推射冰壺，感受摩擦力大小差異並挑戰精準停進紅心區！
- **[🎱 一維彈性與非彈性碰撞（Momentum & Collision）](momentum_collision.md)** — 調整質量與恢復係數 e，即時驗證總動量守恆與完全彈性 (e=1)／非彈性 (e=0) 動能差異！
- **[🚀 多節火箭發射與反作用力（Rocket Staging）](rocket_launch.md)** — 3-2-1 點火升空！看牛頓第三定律噴氣推力，第一節燃料燒完自動拋棄減重衝上 100km 太空！
- **[🚀 斜向拋射與軌跡分析（Projectile Motion）](projectile_motion.md)** — 調整初速與仰角繪製多條拋物線軌跡與速度分向量，驗證 45° 最遠射程與互餘角同落點！
