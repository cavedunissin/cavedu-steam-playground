# 🎵 聲音與頻率實驗室（Sound Waves）

> **適合年級**：國小五～六年級 ｜ **學科分類**：⚡ 基礎物理 ｜ **關鍵字**：`頻率` `振幅` `音色` `示波器`

內建即時發聲示波器與鋼琴音階！一邊彈奏 Do Re Mi，一邊觀察高音波形變密、大聲波峰變高，還能切換長笛、木琴與電玩方波音色！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/sound-waves.html?embed=1" %}
CAVEDU STEAM 實驗室 — 聲音與頻率實驗室
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/sound-waves.html](https://cavedunissin.github.io/cavedu-steam-playground/sound-waves.html)

## 核心科學原理

- **音調高低 ← 頻率（Hz）**：每秒振動次數越多，頻率越高、聲音越尖細，示波器上的波浪越密集！
- **響度大小 ← 振幅**：振動幅度越大，聲音越大聲，波峰與波谷上下拉得越高。
- **音色 ← 波形形狀**：相同頻率與音量下，正弦波（長笛）、三角波（木琴）、方波（電玩音效）聽起來截然不同。

## 課堂動手觀察題

1. 依序按下低音 Do (262 Hz) 與高音 Do (523 Hz)，波形密度和下方琴弦長度各發生什麼變化？
2. 保持頻率不變，把「振幅」從 20% 拉到 100%，波形有變密嗎？還是只有變高？
3. 按下「彈奏小星星」，觀察不同音符對應的頻率與波形跳動！

## 📜 科學家小故事：📻 赫茲（德國物理學家）

聲音頻率的單位「赫茲 (Hz)」是為了紀念海因里希・赫茲。當年他證實電磁波存在時，學生問這有什麼用？他老實回答：「大概完全沒用吧！」結果後來全世界 Wi-Fi、手機和廣播全靠它！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：使用瀏覽器原生 Web Audio API OscillatorNode 即時合成正弦／方波／鋸齒波，同步在 Canvas 繪製示波器波形。

```javascript
const osc = audioCtx.createOscillator();
osc.type = waveform; osc.frequency.value = freqHz;
osc.connect(gainNode).connect(audioCtx.destination);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 蜂鳴器與 micro:bit 音樂聲學套件](https://robotkingdom.com.tw/products/?q=%E8%9C%82%E9%B3%B4%E5%99%A8)** — 用無源蜂鳴器或 micro:bit V2 內建喇叭，寫程式發出各種頻率音階與波形！
- **🔎 [逛 micro:bit 套件](https://robotkingdom.com.tw/products/?q=microbit)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「聲音與頻率實驗室」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎹 傅立葉泛音合成器（Fourier Harmonics）](synth_harmonics.md)** — 自由調整 1～6 倍泛音滑桿，即時聽見聲音從純淨長笛變成小提琴鋸齒波與電玩方波！
- **[🛸 隔空特雷門琴（Theremin Synth）](theremin_synth.md)** — 按住畫布左右改音高、上下改音量！不用琴鍵也能隔空演奏出科幻太空音樂！
- **[〰️ 聲波拍頻與調音器（Acoustic Beats）](acoustic_beats.md)** — 同時播放兩道極接近的頻率，親耳聽見「嗡—嗡—」拍頻起伏，像調音師一樣消除拍頻！
- **[🎤 麥克風即時 FFT 頻譜儀（Live Mic FFT Spectrum）](mic_spectrum.md)** — 開啟麥克風對著唱歌或拍手看彩虹頻譜跳動，沒麥克風也能切換內建合成演示！
