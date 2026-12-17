# 🚄 磁浮列車懸浮實驗（Maglev Train）

> **適合年級**：國小・磁力科技 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`磁浮列車` `同極相斥` `零摩擦`

開啟同極相斥讓列車懸浮離地消除輪軌摩擦，啟動直線馬達飆出 500 km/h！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/magnet-levitation.html?embed=1" %}
CAVEDU STEAM 實驗室 — 磁浮列車懸浮實驗
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/magnet-levitation.html](https://cavedunissin.github.io/cavedu-steam-playground/magnet-levitation.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🚄 磁浮列車 603 km/h 世界紀錄

因為把輪軌摩擦徹底變成零，日本超導磁浮列車在 2015 年跑出了時速 603 公里的驚人紀錄——這速度從台北到高雄只需要大約 35 分鐘，連一杯熱咖啡都還沒涼就到了！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「磁浮列車懸浮實驗」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

```javascript
// 物理狀態更新與 Canvas 向量渲染
const acc = netForce / mass;
vel += acc * dt; pos += vel * dt;
STEAM.drawArrow(ctx, x1, y1, x2, y2, '#2563eb');
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 磁力感測與磁浮科技實驗模組](https://robotkingdom.com.tw/products/?q=%E7%A3%81)** — 結合磁鐵與霍爾感測器，探索磁力排斥與無摩擦懸浮的科技應用！
- **🔎 [逛 Boson 科學套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「磁浮列車懸浮實驗」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🧲 磁鐵與電磁鐵基地（Electromagnet）](electromagnet.md)** — 調整線圈匝數、電池顆數與鐵釘鐵芯，吸起迴紋針並反接電池看指北針 180° 大反轉！
- **[🧲 法拉第電磁感應發電機（Faraday Induction）](faraday_induction.md)** — 推動磁鐵進出線圈觀察磁通量變化發電，檢流計即時偏轉驗證法拉第定律與冷次定律！
- **[🛷 摩擦力與冰壺滑行（Friction & Inertia）](friction_slide.md)** — 在冰面、木板、草地與沙灘推射冰壺，感受摩擦力大小差異並挑戰精準停進紅心區！
- **[💡 簡易電路串並聯（Series & Parallel）](circuits.md)** — 比較燈泡串聯與並聯亮度，還能直接拔掉一顆燈泡，親眼看串聯全滅 vs 並聯照常發光！
