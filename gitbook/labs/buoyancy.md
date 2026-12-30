# 🚢 浮力與沉浮大解密（Buoyancy）

> **適合年級**：國小四～六年級 ｜ **主題分類**：流體物理 ｜ **關鍵字**：`阿基米德原理` `浮力` `密度` `沉浮`

把木塊、蘋果、雞蛋與實心鐵塊放進淡水、濃鹽水、沙拉油或蜂蜜中，觀察重力箭頭與浮力箭頭的拔河，還能把同一份鐵材做成不同容量的密封船殼——先猜浮沉會不會改變，再動手驗證！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/buoyancy.html?embed=1" %}
CAVEDU STEAM 實驗室 — 浮力與沉浮大解密
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/buoyancy.html](https://cavedunissin.github.io/cavedu-steam-playground/buoyancy.html)

## 核心科學原理

- **阿基米德原理**：物體在液體中受到向上的**浮力**，大小等於「它排開的液體重量」。
- **密度決定沉浮**：當物體平均密度**小於**液體密度時會浮起；**大於**液體密度時會沉到底部。
- **為什麼大鐵船會浮起來？**：實心鐵塊密度 7.8 遠大於水 (1.0)，但做成空心船後體積大幅增加、內部充滿空氣，平均密度小於水，排開的水重足以撐起船身！

## 課堂動手觀察題

1. 先猜：把雞蛋放進「淡水」會發生什麼事？換成「濃鹽水」呢？記錄兩筆數據再下結論。
2. 實心鐵塊和密封船殼都是同一份鐵做的，先預測兩者的浮沉，再用記錄的數據解釋相同或不同的原因。
3. 觀察水槽旁邊的虛線：物體放進去時，水位上升的體積和浮力有什麼關係？

## 📜 科學家小故事：🛁 阿基米德（古希臘）

國王懷疑金匠偷換皇冠黃金，阿基米德在澡堂泡澡時看到水溢出來，瞬間悟出浮力與排水體積原理！他太興奮了，竟然忘了穿衣服直接光著屁股衝上街大喊「Eureka（我找到了）！」

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：依阿基米德原理嚴格分離「材料體積 V」與「密封船殼最大排水容量 C」，以一致 g = 10 N/kg 求解重量 W = mg、最大浮力 Fmax = ρCg 與實際排水 D = min(C, m/ρ)。

```javascript
const g = 10; // N/kg，與畫面讀數一致
const massKg = materialRho * materialVolL;
const weightN = massKg * g;
const fMaxN = fluidRho * capacityL * g;
const dispL = Math.min(capacityL, massKg / fluidRho);
const buoyN = fluidRho * dispL * g;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 DFRobot Boson 科學家實驗套件（中小學物理探究）](https://robotkingdom.com.tw/products/?q=Boson)** — 專為中小學科學實驗與科展設計的模組化感測套件，免寫程式也能收集真實物理數據！
- **🔎 [逛 Arduino 實驗套件](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「浮力與沉浮大解密」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌈 七彩密度分層塔（Density Tower）](density_tower.md)** — 蜂蜜、洗碗精、藍水、油與酒精排成五層彩虹，丟進葡萄與螺絲看它們停在哪一層！
- **[🌊 液體壓力與帕斯卡千斤頂（Pascal Hydraulic）](fluid_pressure.md)** — 調整大小活塞面積比，靠帕斯卡液壓原理用小力氣輕鬆把重汽車頂起來！
- **[🛫 機翼升力與白努利定律（Bernoulli Airfoil）](bernoulli_wing.md)** — 調大風洞空速與攻角看飛機產生強大升力起飛，抬太高超過 18° 還會觸發失速亂流！
- **[🥚 滲透作用與彈跳蛋（Osmosis Lab）](osmosis_egg.md)** — 去殼雞蛋泡純水吸水變大、泡濃鹽水脫水變皺，看水分子穿過半透膜的神奇旅行！
