# 🎸 和弦共振與利薩如幾何（Chord Lissajous）

> **適合年級**：全齡・音樂數學 ｜ **學科分類**：🎵 聲音與音樂 ｜ **關鍵字**：`和弦` `畢氏音律` `利薩如`

彈奏八度、五度、大三度與不協和音程，看利薩如曲線如何揭開和諧的整數比之美！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/chord-harmony.html?embed=1" %}
CAVEDU STEAM 實驗室 — 和弦共振與利薩如幾何
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/chord-harmony.html](https://cavedunissin.github.io/cavedu-steam-playground/chord-harmony.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎸 畢達哥拉斯（古希臘數學家）

傳說畢達哥拉斯路過打鐵店時，發現不同重量的鐵鎚敲起來有的超和諧、有的超刺耳！他回家拿琴弦一測，發現 2:1 八度、3:2 五度這些「簡單整數比」正是音樂好聽的數學密碼！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：利用瀏覽器內建 Web Audio API 即時合成聲波頻率與諧波，同步於 Canvas 繪製「和弦共振與利薩如幾何」聲學視覺化波形。

```javascript
const osc = audioCtx.createOscillator();
osc.frequency.setTargetAtTime(freqHz, audioCtx.currentTime, 0.02);
renderWaveform(ctx, freqHz, amplitude);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 BBC micro:bit V2 聲音與音樂互動套件](https://robotkingdom.com.tw/products/?q=microbit)** — 內建麥克風與揚聲器！免接複雜線路就能寫程式合成音樂、做聲控與互動樂器！
- **🔎 [逛蜂鳴器與聲音模組](https://robotkingdom.com.tw/products/?q=%E8%9C%82%E9%B3%B4%E5%99%A8)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「和弦共振與利薩如幾何」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎹 傅立葉泛音合成器（Fourier Harmonics）](synth_harmonics.md)** — 自由調整 1～6 倍泛音滑桿，即時聽見聲音從純淨長笛變成小提琴鋸齒波與電玩方波！
- **[〰️ 聲波拍頻與調音器（Acoustic Beats）](acoustic_beats.md)** — 同時播放兩道極接近的頻率，親耳聽見「嗡—嗡—」拍頻起伏，像調音師一樣消除拍頻！
- **[🌊 簡諧運動與圓周投影機（SHM & Sine Wave）](shm_wave.md)** — 超療癒同步動畫！看轉盤紅點圓周運動如何投影出絲滑的正弦波 y = A sin(ωt)！
- **[🌀 萬花尺齒輪曲線藝術（Spirograph Art）](spirograph.md)** — 調整外圈與內齒輪齒數畫出彩虹幾何曼陀羅，發現最大公因數 (GCD) 如何決定花瓣數！
