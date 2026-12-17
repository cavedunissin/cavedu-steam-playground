# ⚖️ 化學反應式平衡天平（Equation Balancer）

> **適合年級**：國中八年級 ｜ **學科分類**：🧪 化學 ｜ **關鍵字**：`係數平衡` `質量守恆` `原子數`

調整係數平衡水的合成、甲烷燃燒與哈伯法製氨，視覺化驗證原子不滅與質量守恆！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/chemical-balancer.html?embed=1" %}
CAVEDU STEAM 實驗室 — 化學反應式平衡天平
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/chemical-balancer.html](https://cavedunissin.github.io/cavedu-steam-playground/chemical-balancer.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：⚖️ 拉瓦節夫人（瑪麗-安娜）

拉瓦節能精準驗證質量守恆，背後超強神隊友是他的妻子瑪麗-安娜！她不只負責畫所有實驗儀器插圖、翻譯外國論文，還會幫先生記錄精準數據，是真正的化學實驗室共同創辦人！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「化學反應式平衡天平」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

```javascript
// 化學狀態與粒子模擬
particles.forEach((p) => { p.x += p.vx * tempFactor; p.y += p.vy * tempFactor; });
updateReactionColor(ctx, concentration, temperature);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 DFRobot Boson 科學家套件（酸鹼・導電・水質實驗）](https://robotkingdom.com.tw/products/?q=Boson)** — 內含 pH、導電度、溫度等科學感測模組，讓自然與化學實驗升級成數位科展等級！
- **🔎 [逛水質與環境感測器](https://robotkingdom.com.tw/products/?q=%E6%B0%B4%E8%B3%AA)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「化學反應式平衡天平」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌋 火山爆發與泡泡反應爐（Chemical Reactions）](chemical_reaction.md)** — 小蘇打加醋吹氣球、雙氧水遇紅蘿蔔產生氧氣、糖在水中的溶解飽和度一次玩透！
- **[🫧 水的電解實驗（Electrolysis of Water）](electrolysis_water.md)** — 通電分解水分子，親眼驗證「正氧負氫、氫二氧一」2:1 體積比並點火／線香檢驗！
- **[🧪 酸鹼滴定與 pH 曲線（Acid-Base Titration）](titration_lab.md)** — 把 NaOH 滴入 HCl 繪製經典 S 型 pH 滴定曲線，捕捉酚酞瞬間變粉紅的當量點！
- **[⚛️ 原子結構與元素建構器（Atom Builder）](bohr_atom.md)** — 自由增減質子、中子、電子組出 1～18 號元素，觀察電子殼層 (2, 8, 8) 與離子電荷！
