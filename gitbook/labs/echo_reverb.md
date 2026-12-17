# 🏔️ 山谷回音與聲速測距（Echo & Sonar）

> **適合年級**：國小・聲學測距 ｜ **學科分類**：🎵 聲音與音樂 ｜ **關鍵字**：`回音延遲` `聲速340` `聲納`

對山谷大喊一聲聽見真實延遲回音，學會像蝙蝠和潛水艇一樣用回音算距離！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/echo-reverb.html?embed=1" %}
CAVEDU STEAM 實驗室 — 山谷回音與聲速測距
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/echo-reverb.html](https://cavedunissin.github.io/cavedu-steam-playground/echo-reverb.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🦇 斯帕蘭札尼（義大利生物學家）

1793 年義大利科學家斯帕蘭札尼把蝙蝠眼睛蒙住，發現牠在暗房裡照樣能躲開細線；但一塞住耳朵牠就撞牆了！這才揭開蝙蝠靠「耳朵聽回音看世界」的超能力！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：利用瀏覽器內建 Web Audio API 即時合成聲波頻率與諧波，同步於 Canvas 繪製「山谷回音與聲速測距」聲學視覺化波形。

```javascript
const osc = audioCtx.createOscillator();
osc.frequency.setTargetAtTime(freqHz, audioCtx.currentTime, 0.02);
renderWaveform(ctx, freqHz, amplitude);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 超音波與聲學測距感測模組](https://robotkingdom.com.tw/products/?q=%E8%B6%85%E9%9F%B3%E6%B3%A2)** — 像蝙蝠一樣用實體聲波感測器量測距離，親手驗證聲速與回波時間！
- **🔎 [逛 Arduino 套件](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「山谷回音與聲速測距」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🦇 超音波雷達測距儀 HC-SR04（Ultrasonic Radar）](ultrasonic_radar.md)** — 拖動前方障礙物距離，看綠色雷達掃描畫面用微秒回波時間算出精準公分數！
- **[✈️ 都卜勒效應與音爆馬赫錐（Doppler & Sonic Boom）](doppler_effect.md)** — 加速救護車與噴射機！看前方聲波被擠密，衝破 1.0 馬赫炸出 V 字音爆馬赫錐！
- **[🎵 聲音與頻率實驗室（Sound Waves）](sound_waves.md)** — 內建即時發聲示波器與鋼琴音階！邊聽邊看高音波形變密、大聲波峰變高與樂器音色！
- **[🎺 空氣柱共振管風琴（Pipe Organ Resonance）](pipe_organ.md)** — 調整管子長度並切換開管／閉管，看管內空氣柱駐波同時聽見低八度的共振變化！
