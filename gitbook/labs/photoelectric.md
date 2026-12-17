# ☀️ 愛因斯坦光電效應砲台（Photoelectric Effect）

> **適合年級**：高中・量子入門 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`光電效應` `光子` `愛因斯坦`

發射紅光到紫外光光子轟擊金屬板！親眼見證為何微弱紫光能打出電子、強紅光卻不行！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/photoelectric.html?embed=1" %}
CAVEDU STEAM 實驗室 — 愛因斯坦光電效應砲台
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/photoelectric.html](https://cavedunissin.github.io/cavedu-steam-playground/photoelectric.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：☀️ 愛因斯坦（德國／美國物理學家）

冷知識！愛因斯坦拿諾貝爾物理獎並不是因為大家最熟的《相對論》，而是因為他解釋了「光電效應」，證明光是一顆顆的「光子」，這才讓現代太陽能板和數位相機得以誕生！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「愛因斯坦光電效應砲台」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

```javascript
// 物理狀態更新與 Canvas 向量渲染
const acc = netForce / mass;
vel += acc * dt; pos += vel * dt;
STEAM.drawArrow(ctx, x1, y1, x2, y2, '#2563eb');
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 太陽能板與光電感測實驗模組](https://robotkingdom.com.tw/products/?q=%E5%A4%AA%E9%99%BD%E8%83%BD)** — 把光電效應變成真實電力！用迷你太陽能板驅動馬達與 LED 燈！
- **🔎 [逛光感測模組](https://robotkingdom.com.tw/products/?q=%E5%85%89%E6%84%9F%E6%B8%AC)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「愛因斯坦光電效應砲台」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌊 楊氏雙狹縫干涉實驗（Young Double-Slit）](double_slit.md)** — 改變可見光波長 λ 與狹縫間距 d，即時渲染波前疊加、亮暗干涉條紋與光強分布！
- **[🎆 煙火焰色反應實驗室（Flame Test Fireworks）](fireworks_flame.md)** — 把鈉(黃)、銅(藍綠)、鍶(紅)、鋇(綠)、鉀(紫)射向夜空引爆，綻放真實金屬焰色煙火秀！
- **[⚛️ 原子結構與元素建構器（Atom Builder）](bohr_atom.md)** — 自由增減質子、中子、電子組出 1～18 號元素，觀察電子殼層 (2, 8, 8) 與離子電荷！
- **[🌈 光學折射與三稜鏡（Optics & Prism）](optics.md)** — 發射雷射觀察水面折射、鑽石閃亮與光纖全反射，再用牛頓三稜鏡拆出七色彩虹！
