# 🥁 16 格科學節拍鼓機（16-Step Drum Machine）

> **適合年級**：全齡・節奏編曲 ｜ **學科分類**：🎵 聲音與音樂 ｜ **關鍵字**：`節拍鼓機` `BPM` `聲波合成`

純 Web Audio 聲波合成大鼓、小鼓、銅鈸與貝斯！點選 16 格自由編排你的電子節拍！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/beat-drum-pad.html?embed=1" %}
CAVEDU STEAM 實驗室 — 16 格科學節拍鼓機
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/beat-drum-pad.html](https://cavedunissin.github.io/cavedu-steam-playground/beat-drum-pad.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🥁 羅蘭 TR-808 鼓機工程師

1980 年推出的經典鼓機 TR-808 原本因為「鼓聲太假、不像真鼓」被樂評嫌到停產，沒想到嘻哈與電音音樂人愛上它超低沉的大鼓聲，反讓它變成改變全世界流行音樂的傳奇神機！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以純數學振盪器頻率滑降與白噪音濾波合成大鼓、小鼓與銅鈸，配合 16 步進計時器依 BPM 循環播放。

```javascript
// 合成大鼓 Kick：頻率 150Hz 瞬間滑降到 40Hz
osc.frequency.setValueAtTime(150, now);
osc.frequency.exponentialRampToValueAtTime(40, now + 0.12);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 BBC micro:bit V2 音樂節拍創作套件](https://robotkingdom.com.tw/products/?q=microbit)** — 把 micro:bit 變身隨身電子鼓機與體感樂器，搖一搖就能打節奏！
- **🔎 [逛蜂鳴器模組](https://robotkingdom.com.tw/products/?q=%E8%9C%82%E9%B3%B4%E5%99%A8)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「16 格科學節拍鼓機」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎵 聲音與頻率實驗室（Sound Waves）](sound_waves.md)** — 內建即時發聲示波器與鋼琴音階！邊聽邊看高音波形變密、大聲波峰變高與樂器音色！
- **[🎹 傅立葉泛音合成器（Fourier Harmonics）](synth_harmonics.md)** — 自由調整 1～6 倍泛音滑桿，即時聽見聲音從純淨長笛變成小提琴鋸齒波與電玩方波！
- **[🛸 隔空特雷門琴（Theremin Synth）](theremin_synth.md)** — 按住畫布左右改音高、上下改音量！不用琴鍵也能隔空演奏出科幻太空音樂！
- **[📊 音樂排序演算法競速（Musical Sorting Race）](sorting_race.md)** — 邊聽清脆音階邊看「氣泡排序 O(N²)」與「快速排序 O(N log N)」把彩虹柱子排得整整齊齊！
