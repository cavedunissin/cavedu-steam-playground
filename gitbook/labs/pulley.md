# 🏗️ 滑輪吊車基地（Pulley）

> **適合年級**：國小六年級 ｜ **主題分類**：六大簡單機械 #3 ｜ **關鍵字**：`定滑輪` `動滑輪` `滑輪組` `省力倍率`

切換定滑輪、動滑輪與 4 段繩滑輪組，拉動繩子親眼觀察彈簧秤讀數變化，體驗「省力幾倍、繩子就要拉長幾倍」！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/pulley.html?embed=1" %}
CAVEDU STEAM 實驗室 — 滑輪吊車基地
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/pulley.html](https://cavedunissin.github.io/cavedu-steam-playground/pulley.html)

## 核心科學原理

- **定滑輪**：固定在上方，不省力（1 段繩承重），但能改變施力方向（往下拉讓重物上升，如升旗桿）。
- **動滑輪**：跟著重物一起上下移動，2 段繩分擔重量，省力一半，但拉繩距離為 2 倍。
- **滑輪組**：結合定滑輪與動滑輪，4 段繩承重只需 1/4 力氣，廣泛用於工地吊車與電梯配重。

## 課堂動手觀察題

1. 用定滑輪與動滑輪分別吊起 12 kg 的重物，彈簧秤讀數各是多少？
2. 用 4 段繩滑輪組把重物吊高 1 公尺，手需要拉出幾公尺的繩子？
3. 為什麼學校升旗桿頂端是用定滑輪，而不是動滑輪？

## 📜 科學家小故事：⛵ 阿基米德（古希臘）

國王不相信滑輪能省力，阿基米德便用滑輪組綁住一艘載滿貨物的巨大戰艦，自己坐在椅子上「單手輕輕一拉」，整艘大船竟然緩緩被拖上沙灘，國王下巴差點掉下來！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以承重繩段數 N 計算省力比 F = W / N，並同步將拉繩距離放大為位移的 N 倍。

```javascript
const effortN = loadN / supportingRopes;
const ropePulled = liftHeight * supportingRopes;
const workDone = effortN * ropePulled; // 理想狀態功守恆
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 簡單機械與結構積木創客教具（齒輪・槓桿・輪軸）](https://robotkingdom.com.tw/products/?q=LEGO)** — 搭配齒輪、連桿與結構積木套件，親手拼組出會動、能省力的實體機械裝置！
- **🔎 [逛機械手臂與機構套件](https://robotkingdom.com.tw/products/?q=%E6%A9%9F%E6%A2%B0%E6%89%8B%E8%87%82)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「滑輪吊車基地」後，推薦接著挑戰這 4 個相關互動實驗：

- **[⚖️ 槓桿翹翹板（Lever）](lever.md)** — 移動支點、放上小動物砝碼，親手發現「力 × 力臂」的平衡魔法！支援三種槓桿切換。
- **[🎡 輪軸大力士（Wheel & Axle）](wheel_axle.md)** — 調整大輪與小軸的半徑，體驗方向盤、水龍頭（省力）與電風扇（省時）的轉動奧秘！
- **[📐 斜面滑梯大冒險（Inclined Plane）](inclined_plane.md)** — 改變斜坡角度與表面材質（冰面、木板、砂紙），比較直接搬起與沿斜坡推的省力秘密！
- **[🌀 彈簧秤與虎克定律（Hooke Law）](spring_hooke.md)** — 掛上蘋果砝碼畫出「重量 vs 伸長量」正比直線，小心別掛太重拉壞彈性限度！
