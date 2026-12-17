# 🧠 AI 神經元分類器遊樂場（AI Perceptron）

> **適合年級**：國高中・AI 入門 ｜ **學科分類**：🤖 AI 與資訊 ｜ **關鍵字**：`神經元` `機器學習` `決策邊界`

調整權重與偏差值，或點「✨ 自動訓練」看 AI 神經元畫出決策線把貓咪與狗狗完美分開！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/neural-perceptron.html?embed=1" %}
CAVEDU STEAM 實驗室 — AI 神經元分類器遊樂場
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/neural-perceptron.html](https://cavedunissin.github.io/cavedu-steam-playground/neural-perceptron.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🧠 羅森布拉特（AI 感知器之父）

1958 年心理學家羅森布拉特造出世界第一台硬體 AI 機器「Mark I 感知器」，裡面沒有晶片，而是用 400 個光感應器接上「馬達自己轉動的電位器旋鈕」來學習辨認英文字母！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：實作經典感知器學習規則：每當線性預測符號與標籤不符時，依學習率 lr 即時修正權重 w₁、w₂ 與偏差 b。

```javascript
const pred = w1 * p.x + w2 * p.y + b >= 0 ? 1 : -1;
if (pred !== p.label) {
  w1 += lr * p.label * p.x; w2 += lr * p.label * p.y; b += lr * p.label;
}
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 AI 人工智慧視覺與邊緣運算開發套件](https://robotkingdom.com.tw/products/?q=AI)** — 把網頁裡的 AI 神經元搬進真實世界！用實體 AI 相機與開發板訓練影像辨識！
- **🔎 [逛樹莓派專區](https://robotkingdom.com.tw/products/?q=Raspberry%20Pi)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「AI 神經元分類器遊樂場」後，推薦接著挑戰這 4 個相關互動實驗：

- **[⛰️ AI 梯度下降滾球找最低點（Gradient Descent）](gradient_descent.md)** — 調整學習率看 AI 小球滾下誤差山谷！太小龜速、太大震盪飛出山谷、剛剛好完美收斂！
- **[🧠 邏輯閘遊樂場 AND/OR/XOR（Logic Gates）](logic_gates.md)** — 切換 A/B 開關（0 或 1）點亮輸出燈泡與動態真值表，秒懂電腦 CPU 運算核心！
- **[🎲 高爾頓釘板與常態分布（Galton Board）](galton_board.md)** — 一口氣倒下 200 顆鋼珠撞擊釘板，親眼見證完全隨機竟自動堆出完美高斯鐘形曲線！
- **[📊 音樂排序演算法競速（Musical Sorting Race）](sorting_race.md)** — 邊聽清脆音階邊看「氣泡排序 O(N²)」與「快速排序 O(N log N)」把彩虹柱子排得整整齊齊！
