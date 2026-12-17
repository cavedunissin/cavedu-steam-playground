# 📡 摩斯密碼電報機（Morse Code Telegraph）

> **適合年級**：全齡・通訊密碼 ｜ **學科分類**：🎵 聲音與音樂 ｜ **關鍵字**：`摩斯密碼` `SOS` `電報通訊`

輸入任意英文訊息或點一鍵 SOS，即時用「嘀—答—」電報聲與閃光燈拍發出去！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/morse-code-sound.html?embed=1" %}
CAVEDU STEAM 實驗室 — 摩斯密碼電報機
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/morse-code-sound.html](https://cavedunissin.github.io/cavedu-steam-playground/morse-code-sound.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：📡 山繆・摩斯（美國畫家與發明家）

摩斯原本其實是名職業肖像畫家！他設計摩斯密碼時超聰明，特別跑去印刷廠數哪個英文字母鉛字最多——結果發現「E」最常用，所以把 E 設成最短的一個點「·」，大幅加快發報速度！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：利用瀏覽器內建 Web Audio API 即時合成聲波頻率與諧波，同步於 Canvas 繪製「摩斯密碼電報機」聲學視覺化波形。

```javascript
const osc = audioCtx.createOscillator();
osc.frequency.setTargetAtTime(freqHz, audioCtx.currentTime, 0.02);
renderWaveform(ctx, freqHz, amplitude);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 蜂鳴器＋按鈕摩斯密碼電報實作套件](https://robotkingdom.com.tw/products/?q=%E8%9C%82%E9%B3%B4%E5%99%A8)** — 用實體按鈕、LED 與蜂鳴器，親手打造一台會發光又會逼逼叫的摩斯電報機！
- **🔎 [看 Grove Arduino 入門套件](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「摩斯密碼電報機」後，推薦接著挑戰這 4 個相關互動實驗：

- **[💻 二進位燈泡與 ASCII 轉換器（Binary 8-Bit Lab）](binary_counter.md)** — 點擊 8 顆二進位燈泡 (128~1) 拼出十進位數字與 ASCII 字母，挑戰隨機目標數字！
- **[🎵 聲音與頻率實驗室（Sound Waves）](sound_waves.md)** — 內建即時發聲示波器與鋼琴音階！邊聽邊看高音波形變密、大聲波峰變高與樂器音色！
- **[🧠 邏輯閘遊樂場 AND/OR/XOR（Logic Gates）](logic_gates.md)** — 切換 A/B 開關（0 或 1）點亮輸出燈泡與動態真值表，秒懂電腦 CPU 運算核心！
- **[🏔️ 山谷回音與聲速測距（Echo & Sonar）](echo_reverb.md)** — 對山谷大喊一聲聽見真實延遲回音，學會像蝙蝠和潛水艇一樣用回音算距離！
