# 🧊 物質三態與分子罐（States of Matter）

> **適合年級**：國小三～五年級 ｜ **主題分類**：基礎化學 #1 ｜ **關鍵字**：`固態` `液態` `氣態` `分子運動`

幫水、氧氣或鐵塊加熱與冷卻，透過顯微鏡偷看分子從「整齊排隊發抖」到「自由滑動」再到「滿場飛奔」的三態相變！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/states-of-matter.html?embed=1" %}
CAVEDU STEAM 實驗室 — 物質三態與分子罐
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/states-of-matter.html](https://cavedunissin.github.io/cavedu-steam-playground/states-of-matter.html)

## 核心科學原理

- **固態（Solid）**：分子排列緊密、固定在位置上微微振動，有固定形狀與體積。
- **液態（Liquid）**：吸熱後分子脫離固定排列，能互相滑動流動，會隨著容器改變形狀。
- **氣態（Gas）**：繼續加熱沸騰後分子能量極大，彼此分開高速亂飛並充滿整個密閉空間！

## 課堂動手觀察題

1. 水的熔點和沸點分別是幾度？超過 100°C 時罐子裡的水分子在做什麼？
2. 切換到「氧氣」，為什麼我們平常在室溫（25°C）呼吸到的氧氣是氣體？要冷到幾度才會變成液態氧？
3. 切換到「鐵」，加熱到幾度以上堅硬的鐵塊才會熔化成滾燙的鐵水？

## 📜 科學家小故事：🧊 布朗（蘇格蘭植物學家）

1827 年植物學家布朗用顯微鏡看水裡的花粉，發現死掉的花粉竟然一直瘋狂抖動！大家原本以為花粉還活著，後來愛因斯坦證明：那是看不見的水分子一直在撞它！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「物質三態與分子罐」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

```javascript
// 化學狀態與粒子模擬
particles.forEach((p) => { p.x += p.vx * tempFactor; p.y += p.vy * tempFactor; });
updateReactionColor(ctx, concentration, temperature);
```

## 🛒 延伸實體教具推薦（機器人王國 Robot Kingdom）

想把螢幕裡的實驗搬到真實桌面親手接線與實作？推薦搭配：

- **[🛒 DFRobot Boson 科學家套件（酸鹼・導電・水質實驗）](https://robotkingdom.com.tw/products/?q=Boson)** — 內含 pH、導電度、溫度等科學感測模組，讓自然與化學實驗升級成數位科展等級！
- **🔎 [逛水質與環境感測器](https://robotkingdom.com.tw/products/?q=%E6%B0%B4%E8%B3%AA)**

## 📚 延伸閱讀：我還可以做什麼？

玩懂「物質三態與分子罐」後，推薦接著挑戰這 4 個相關互動實驗：

- **[💨 理想氣體方程式 PV=nRT（Ideal Gas Law）](ideal_gas.md)** — 壓縮體積 V、加熱溫度 T、增減莫耳數 n，透過分子碰撞與壓力表即時驗證 PV=nRT！
- **[🔥 熱傳導・對流・輻射（Heat Transfer）](heat_transfer.md)** — 銅鐵木棒傳導比賽、熱水上升冷水下降對流循環、黑衣 vs 白衣太陽輻射吸熱一次看懂！
- **[🌧️ 水循環與氣象製造機（Water Cycle）](water_cycle.md)** — 調高日照溫度看海水蒸發成雲、高山降溫變降雪或傾盆大雨，河流回大海完成水循環！
- **[💎 食鹽與明礬結晶養成（Crystal Growing）](crystal_growing.md)** — 比較慢慢冷卻 vs 急速冰鎮，親手養出巨大透亮的紫藍明礬八面體寶石結晶！
