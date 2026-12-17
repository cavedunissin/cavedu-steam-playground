# 🌉 塔科馬共振吊橋實驗（Resonance Bridge）

> **適合年級**：國高中・機械共振 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`機械共振` `自然頻率` `塔科馬橋`

調整陣風脈動頻率對準 2.5 Hz 自然頻率，親眼見證微風也能讓鋼鐵吊橋劇烈共振！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/resonance-bridge.html?embed=1" %}
CAVEDU STEAM 實驗室 — 塔科馬共振吊橋實驗
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/resonance-bridge.html](https://cavedunissin.github.io/cavedu-steam-playground/resonance-bridge.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🌉 塔科馬海峽吊橋奇蹟

1940 年美國塔科馬吊橋因為陣風與橋身發生劇烈扭轉共振而像海浪一樣狂扭最後斷裂！整場災難唯一留在橋上車裡的是名叫 Tubby 的小狗——雖然教授衝上橋想救牠卻被嚇壞的牠咬了一口，幸好沒有任何人類受傷，這畫面也成了全宇宙物理課必看影片！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以標準阻尼受迫振動振幅公式 A(f) ∝ 1/√[(1−r²)² + (2ζr)²] 模擬自然頻率共振峰。

```javascript
const r = driveFreq / naturalFreq;
const gain = 1 / Math.hypot(1 - r * r, 2 * zeta * r);
const deckY = baseY + Math.sin(u * Math.PI * 2) * Math.sin(phase) * amp;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 DFRobot Boson 科學家實驗套件（中小學物理探究）](https://robotkingdom.com.tw/products/?q=Boson)** — 專為中小學科學實驗與科展設計的模組化感測套件，免寫程式也能收集真實物理數據！
- **🔎 [逛 Arduino 實驗套件](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「塔科馬共振吊橋實驗」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🌉 橋樑承重與三角形結構（Bridge Load Test）](bridge_truss.md)** — 開重卡車壓過平板橋、拱橋與三角形桁架橋，超載直接斷橋垮掉，秒懂三角形多穩固！
- **[✨ 聲音駐波：克拉尼沙畫圖形（Chladni Sand Plates）](chladni_patterns.md)** — 調整金屬板共振頻率，看 1600 顆細沙隨著聲音自動震動排列出對稱幾何花紋！
- **[🎺 空氣柱共振管風琴（Pipe Organ Resonance）](pipe_organ.md)** — 調整管子長度並切換開管／閉管，看管內空氣柱駐波同時聽見低八度的共振變化！
- **[🌊 簡諧運動與圓周投影機（SHM & Sine Wave）](shm_wave.md)** — 超療癒同步動畫！看轉盤紅點圓周運動如何投影出絲滑的正弦波 y = A sin(ωt)！
