# 🌊 簡諧運動與圓周投影機（SHM & Sine Wave）

> **適合年級**：高中・振動與波 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`簡諧運動` `圓周投影` `正弦波`

超療癒同步動畫！看轉盤紅點圓周運動如何投影出絲滑的正弦波 y = A sin(ωt)！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/shm-wave.html?embed=1" %}
CAVEDU STEAM 實驗室 — 簡諧運動與圓周投影機
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/shm-wave.html](https://cavedunissin.github.io/cavedu-steam-playground/shm-wave.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🌊 惠更斯（荷蘭物理學家）

荷蘭全才惠更斯不只發明了史上第一座精準的擺鐘，還用自製望遠鏡發現了土星環與土衛六！他甚至寫過一本書認真猜測「其他星球上是不是也住著會做音樂和幾何的外星人」！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「簡諧運動與圓周投影機」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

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

玩懂「簡諧運動與圓周投影機」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🕰️ 單擺與等時性實驗室（Pendulum）](pendulum.md)** — 重現伽利略擺鐘實驗！親眼驗證重量不影響快慢，只有「擺長」決定擺動週期！
- **[🌀 彈簧秤與虎克定律（Hooke Law）](spring_hooke.md)** — 掛上蘋果砝碼畫出「重量 vs 伸長量」正比直線，小心別掛太重拉壞彈性限度！
- **[🎵 聲音與頻率實驗室（Sound Waves）](sound_waves.md)** — 內建即時發聲示波器與鋼琴音階！邊聽邊看高音波形變密、大聲波峰變高與樂器音色！
- **[🎸 和弦共振與利薩如幾何（Chord Lissajous）](chord_harmony.md)** — 彈奏八度、五度、大三度與不協和音程，看利薩如曲線如何揭開和諧的整數比之美！
