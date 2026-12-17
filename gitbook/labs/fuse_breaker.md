# 💥 延長線過載與保險絲跳電（Overload & Fuse Safety）

> **適合年級**：國小・用電安全 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`延長線過載` `15A上限` `用電安全`

同時插上吹風機、電鍋與微波爐到 15A 延長線，親眼看電流破表、過載保護跳電救命！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/fuse-breaker.html?embed=1" %}
CAVEDU STEAM 實驗室 — 延長線過載與保險絲跳電
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/fuse-breaker.html](https://cavedunissin.github.io/cavedu-steam-playground/fuse-breaker.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：🔌 愛迪生保險絲專利

1890 年愛迪生幫世界第一個「保險絲」申請專利！因為當時城市剛拉起電線，只要短路整棟木造房子就可能燒起來，這根故意設計成「最脆弱、先燒斷犧牲自己」的小金屬絲救了全世界的家！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以即時節點電壓／電流公式計算「延長線過載與保險絲跳電」電路狀態，搭配動態粒子與安全門檻判斷呈現電子訊號變化。

```javascript
// 即時電路狀態與安全門檻運算
const current = voltage / Math.max(1, resistance);
const isSafe = current <= maxRatedCurrent;
renderCircuit(ctx, current, isSafe);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 Grove Beginner Kit for Arduino（免焊接 10 合 1 創客入門套件）](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)** — 內建 Arduino 相容主控板與 10 種常用電子感測／LED／蜂鳴器模組，免焊接防呆接線，直接把螢幕上的電路實驗搬到桌上實作！
- **🔎 [逛更多 Arduino 教具](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「延長線過載與保險絲跳電」後，推薦接著挑戰這 4 個相關互動實驗：

- **[⚡ 歐姆定律與電功率（Ohm Law）](ohms_law.md)** — 調整電壓 V 與電阻 R，即時繪製 V-I 直線並計算電功率 P，過載時電阻會發紅冒煙！
- **[💥 電容充放電與防爆實驗室（Capacitor Boom）](capacitor_boom.md)** — 安全模擬真實電解電容！正常充電點亮 LED，但電壓超標或正負極接反就會發燙膨脹大爆漿！
- **[🔥 LED 限流電阻與燒毀實驗（LED Burnout Lab）](led_burnout.md)** — 拿掉限流電阻直接接 9V 電池，親眼看 LED 爆閃冒黑煙燒黑，學會計算安全電阻！
- **[💡 簡易電路串並聯（Series & Parallel）](circuits.md)** — 比較燈泡串聯與並聯亮度，還能直接拔掉一顆燈泡，親眼看串聯全滅 vs 並聯照常發光！
