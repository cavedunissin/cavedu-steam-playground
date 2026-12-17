# 🎡 輪軸大力士（Wheel & Axle）

> **適合年級**：國小六年級 ｜ **主題分類**：六大簡單機械 #4 ｜ **關鍵字**：`輪軸` `以輪帶軸` `以軸帶輪` `半徑比`

調整大輪半徑與小軸半徑，切換「以輪帶軸（方向盤、水龍頭）」與「以軸帶輪（電風扇、竹蜻蜓）」，發現連續旋轉槓桿的秘密！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/wheel-axle.html?embed=1" %}
CAVEDU STEAM 實驗室 — 輪軸大力士
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/wheel-axle.html](https://cavedunissin.github.io/cavedu-steam-playground/wheel-axle.html)

## 核心科學原理

- **以輪帶軸（省力）**：施力在大輪、抗力在小軸。大輪半徑是小軸的幾倍，就省力幾倍！例如：汽車方向盤、喇叭鎖、螺絲起子、削鉛筆機搖把。
- **以軸帶輪（省時／增速）**：施力在小軸、帶動大輪快速旋轉。例如：電風扇、竹蜻蜓、摩天輪驅動軸。

## 課堂動手觀察題

1. 當大輪半徑為 15 cm、小軸半徑為 3 cm 時，以輪帶軸吊起 15 kg 需要多少施力？
2. 為什麼卡車的方向盤做得比小轎車的方向盤更大？
3. 切換到「以軸帶輪」，觀察大輪邊緣的藍點和小軸上的紅點，哪一個跑的圓周距離長得多？

## 📜 科學家小故事：🛞 美索不達米亞陶工

猜猜輪子最早發明出來是幹嘛的？不是用來造車，而是 5500 年前用來「拉胚做陶碗」的陶輪！過了整整 300 年才有人靈光一閃：把它立起來裝在木板上就能推東西了！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：利用輪半徑 R 與軸半徑 r 的同軸力矩平衡（F_輪 × R = F_軸 × r），切換省力與省時模式。

```javascript
const ratio = wheelRadius / axleRadius;
const effort = mode === 'wheel' ? load / ratio : load * ratio;
wheelAngle += angularSpeed * dt;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 簡單機械與結構積木創客教具（齒輪・槓桿・輪軸）](https://robotkingdom.com.tw/products/?q=LEGO)** — 搭配齒輪、連桿與結構積木套件，親手拼組出會動、能省力的實體機械裝置！
- **🔎 [逛機械手臂與機構套件](https://robotkingdom.com.tw/products/?q=%E6%A9%9F%E6%A2%B0%E6%89%8B%E8%87%82)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「輪軸大力士」後，推薦接著挑戰這 4 個相關互動實驗：

- **[⚖️ 槓桿翹翹板（Lever）](lever.md)** — 移動支點、放上小動物砝碼，親手發現「力 × 力臂」的平衡魔法！支援三種槓桿切換。
- **[⚙️ 齒輪魔法工坊（Gears）](gears.md)** — 自由組合 2～4 顆大小齒輪，觀察轉向交替、齒輪比、轉速變快與扭力放大！
- **[🏗️ 滑輪吊車基地（Pulley）](pulley.md)** — 切換定滑輪、動滑輪與滑輪組，拉動繩子親眼看見「省力幾倍、繩子就要拉長幾倍」！
- **[🎡 陀螺儀進動與角動量（Gyroscope & Precession）](gyroscope_spin.md)** — 滿速抽轉陀螺看它神奇直立抵抗重力，放手減速後觀察搖晃進動最後倒地！
