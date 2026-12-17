# 🎤 麥克風即時 FFT 頻譜儀（Live Mic FFT Spectrum）

> **適合年級**：全齡・聲紋分析 ｜ **學科分類**：🎵 聲音與音樂 ｜ **關鍵字**：`麥克風` `FFT頻譜` `聲紋`

開啟麥克風對著唱歌或拍手看彩虹頻譜跳動，沒麥克風也能切換內建合成演示！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/mic-spectrum.html?embed=1" %}
CAVEDU STEAM 實驗室 — 麥克風即時 FFT 頻譜儀
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/mic-spectrum.html](https://cavedunissin.github.io/cavedu-steam-playground/mic-spectrum.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎤 庫利與圖基（FFT 演算法）

我們現在能即時在瀏覽器看聲音頻譜，全靠 1965 年發表的「快速傅立葉轉換 (FFT)」演算法——不過後來歷史學家翻舊筆記才發現，數學王子高斯早在 1805 年就自己推導過一模一樣的速算法，只是懶得發表！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：串接 getUserMedia 麥克風串流與 Web Audio AnalyserNode，即時執行快速傅立葉轉換 (FFT) 取得頻譜能量。

```javascript
const analyser = actx.createAnalyser();
analyser.fftSize = 256;
analyser.getByteFrequencyData(freqData);
const peakHz = (maxIdx * actx.sampleRate) / analyser.fftSize;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 聲音感測器與麥克風收音模組](https://robotkingdom.com.tw/products/?q=%E8%81%B2%E9%9F%B3)** — 接上實體聲音感測器，用拍手與歌聲即時控制 LED 音量條與聲控裝置！
- **🔎 [逛 micro:bit 聲光套件](https://robotkingdom.com.tw/products/?q=microbit)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「麥克風即時 FFT 頻譜儀」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎹 傅立葉泛音合成器（Fourier Harmonics）](synth_harmonics.md)** — 自由調整 1～6 倍泛音滑桿，即時聽見聲音從純淨長笛變成小提琴鋸齒波與電玩方波！
- **[🎵 聲音與頻率實驗室（Sound Waves）](sound_waves.md)** — 內建即時發聲示波器與鋼琴音階！邊聽邊看高音波形變密、大聲波峰變高與樂器音色！
- **[🛸 隔空特雷門琴（Theremin Synth）](theremin_synth.md)** — 按住畫布左右改音高、上下改音量！不用琴鍵也能隔空演奏出科幻太空音樂！
- **[〰️ 聲波拍頻與調音器（Acoustic Beats）](acoustic_beats.md)** — 同時播放兩道極接近的頻率，親耳聽見「嗡—嗡—」拍頻起伏，像調音師一樣消除拍頻！
