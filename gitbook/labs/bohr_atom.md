# ⚛️ 原子結構與元素建構器（Atom Builder）

> **適合年級**：國中八年級 ｜ **學科分類**：🧪 化學 ｜ **關鍵字**：`原子序` `同位素` `電子殼層`

自由增減質子、中子、電子組出 1～18 號元素，觀察電子殼層 (2, 8, 8) 與離子電荷！

## 即時互動實驗（GitBook 內嵌）

{% embed url="https://cavedunissin.github.io/cavedu-steam-playground/bohr-atom.html?embed=1" %}
CAVEDU STEAM 實驗室 — 原子結構與元素建構器
{% endembed %}

- **全螢幕開啟**：[https://cavedunissin.github.io/cavedu-steam-playground/bohr-atom.html](https://cavedunissin.github.io/cavedu-steam-playground/bohr-atom.html)

## 課堂操作與觀察重點

1. 先完成實驗頁面右側的「🏆 小小科學家挑戰任務」，記錄參數改變前後的數值與現象。
2. 搭配「💡 科學小秘密」區塊，讓學生用自己的話說出背後的科學原理與生活例子。

## 📜 科學家小故事：⚛️ 波耳（丹麥物理學家）

波耳拿到諾貝爾物理獎後，丹麥嘉士伯啤酒廠太開心了，竟然送他一棟豪宅，還鋪了一條專屬水管「直接把啤酒廠接到他家廚房水龍頭」，讓他一輩子免費喝到飽！

> 🤪 **實驗室惡搞彩蛋提示**：到全螢幕網頁版連點標題 3 下、狂按「🚫 千萬別按」按鈕，或玩滿 10 個不同實驗解鎖「CAVEDU 1999 LEGO RCX 隱藏大彩蛋」！

## 💻 關鍵技術與核心程式碼

- **一句話看懂關鍵技術**：透過粒子動力學與化學計量／濃度比例公式模擬「原子結構與元素建構器」，以色彩與粒子動畫呈現微觀反應與巨觀現象。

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

玩懂「原子結構與元素建構器」後，推薦接著挑戰這 4 個相關互動實驗：

- **[🎆 煙火焰色反應實驗室（Flame Test Fireworks）](fireworks_flame.md)** — 把鈉(黃)、銅(藍綠)、鍶(紅)、鋇(綠)、鉀(紫)射向夜空引爆，綻放真實金屬焰色煙火秀！
- **[☢️ 放射性衰變與半衰期（Half-Life Decay）](radioactive_decay.md)** — 模擬 100 顆放射性原子核量子隨機衰變，對照理論指數曲線 N(t)=N₀(½)^(t/T)！
- **[⚖️ 化學反應式平衡天平（Equation Balancer）](chemical_balancer.md)** — 調整係數平衡水的合成、甲烷燃燒與哈伯法製氨，視覺化驗證原子不滅與質量守恆！
- **[☀️ 愛因斯坦光電效應砲台（Photoelectric Effect）](photoelectric.md)** — 發射紅光到紫外光光子轟擊金屬板！親眼見證為何微弱紫光能打出電子、強紅光卻不行！
