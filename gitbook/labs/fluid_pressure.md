# 🌊 液體壓力與帕斯卡千斤頂（Pascal Hydraulic）

> **適合年級**：國中八年級 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`帕斯卡原理` `液壓` `壓力傳遞`

調整大小活塞面積比，靠帕斯卡液壓原理用小力氣輕鬆把重汽車頂起來！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/fluid-pressure.html?embed=1" %}
CAVEDU STEAM 實驗室 — 液體壓力與帕斯卡千斤頂
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/fluid-pressure.html](https://cavedunissin.github.io/cavedu-steam-playground/fluid-pressure.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🛢️ 帕斯卡（法國數學與物理學家）

1646 年帕斯卡做過超浮誇的「裂桶實驗」：他在一個裝滿水的堅固木桶頂端插了一根超細的 10 公尺長管子，自己爬上二樓只倒進「一杯水」，結果整座厚木桶竟然當場被水壓撐爆！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「液體壓力與帕斯卡千斤頂」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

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

玩懂「液體壓力與帕斯卡千斤頂」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🚢 浮力與沉浮大解密（Buoyancy）](buoyancy.md)** — 把木塊、蘋果、雞蛋放進水、鹽水、油或蜂蜜，還能將同一份 7.8 kg 鐵材製成不同容量的密封船殼，親手驗證阿基米德原理！
- **[🛫 機翼升力與白努利定律（Bernoulli Airfoil）](bernoulli_wing.md)** — 調大風洞空速與攻角看飛機產生強大升力起飛，抬太高超過 18° 還會觸發失速亂流！
- **[💨 理想氣體方程式 PV=nRT（Ideal Gas Law）](ideal_gas.md)** — 壓縮體積 V、加熱溫度 T、增減莫耳數 n，透過分子碰撞與壓力表即時驗證 PV=nRT！
- **[🌈 七彩密度分層塔（Density Tower）](density_tower.md)** — 蜂蜜、洗碗精、藍水、油與酒精排成五層彩虹，丟進葡萄與螺絲看它們停在哪一層！
