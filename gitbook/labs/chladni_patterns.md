# ✨ 聲音駐波：克拉尼沙畫圖形（Chladni Sand Plates）

> **適合年級**：全齡・看見聲音 ｜ **學科分類**：🎵 聲音與音樂 ｜ **關鍵字**：`克拉尼圖形` `駐波` `波節線`

調整金屬板共振頻率，看 1600 顆細沙隨著聲音自動震動排列出對稱幾何花紋！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/chladni-patterns.html?embed=1" %}
CAVEDU STEAM 實驗室 — 聲音駐波：克拉尼沙畫圖形
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/chladni-patterns.html](https://cavedunissin.github.io/cavedu-steam-playground/chladni-patterns.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：✨ 克拉尼（德國物理學家）

1809 年克拉尼帶著鐵板、細沙和小提琴弓到巴黎表演給拿破崙看！拉弓瞬間細沙跳出完美幾何圖騰，拿破崙驚呆了，當場掏出 6000 法郎獎金贊助他出版聲學專書！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以二維平板駐波節線方程式 cos(nπx)cos(mπy) − cos(mπx)cos(nπy) = 0 驅動 1600 顆沙粒往波節線聚集。

```javascript
const amp = Math.cos(n * Math.PI * x) * Math.cos(m * Math.PI * y)
          - Math.cos(m * Math.PI * x) * Math.cos(n * Math.PI * y);
p.x += (Math.random() - 0.5) * Math.abs(amp) * 0.04;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 BBC micro:bit V2 聲音與音樂互動套件](https://robotkingdom.com.tw/products/?q=microbit)** — 內建麥克風與揚聲器！免接複雜線路就能寫程式合成音樂、做聲控與互動樂器！
- **🔎 [逛蜂鳴器與聲音模組](https://robotkingdom.com.tw/products/?q=%E8%9C%82%E9%B3%B4%E5%99%A8)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「聲音駐波：克拉尼沙畫圖形」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎹 傅立葉泛音合成器（Fourier Harmonics）](synth_harmonics.md)** — 自由調整 1～6 倍泛音滑桿，即時聽見聲音從純淨長笛變成小提琴鋸齒波與電玩方波！
- **[🎺 空氣柱共振管風琴（Pipe Organ Resonance）](pipe_organ.md)** — 調整管子長度並切換開管／閉管，看管內空氣柱駐波同時聽見低八度的共振變化！
- **[🌉 塔科馬共振吊橋實驗（Resonance Bridge）](resonance_bridge.md)** — 調整陣風脈動頻率對準 2.5 Hz 自然頻率，親眼見證微風也能讓鋼鐵吊橋劇烈共振！
- **[🌊 楊氏雙狹縫干涉實驗（Young Double-Slit）](double_slit.md)** — 改變可見光波長 λ 與狹縫間距 d，即時渲染波前疊加、亮暗干涉條紋與光強分布！
