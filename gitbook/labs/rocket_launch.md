# 🚀 多節火箭發射與反作用力（Rocket Staging）

> **適合年級**：國小・太空工程 ｜ **學科分類**：🚀 太空與地科 ｜ **關鍵字**：`多節火箭` `反作用力` `卡門線`

3-2-1 點火升空！看牛頓第三定律噴氣推力，第一節燃料燒完自動拋棄減重衝上 100km 太空！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/rocket-launch.html?embed=1" %}
CAVEDU STEAM 實驗室 — 多節火箭發射與反作用力
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/rocket-launch.html](https://cavedunissin.github.io/cavedu-steam-playground/rocket-launch.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🚀 戈達德（美國現代火箭之父）

1920 年戈達德提出火箭能飛進真空太空，紐約時報竟然寫社論嘲笑他連高中物理都不懂（以為真空沒東西推）！直到 1969 年阿波羅 11 號登月前一天，紐約時報才正式登報向他道歉！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以真實時間步長 dt 追蹤火箭質量隨拋棄第一節驟降的淨加速度 a = F/m − g，驅動火箭衝破 100 km 卡門線。

```javascript
const mass = staged ? 0.55 : 1.0;
const acc = (thrust * 0.42) / mass - 9.8;
vel = Math.max(0, vel + acc * 0.18 * stepScale);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 地球科學、環境感測與綠能創客套件](https://robotkingdom.com.tw/products/?q=%E5%A4%AA%E9%99%BD%E8%83%BD)** — 結合溫濕度、太陽能與環境感測模組，把天文氣象與永續議題變成動手做專題！
- **🔎 [逛 Boson 科學套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「多節火箭發射與反作用力」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🛰️ 衛星軌道與宇宙速度（Orbital Mechanics）](orbital_slingshot.md)** — 調整衛星切線速度，體驗墜毀地球、7.9 km/s 圓形軌道與衝破 11.2 km/s 飛向深空！
- **[🏎️ 牛頓第二運動定律 F=ma（Newton 2nd Law）](newton_second_law.md)** — 改變推進合力 F 與滑車質量 m，同步繪製即時 v-t 速度時間圖驗證加速度斜率！
- **[🎱 一維彈性與非彈性碰撞（Momentum & Collision）](momentum_collision.md)** — 調整質量與恢復係數 e，即時驗證總動量守恆與完全彈性 (e=1)／非彈性 (e=0) 動能差異！
- **[🛫 機翼升力與白努利定律（Bernoulli Airfoil）](bernoulli_wing.md)** — 調大風洞空速與攻角看飛機產生強大升力起飛，抬太高超過 18° 還會觸發失速亂流！
