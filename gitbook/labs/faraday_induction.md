# 🧲 法拉第電磁感應發電機（Faraday Induction）

> **適合年級**：高三選修物理 ｜ **學科分類**：⚡ 物理 ｜ **關鍵字**：`電磁感應` `冷次定律` `磁通量`

推動磁鐵進出線圈觀察磁通量變化發電，檢流計即時偏轉驗證法拉第定律與冷次定律！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/faraday-induction.html?embed=1" %}
CAVEDU STEAM 實驗室 — 法拉第電磁感應發電機
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/faraday-induction.html](https://cavedunissin.github.io/cavedu-steam-playground/faraday-induction.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🧲 法拉第（英國物理學家）

法拉第小時候家貧只上過小學，靠在書店當裝訂學徒「邊裝訂邊偷看百科全書」自學成才！後來英國首相問他發電機有什麼用？他神回：「先生，總有一天你會對它收稅的！」

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：在瀏覽器中以即時物理方程式與時間步進積分運算「法拉第電磁感應發電機」，讓每次滑桿調整都能立即觀察力、能量與波動變化。

```javascript
// 物理狀態更新與 Canvas 向量渲染
const acc = netForce / mass;
vel += acc * dt; pos += vel * dt;
STEAM.drawArrow(ctx, x1, y1, x2, y2, '#2563eb');
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 磁力感測與發電創客實驗模組](https://robotkingdom.com.tw/products/?q=%E7%A3%81)** — 動手測試磁場變化與感應電流，延伸打造手搖發電或磁感應偵測器！
- **🔎 [逛 Boson 科學套件](https://robotkingdom.com.tw/products/?q=Boson)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「法拉第電磁感應發電機」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🧲 磁鐵與電磁鐵基地（Electromagnet）](electromagnet.md)** — 調整線圈匝數、電池顆數與鐵釘鐵芯，吸起迴紋針並反接電池看指北針 180° 大反轉！
- **[🚄 磁浮列車懸浮實驗（Maglev Train）](magnet_levitation.md)** — 開啟同極相斥讓列車懸浮離地消除輪軌摩擦，啟動直線馬達飆出 500 km/h！
- **[⚡ 歐姆定律與電功率（Ohm Law）](ohms_law.md)** — 調整電壓 V 與電阻 R，即時繪製 V-I 直線並計算電功率 P，過載時電阻會發紅冒煙！
- **[🎛️ 電晶體：小電流控大馬達（Transistor Amplifier）](transistor_switch.md)** — 用微弱基極電流 (Ib) 打開電晶體閥門，放大 100 倍電流驅動大馬達全速狂轉！
