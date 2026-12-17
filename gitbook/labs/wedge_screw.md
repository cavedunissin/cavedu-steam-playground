# 🪓 劈與螺旋實驗室（Wedge & Screw）

> **適合年級**：國小五～六年級 ｜ **主題分類**：六大簡單機械 #5 & #6 ｜ **關鍵字**：`劈` `楔子` `螺旋` `螺距`

原來「斧頭（劈）」和「螺絲釘（螺旋）」都是斜面的變形！動手調整刀鋒夾角劈開木頭，並把螺絲紋展開成斜坡一探究竟！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/wedge-screw.html?embed=1" %}
CAVEDU STEAM 實驗室 — 劈與螺旋實驗室
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/wedge-screw.html](https://cavedunissin.github.io/cavedu-steam-playground/wedge-screw.html)

## 核心科學原理

- **劈（Wedge）**：兩個斜面背靠背合在一起！當你往下敲時，斜面會把向下的力轉化成向左右兩側撐開的巨大側向力；刀鋒越尖（夾角越小），省力倍率越高！
- **螺旋（Screw）**：把長長的斜面捲在圓柱上！螺紋越密（螺距越小），展開後的斜面就越平緩、轉起來越省力，但鎖進去需要轉動較多圈。

## 課堂動手觀察題

1. 用同樣 15 N 的敲擊力，分別試試 60° 鈍斧頭與 15° 尖斧頭，哪一個能把木頭劈開？
2. 切換到「螺旋」，按下「展開看斜面真相」，看看 3 圈螺紋和 10 圈螺紋展開後的斜坡差多少！
3. 找找看家裡有哪些東西用到了「劈」或「螺旋」？（例如：菜刀、圖釘、寶特瓶蓋、千斤頂）

## 📜 科學家小故事：🔩 阿基米德螺旋泵

阿基米德發明的「螺旋抽水機」把斜面捲在圓柱上，轉一轉就能把低處的水運到高處。最狂的是——直到兩千多年後的今天，很多農田和巧克力噴泉都還在用這個設計！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：將斜面角度公式延伸為劈的機械利益 MA = L / t 與螺旋的圓周螺距比 MA = 2πr / pitch。

```javascript
const maWedge = bladeLength / bladeThickness;
const maScrew = (2 * Math.PI * handleRadius) / threadPitch;
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 簡單機械與結構積木創客教具（齒輪・槓桿・輪軸）](https://robotkingdom.com.tw/products/?q=LEGO)** — 搭配齒輪、連桿與結構積木套件，親手拼組出會動、能省力的實體機械裝置！
- **🔎 [逛機械手臂與機構套件](https://robotkingdom.com.tw/products/?q=%E6%A9%9F%E6%A2%B0%E6%89%8B%E8%87%82)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「劈與螺旋實驗室」後，推薦接著挑戰這 4 個相關互動實驗：

- **[📐 斜面滑梯大冒險（Inclined Plane）](inclined_plane.md)** — 改變斜坡角度與表面材質（冰面、木板、砂紙），比較直接搬起與沿斜坡推的省力秘密！
- **[⚖️ 槓桿翹翹板（Lever）](lever.md)** — 移動支點、放上小動物砝碼，親手發現「力 × 力臂」的平衡魔法！支援三種槓桿切換。
- **[🛷 摩擦力與冰壺滑行（Friction & Inertia）](friction_slide.md)** — 在冰面、木板、草地與沙灘推射冰壺，感受摩擦力大小差異並挑戰精準停進紅心區！
- **[🌉 橋樑承重與三角形結構（Bridge Load Test）](bridge_truss.md)** — 開重卡車壓過平板橋、拱橋與三角形桁架橋，超載直接斷橋垮掉，秒懂三角形多穩固！
