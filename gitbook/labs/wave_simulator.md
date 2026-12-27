# 🌊 大浪模擬器：頻譜波浪與色散關係（Ocean Wave Simulator）

> **適合年級**：國高中・波動與海洋 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`波疊加` `色散關係` `FFT海洋`

平靜海面、颱風大浪、海灘拍岸三組預設 prompt！調風速、浪高、主波長與陡峭度，看幾十個頻譜分量疊加出尖浪頭與白泡沫，驗證長波跑得快的色散關係！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/wave-simulator.html?embed=1" %}
CAVEDU STEAM 實驗室 — 大浪模擬器：頻譜波浪與色散關係
{% endembed %}

- **全螢幕開啟（含 10 分鐘實驗數據紀錄表、惡搞彩蛋與隨堂測驗）**：[https://cavedunissin.github.io/cavedu-steam-playground/wave-simulator.html](https://cavedunissin.github.io/cavedu-steam-playground/wave-simulator.html)

## 課堂 10 分鐘操作與觀察重點

1. 先以預設參數按「📸 記錄這組實驗數據」建立對照基準，再單獨改變 1 個變因記錄至少 3 組數據比較。
2. 挑戰極端數值或臨界狀態，完成頁面下方的「🧩 隨堂破關小測驗」並匯出 CSV 實驗紀錄。

## 📜 科學家小故事：🌊 傑瑞・泰森多夫（FFT 海洋先驅）

2001 年皮克斯工程師傑瑞・泰森多夫在 SIGGRAPH 發表用快速傅立葉轉換（FFT）生成海面的方法，把幾千個小波在頻率空間一次算完，電影《海底總動員》的海面就是這樣來的！直到今天，遊戲裡的海洋幾乎都還是這一招的後代。

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：把海面拆成幾十個頻譜分量（波長對數分布＋Phillips 式能量衰減），每個分量依色散關係 ω=√(gk) 演進，在 vertex shader 逐分量疊加，水平位移 Jacobian 當白泡沫門檻。

```javascript
const k = 2 * Math.PI / wavelength;
const omega = Math.sqrt(9.81 * k); // 色散關係：長波跑得快
// shader 內逐分量疊加：y += amp * sin(k*dot(dir,xz) - omega*t + phase)
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 DFRobot Boson 科學家實驗套件（中小學物理探究）](https://robotkingdom.com.tw/products/?q=Boson)** — 專為中小學科學實驗與科展設計的模組化感測套件，免寫程式也能收集真實物理數據！
- **🔎 [逛 Arduino 實驗套件](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「大浪模擬器：頻譜波浪與色散關係」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌊 簡諧運動與圓周投影機（SHM & Sine Wave）](shm_wave.md)** — 超療癒同步動畫！看轉盤紅點圓周運動如何投影出絲滑的正弦波 y = A sin(ωt)！
- **[🌊 楊氏雙狹縫干涉實驗（Young Double-Slit）](double_slit.md)** — 改變可見光波長 λ 與狹縫間距 d，即時渲染波前疊加、亮暗干涉條紋與光強分布！
- **[🚢 浮力與沉浮大解密（Buoyancy）](buoyancy.md)** — 把木塊、蘋果、雞蛋放進水、鹽水、油或蜂蜜，還能將同一份 7.8 kg 鐵材製成不同容量的密封船殼，親手驗證阿基米德原理！
- **[🌊 液體壓力與帕斯卡千斤頂（Pascal Hydraulic）](fluid_pressure.md)** — 調整大小活塞面積比，靠帕斯卡液壓原理用小力氣輕鬆把重汽車頂起來！
