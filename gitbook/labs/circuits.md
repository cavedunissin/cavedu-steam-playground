# 💡 簡易電路串並聯（Series & Parallel Circuits）

> **適合年級**：國小四年級 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`串聯` `並聯` `通路` `斷路`

比較燈泡串聯與並聯的亮度差異，還能動手「拔掉一顆燈泡」測試，親眼看見串聯全滅 vs 並聯另一顆照樣明亮！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/circuits.html?embed=1" %}
CAVEDU STEAM 實驗室 — 簡易電路串並聯
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/circuits.html](https://cavedunissin.github.io/cavedu-steam-playground/circuits.html)

## 核心科學原理

- **燈泡串聯**：電流只有一條路徑，兩顆燈泡平分電壓因此較暗，且拔掉任何一顆就會變成斷路、全部熄滅。
- **燈泡並聯**：每顆燈泡各自獨立連接電池兩端，兩顆都能獲得完整電壓（超亮！），拔掉一顆不影響另一顆。
- **電池串聯**：兩顆電池正負相接串聯時，總電壓相加（1.5V + 1.5V = 3.0V），燈泡亮度大幅提升！

## 課堂動手觀察題

1. 家裡客廳和房間的電燈是「串聯」還是「並聯」？如果其中一顆燈泡燒壞，其他房間會一起停電嗎？
2. 在並聯模式下，將電池從 1 顆增加到 2 顆，燈泡亮度百分比變成多少？
3. 打開開關形成「斷路」時，藍色電流圓點還會移動嗎？

## 📜 科學家小故事：💡 愛迪生（美國發明家）

愛迪生為了找出最耐燒的燈絲，試了超過 6000 種材料，從棉花、頭髮到培根都試過，最後竟然靠「日本京都的竹子」做成碳化竹絲，讓燈泡連續亮了超過 1200 小時！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：根據串聯分壓或並聯等壓規則即時重算支路電流，並以動畫粒子流速視覺化電子流動。

```javascript
const totalV = batteries * 1.5;
const bulbV = isParallel ? totalV : (broken ? 0 : totalV / 2);
const brightness = broken && !isParallel ? 0 : Math.min(1, bulbV / 3.0);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 Grove Beginner Kit for Arduino（免焊接 10 合 1 創客入門套件）](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)** — 內建 Arduino 相容主控板與 10 種常用電子感測／LED／蜂鳴器模組，免焊接防呆接線，直接把螢幕上的電路實驗搬到桌上實作！
- **🔎 [逛更多 Arduino 教具](https://robotkingdom.com.tw/products/?q=arduino)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「簡易電路串並聯」後，推薦接著挑戰這 4 個相關互動實驗：

- **[⚡ 歐姆定律與電功率（Ohm Law）](ohms_law.md)** — 調整電壓 V 與電阻 R，即時繪製 V-I 直線並計算電功率 P，過載時電阻會發紅冒煙！
- **[🔥 LED 限流電阻與燒毀實驗（LED Burnout Lab）](led_burnout.md)** — 拿掉限流電阻直接接 9V 電池，親眼看 LED 爆閃冒黑煙燒黑，學會計算安全電阻！
- **[💥 電容充放電與防爆實驗室（Capacitor Boom）](capacitor_boom.md)** — 安全模擬真實電解電容！正常充電點亮 LED，但電壓超標或正負極接反就會發燙膨脹大爆漿！
- **[💥 延長線過載與保險絲跳電（Overload & Fuse Safety）](fuse_breaker.md)** — 同時插上吹風機、電鍋與微波爐到 15A 延長線，親眼看電流破表、過載保護跳電救命！
