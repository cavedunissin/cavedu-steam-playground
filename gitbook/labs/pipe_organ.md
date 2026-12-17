# 🎺 空氣柱共振管風琴（Pipe Organ Resonance）

> **適合年級**：國高中・管樂聲學 ｜ **學科分類**：🎵 聲音與音樂 ｜ **關鍵字**：`空氣柱` `開管閉管` `管樂器`

調整管子長度並切換開管／閉管，看管內空氣柱駐波同時聽見低八度的共振變化！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/pipe-organ.html?embed=1" %}
CAVEDU STEAM 實驗室 — 空氣柱共振管風琴
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/pipe-organ.html](https://cavedunissin.github.io/cavedu-steam-playground/pipe-organ.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎺 古希臘水壓管風琴

兩千兩百年前亞歷山大港的工程師克特西比烏斯，竟然用水壓推動空氣發明了世界第一台「水壓管風琴」，聲音大到連古羅馬競技場裡幾萬名觀眾都聽得一清二楚！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：利用瀏覽器內建 Web Audio API 即時合成聲波頻率與諧波，同步於 Canvas 繪製「空氣柱共振管風琴」聲學視覺化波形。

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

玩懂「空氣柱共振管風琴」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎵 聲音與頻率實驗室（Sound Waves）](sound_waves.md)** — 內建即時發聲示波器與鋼琴音階！邊聽邊看高音波形變密、大聲波峰變高與樂器音色！
- **[〰️ 聲波拍頻與調音器（Acoustic Beats）](acoustic_beats.md)** — 同時播放兩道極接近的頻率，親耳聽見「嗡—嗡—」拍頻起伏，像調音師一樣消除拍頻！
- **[✨ 聲音駐波：克拉尼沙畫圖形（Chladni Sand Plates）](chladni_patterns.md)** — 調整金屬板共振頻率，看 1600 顆細沙隨著聲音自動震動排列出對稱幾何花紋！
- **[🌉 塔科馬共振吊橋實驗（Resonance Bridge）](resonance_bridge.md)** — 調整陣風脈動頻率對準 2.5 Hz 自然頻率，親眼見證微風也能讓鋼鐵吊橋劇烈共振！
