# 📊 音樂排序演算法競速（Musical Sorting Race）

> **適合年級**：國高中・演算法 ｜ **學科分類**：🤖 AI 與資訊 ｜ **關鍵字**：`排序演算法` `Quick Sort` `音樂視覺`

邊聽清脆音階邊看「氣泡排序 O(N²)」與「快速排序 O(N log N)」把彩虹柱子排得整整齊齊！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/sorting-race.html?embed=1" %}
CAVEDU STEAM 實驗室 — 音樂排序演算法競速
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/sorting-race.html](https://cavedunissin.github.io/cavedu-steam-playground/sorting-race.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：📊 湯尼・霍爾（快速排序發明者）

26 歲的湯尼・霍爾在莫斯科做俄英機器翻譯時發明了神速的「快速排序 (Quick Sort)」。他一開始還不敢相信這麼簡單的演算法會最快，結果半世紀過去，全球電腦還在用它！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以非同步步進器交錯執行氣泡排序 O(N²) 與快速排序 O(N log N)，每次比較數值即觸發對應音高提示音。

```javascript
if (arr[j] > arr[j + 1]) {
  [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
  playTone(220 + arr[j] * 6, 0.04);
}
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 樹莓派 Raspberry Pi 程式與演算法開發套件](https://robotkingdom.com.tw/products/?q=Raspberry%20Pi)** — 在實體樹莓派上用 Python 實作演算法、控制 LED 燈條跑出酷炫排序動畫！
- **🔎 [逛 micro:bit 套件](https://robotkingdom.com.tw/products/?q=microbit)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「音樂排序演算法競速」後，推薦接著挑戰這 4 個相關互動實驗：

- **[💻 二進位燈泡與 ASCII 轉換器（Binary 8-Bit Lab）](binary_counter.md)** — 點擊 8 顆二進位燈泡 (128~1) 拼出十進位數字與 ASCII 字母，挑戰隨機目標數字！
- **[🥁 16 格科學節拍鼓機（16-Step Drum Machine）](beat_drum_pad.md)** — 純 Web Audio 聲波合成大鼓、小鼓、銅鈸與貝斯！點選 16 格自由編排你的電子節拍！
- **[🎲 高爾頓釘板與常態分布（Galton Board）](galton_board.md)** — 一口氣倒下 200 顆鋼珠撞擊釘板，親眼見證完全隨機竟自動堆出完美高斯鐘形曲線！
- **[🧠 AI 神經元分類器遊樂場（AI Perceptron）](neural_perceptron.md)** — 調整權重與偏差值，或點「✨ 自動訓練」看 AI 神經元畫出決策線把貓咪與狗狗完美分開！
