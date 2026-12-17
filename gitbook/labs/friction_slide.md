# 🛷 摩擦力與冰壺滑行（Friction & Inertia）

> **適合年級**：國小五～六年級 ｜ **學科分類**：⚡ 基礎物理 ｜ **關鍵字**：`摩擦力` `慣性` `牛頓定律`

在冰面、木板、草地與沙灘推射冰壺，感受摩擦力大小差異並挑戰精準停進紅心區！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/friction-slide.html?embed=1" %}
CAVEDU STEAM 實驗室 — 摩擦力與冰壺滑行
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/friction-slide.html](https://cavedunissin.github.io/cavedu-steam-playground/friction-slide.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎨 達文西（義大利全才）

畫出《蒙娜麗莎》的達文西其實早在牛頓出生前兩百年，就在筆記本裡畫滿木塊拉動實驗，發現了摩擦力定律——只不過他習慣用「鏡像反字」寫筆記，後人過了兩百年才看懂！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「摩擦力與冰壺滑行」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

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

玩懂「摩擦力與冰壺滑行」後，推薦接著挑戰這 4 個相關互動實驗：

- **[📐 斜面滑梯大冒險（Inclined Plane）](inclined_plane.md)** — 改變斜坡角度與表面材質（冰面、木板、砂紙），比較直接搬起與沿斜坡推的省力秘密！
- **[🏎️ 牛頓第二運動定律 F=ma（Newton 2nd Law）](newton_second_law.md)** — 改變推進合力 F 與滑車質量 m，同步繪製即時 v-t 速度時間圖驗證加速度斜率！
- **[🎱 一維彈性與非彈性碰撞（Momentum & Collision）](momentum_collision.md)** — 調整質量與恢復係數 e，即時驗證總動量守恆與完全彈性 (e=1)／非彈性 (e=0) 動能差異！
- **[🚄 磁浮列車懸浮實驗（Maglev Train）](magnet_levitation.md)** — 開啟同極相斥讓列車懸浮離地消除輪軌摩擦，啟動直線馬達飆出 500 km/h！
