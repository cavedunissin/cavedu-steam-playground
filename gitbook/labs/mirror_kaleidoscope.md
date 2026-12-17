# 🪞 平面鏡萬花筒反射角（Mirror Kaleidoscope）

> **適合年級**：全齡・光學塗鴉 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`萬花筒` `平面鏡反射` `光學藝術`

在畫布上隨手畫彩虹線！改變兩面鏡子夾角，即時折射出 4～12 份魔幻萬花筒花紋！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/mirror-kaleidoscope.html?embed=1" %}
CAVEDU STEAM 實驗室 — 平面鏡萬花筒反射角
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/mirror-kaleidoscope.html](https://cavedunissin.github.io/cavedu-steam-playground/mirror-kaleidoscope.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🪞 布魯斯特（蘇格蘭物理學家）

蘇格蘭光學家布魯斯特在 1816 年研究偏振光時意外發明了萬花筒！原本以為只是個科學儀器，結果一上市全倫敦陷入瘋狂，三個月狂賣 20 萬支——但因為專利沒寫好，滿街山寨版讓他一毛版稅都沒賺到！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「平面鏡萬花筒反射角」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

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

玩懂「平面鏡萬花筒反射角」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌈 光學折射與三稜鏡（Optics & Prism）](optics.md)** — 發射雷射觀察水面折射、鑽石閃亮與光纖全反射，再用牛頓三稜鏡拆出七色彩虹！
- **[🔎 凸透鏡與凹透鏡成像（Thin Lens Optics）](lens_optics.md)** — 拖曳物距即時繪製主光線，一眼秒懂五大成像區間、實像／虛像與放大倍率！
- **[🌀 萬花尺齒輪曲線藝術（Spirograph Art）](spirograph.md)** — 調整外圈與內齒輪齒數畫出彩虹幾何曼陀羅，發現最大公因數 (GCD) 如何決定花瓣數！
- **[🌳 遞迴分形魔法樹（Fractal Tree）](fractal_tree.md)** — 調整分枝角度與遞迴層數 (1～11 層)，用簡單數學規則瞬間長出隨風搖曳的大橡樹與櫻花！
