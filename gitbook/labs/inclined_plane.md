# 📐 斜面滑梯大冒險（Inclined Plane）

> **適合年級**：國小五～六年級 ｜ **主題分類**：六大簡單機械 #2 ｜ **關鍵字**：`斜面` `摩擦力` `省力` `功的守恆`

把重箱子搬上 2 公尺高的卡車！調整斜坡角度與表面材質（冰面、木板、砂紙），比較直接搬起與沿斜坡推上去的施力與距離。

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/inclined-plane.html?embed=1" %}
CAVEDU STEAM 實驗室 — 斜面滑梯大冒險
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/inclined-plane.html](https://cavedunissin.github.io/cavedu-steam-playground/inclined-plane.html)

## 核心科學原理

- **坡度越平緩越省力**：角度越小，推力越小，但需要推行的斜坡距離越長。
- **功的守恆**：在無摩擦的理想冰面上，`直接搬的力 × 高度 ＝ 斜坡推力 × 斜坡長度`，省了力氣但沒有省總功！
- **摩擦力的影響**：在木板或粗糙砂紙上，推力除了克服重力分量，還要額外克服摩擦力。

## 課堂動手觀察題

1. 把斜坡角度從 60° 慢慢調小到 15°，推力變小了多少？斜坡長度變長了多少？
2. 切換到「粗糙砂紙」時，為什麼總功會比直接搬還大？多出來的能量跑去哪裡了？
3. 為什麼山上的公路總是要蓋成彎彎曲曲的「盤山公路」而不是筆直往上？

## 📜 科學家小故事：🐫 古埃及金字塔工程師

古埃及人沒有吊車，卻把 2.5 噸重的巨石搬上 146 公尺高的胡夫金字塔。秘密武器正是超長土坡斜面＋在沙地上灑水減低摩擦力！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：將重力分解為沿斜面的下拉分力 mg·sinθ 與正向摩擦力 μmg·cosθ，驗證省力與拉長距離的功守恆。

```javascript
const fGravity = mass * 9.8 * Math.sin(rad);
const fFriction = mu * mass * 9.8 * Math.cos(rad);
const fPull = fGravity + fFriction; // 沿斜面推拉所需合力
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 簡單機械與結構積木創客教具（齒輪・槓桿・輪軸）](https://robotkingdom.com.tw/products/?q=LEGO)** — 搭配齒輪、連桿與結構積木套件，親手拼組出會動、能省力的實體機械裝置！
- **🔎 [逛機械手臂與機構套件](https://robotkingdom.com.tw/products/?q=%E6%A9%9F%E6%A2%B0%E6%89%8B%E8%87%82)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「斜面滑梯大冒險」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🪓 劈與螺旋實驗室（Wedge & Screw）](wedge_screw.md)** — 把斜面變成斧頭（劈）與捲在圓柱上的螺紋（螺旋），看角度與螺距如何放大推力！
- **[🛷 摩擦力與冰壺滑行（Friction & Inertia）](friction_slide.md)** — 在冰面、木板、草地與沙灘推射冰壺，感受摩擦力大小差異並挑戰精準停進紅心區！
- **[🏎️ 牛頓第二運動定律 F=ma（Newton 2nd Law）](newton_second_law.md)** — 改變推進合力 F 與滑車質量 m，同步繪製即時 v-t 速度時間圖驗證加速度斜率！
- **[🏗️ 滑輪吊車基地（Pulley）](pulley.md)** — 切換定滑輪、動滑輪與滑輪組，拉動繩子親眼看見「省力幾倍、繩子就要拉長幾倍」！
