# 🔎 凸透鏡與凹透鏡成像（Thin Lens Optics）

> **適合年級**：國中八年級 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`凸透鏡` `實像虛像` `焦距`

拖曳物距即時繪製主光線，一眼秒懂五大成像區間、實像／虛像與放大倍率！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/lens-optics.html?embed=1" %}
CAVEDU STEAM 實驗室 — 凸透鏡與凹透鏡成像
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/lens-optics.html](https://cavedunissin.github.io/cavedu-steam-playground/lens-optics.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🔎 列文虎克（荷蘭布商）

荷蘭賣布的老闆列文虎克原本只是想磨一顆更好的放大鏡來檢查布料品質，沒想到磨著磨著功力太強，放大到 270 倍，竟然成為全人類第一個看見細菌的奇人！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「凸透鏡與凹透鏡成像」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

```javascript
// 物理狀態更新與 Canvas 向量渲染
const acc = netForce / mass;
vel += acc * dt; pos += vel * dt;
STEAM.drawArrow(ctx, x1, y1, x2, y2, '#2563eb');
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 光感測與影像鏡頭模組專區](https://robotkingdom.com.tw/products/?q=%E5%85%89%E6%84%9F%E6%B8%AC)** — 從透鏡成像延伸到實體相機與光感測模組，探索攝影與機器視覺！
- **🔎 [逛 AI 視覺套件](https://robotkingdom.com.tw/products/?q=AI)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「凸透鏡與凹透鏡成像」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌈 光學折射與三稜鏡（Optics & Prism）](optics.md)** — 發射雷射觀察水面折射、鑽石閃亮與光纖全反射，再用牛頓三稜鏡拆出七色彩虹！
- **[🪞 平面鏡萬花筒反射角（Mirror Kaleidoscope）](mirror_kaleidoscope.md)** — 在畫布上隨手畫彩虹線！改變兩面鏡子夾角，即時反射出 4～12 份魔幻萬花筒花紋！
- **[🔬 虛擬顯微鏡：動植物細胞（Virtual Microscope）](cell_microscope.md)** — 轉動調節輪把模糊玻片對焦到超高清！切換 40×～400× 比較植物細胞壁、葉綠體與動物細胞！
- **[🌊 楊氏雙狹縫干涉實驗（Young Double-Slit）](double_slit.md)** — 改變可見光波長 λ 與狹縫間距 d，即時渲染波前疊加、亮暗干涉條紋與光強分布！
