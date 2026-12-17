# 💥 電容充放電與防爆實驗室（Capacitor Boom）

> **適合年級**：國小五～六年級・創客必學 ｜ **學科分類**：🔌 電路與電子 ｜ **關鍵字**：`電解電容` `RC充放電` `耐壓` `極性安全`

安全模擬真實電解電容！正常充電後可以當作小電池點亮 LED，但只要「超過耐壓上限」或「正負極接反」，電容就會發燙膨脹、撐破頂部防爆紋大爆漿 💥！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/capacitor-boom.html?embed=1" %}
CAVEDU STEAM 實驗室 — 電容充放電與防爆實驗室
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/capacitor-boom.html](https://cavedunissin.github.io/cavedu-steam-playground/capacitor-boom.html)

## 核心科學與安全原理

- **電容儲電**：電容就像快速充放電的小水塔，充滿電後即使拔掉電池，依然能短暫供應電流點亮 LED。
- **為什麼電解電容會爆炸？**：
  1. **電壓超過耐壓值**：例如 10 V 電容接到 21 V 電源，內部絕緣層被擊穿、電解液劇烈沸騰氣化。
  2. **正負極接反**：電解電容有明確極性（長腳為正極 `＋`，白色寬條紋側為負極 `－`），反接會迅速產生大量氣體撐破頂部防爆十字紋！

## 課堂動手觀察題

1. 用 9 V 幫 10 V 電容充滿電後切到「放電點亮 LED」，觀察右上角電壓曲線如何緩慢下降。
2. 比較「超過耐壓爆炸」與「正負極接反爆炸」，在真實麵包板接線時該怎麼避免？
3. 觀察真實電解電容頂部的「十字或 K 字刻痕」，你知道那是為了讓爆開時安全洩壓的「防爆紋」嗎？

## 📜 科學家小故事：💥 萊頓瓶發明者穆森布魯克

1746 年荷蘭科學家發明世界第一顆電容器「萊頓瓶」，他不小心親手摸到帶電瓶口被電得靈魂出竅，嚇得寫信警告法國朋友：「就算把整個法蘭西王國送給我，我也不敢再摸第二次！」

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：以指數 RC 充放電曲線更新電容電壓，並累積過壓／反接熱應力至 100% 觸發粒子爆漿與螢幕震動。

```javascript
vc += (targetV - vc) * (1 - Math.exp(-dt / tau));
const overload = reversed || vs > ratedV;
if (overload) stress = Math.min(100, stress + 1.4);
if (stress >= 100) spawnExplosion(cx, cy);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 Grove Beginner Kit for Arduino（免焊接 10 合 1 創客入門套件）](https://robotkingdom.com.tw/product/grove-beginner-kit-for-arduino/)** — 內建 Arduino 相容主控板與 10 種常用電子感測／LED／蜂鳴器模組，免焊接防呆接線，直接把螢幕上的電路實驗搬到桌上實作！
- **🔎 [逛麵包板與電子材料包](https://robotkingdom.com.tw/products/?q=%E9%BA%B5%E5%8C%85%E6%9D%BF)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「電容充放電與防爆實驗室」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🔥 LED 限流電阻與燒毀實驗（LED Burnout Lab）](led_burnout.md)** — 拿掉限流電阻直接接 9V 電池，親眼看 LED 爆閃冒黑煙燒黑，學會計算安全電阻！
- **[💥 延長線過載與保險絲跳電（Overload & Fuse Safety）](fuse_breaker.md)** — 同時插上吹風機、電鍋與微波爐到 15A 延長線，親眼看電流破表、過載保護跳電救命！
- **[⚡ 歐姆定律與電功率（Ohm Law）](ohms_law.md)** — 調整電壓 V 與電阻 R，即時繪製 V-I 直線並計算電功率 P，過載時電阻會發紅冒煙！
- **[🎛️ 電晶體：小電流控大馬達（Transistor Amplifier）](transistor_switch.md)** — 用微弱基極電流 (Ib) 打開電晶體閥門，放大 100 倍電流驅動大馬達全速狂轉！
