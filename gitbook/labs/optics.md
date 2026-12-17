# 🌈 光學折射與三稜鏡（Optics & Prism）

> **適合年級**：國小四・六年級 ｜ **學科分類**：⚡ 基礎物理 ｜ **關鍵字**：`反射` `折射` `全反射` `牛頓三稜鏡`

發射雷射光束觀察光在空氣、水、玻璃與鑽石之間怎麼轉彎，體驗光纖「全反射」，並用牛頓三稜鏡將白光展開成七色彩虹！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/optics.html?embed=1" %}
CAVEDU STEAM 實驗室 — 光學折射與三稜鏡
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/optics.html](https://cavedunissin.github.io/cavedu-steam-playground/optics.html)

## 核心科學原理

- **光的反射**：入射角永遠等於反射角。
- **光的折射**：光從空氣進入水或玻璃時速度變慢，光線會偏向法線；反之從水進入空氣則偏離法線。
- **全反射**：光從水進入空氣且入射角超過臨界角時，光線不再穿透水面而是 100% 反射回來，這是光纖通訊的核心原理！
- **色散**：白光由七色光組成，紫光折射率最大、紅光最小，經過三稜鏡便會分離成彩虹光譜。

## 課堂動手觀察題

1. 光從「空氣 → 鑽石」與「空氣 → 水」相比，哪一個讓光線轉彎得最劇烈？
2. 把上半部設為「水」、下半部設為「空氣」，慢慢調大入射角，大約在幾度時會出現全反射？
3. 切換到三稜鏡模式，彩虹的最上方與最下方分別是什麼顏色？

## 📜 科學家小故事：🌈 牛頓（英國物理學家）

1666 年牛頓在家裡把窗簾全部拉黑，只在木百葉窗挖了一個小孔讓一束陽光射進三稜鏡，牆上瞬間綻放出七色彩虹！大家以前以為彩虹是玻璃變出來的魔法，牛頓再放第二顆稜鏡把七色光重新合回白光，一舉證明「白光其實是七色光混出來的」！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「光學折射與三稜鏡」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

```javascript
// 物理狀態更新與 Canvas 向量渲染
const acc = netForce / mass;
vel += acc * dt; pos += vel * dt;
STEAM.drawArrow(ctx, x1, y1, x2, y2, '#2563eb');
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 光感測器與光學創客實驗模組](https://robotkingdom.com.tw/products/?q=%E5%85%89%E6%84%9F%E6%B8%AC)** — 用光感測模組量測不同顏色與角度的光線強度，把光學實驗數位化！
- **🔎 [看 Grove Arduino 入門套件](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「光學折射與三稜鏡」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🔎 凸透鏡與凹透鏡成像（Thin Lens Optics）](lens_optics.md)** — 拖曳物距即時繪製主光線，一眼秒懂五大成像區間、實像／虛像與放大倍率！
- **[🌊 楊氏雙狹縫干涉實驗（Young Double-Slit）](double_slit.md)** — 改變可見光波長 λ 與狹縫間距 d，即時渲染波前疊加、亮暗干涉條紋與光強分布！
- **[🪞 平面鏡萬花筒反射角（Mirror Kaleidoscope）](mirror_kaleidoscope.md)** — 在畫布上隨手畫彩虹線！改變兩面鏡子夾角，即時反射出 4～12 份魔幻萬花筒花紋！
- **[🎨 RGB 混光與 PWM 調光台（RGB & PWM Mixer）](rgb_led_mixer.md)** — 拉動紅綠藍三色光混出 1600 萬色，同步看 Arduino analogWrite PWM 方波占空比！
