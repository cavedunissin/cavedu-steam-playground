# 🎹 傅立葉泛音合成器（Fourier Harmonics）

> **適合年級**：全齡・聲學合成 ｜ **學科分類**：🎵 聲音與音樂 ｜ **關鍵字**：`傅立葉` `泛音` `即時發聲`

自由調整 1～6 倍泛音滑桿，即時聽見聲音從純淨長笛變成小提琴鋸齒波與電玩方波！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/synth-harmonics.html?embed=1" %}
CAVEDU STEAM 實驗室 — 傅立葉泛音合成器
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/synth-harmonics.html](https://cavedunissin.github.io/cavedu-steam-playground/synth-harmonics.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🎹 傅立葉（法國數學家）

拿破崙出征埃及時把數學家傅立葉也帶在身邊當顧問！傅立葉後來提出一個顛覆世界的想法：不管多複雜的樂器聲音，全都可以拆成一堆單純的「正弦波」疊加起來！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：將 1～6 倍整數泛音的獨立 OscillatorNode 並聯混音，即時驗證傅立葉級數 y(t) = Σ aₙ sin(nωt)。

```javascript
let y = 0;
amps.forEach((a, n) => { y += a * Math.sin((n + 1) * phase); });
ctx.lineTo(x, cy - (y / sum) * 90);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 BBC micro:bit V2 聲音與音樂互動套件](https://robotkingdom.com.tw/products/?q=microbit)** — 內建麥克風與揚聲器！免接複雜線路就能寫程式合成音樂、做聲控與互動樂器！
- **🔎 [逛蜂鳴器與聲音模組](https://robotkingdom.com.tw/products/?q=%E8%9C%82%E9%B3%B4%E5%99%A8)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「傅立葉泛音合成器」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎵 聲音與頻率實驗室（Sound Waves）](sound_waves.md)** — 內建即時發聲示波器與鋼琴音階！邊聽邊看高音波形變密、大聲波峰變高與樂器音色！
- **[✨ 聲音駐波：克拉尼沙畫圖形（Chladni Sand Plates）](chladni_patterns.md)** — 調整金屬板共振頻率，看 1600 顆細沙隨著聲音自動震動排列出對稱幾何花紋！
- **[🎤 麥克風即時 FFT 頻譜儀（Live Mic FFT Spectrum）](mic_spectrum.md)** — 開啟麥克風對著唱歌或拍手看彩虹頻譜跳動，沒麥克風也能切換內建合成演示！
- **[🎸 和弦共振與利薩如幾何（Chord Lissajous）](chord_harmony.md)** — 彈奏八度、五度、大三度與不協和音程，看利薩如曲線如何揭開和諧的整數比之美！
