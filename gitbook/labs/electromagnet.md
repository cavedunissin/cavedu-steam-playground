# 🧲 磁鐵與電磁鐵基地（Electromagnet）

> **適合年級**：國小三・六年級 ｜ **學科分類**：⚡ 基礎物理 ｜ **關鍵字**：`電磁鐵` `線圈匝數` `指北針` `電流磁效應`

繞線圈、加電池、放進大鐵釘！親手打造超級電磁鐵吸起迴紋針，還能反接電池看指北針瞬間 180° 大反轉！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/electromagnet.html?embed=1" %}
CAVEDU STEAM 實驗室 — 磁鐵與電磁鐵基地
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/electromagnet.html](https://cavedunissin.github.io/cavedu-steam-playground/electromagnet.html)

## 核心科學原理

- **通電才有磁力**：電磁鐵斷電後磁力立即消失，適合用於電磁吊車與自動控制。
- **增強磁力三法寶**：增加串聯電池數（增大電流）、增加線圈匝數、放入軟鐵釘作為鐵芯。
- **改變磁極方向**：將電池正負極反接，電流方向反轉，電磁鐵的 N 極與 S 極也會立刻互換！

## 課堂動手觀察題

1. 空心吸管與放入大鐵釘相比，吸起的迴紋針數量差了多少倍？
2. 按下「電池反接」時，右上角的小指北針發生了什麼變化？
3. 切斷電源後，被吸住的迴紋針為什麼會全部掉回托盤裡？

## 📜 科學家小故事：🧭 奧斯特（丹麥物理學家）

1820 年奧斯特在大學上課做電路示範時，不小心把一顆指北針放在電線旁邊，通電瞬間指針竟然自己甩動！這個「上課小意外」揭開了電與磁是一家人的世紀大發現！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「磁鐵與電磁鐵基地」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

```javascript
// 物理狀態更新與 Canvas 向量渲染
const acc = netForce / mass;
vel += acc * dt; pos += vel * dt;
STEAM.drawArrow(ctx, x1, y1, x2, y2, '#2563eb');
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 磁力／霍爾感測器與電磁創客模組](https://robotkingdom.com.tw/products/?q=%E7%A3%81)** — 搭配磁鐵與霍爾磁力感測器，實作無接觸磁控開關與電磁實驗！
- **🔎 [逛 Boson 科學套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「磁鐵與電磁鐵基地」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🧲 法拉第電磁感應發電機（Faraday Induction）](faraday_induction.md)** — 推動磁鐵進出線圈觀察磁通量變化發電，檢流計即時偏轉驗證法拉第定律與冷次定律！
- **[🚄 磁浮列車懸浮實驗（Maglev Train）](magnet_levitation.md)** — 開啟同極相斥讓列車懸浮離地消除輪軌摩擦，啟動直線馬達飆出 500 km/h！
- **[💡 簡易電路串並聯（Series & Parallel）](circuits.md)** — 比較燈泡串聯與並聯亮度，還能直接拔掉一顆燈泡，親眼看串聯全滅 vs 並聯照常發光！
- **[⚡ 歐姆定律與電功率（Ohm Law）](ohms_law.md)** — 調整電壓 V 與電阻 R，即時繪製 V-I 直線並計算電功率 P，過載時電阻會發紅冒煙！
