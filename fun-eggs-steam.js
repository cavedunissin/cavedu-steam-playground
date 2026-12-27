/* CAVEDU STEAM per-lab mischievous easter eggs (daily batches).
   Loaded by steam-common.js renderTopbar(currentId) on lab pages only.
   A lab counts as done only when its entry below exists AND its button
   was verified to trigger on the public page. Effects are reversible /
   auto-reverting and never touch lab state. Button mounts in its own row
   under .lab-header so mobile header buttons stay horizontal. */
(() => {
  if (new URLSearchParams(location.search).get('embed') === '1') return;
  const file = location.pathname.split('/').pop() || '';
  const me = (window.STEAM_CATALOG || []).find((c) => c.file === file);
  if (!me) return;

  // Batch 2026-12-19: STEAM catalog #1-25. Themes rotate per lab
  // (duck fall / boom / Saint-Seiya-style cloth / Iron-Man-style HUD /
  // neon / jelly / particle rain) — not one gag repeated.
  const EGGS = {
    'lever':            { label: '⚖️ 阿基米德撬地球', sound: 'boing', effect: 'fall',   quote: '給我一根夠長的槓桿，我就能撬起地球——支點先借我放一下 🌍' },
    'gears':            { label: '✨ 齒輪聖衣著裝', sound: 'cloth', effect: 'cloth',  quote: '燃燒吧小宇宙！齒輪聖衣零件飛來著裝，咬合誤差 0.00mm ✨' },
    'inclined-plane':   { label: '🦆 鴨鴨滑梯失控', sound: 'fall',  effect: 'fall',   quote: '斜面太滑啦！鴨鴨一路滑到底，摩擦力表示它盡力了 🦆' },
    'pulley':           { label: '🦾 鋼鐵人吊掛 HUD', sound: 'power', effect: 'ironman', quote: 'J.A.R.V.I.S.：滑輪組張力正常，方舟反應爐幫你吊重物！' },
    'wheel-axle':       { label: '🎡 摩天輪加速模式', sound: 'chime', effect: 'jelly',  quote: '輪軸轉速拉滿！乘客請抓緊，ㄉㄨㄞ ㄉㄨㄞ 摩天輪出發 🎡' },
    'wedge-screw':      { label: '🪓 螺旋鑽地大爆發', sound: 'boom',  effect: 'boom',   quote: '砰！螺旋鑽穿地板（卡通版），3 秒後自動復原 🌀' },
    'buoyancy':         { label: '🦆 鴨子艦隊出航', sound: 'quack', effect: 'rain', glyphs: ['🦆', '🚢', '🛟', '🌊'], quote: '浮力艦隊全員出航！排開的水量剛剛好，一隻都沒沉 🦆' },
    'electromagnet':    { label: '🧲 磁力聖衣召喚', sound: 'cloth', effect: 'cloth',  quote: '電磁鐵全功率！聖衣零件被磁力吸來著裝，誰都別想逃 🧲✨' },
    'optics':           { label: '🌈 彩虹霓虹稜鏡', sound: 'laser', effect: 'neon',   quote: '白光進、彩虹出！三稜鏡把實驗室刷成霓虹色 🌈' },
    'sound-waves':      { label: '🦆 鴨叫頻率派對', sound: 'quack', effect: 'rain', glyphs: ['🦆', '🎵', '🔊', '〰️'], quote: '嘎嘎頻率鎖定 440Hz！全體鴨子跟著節拍一起叫 🦆🎵' },
    'pendulum':         { label: '🕰️ 催眠擺錘模式', sound: 'boing', effect: 'jelly',  quote: '看著擺錘……你越來越想睡……週期只跟擺長有關喔 🕰️' },
    'gravity-drop':     { label: '🦆 鴨子自由落體', sound: 'fall',  effect: 'fall',   quote: '真空管裡鴨子和羽毛一起掉！伽利略在旁邊點頭 🪶🦆' },
    'friction-slide':   { label: '🛷 冰壺鴨漂移', sound: 'fall',  effect: 'shake',  quote: '摩擦力歸零！冰壺鴨一路漂移撞牆（卡通版）🛷💨' },
    'spring-hooke':     { label: '🌀 果凍彈簧ㄉㄨㄞ', sound: 'boing', effect: 'jelly',  quote: '虎克定律暫時變成果凍定律：拉多長，ㄉㄨㄞ 多大 🍮' },
    'heat-transfer':    { label: '🍜 泡麵加熱模式', sound: 'chime', effect: 'rain', glyphs: ['🔥', '🍜', '♨️', '🌡️'], quote: '傳導＋對流＋輻射三管齊下，泡麵 3 分鐘準時好 🍜' },
    'static-electricity': { label: '⚡ 靜電炸毛模式', sound: 'laser', effect: 'neon', quote: '電荷全跑到頭髮上啦！全實驗室一起炸毛 ⚡🦁' },
    'circuits':         { label: '🦾 反應爐電路模式', sound: 'power', effect: 'ironman', quote: 'J.A.R.V.I.S.：串並聯電路接通，胸口反應爐亮起來了！' },
    'capacitor-boom':   { label: '💥 電容大爆炸', sound: 'boom',  effect: 'boom',   quote: '砰！電容炸成卡通煙火（無害版），馬上復原，現實中千萬別反接 💥' },
    'states-of-matter': { label: '🧊 分子冰雪派對', sound: 'chime', effect: 'rain', glyphs: ['❄️', '🧊', '💧', '♨️'], quote: '固態分子排排站、液態滑來滑去、氣態滿天飛 🧊💧💨' },
    'acid-base':        { label: '🧪 紫色高麗菜變裝秀', sound: 'laser', effect: 'neon', quote: '酸的變紅、鹼的變綠！紫色高麗菜汁走秀中 🧪🌈' },
    'chemical-reaction': { label: '🌋 火山大爆發', sound: 'boom',  effect: 'boom',   quote: '轟！泡泡火山爆發（卡通版），小蘇打和醋握手言和 🌋' },
    'filtration-separation': { label: '🦆 鴨子淨水派對', sound: 'quack', effect: 'rain', glyphs: ['🦆', '💧', '🚰', '✨'], quote: '過濾完成！鴨子艦隊認證：這水清澈到可以照鏡子 🦆💧' },
    'combustion-triangle': { label: '🦆 滅火鴨出動', sound: 'quack', effect: 'rain', glyphs: ['🦆', '💧', '🧯', '🕯️'], quote: '拿掉氧氣、降溫、隔離燃料——滅火鴨三招全用上 🧯🦆' },
    'rusting-lab':      { label: '✨ 鐵釘聖衣除鏽', sound: 'cloth', effect: 'cloth',  quote: '燃燒吧小宇宙！鐵釘穿上不鏽聖衣，氧氣和水退散 ✨' },
    'density-tower':    { label: '🌈 七彩密度霓虹塔', sound: 'laser', effect: 'neon', quote: '密度大的沉底、小的浮上，七彩分層塔霓虹全開 🌈' },
    // Batch 2026-12-20: STEAM catalog #26-50.
    'osmosis-egg':      { label: '🥚 彈跳蛋果凍模式', sound: 'boing', effect: 'jelly', quote: '去殼蛋吸水膨脹、ㄉㄨㄞ ㄉㄨㄞ 彈跳！水往濃度高的地方跑 🥚' },
    'chromatography':   { label: '🌈 彩色筆霓虹分離', sound: 'laser', effect: 'neon', quote: '黑色彩色筆現原形！紅黃藍色素沿著濾紙分家啦 🎨🌈' },
    'crystal-growing':  { label: '💎 結晶寶石雨', sound: 'chime', effect: 'rain', glyphs: ['💎', '✨', '🔷', '❄️'], quote: '慢慢冷卻養出大寶石！急著冰鎮只會得到一堆小碎晶 💎' },
    'ohms-law':         { label: '🦾 歐姆反應爐 HUD', sound: 'power', effect: 'ironman', quote: 'J.A.R.V.I.S.：V=IR 掃描完成，電阻別過載到冒煙啊！' },
    'lens-optics':      { label: '🔎 鴨子放大特寫', sound: 'boing', effect: 'jelly', quote: '物距拉到焦距內，鴨子變成正立放大虛像，臉都塞滿畫面 🔎🦆' },
    'newton-second-law': { label: '🏎️ 鴨子彈射起步', sound: 'fall', effect: 'shake', quote: 'F=ma！推力拉滿、質量減半，滑車鴨子直接彈射起步 🏎️💨' },
    'fluid-pressure':   { label: '💥 帕斯卡水壓大爆發', sound: 'boom', effect: 'boom', quote: '砰！小活塞輕輕一壓，大活塞把汽車頂上天（卡通版）🚗💦' },
    'bohr-atom':        { label: '✨ 電子殼層聖衣著裝', sound: 'cloth', effect: 'cloth', quote: '燃燒吧小宇宙！電子一層層飛來著裝，2、8、8 排好站滿 ✨⚛️' },
    'titration-lab':    { label: '🧪 酚酞粉紅派對', sound: 'chime', effect: 'rain', glyphs: ['🩷', '🧪', '💧', '✨'], quote: '滴到當量點啦！酚酞一秒變粉紅，S 型曲線跳起來 🩷' },
    'electrolysis-water': { label: '🫧 氫氧泡泡雨', sound: 'quack', effect: 'rain', glyphs: ['🫧', '💧', '🦆', '✨'], quote: '正氧負氫、氫二氧一！泡泡兩倍速冒，鴨子都看呆了 🫧' },
    'chemical-balancer': { label: '⚖️ 天平鴨子跌倒', sound: 'fall', effect: 'fall', quote: '係數沒配平，天平直接翻車！原子不滅，鴨子先跌倒 ⚖️🦆' },
    'projectile-motion': { label: '🚀 鴨子斜拋大迴旋', sound: 'fall', effect: 'spin', quote: '45° 發射！鴨子沿拋物線翻一圈，射程最遠、落地最帥 🚀🦆' },
    'momentum-collision': { label: '🎱 鴨子撞球大爆炸', sound: 'boom', effect: 'boom', quote: '砰！動量守恆、鴨子不守恆，撞完各自飛向天邊 🎱💥' },
    'double-slit':      { label: '🌈 干涉條紋霓虹秀', sound: 'laser', effect: 'neon', quote: '光子自己跟自己干涉！亮紋暗紋排排站，波動說它贏了 🌊🌈' },
    'faraday-induction': { label: '🧲 磁通量聖衣召喚', sound: 'cloth', effect: 'cloth', quote: '磁鐵一插一拔，感應電流召喚聖衣零件飛來著裝 🧲✨' },
    'ideal-gas':        { label: '💨 氣體分子派對', sound: 'chime', effect: 'rain', glyphs: ['💨', '🎈', '🌡️', '✨'], quote: '加熱！分子全速亂撞，PV=nRT 派對嗨到壓力表爆表 💨' },
    'chemical-equilibrium': { label: '⚖️ 平衡左右搖擺', sound: 'boing', effect: 'jelly', quote: '勒沙特列說：你擾動我，我就往反方向搖給你看 ⚖️' },
    'galvanic-cell':    { label: '🦾 鋅銅反應爐 HUD', sound: 'power', effect: 'ironman', quote: 'J.A.R.V.I.S.：鋅片變薄、銅片變厚，鹽橋別拔，電還在流！' },
    'radioactive-decay': { label: '☢️ 半衰期鴨子雨', sound: 'quack', effect: 'rain', glyphs: ['☢️', '🦆', '⏳', '✨'], quote: '每過一個半衰期鴨子少一半……剩下的還在排隊等衰變 ☢️🦆' },
    'led-burnout':      { label: '💥 LED 爆閃大爆炸', sound: 'boom', effect: 'boom', quote: '砰！沒限流電阻直接上 9V，LED 爆閃冒煙（卡通版），現實請乖乖串電阻 💥' },
    'diode-rectifier':  { label: '➡️ 單向鴨子衝刺', sound: 'fall', effect: 'shake', quote: '二極體只准鴨子往前衝！反方向？門都沒有 ➡️🦆💨' },
    'logic-gates':      { label: '🦾 CPU 邏輯 HUD', sound: 'power', effect: 'ironman', quote: 'J.A.R.V.I.S.：AND、OR、XOR 全數上線，0 與 1 正在組裝大腦 🧠' },
    'voltage-divider':  { label: '🌙 自動小夜燈霓虹', sound: 'laser', effect: 'neon', quote: '天黑啦！光敏電阻阻值飆高，分壓點亮整條街的霓虹路燈 🌙💡' },
    'doppler-effect':   { label: '✈️ 音爆鴨子衝刺', sound: 'boom', effect: 'shake', quote: '衝破 1 馬赫！音爆錐炸開，鴨叫聲被遠遠甩在後面 ✈️💨' },
    'photoelectric':    { label: '☀️ 光子聖衣著裝', sound: 'cloth', effect: 'cloth', quote: '愛因斯坦認證：紫光光子一顆就夠，電子穿上聖衣飛出來 ☀️✨' },
    // Batch 2026-12-21: STEAM catalog #51-75.
    'shm-wave':         { label: '🌀 簡諧鴨子大迴旋', sound: 'boing', effect: 'spin', quote: '圓周運動投影下來就是簡諧！鴨子轉一圈，影子左右搖 🌀🦆' },
    'specific-heat':    { label: '🏖️ 沙灘燙腳鴨子跳', sound: 'fall', effect: 'shake', quote: '沙的比熱小、升溫快！鴨子在正午沙灘上燙到跳踢踏舞 🏖️🦆' },
    'eclipse-sim':      { label: '🌑 日全食聖衣召喚', sound: 'cloth', effect: 'cloth', quote: '月亮擋住太陽、日冕現身！小宇宙在全食帶裡燃燒 🌑✨' },
    'plate-tectonics':  { label: '🌋 板塊碰撞大地震', sound: 'boom', effect: 'boom', quote: '轟！板塊擠壓釋放能量（卡通版），山脈被頂出來啦 🌋' },
    'cell-microscope':  { label: '🔬 細胞器派對雨', sound: 'chime', effect: 'rain', glyphs: ['🔬', '🧫', '🟢', '✨'], quote: '粒線體是發電廠、葉綠體做光合作用，細胞器全員開派對 🔬' },
    'photosynthesis':   { label: '🌿 葉片霓虹光合秀', sound: 'laser', effect: 'neon', quote: '陽光＋水＋二氧化碳，葉片工廠全速生產葡萄糖和氧氣 🌿☀️' },
    'rgb-led-mixer':    { label: '🌈 RGB 霓虹混光秀', sound: 'laser', effect: 'neon', quote: '紅綠藍三原色光全開就是白光！PWM 快速閃爍騙過眼睛 🌈💡' },
    'transistor-switch': { label: '🦾 電晶體裝甲 HUD', sound: 'power', effect: 'ironman', quote: 'J.A.R.V.I.S.：基極小電流就位，集極大馬達全功率啟動！' },
    'water-cycle':      { label: '🌧️ 水循環下雨啦', sound: 'quack', effect: 'rain', glyphs: ['💧', '☁️', '🌧️', '🦆'], quote: '蒸發、凝結、降水、逕流——鴨子在雨裡玩得最開心 🌧️🦆' },
    'moon-phases':      { label: '🌕 滿月聖衣著裝', sound: 'cloth', effect: 'cloth', quote: '朔到望 15 天，月亮穿上滿月聖衣，大潮也跟著來報到 🌕✨' },
    'heart-circulation': { label: '❤️ 心跳果凍模式', sound: 'boing', effect: 'jelly', quote: '撲通撲通！左心室把含氧血打向全身，ㄉㄨㄞ 一下又一下 ❤️' },
    'dna-builder':      { label: '🧬 DNA 螺旋霓虹秀', sound: 'laser', effect: 'neon', quote: 'A 配 T、C 配 G！雙股螺旋霓虹全開，遺傳密碼走秀中 🧬🌈' },
    'bernoulli-wing':   { label: '✈️ 鴨子升力起飛', sound: 'fall', effect: 'spin', quote: '翼面上方流速快、壓力小，鴨子被升力托著翻一圈起飛 ✈️🦆' },
    'bridge-truss':     { label: '🌉 三角形聖衣橋', sound: 'cloth', effect: 'cloth', quote: '三角形是最穩定的形狀！桁架零件飛來組裝，卡車放心過 🌉✨' },
    'synth-harmonics':  { label: '🎹 泛音霓虹合成秀', sound: 'laser', effect: 'neon', quote: '基頻加泛音疊一疊，鋸齒波和方波的霓虹音色就出來啦 🎹🌈' },
    'beat-drum-pad':    { label: '🥁 鴨子鼓手派對', sound: 'quack', effect: 'rain', glyphs: ['🥁', '🎵', '🦆', '🎶'], quote: '16 格節拍全開！鴨子鼓手跟著 BPM 一起搖擺 🥁🦆' },
    'acoustic-beats':   { label: '🎸 拍頻果凍調音', sound: 'boing', effect: 'jelly', quote: '兩弦頻率差一點點，聲音就一強一弱ㄉㄨㄞ ㄉㄨㄞ 拍起來 🎸' },
    'chord-harmony':    { label: '🎼 利薩如霓虹幾何', sound: 'laser', effect: 'neon', quote: '頻率比 3:2 是完美五度！利薩如圖形畫出霓虹幾何 🎼🌈' },
    'orbital-slingshot': { label: '🛰️ 衛星彈弓大迴旋', sound: 'fall', effect: 'spin', quote: '借行星重力甩一圈加速！衛星不用燃料就多賺一大截速度 🛰️' },
    'solar-system':     { label: '🪐 行星聖衣著裝', sound: 'cloth', effect: 'cloth', quote: '八大行星依序著裝入列！水金地火木土天海，一個都沒少 🪐✨' },
    'rocket-launch':    { label: '🚀 火箭發射大爆發', sound: 'boom', effect: 'boom', quote: '3、2、1——轟！向下噴氣、向上衝，牛頓第三定律送你上太空 🚀' },
    'gravity-well':     { label: '🕳️ 黑洞鴨子跌倒', sound: 'fall', effect: 'fall', quote: '事件視界邊緣鴨子腳滑啦！連光都逃不出去（卡通版，馬上復原）🕳️🦆' },
    'fractal-tree':     { label: '🌳 分形樹葉雨', sound: 'chime', effect: 'rain', glyphs: ['🌿', '🍃', '🌳', '✨'], quote: '樹枝生樹枝、再生成小樹枝，遞迴到葉子下起雨 🌳🍃' },
    'pythagoras-visual': { label: '📐 畢氏面積霓虹秀', sound: 'laser', effect: 'neon', quote: 'a²＋b²＝c²！兩小正方形面積拼起來剛好等於斜邊大正方形 📐🌈' },
    'galton-board':     { label: '🔔 常態分布鴨子雨', sound: 'quack', effect: 'rain', glyphs: ['🔔', '🦆', '⚪', '📊'], quote: '小球左右亂彈，最後乖乖堆成鐘形曲線，鴨子也一樣 🔔🦆' },
    // Batch 2026-12-22: STEAM catalog #76-100 (final STEAM batch).
    'spirograph':       { label: '🌀 萬花尺曼陀羅迴旋', sound: 'chime', effect: 'spin', quote: '齒數的最大公因數決定花瓣數！齒輪轉一圈，曼陀羅就開花 🌀🌸' },
    'neural-perceptron': { label: '🦾 神經元裝甲 HUD', sound: 'power', effect: 'ironman', quote: 'J.A.R.V.I.S.：權重更新完成，決策邊界把貓和狗分得清清楚楚！' },
    'gradient-descent': { label: '⛰️ 學習率鴨子跌倒', sound: 'fall', effect: 'fall', quote: '學習率開太大啦！鴨子一腳跨過山谷直接翻車，剛剛好才收斂 ⛰️🦆' },
    'binary-counter':   { label: '💡 二進位燈泡霓虹秀', sound: 'laser', effect: 'neon', quote: '128、64、32……8 顆燈泡全亮就是 255！ASCII 字母也拼得出來 💡' },
    'sorting-race':     { label: '📊 排序彩虹柱子雨', sound: 'chime', effect: 'rain', glyphs: ['📊', '🎵', '🌈', '✨'], quote: '氣泡排序慢慢爬、快速排序衝第一！彩虹柱子排排站好 📊🌈' },
    'theremin-synth':   { label: '🛸 特雷門琴果凍顫音', sound: 'boing', effect: 'jelly', quote: '手不用碰就出聲！左右改音高、上下改音量，科幻顫音ㄉㄨㄞ 起來 🛸' },
    'chladni-patterns': { label: '✨ 克拉尼沙畫聖衣召喚', sound: 'cloth', effect: 'cloth', quote: '共振頻率對準啦！細沙自己排成對稱花紋，聲音的聖衣現形 ✨' },
    'mic-spectrum':     { label: '🎤 FFT 頻譜霓虹派對', sound: 'laser', effect: 'neon', quote: '對著麥克風唱一句，彩虹頻譜立刻跳舞！基頻和泛音全現形 🎤🌈' },
    'echo-reverb':      { label: '🏔️ 山谷回音鴨子喊', sound: 'quack', effect: 'rain', glyphs: ['🦆', '🏔️', '🔊', '〰️'], quote: '嘎——（嘎——嘎——）聲速 340 m/s，回音晚一點才回來 🏔️🦆' },
    'pipe-organ':       { label: '🎺 管風琴駐波果凍', sound: 'boing', effect: 'jelly', quote: '閉管比開管低八度！空氣柱駐波ㄉㄨㄞ ㄉㄨㄞ 震起來 🎺' },
    'morse-code-sound': { label: '📡 SOS 電報鴨子雨', sound: 'quack', effect: 'rain', glyphs: ['📡', '🦆', '⚡', '✨'], quote: '嘀嘀嘀、答答答、嘀嘀嘀——SOS 拍發完成，鴨子收到啦 📡🦆' },
    'servo-pwm':        { label: '🦾 伺服手臂裝甲 HUD', sound: 'power', effect: 'ironman', quote: 'J.A.R.V.I.S.：脈寬 1500 µs，SG90 手臂精準停在 90°！' },
    'ultrasonic-radar': { label: '🦇 超音波雷達霓虹掃描', sound: 'laser', effect: 'neon', quote: '蝙蝠式掃描啟動！回波時間一量，障礙物距離公分不差 🦇📡' },
    'wheatstone-bridge': { label: '⚖️ 電橋平衡聖衣著裝', sound: 'cloth', effect: 'cloth', quote: '檢流計歸零 0.00V！未知電阻 Rx 被電橋聖衣逼出原形 ⚖️✨' },
    'fuse-breaker':     { label: '💥 延長線過載大跳電', sound: 'boom', effect: 'boom', quote: '砰！吹風機加電鍋加微波爐衝破 15A，保險絲跳電救命（卡通版）💥' },
    'gyroscope-spin':   { label: '🎡 陀螺進動大迴旋', sound: 'chime', effect: 'spin', quote: '角動量守恆！陀螺不倒還慢慢進動，轉速掉下來才搖晃 🎡' },
    'resonance-bridge': { label: '🌉 共振吊橋大搖晃', sound: 'boom', effect: 'shake', quote: '陣風頻率對準 2.5 Hz 自然頻率！微風也能把吊橋搖到誇張（卡通版）🌉💨' },
    'centripetal-loop': { label: '🎢 雲霄飛車大迴環', sound: 'fall', effect: 'spin', quote: 'H ≥ 2.5R 才過得了頂點！飛車翻一整圈，向心力全程在線 🎢' },
    'magnet-levitation': { label: '🚄 磁浮列車聖衣召喚', sound: 'cloth', effect: 'cloth', quote: '同極相斥讓列車浮起來！零輪軌摩擦，500 km/h 出發 🚄✨' },
    'mirror-kaleidoscope': { label: '🪞 萬花筒霓虹反射秀', sound: 'laser', effect: 'neon', quote: '兩面鏡子夾角一改，一筆線條變 12 份花紋！入射角等於反射角 🪞🌈' },
    'fireworks-flame':  { label: '🎆 焰色煙火大爆發', sound: 'boom', effect: 'boom', quote: '轟！鈉黃、銅藍綠、鍶紅、鋇綠、鉀紫——金屬焰色煙火全開 🎆💥' },
    'carbon-footprint': { label: '🌍 溫室氣體泡泡雨', sound: 'chime', effect: 'rain', glyphs: ['🌍', '💨', '🌡️', '🧊'], quote: 'CO₂ 把紅外線熱能困住啦！濃度降下來，冰川才笑得出來 🌍🧊' },
    'predator-prey':    { label: '🦊 狐狸兔子生態派對', sound: 'quack', effect: 'rain', glyphs: ['🦊', '🐰', '🌿', '🦆'], quote: '兔子多、狐狸跟著多；狐狸太多、兔子變少——生態波浪自己平衡 🦊🐰' },
    'game-of-life':     { label: '👾 生命遊戲霓虹演化', sound: 'laser', effect: 'neon', quote: '4 條簡單規則就湧現出滑翔機！細胞自動機活起來啦 👾🌈' },
    'pid-drone':        { label: '🚁 PID 無人機果凍懸停', sound: 'boing', effect: 'jelly', quote: 'Kp、Ki、Kd 調剛好，強風吹也不怕！無人機ㄉㄨㄞ 一下穩穩懸停 🚁' },
    // Lab 101 (2026-12-27): ocean wave simulator
    'wave-simulator':   { label: '🌊 巨浪鴨子衝浪雨', sound: 'quack', effect: 'rain', glyphs: ['🌊', '🦆', '🏄', '🫧'], quote: '颱風浪高三米！鴨子艦隊集體衝浪，長波跑最快先到岸 🌊🦆🏄' }
  };

  const egg = EGGS[me.id];
  if (!egg || document.querySelector('.steam-fun-egg-btn')) return;

  const st = document.createElement('style');
  st.textContent =
    '.steam-fun-egg-row{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}' +
    '.steam-fun-egg-btn{white-space:nowrap;flex:none;display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:999px;background:rgba(15,23,42,.92);border:2px solid rgba(250,204,21,.65);color:#fef08a;font:700 13px "Noto Sans TC",sans-serif;cursor:pointer;transition:transform .15s,background .15s}' +
    '.steam-fun-egg-btn:hover{transform:translateY(-1px)}' +
    '.steam-fun-egg-btn.active{background:linear-gradient(135deg,#b45309,#facc15);color:#1c1917;border-color:#fef08a}' +
    '.steam-fun-toast{position:fixed;right:18px;bottom:24px;z-index:9999;max-width:min(320px,86vw);padding:10px 14px;border-radius:12px;background:rgba(15,23,42,.95);border:1px solid rgba(56,189,248,.45);color:#f8fafc;font-size:13px;line-height:1.5;box-shadow:0 10px 28px rgba(0,0,0,.5);opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .2s,transform .2s}' +
    '.steam-fun-toast.show{opacity:1;transform:translateY(0)}' +
    '.steam-fun-particle{position:fixed;top:-28px;z-index:9998;pointer-events:none;font-size:22px;animation:steam-fun-fall 3s linear forwards}' +
    '@keyframes steam-fun-fall{to{transform:translateY(105vh) rotate(360deg);opacity:.2}}' +
    'body.steam-fun-neon canvas{filter:hue-rotate(155deg) saturate(1.5) contrast(1.08)}' +
    '.steam-fun-fall{animation:steam-fun-fallover 1.9s ease-in-out}' +
    '@keyframes steam-fun-fallover{0%{transform:rotate(0)}18%{transform:rotate(-7deg) translateY(4px)}32%{transform:rotate(72deg) translateY(26px)}55%{transform:rotate(78deg) translateY(30px)}72%{transform:rotate(-6deg)}86%{transform:rotate(3deg)}100%{transform:rotate(0)}}' +
    '.steam-fun-shake{animation:steam-fun-shake .7s ease-in-out}' +
    '@keyframes steam-fun-shake{0%,100%{transform:translate(0)}15%{transform:translate(-9px,5px) rotate(-1.2deg)}30%{transform:translate(8px,-6px) rotate(1.2deg)}45%{transform:translate(-7px,-4px)}60%{transform:translate(6px,5px)}78%{transform:translate(-3px,2px)}}' +
    '.steam-fun-jelly{animation:steam-fun-jelly .9s ease-in-out}' +
    '@keyframes steam-fun-jelly{0%,100%{transform:scale(1,1)}25%{transform:scale(1.04,.94)}50%{transform:scale(.96,1.05)}75%{transform:scale(1.02,.98)}}' +
    '.steam-fun-spin{animation:steam-fun-spin 1.1s ease-in-out}' +
    '@keyframes steam-fun-spin{0%{transform:rotate(0) scale(1)}55%{transform:rotate(300deg) scale(1.03)}100%{transform:rotate(360deg) scale(1)}}' +
    '.steam-fun-flash{position:fixed;inset:0;z-index:9997;pointer-events:none;background:radial-gradient(circle at 50% 45%,rgba(254,240,138,.95),rgba(249,115,22,.55) 42%,transparent 72%);animation:steam-fun-flash .65s ease-out forwards}' +
    '@keyframes steam-fun-flash{from{opacity:1}to{opacity:0}}' +
    '.steam-fun-bang{position:fixed;left:50%;top:42%;z-index:9999;pointer-events:none;font-size:96px;transform:translate(-50%,-50%);animation:steam-fun-pop .9s ease-out forwards}' +
    '@keyframes steam-fun-pop{0%{transform:translate(-50%,-50%) scale(.3);opacity:0}35%{opacity:1}100%{transform:translate(-50%,-58%) scale(1.5) rotate(10deg);opacity:0}}' +
    '.steam-fun-cloth-piece{position:fixed;z-index:9999;pointer-events:none;font-size:34px;filter:drop-shadow(0 0 10px gold);transition:all .85s cubic-bezier(.2,.9,.25,1.2)}' +
    '.steam-fun-cosmos{position:fixed;inset:0;z-index:9996;pointer-events:none;background:radial-gradient(circle at 50% 45%,rgba(250,204,21,.38),rgba(30,27,75,.35) 55%,transparent 78%);animation:steam-fun-flash 1.6s ease-out forwards}' +
    '.steam-fun-hud{position:fixed;inset:12px;z-index:9996;pointer-events:none;border:2px solid rgba(56,189,248,.75);border-radius:18px;box-shadow:inset 0 0 60px rgba(56,189,248,.25);color:#0284c7;font:700 13px monospace;padding:14px}' +
    '.steam-fun-reactor{position:fixed;left:50%;top:44%;z-index:9999;pointer-events:none;width:74px;height:74px;margin:-37px;border-radius:50%;background:radial-gradient(circle,#fff 0 18%,#bae6fd 32%,#0284c7 58%,transparent 72%);box-shadow:0 0 42px 14px rgba(56,189,248,.8);animation:steam-fun-pop 1.5s ease-out forwards}';
  document.head.append(st);

  const row = document.createElement('div');
  row.className = 'steam-fun-egg-row';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'steam-fun-egg-btn';
  btn.textContent = egg.label;
  btn.title = '惡趣味小彩蛋（可復原，不影響實驗）';
  row.append(btn);
  const header = document.querySelector('.lab-header');
  if (header && header.parentNode) header.after(row);
  else (document.querySelector('main') || document.body).prepend(row);

  const toast = document.createElement('div');
  toast.className = 'steam-fun-toast';
  toast.setAttribute('role', 'status');
  document.body.append(toast);
  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
  }

  let audioCtx = null;
  function tone(type, f0, f1, dur, gainVal, delay) {
    const t0 = audioCtx.currentTime + (delay || 0);
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), t0 + dur);
    g.gain.setValueAtTime(gainVal, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur + 0.02);
    osc.connect(g).connect(audioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.04);
  }
  function playSound(kind) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      if (kind === 'quack') { tone('sawtooth', 340, 190, 0.11, 0.13, 0); tone('sawtooth', 340, 190, 0.11, 0.13, 0.15); }
      else if (kind === 'boom') tone('sine', 160, 38, 0.48, 0.3, 0);
      else if (kind === 'fall') { tone('triangle', 620, 140, 0.44, 0.15, 0); tone('sawtooth', 340, 190, 0.11, 0.12, 0.62); }
      else if (kind === 'cloth') [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone('triangle', f, f, 0.32, 0.13, i * 0.11));
      else if (kind === 'power') tone('sawtooth', 90, 720, 0.6, 0.1, 0);
      else if (kind === 'laser') tone('triangle', 880, 160, 0.24, 0.14, 0);
      else if (kind === 'boing') tone('sine', 180, 520, 0.2, 0.17, 0);
      else [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone('sine', f, f, 0.24, 0.11, i * 0.08));
    } catch (_) {}
  }

  function spawnParticle(glyphs) {
    const el = document.createElement('span');
    el.className = 'steam-fun-particle';
    el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    el.style.left = Math.random() * 94 + 2 + 'vw';
    el.style.animationDuration = 2.2 + Math.random() * 1.6 + 's';
    document.body.append(el);
    setTimeout(() => el.remove(), 4000);
  }

  let active = false;
  let rainTimer = null;
  btn.addEventListener('click', () => {
    // Count this lab's egg once (deduped by key in steam_eggs_found);
    // homepage pill reads the same key, so returning home shows +1.
    try {
      const found = JSON.parse(localStorage.getItem('steam_eggs_found') || '[]');
      if (!found.includes('fun-' + me.id) && window.STEAM && STEAM.unlockEgg) {
        STEAM.unlockEgg('fun-' + me.id, '解鎖「' + me.title + '」惡趣味小彩蛋！');
      }
    } catch (_) {}
    const stage = document.querySelector('.stage-card') || document.querySelector('canvas');
    playSound(egg.sound);

    if (egg.effect === 'boom' || egg.effect === 'fall' || egg.effect === 'shake' || egg.effect === 'jelly' || egg.effect === 'spin') {
      showToast(egg.quote);
      if (stage) {
        const cls = egg.effect === 'fall' ? 'steam-fun-fall'
          : egg.effect === 'jelly' ? 'steam-fun-jelly'
          : egg.effect === 'spin' ? 'steam-fun-spin' : 'steam-fun-shake';
        stage.classList.remove(cls);
        void stage.offsetWidth;
        stage.classList.add(cls);
        setTimeout(() => stage.classList.remove(cls), 2000);
      }
      if (egg.effect === 'boom') {
        const flash = document.createElement('div');
        flash.className = 'steam-fun-flash';
        const bang = document.createElement('div');
        bang.className = 'steam-fun-bang';
        bang.textContent = '💥';
        document.body.append(flash, bang);
        setTimeout(() => { flash.remove(); bang.remove(); }, 950);
        for (let i = 0; i < 10; i++) setTimeout(() => spawnParticle(['💥', '✨', '🦆', '⭐']), i * 70);
      }
      return;
    }

    active = !active;
    btn.classList.toggle('active', active);
    showToast(active ? egg.quote : '已恢復正常嚴肅科學家模式 🔬');

    if (egg.effect === 'neon') {
      document.body.classList.toggle('steam-fun-neon', active);
    } else if (egg.effect === 'rain') {
      clearInterval(rainTimer);
      if (active) {
        const glyphs = egg.glyphs || ['🦆', '✨', '⭐'];
        for (let i = 0; i < 10; i++) setTimeout(() => spawnParticle(glyphs), i * 90);
        rainTimer = setInterval(() => spawnParticle(glyphs), 450);
        setTimeout(() => { clearInterval(rainTimer); if (active) btn.click(); }, 6000);
      }
    } else if (active && egg.effect === 'cloth') {
      const glow = document.createElement('div');
      glow.className = 'steam-fun-cosmos';
      document.body.append(glow);
      setTimeout(() => glow.remove(), 1700);
      ['🪖', '🛡️', '⚜️', '✨', '👑', '🥾', '🧤', '⭐'].forEach((glyph, i) => {
        const el = document.createElement('span');
        el.className = 'steam-fun-cloth-piece';
        el.textContent = glyph;
        const ang = i / 8 * Math.PI * 2;
        el.style.left = 50 + Math.cos(ang) * 44 + 'vw';
        el.style.top = 45 + Math.sin(ang) * 40 + 'vh';
        document.body.append(el);
        requestAnimationFrame(() => {
          el.style.left = 50 + Math.cos(ang) * 7 + 'vw';
          el.style.top = 45 + Math.sin(ang) * 8 + 'vh';
          el.style.transform = 'scale(1.35) rotate(360deg)';
        });
        setTimeout(() => { el.style.opacity = '0'; }, 1050);
        setTimeout(() => el.remove(), 1500);
      });
    } else if (active && egg.effect === 'ironman') {
      const hud = document.createElement('div');
      hud.className = 'steam-fun-hud';
      hud.textContent = 'J.A.R.V.I.S. // ARC REACTOR 100% // TARGET LOCK';
      const reactor = document.createElement('div');
      reactor.className = 'steam-fun-reactor';
      document.body.append(hud, reactor);
      setTimeout(() => { hud.remove(); reactor.remove(); }, 2600);
    }
  });
})();
