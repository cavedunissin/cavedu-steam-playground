# 🎆 煙火焰色反應實驗室（Flame Test Fireworks）

> **適合年級**：全齡・化學煙火 ｜ **學科分類**：🧪 化學 ｜ **關鍵字**：`焰色反應` `跨年煙火` `電子躍遷`

把鈉(黃)、銅(藍綠)、鍶(紅)、鋇(綠)、鉀(紫)射向夜空引爆，綻放真實金屬焰色煙火秀！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/fireworks-flame.html?embed=1" %}
CAVEDU STEAM 實驗室 — 煙火焰色反應實驗室
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/fireworks-flame.html](https://cavedunissin.github.io/cavedu-steam-playground/fireworks-flame.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎆 本生燈與光譜分析

化學家本生和物理學家克希荷夫發現每種金屬燒起來都有獨一無二的焰色「指紋」！他們不只用來做彩色煙火，還把這招拿去分析太陽光，竟然遠在地球上就發現了太陽裡的「氦元素」！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「煙火焰色反應實驗室」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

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

玩懂「煙火焰色反應實驗室」後，推薦接著挑戰這 4 個相關互動實驗：

- **[⚛️ 原子結構與元素建構器（Atom Builder）](bohr_atom.md)** — 自由增減質子、中子、電子組出 1～18 號元素，觀察電子殼層 (2, 8, 8) 與離子電荷！
- **[☀️ 愛因斯坦光電效應砲台（Photoelectric Effect）](photoelectric.md)** — 發射紅光到紫外光光子轟擊金屬板！親眼見證為何微弱紫光能打出電子、強紅光卻不行！
- **[🌈 光學折射與三稜鏡（Optics & Prism）](optics.md)** — 發射雷射觀察水面折射、鑽石閃亮與光纖全反射，再用牛頓三稜鏡拆出七色彩虹！
- **[🕯️ 燃燒三要素與滅火挑戰（Fire Triangle）](combustion_triangle.md)** — 蓋玻璃罩隔絕氧氣、灑水降溫低於燃點、移走燃料——親手體驗消防滅火的科學原理！
