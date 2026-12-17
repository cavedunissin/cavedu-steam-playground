# 〰️ 聲波拍頻與調音器（Acoustic Beats）

> **適合年級**：國高中・聲學干涉 ｜ **學科分類**：🎵 聲音與音樂 ｜ **關鍵字**：`拍頻` `聲波干涉` `吉他調音`

同時播放兩道極接近的頻率，親耳聽見「嗡—嗡—」拍頻起伏，像調音師一樣消除拍頻！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/acoustic-beats.html?embed=1" %}
CAVEDU STEAM 實驗室 — 聲波拍頻與調音器
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/acoustic-beats.html](https://cavedunissin.github.io/cavedu-steam-playground/acoustic-beats.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：〰️ 亥姆霍茲（德國物理與生理學家）

亥姆霍茲不只懂物理，還是位超強鋼琴玩家！他曾用空心銅球做成「亥姆霍茲共鳴器」貼在耳朵上，單靠人耳就能把複雜和弦裡的每一個泛音拆開來聽！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：利用瀏覽器內建 Web Audio API 即時合成聲波頻率與諧波，同步於 Canvas 繪製「聲波拍頻與調音器」聲學視覺化波形。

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

玩懂「聲波拍頻與調音器」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎵 聲音與頻率實驗室（Sound Waves）](sound_waves.md)** — 內建即時發聲示波器與鋼琴音階！邊聽邊看高音波形變密、大聲波峰變高與樂器音色！
- **[🎸 和弦共振與利薩如幾何（Chord Lissajous）](chord_harmony.md)** — 彈奏八度、五度、大三度與不協和音程，看利薩如曲線如何揭開和諧的整數比之美！
- **[🎺 空氣柱共振管風琴（Pipe Organ Resonance）](pipe_organ.md)** — 調整管子長度並切換開管／閉管，看管內空氣柱駐波同時聽見低八度的共振變化！
- **[✈️ 都卜勒效應與音爆馬赫錐（Doppler & Sonic Boom）](doppler_effect.md)** — 加速救護車與噴射機！看前方聲波被擠密，衝破 1.0 馬赫炸出 V 字音爆馬赫錐！
