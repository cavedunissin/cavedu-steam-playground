# ⛰️ AI 梯度下降滾球找最低點（Gradient Descent）

> **適合年級**：高中・深度學習 ｜ **學科分類**：🤖 AI 與資訊 ｜ **關鍵字**：`梯度下降` `學習率` `AI訓練`

調整學習率看 AI 小球滾下誤差山谷！太小龜速、太大震盪飛出山谷、剛剛好完美收斂！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/gradient-descent.html?embed=1" %}
CAVEDU STEAM 實驗室 — AI 梯度下降滾球找最低點
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/gradient-descent.html](https://cavedunissin.github.io/cavedu-steam-playground/gradient-descent.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：⛰️ 柯西（法國數學大師）

今天訓練 ChatGPT 和 Gemini 核心演算法「梯度下降」，其實早在 1847 年就被法國數學家柯西發明了！當年他只是想算出小行星的軌道誤差，壓根沒想到 180 年後會用來訓練 AI！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：沿目標函數導數負方向迭代更新位置 x ← x − η·f′(x)，直觀呈現學習率過大震盪與剛剛好收斂的差異。

```javascript
const grad = dLossDx(x);
x = x - learningRate * grad;
trail.push({ x, y: loss(x) });
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 AI 機器學習與邊緣運算開發套件](https://robotkingdom.com.tw/products/?q=AI)** — 搭配樹莓派或 AI 開發板，親手跑起真正的機器學習模型訓練！
- **🔎 [逛樹莓派專區](https://robotkingdom.com.tw/products/?q=Raspberry%20Pi)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「AI 梯度下降滾球找最低點」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🧠 AI 神經元分類器遊樂場（AI Perceptron）](neural_perceptron.md)** — 調整權重與偏差值，或點「✨ 自動訓練」看 AI 神經元畫出決策線把貓咪與狗狗完美分開！
- **[🚁 無人機 PID 懸停調參挑戰（Drone PID Controller）](pid_drone.md)** — 調整 Kp、Ki、Kd 三顆控制旋鈕抵抗強風干擾，讓無人機絲滑精準懸停在綠色目標線！
- **[🚀 斜向拋射與軌跡分析（Projectile Motion）](projectile_motion.md)** — 調整初速與仰角繪製多條拋物線軌跡與速度分向量，驗證 45° 最遠射程與互餘角同落點！
- **[📊 音樂排序演算法競速（Musical Sorting Race）](sorting_race.md)** — 邊聽清脆音階邊看「氣泡排序 O(N²)」與「快速排序 O(N log N)」把彩虹柱子排得整整齊齊！
