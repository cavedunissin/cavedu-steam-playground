# 🌊 楊氏雙狹縫干涉實驗（Young Double-Slit）

> **適合年級**：高三選修物理 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`雙狹縫干涉` `波動光學` `條紋間距`

改變可見光波長 λ 與狹縫間距 d，即時渲染波前疊加、亮暗干涉條紋與光強分布！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/double-slit.html?embed=1" %}
CAVEDU STEAM 實驗室 — 楊氏雙狹縫干涉實驗
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/double-slit.html](https://cavedunissin.github.io/cavedu-steam-playground/double-slit.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🌊 湯瑪斯・楊（英國全才）

做雙狹縫實驗證明光是波的湯瑪斯・楊被稱作「最後一位無所不知的人」：他 2 歲就會閱讀、精通 12 種語言，除了懂物理與醫學，還是幫人類破解古埃及羅塞塔石碑象形文字的關鍵功臣！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「楊氏雙狹縫干涉實驗」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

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

玩懂「楊氏雙狹縫干涉實驗」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌈 光學折射與三稜鏡（Optics & Prism）](optics.md)** — 發射雷射觀察水面折射、鑽石閃亮與光纖全反射，再用牛頓三稜鏡拆出七色彩虹！
- **[☀️ 愛因斯坦光電效應砲台（Photoelectric Effect）](photoelectric.md)** — 發射紅光到紫外光光子轟擊金屬板！親眼見證為何微弱紫光能打出電子、強紅光卻不行！
- **[✨ 聲音駐波：克拉尼沙畫圖形（Chladni Sand Plates）](chladni_patterns.md)** — 調整金屬板共振頻率，看 1600 顆細沙隨著聲音自動震動排列出對稱幾何花紋！
- **[🌊 簡諧運動與圓周投影機（SHM & Sine Wave）](shm_wave.md)** — 超療癒同步動畫！看轉盤紅點圓周運動如何投影出絲滑的正弦波 y = A sin(ωt)！
