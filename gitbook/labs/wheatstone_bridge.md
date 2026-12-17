# ⚖️ 惠斯登電橋平衡偵測（Wheatstone Bridge）

> **適合年級**：高中・精密量測 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`惠斯登電橋` `精密量測` `電子秤`

調整可變電阻讓中間檢流計歸零 (0.00V)，像電子磅秤一樣破解未知神祕電阻 Rx！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/wheatstone-bridge.html?embed=1" %}
CAVEDU STEAM 實驗室 — 惠斯登電橋平衡偵測
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/wheatstone-bridge.html](https://cavedunissin.github.io/cavedu-steam-playground/wheatstone-bridge.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：⚖️ 克里斯蒂與惠斯登

其實「惠斯登電橋」最早是英國科學家克里斯蒂在 1833 年發明的，但大家沒人注意；直到 10 年後惠斯登拿來大肆推廣並改良，結果名字就被記成惠斯登電橋（幸好惠斯登論文裡有老實註明是克里斯蒂發明的）！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以即時節點電壓／電流公式計算「惠斯登電橋平衡偵測」電路狀態，搭配動態粒子與安全門檻判斷呈現電子訊號變化。

```javascript
// 即時電路狀態與安全門檻運算
const current = voltage / Math.max(1, resistance);
const isSafe = current <= maxRatedCurrent;
renderCircuit(ctx, current, isSafe);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 精密感測器與量測模組專區](https://robotkingdom.com.tw/products/?q=%E6%84%9F%E6%B8%AC%E5%99%A8)** — 探索各式壓力、重量與類比感測器模組，把電橋量測原理做成電子磅秤！
- **🔎 [看 Grove Arduino 入門套件](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「惠斯登電橋平衡偵測」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎚️ 麵包板分壓器與自動小夜燈（Voltage Divider）](voltage_divider.md)** — 用光敏電阻 (LDR) 搭分壓電路，把天空從白天拉成黑夜看路燈自動亮起！
- **[⚡ 歐姆定律與電功率（Ohm Law）](ohms_law.md)** — 調整電壓 V 與電阻 R，即時繪製 V-I 直線並計算電功率 P，過載時電阻會發紅冒煙！
- **[💡 簡易電路串並聯（Series & Parallel）](circuits.md)** — 比較燈泡串聯與並聯亮度，還能直接拔掉一顆燈泡，親眼看串聯全滅 vs 並聯照常發光！
- **[💥 延長線過載與保險絲跳電（Overload & Fuse Safety）](fuse_breaker.md)** — 同時插上吹風機、電鍋與微波爐到 15A 延長線，親眼看電流破表、過載保護跳電救命！
