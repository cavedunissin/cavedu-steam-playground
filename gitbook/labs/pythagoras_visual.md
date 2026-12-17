# 📐 畢氏定理動態面積驗證（Pythagorean Visual）

> **適合年級**：國中・幾何直覺 ｜ **學科分類**：📐 數學與藝術 ｜ **關鍵字**：`畢氏定理` `面積證明` `直角三角形`

拉動直角三角形兩股，直觀看見藍色 a² 與綠色 b² 正方形面積精準等於紅色 c²！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/pythagoras-visual.html?embed=1" %}
CAVEDU STEAM 實驗室 — 畢氏定理動態面積驗證
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/pythagoras-visual.html](https://cavedunissin.github.io/cavedu-steam-playground/pythagoras-visual.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：📐 畢達哥拉斯學派

畢達哥拉斯學派是個超神秘的數學社團，傳說他們最忌諱兩件事：一是絕對不吃蠶豆，二是發現 √2 是無理數時嚇壞了，差點把揭露這個秘密的學徒丟進大海裡！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以精確幾何座標轉換與即時面積／機率演算法驅動「畢氏定理動態面積驗證」，把抽象數學公式變成看得見的視覺直覺。

```javascript
// 數學幾何即時渲染
const areaC = a * a + b * b;
renderGeometry(ctx, a, b, Math.sqrt(areaC));
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 BBC micro:bit 創意數學與幾何互動套件](https://robotkingdom.com.tw/products/?q=microbit)** — 結合程式邏輯、LED 矩陣與感測器，讓數學規律、機率與幾何藝術在手上活起來！
- **🔎 [逛 Arduino 套件](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「畢氏定理動態面積驗證」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌉 橋樑承重與三角形結構（Bridge Load Test）](bridge_truss.md)** — 開重卡車壓過平板橋、拱橋與三角形桁架橋，超載直接斷橋垮掉，秒懂三角形多穩固！
- **[📐 斜面滑梯大冒險（Inclined Plane）](inclined_plane.md)** — 改變斜坡角度與表面材質（冰面、木板、砂紙），比較直接搬起與沿斜坡推的省力秘密！
- **[🚀 斜向拋射與軌跡分析（Projectile Motion）](projectile_motion.md)** — 調整初速與仰角繪製多條拋物線軌跡與速度分向量，驗證 45° 最遠射程與互餘角同落點！
- **[🌀 萬花尺齒輪曲線藝術（Spirograph Art）](spirograph.md)** — 調整外圈與內齒輪齒數畫出彩虹幾何曼陀羅，發現最大公因數 (GCD) 如何決定花瓣數！
