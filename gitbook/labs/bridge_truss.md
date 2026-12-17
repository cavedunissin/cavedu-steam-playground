# 🌉 橋樑承重與三角形結構（Bridge Load Test）

> **適合年級**：國小・結構工程 ｜ **學科分類**：⚙️ 生活科技 ｜ **關鍵字**：`橋樑結構` `三角形` `承重崩塌`

開重卡車壓過平板橋、拱橋與三角形桁架橋，超載直接斷橋垮掉，秒懂三角形多穩固！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/bridge-truss.html?embed=1" %}
CAVEDU STEAM 實驗室 — 橋樑承重與三角形結構
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/bridge-truss.html](https://cavedunissin.github.io/cavedu-steam-playground/bridge-truss.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🗼 艾菲爾（法國工程師）

艾菲爾鐵塔當年剛蓋好時，巴黎藝術家聯名大罵它是「醜陋的鐵架怪物」，沒想到全靠數千個三角形桁架撐過百年強風，如今變成全世界最浪漫的地標！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：比較平板、拱橋與三角形桁架的抗彎剛度門檻，當卡車載重超過極限時觸發形變與斷裂物理。

```javascript
const stress = truckWeight / bridgeCapacity[type];
const sagPx = Math.min(40, stress * 18);
if (stress > 1.0) triggerCollapse();
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 簡單機械與結構積木創客教具（齒輪・槓桿・輪軸）](https://robotkingdom.com.tw/products/?q=LEGO)** — 搭配齒輪、連桿與結構積木套件，親手拼組出會動、能省力的實體機械裝置！
- **🔎 [逛機械手臂與機構套件](https://robotkingdom.com.tw/products/?q=%E6%A9%9F%E6%A2%B0%E6%89%8B%E8%87%82)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「橋樑承重與三角形結構」後，推薦接著挑戰這 4 個相關互動實驗：

- **[⚖️ 槓桿翹翹板（Lever）](lever.md)** — 移動支點、放上小動物砝碼，親手發現「力 × 力臂」的平衡魔法！支援三種槓桿切換。
- **[🌉 塔科馬共振吊橋實驗（Resonance Bridge）](resonance_bridge.md)** — 調整陣風脈動頻率對準 2.5 Hz 自然頻率，親眼見證微風也能讓鋼鐵吊橋劇烈共振！
- **[📐 畢氏定理動態面積驗證（Pythagorean Visual）](pythagoras_visual.md)** — 拉動直角三角形兩股，直觀看見藍色 a² 與綠色 b² 正方形面積精準等於紅色 c²！
- **[📐 斜面滑梯大冒險（Inclined Plane）](inclined_plane.md)** — 改變斜坡角度與表面材質（冰面、木板、砂紙），比較直接搬起與沿斜坡推的省力秘密！
