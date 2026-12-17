# ✈️ 都卜勒效應與音爆馬赫錐（Doppler & Sonic Boom）

> **適合年級**：高中・趣味聲學 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`都卜勒效應` `音爆` `超音速`

加速救護車與噴射機！看前方聲波被擠密，衝破 1.0 馬赫炸出 V 字音爆馬赫錐！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/doppler-effect.html?embed=1" %}
CAVEDU STEAM 實驗室 — 都卜勒效應與音爆馬赫錐
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/doppler-effect.html](https://cavedunissin.github.io/cavedu-steam-playground/doppler-effect.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎺 都卜勒（奧地利物理學家）

1845 年荷蘭科學家為了驗證都卜勒效應，做了史上最浮誇的實驗：他租了一台蒸汽火車，請一整個「小號樂團」站在無蓋貨車上邊吹同一個音邊狂飆過去，讓鐵軌旁的音樂家聽音高有沒有變！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「都卜勒效應與音爆馬赫錐」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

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

玩懂「都卜勒效應與音爆馬赫錐」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎵 聲音與頻率實驗室（Sound Waves）](sound_waves.md)** — 內建即時發聲示波器與鋼琴音階！邊聽邊看高音波形變密、大聲波峰變高與樂器音色！
- **[🏔️ 山谷回音與聲速測距（Echo & Sonar）](echo_reverb.md)** — 對山谷大喊一聲聽見真實延遲回音，學會像蝙蝠和潛水艇一樣用回音算距離！
- **[〰️ 聲波拍頻與調音器（Acoustic Beats）](acoustic_beats.md)** — 同時播放兩道極接近的頻率，親耳聽見「嗡—嗡—」拍頻起伏，像調音師一樣消除拍頻！
- **[🛫 機翼升力與白努利定律（Bernoulli Airfoil）](bernoulli_wing.md)** — 調大風洞空速與攻角看飛機產生強大升力起飛，抬太高超過 18° 還會觸發失速亂流！
