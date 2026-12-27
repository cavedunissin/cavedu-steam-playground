window.STEAM_CATALOG = [
  // ==================== 🏫 國小：生活科技 (6) ====================
  { id: 'lever', level: 'elementary', file: 'lever.html', emoji: '⚖️', title: '槓桿翹翹板', en: 'Lever', category: 'tech', categoryLabel: '⚙️ 生活科技', grade: '國小五～六年級', color: '#2563eb', summary: '移動支點、放上小動物砝碼，親手發現「力 × 力臂」的平衡魔法！支援三種槓桿切換。', tags: ['六大機械', '力矩平衡', '省力與費力'] },
  { id: 'gears', level: 'elementary', file: 'gears.html', emoji: '⚙️', title: '齒輪魔法工坊', en: 'Gears', category: 'tech', categoryLabel: '⚙️ 生活科技', grade: '國小四～六年級', color: '#d97706', summary: '自由組合 2～4 顆大小齒輪，觀察轉向交替、齒輪比、轉速變快與扭力放大！', tags: ['齒輪傳動', '轉速比', '扭力'] },
  { id: 'inclined-plane', level: 'elementary', file: 'inclined-plane.html', emoji: '📐', title: '斜面滑梯大冒險', en: 'Inclined Plane', category: 'tech', categoryLabel: '⚙️ 生活科技', grade: '國小五～六年級', color: '#0d9488', summary: '改變斜坡角度與表面材質（冰面、木板、砂紙），比較直接搬起與沿斜坡推的省力秘密！', tags: ['六大機械', '摩擦力', '功的守恆'] },
  { id: 'pulley', level: 'elementary', file: 'pulley.html', emoji: '🏗️', title: '滑輪吊車基地', en: 'Pulley', category: 'tech', categoryLabel: '⚙️ 生活科技', grade: '國小六年級', color: '#ea580c', summary: '切換定滑輪、動滑輪與滑輪組，拉動繩子親眼看見「省力幾倍、繩子就要拉長幾倍」！', tags: ['六大機械', '定滑輪', '動滑輪'] },
  { id: 'wheel-axle', level: 'elementary', file: 'wheel-axle.html', emoji: '🎡', title: '輪軸大力士', en: 'Wheel & Axle', category: 'tech', categoryLabel: '⚙️ 生活科技', grade: '國小六年級', color: '#4f46e5', summary: '調整大輪與小軸的半徑，體驗方向盤、水龍頭（省力）與電風扇（省時）的轉動奧秘！', tags: ['六大機械', '輪半徑', '省力與省時'] },
  { id: 'wedge-screw', level: 'elementary', file: 'wedge-screw.html', emoji: '🪓', title: '劈與螺旋實驗室', en: 'Wedge & Screw', category: 'tech', categoryLabel: '⚙️ 生活科技', grade: '國小五～六年級', color: '#b45309', summary: '把斜面變成斧頭（劈）與捲在圓柱上的螺紋（螺旋），看角度與螺距如何放大推力！', tags: ['六大機械', '斜面變形', '螺距'] },

  // ==================== 🏫 國小：基礎物理 (10) ====================
  { id: 'buoyancy', level: 'elementary', file: 'buoyancy.html', emoji: '🚢', title: '浮力與沉浮大解密', en: 'Buoyancy', category: 'physics', categoryLabel: '⚡ 物理', grade: '國小四～六年級', color: '#0284c7', summary: '把木塊、蘋果、雞蛋放進水、鹽水、油或蜂蜜，還能將同一份 7.8 kg 鐵材製成不同容量的密封船殼，親手驗證阿基米德原理！', tags: ['浮力', '密度', '阿基米德'] },
  { id: 'electromagnet', level: 'elementary', file: 'electromagnet.html', emoji: '🧲', title: '磁鐵與電磁鐵基地', en: 'Electromagnet', category: 'physics', categoryLabel: '⚡ 物理', grade: '國小三・六年級', color: '#2563eb', summary: '調整線圈匝數、電池顆數與鐵釘鐵芯，吸起迴紋針並反接電池看指北針 180° 大反轉！', tags: ['電磁鐵', '指北針', '磁力線'] },
  { id: 'optics', level: 'elementary', file: 'optics.html', emoji: '🌈', title: '光學折射與三稜鏡', en: 'Optics & Prism', category: 'physics', categoryLabel: '⚡ 物理', grade: '國小四・六年級', color: '#7c3aed', summary: '發射雷射觀察水面折射、鑽石閃亮與光纖全反射，再用牛頓三稜鏡拆出七色彩虹！', tags: ['折射', '全反射', '三稜鏡'] },
  { id: 'sound-waves', level: 'elementary', file: 'sound-waves.html', emoji: '🎵', title: '聲音與頻率實驗室', en: 'Sound Waves', category: 'sound', categoryLabel: '🎵 聲音與音樂', grade: '國小五～六年級', color: '#0891b2', summary: '內建即時發聲示波器與鋼琴音階！邊聽邊看高音波形變密、大聲波峰變高與樂器音色！', tags: ['頻率', '振幅', '示波器'] },
  { id: 'pendulum', level: 'elementary', file: 'pendulum.html', emoji: '🕰️', title: '單擺與等時性實驗室', en: 'Pendulum', category: 'physics', categoryLabel: '⚡ 物理', grade: '國小五～六年級', color: '#d97706', summary: '重現伽利略擺鐘實驗！親眼驗證重量不影響快慢，只有「擺長」決定擺動週期！', tags: ['單擺', '週期', '伽利略'] },
  { id: 'gravity-drop', level: 'elementary', file: 'gravity-drop.html', emoji: '🪶', title: '自由落體與真空管', en: 'Gravity & Vacuum', category: 'physics', categoryLabel: '⚡ 物理', grade: '國小五～六年級', color: '#475569', summary: '把玻璃管抽成真空或飛上月球，見證 5 kg 鐵球與輕飄飄羽毛毫秒不差同時落地！', tags: ['自由落體', '真空', '月球重力'] },
  { id: 'friction-slide', level: 'elementary', file: 'friction-slide.html', emoji: '🛷', title: '摩擦力與冰壺滑行', en: 'Friction & Inertia', category: 'physics', categoryLabel: '⚡ 物理', grade: '國小五～六年級', color: '#0284c7', summary: '在冰面、木板、草地與沙灘推射冰壺，感受摩擦力大小差異並挑戰精準停進紅心區！', tags: ['摩擦力', '慣性', '牛頓定律'] },
  { id: 'spring-hooke', level: 'elementary', file: 'spring-hooke.html', emoji: '🌀', title: '彈簧秤與虎克定律', en: 'Hooke Law', category: 'physics', categoryLabel: '⚡ 物理', grade: '國小五～六年級', color: '#2563eb', summary: '掛上蘋果砝碼畫出「重量 vs 伸長量」正比直線，小心別掛太重拉壞彈性限度！', tags: ['虎克定律', '彈簧秤', '彈性限度'] },
  { id: 'heat-transfer', level: 'elementary', file: 'heat-transfer.html', emoji: '🔥', title: '熱傳導・對流・輻射', en: 'Heat Transfer', category: 'physics', categoryLabel: '⚡ 物理', grade: '國小五年級', color: '#ea580c', summary: '銅鐵木棒傳導比賽、熱水上升冷水下降對流循環、黑衣 vs 白衣太陽輻射吸熱一次看懂！', tags: ['熱傳導', '熱對流', '熱輻射'] },
  { id: 'static-electricity', level: 'elementary', file: 'static-electricity.html', emoji: '⚡', title: '靜電氣球與電荷魔法', en: 'Static Electricity', category: 'physics', categoryLabel: '⚡ 物理', grade: '國小四～六年級', color: '#7c3aed', summary: '用氣球在毛衣摩擦收集負電荷 (－)，靠異性相吸把滿桌小紙屑吸起來跳舞！', tags: ['摩擦起電', '正負電荷', '靜電感應'] },

  // ==================== 🏫 國小：電路與電子 (2) ====================
  { id: 'circuits', level: 'elementary', file: 'circuits.html', emoji: '💡', title: '簡易電路串並聯', en: 'Series & Parallel', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '國小四年級', color: '#f59e0b', summary: '比較燈泡串聯與並聯亮度，還能直接拔掉一顆燈泡，親眼看串聯全滅 vs 並聯照常發光！', tags: ['串聯', '並聯', '通路斷路'] },
  { id: 'capacitor-boom', level: 'elementary', file: 'capacitor-boom.html', emoji: '💥', title: '電容充放電與防爆實驗室', en: 'Capacitor Boom', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '國小五～六年級', color: '#dc2626', summary: '安全模擬真實電解電容！正常充電點亮 LED，但電壓超標或正負極接反就會發燙膨脹大爆漿！', tags: ['電容', '過壓防爆', '極性安全'] },

  // ==================== 🏫 國小：基礎化學 (10) ====================
  { id: 'states-of-matter', level: 'elementary', file: 'states-of-matter.html', emoji: '🧊', title: '物質三態與分子罐', en: 'States of Matter', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國小三～五年級', color: '#7c3aed', summary: '加熱或冷卻水、鐵、氧氣，用顯微鏡偷看分子從整齊排隊到自由飛翔的三態變化！', tags: ['固液氣', '粒子運動', '熱脹冷縮'] },
  { id: 'acid-base', level: 'elementary', file: 'acid-base.html', emoji: '🧪', title: '紫色高麗菜酸鹼變色秀', en: 'Acid & Base pH', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國小五年級', color: '#db2777', summary: '把檸檬汁、汽水、小蘇打、肥皂水滴進紫色高麗菜汁與石蕊試紙，探索彩虹 pH 光譜！', tags: ['酸鹼性', '指示劑', '中和反應'] },
  { id: 'chemical-reaction', level: 'elementary', file: 'chemical-reaction.html', emoji: '🌋', title: '火山爆發與泡泡反應爐', en: 'Chemical Reactions', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國小四～六年級', color: '#dc2626', summary: '小蘇打加醋吹氣球、雙氧水遇紅蘿蔔產生氧氣、糖在水中的溶解飽和度一次玩透！', tags: ['二氧化碳', '氧氣檢驗', '溶解度'] },
  { id: 'filtration-separation', level: 'elementary', file: 'filtration-separation.html', emoji: '🚰', title: '淨水過濾與混合物分離', en: 'Filtration', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國小四～六年級', color: '#0284c7', summary: '依序用磁鐵吸走鐵粉、濾紙擋住泥沙、加熱蒸乾水分取回白色食鹽結晶！', tags: ['磁吸', '過濾', '蒸發結晶'] },
  { id: 'combustion-triangle', level: 'elementary', file: 'combustion-triangle.html', emoji: '🕯️', title: '燃燒三要素與滅火挑戰', en: 'Fire Triangle', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國小六年級', color: '#ea580c', summary: '蓋玻璃罩隔絕氧氣、灑水降溫低於燃點、移走燃料——親手體驗消防滅火的科學原理！', tags: ['燃燒三要素', '氧氣', '滅火原理'] },
  { id: 'rusting-lab', level: 'elementary', file: 'rusting-lab.html', emoji: '⛓️', title: '鐵釘生鏽大對決', en: 'Rusting Lab', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國小六年級', color: '#b45309', summary: '4 根試管快轉 7 天對照實驗！驗證水與氧氣缺一不可，並幫鐵釘塗上防鏽油漆！', tags: ['氧化生鏽', '對照實驗', '防鏽'] },
  { id: 'density-tower', level: 'elementary', file: 'density-tower.html', emoji: '🌈', title: '七彩密度分層塔', en: 'Density Tower', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國小四～六年級', color: '#10b981', summary: '蜂蜜、洗碗精、藍水、油與酒精排成五層彩虹，丟進葡萄與螺絲看它們停在哪一層！', tags: ['密度分層', '液體', '沉浮'] },
  { id: 'osmosis-egg', level: 'elementary', file: 'osmosis-egg.html', emoji: '🥚', title: '滲透作用與彈跳蛋', en: 'Osmosis Lab', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國小五～六年級', color: '#f59e0b', summary: '去殼雞蛋泡純水吸水變大、泡濃鹽水脫水變皺，看水分子穿過半透膜的神奇旅行！', tags: ['滲透作用', '半透膜', '濃度差'] },
  { id: 'chromatography', level: 'elementary', file: 'chromatography.html', emoji: '🎨', title: '彩色筆色層分析魔法', en: 'Chromatography', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國小四～六年級', color: '#db2777', summary: '把黑色彩色筆點在濾紙上浸水，看毛細現象把隱藏的紅、黃、藍三原色全部分開！', tags: ['色層分析', '毛細現象', '色素分離'] },
  { id: 'crystal-growing', level: 'elementary', file: 'crystal-growing.html', emoji: '💎', title: '食鹽與明礬結晶養成', en: 'Crystal Growing', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國小五～六年級', color: '#7c3aed', summary: '比較慢慢冷卻 vs 急速冰鎮，親手養出巨大透亮的紫藍明礬八面體寶石結晶！', tags: ['結晶', '過飽和', '冷卻速率'] },

  // ==================== 🎓 國中理化 (8) ====================
  { id: 'ohms-law', level: 'junior', file: 'ohms-law.html', emoji: '⚡', title: '歐姆定律與電功率', en: 'Ohm Law', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '國中九年級', color: '#dc2626', summary: '調整電壓 V 與電阻 R，即時繪製 V-I 直線並計算電功率 P，過載時電阻會發紅冒煙！', tags: ['V=IR', '電功率', '焦耳熱'] },
  { id: 'lens-optics', level: 'junior', file: 'lens-optics.html', emoji: '🔎', title: '凸透鏡與凹透鏡成像', en: 'Thin Lens Optics', category: 'physics', categoryLabel: '⚡ 物理', grade: '國中八年級', color: '#2563eb', summary: '拖曳物距即時繪製主光線，一眼秒懂五大成像區間、實像／虛像與放大倍率！', tags: ['凸透鏡', '實像虛像', '焦距'] },
  { id: 'newton-second-law', level: 'junior', file: 'newton-second-law.html', emoji: '🏎️', title: '牛頓第二運動定律 F=ma', en: 'Newton 2nd Law', category: 'physics', categoryLabel: '⚡ 物理', grade: '國中九年級', color: '#ef4444', summary: '改變推進合力 F 與滑車質量 m，同步繪製即時 v-t 速度時間圖驗證加速度斜率！', tags: ['F=ma', 'v-t圖', '加速度'] },
  { id: 'fluid-pressure', level: 'junior', file: 'fluid-pressure.html', emoji: '🌊', title: '液體壓力與帕斯卡千斤頂', en: 'Pascal Hydraulic', category: 'physics', categoryLabel: '⚡ 物理', grade: '國中八年級', color: '#0284c7', summary: '調整大小活塞面積比，靠帕斯卡液壓原理用小力氣輕鬆把重汽車頂起來！', tags: ['帕斯卡原理', '液壓', '壓力傳遞'] },
  { id: 'bohr-atom', level: 'junior', file: 'bohr-atom.html', emoji: '⚛️', title: '原子結構與元素建構器', en: 'Atom Builder', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國中八年級', color: '#7c3aed', summary: '自由增減質子、中子、電子組出 1～18 號元素，觀察電子殼層 (2, 8, 8) 與離子電荷！', tags: ['原子序', '同位素', '電子殼層'] },
  { id: 'titration-lab', level: 'junior', file: 'titration-lab.html', emoji: '🧪', title: '酸鹼滴定與 pH 曲線', en: 'Acid-Base Titration', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國中八年級', color: '#ec4899', summary: '把 NaOH 滴入 HCl 繪製經典 S 型 pH 滴定曲線，捕捉酚酞瞬間變粉紅的當量點！', tags: ['滴定曲線', '當量點', '酚酞'] },
  { id: 'electrolysis-water', level: 'junior', file: 'electrolysis-water.html', emoji: '🫧', title: '水的電解實驗', en: 'Electrolysis of Water', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國中九年級', color: '#0ea5e9', summary: '通電分解水分子，親眼驗證「正氧負氫、氫二氧一」2:1 體積比並點火／線香檢驗！', tags: ['水的電解', '2:1體積比', '電化學'] },
  { id: 'chemical-balancer', level: 'junior', file: 'chemical-balancer.html', emoji: '⚖️', title: '化學反應式平衡天平', en: 'Equation Balancer', category: 'chemistry', categoryLabel: '🧪 化學', grade: '國中八年級', color: '#10b981', summary: '調整係數平衡水的合成、甲烷燃燒與哈伯法製氨，視覺化驗證原子不滅與質量守恆！', tags: ['係數平衡', '質量守恆', '原子數'] },

  // ==================== 🔬 高中物理與化學 (8) ====================
  { id: 'projectile-motion', level: 'senior', file: 'projectile-motion.html', emoji: '🚀', title: '斜向拋射與軌跡分析', en: 'Projectile Motion', category: 'physics', categoryLabel: '⚡ 物理', grade: '高二選修物理', color: '#ef4444', summary: '調整初速與仰角繪製多條拋物線軌跡與速度分向量，驗證 45° 最遠射程與互餘角同落點！', tags: ['斜向拋射', '運動獨立性', '射程公式'] },
  { id: 'momentum-collision', level: 'senior', file: 'momentum-collision.html', emoji: '🎱', title: '一維彈性與非彈性碰撞', en: 'Momentum & Collision', category: 'physics', categoryLabel: '⚡ 物理', grade: '高二選修物理', color: '#2563eb', summary: '調整質量與恢復係數 e，即時驗證總動量守恆與完全彈性 (e=1)／非彈性 (e=0) 動能差異！', tags: ['動量守恆', '彈性碰撞', '恢復係數'] },
  { id: 'double-slit', level: 'senior', file: 'double-slit.html', emoji: '🌊', title: '楊氏雙狹縫干涉實驗', en: 'Young Double-Slit', category: 'physics', categoryLabel: '⚡ 物理', grade: '高三選修物理', color: '#7c3aed', summary: '改變可見光波長 λ 與狹縫間距 d，即時渲染波前疊加、亮暗干涉條紋與光強分布！', tags: ['雙狹縫干涉', '波動光學', '條紋間距'] },
  { id: 'faraday-induction', level: 'senior', file: 'faraday-induction.html', emoji: '🧲', title: '法拉第電磁感應發電機', en: 'Faraday Induction', category: 'physics', categoryLabel: '⚡ 物理', grade: '高三選修物理', color: '#f59e0b', summary: '推動磁鐵進出線圈觀察磁通量變化發電，檢流計即時偏轉驗證法拉第定律與冷次定律！', tags: ['電磁感應', '冷次定律', '磁通量'] },
  { id: 'ideal-gas', level: 'senior', file: 'ideal-gas.html', emoji: '💨', title: '理想氣體方程式 PV=nRT', en: 'Ideal Gas Law', category: 'chemistry', categoryLabel: '🧪 化學', grade: '高二選修化學', color: '#0284c7', summary: '壓縮體積 V、加熱溫度 T、增減莫耳數 n，透過分子碰撞與壓力表即時驗證 PV=nRT！', tags: ['PV=nRT', '波以耳定律', '查理定律'] },
  { id: 'chemical-equilibrium', level: 'senior', file: 'chemical-equilibrium.html', emoji: '⚖️', title: '化學平衡與勒沙特列原理', en: 'Le Chatelier Equilibrium', category: 'chemistry', categoryLabel: '🧪 化學', grade: '高三選修化學', color: '#b45309', summary: '改變溫度與壓力擾動 N₂O₄(無色) ⇌ 2NO₂(紅棕) 平衡管，看氣體顏色即時深淺變化！', tags: ['化學平衡', '勒沙特列', 'NO2'] },
  { id: 'galvanic-cell', level: 'senior', file: 'galvanic-cell.html', emoji: '🔋', title: '鋅銅電池與電化學', en: 'Daniell Galvanic Cell', category: 'chemistry', categoryLabel: '🧪 化學', grade: '高三選修化學', color: '#10b981', summary: '觀察 Zn/Cu 電池電子流向、鋅片變薄與銅片變厚，拔除鹽橋立即斷路歸零！', tags: ['鋅銅電池', '鹽橋', '氧化還原'] },
  { id: 'radioactive-decay', level: 'senior', file: 'radioactive-decay.html', emoji: '☢️', title: '放射性衰變與半衰期', en: 'Half-Life Decay', category: 'physics', categoryLabel: '⚡ 物理', grade: '高三選修物理', color: '#22c55e', summary: '模擬 100 顆放射性原子核量子隨機衰變，對照理論指數曲線 N(t)=N₀(½)^(t/T)！', tags: ['半衰期', '近代物理', '碳14定年'] },

  // ==================== 🔌 創客電路防爆與數位邏輯 (+4) ====================
  { id: 'led-burnout', level: 'elementary', file: 'led-burnout.html', emoji: '🔥', title: 'LED 限流電阻與燒毀實驗', en: 'LED Burnout Lab', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '國小・創客入門', color: '#dc2626', summary: '拿掉限流電阻直接接 9V 電池，親眼看 LED 爆閃冒黑煙燒黑，學會計算安全電阻！', tags: ['LED燒毀', '限流電阻', '安全電流'] },
  { id: 'diode-rectifier', level: 'junior', file: 'diode-rectifier.html', emoji: '➡️', title: '二極體單向導通與整流', en: 'Diode Rectifier', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '國中・創客電子', color: '#f59e0b', summary: '測試直流正接／反接，再輸入交流電 (AC) 看示波器把負半波切平變身半波整流器！', tags: ['二極體', '單向導通', '半波整流'] },
  { id: 'logic-gates', level: 'junior', file: 'logic-gates.html', emoji: '🧠', title: '邏輯閘遊樂場 AND/OR/XOR', en: 'Logic Gates', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '國中・數位邏輯', color: '#7c3aed', summary: '切換 A/B 開關（0 或 1）點亮輸出燈泡與動態真值表，秒懂電腦 CPU 運算核心！', tags: ['AND/OR/XOR', '數位邏輯', '真值表'] },
  { id: 'voltage-divider', level: 'junior', file: 'voltage-divider.html', emoji: '🎚️', title: '麵包板分壓器與自動小夜燈', en: 'Voltage Divider', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '國中・Arduino感測', color: '#0284c7', summary: '用光敏電阻 (LDR) 搭分壓電路，把天空從白天拉成黑夜看路燈自動亮起！', tags: ['分壓器', '光敏電阻', '自動路燈'] },

  // ==================== ⚡ 趣味物理現象 (+4) ====================
  { id: 'doppler-effect', level: 'senior', file: 'doppler-effect.html', emoji: '✈️', title: '都卜勒效應與音爆馬赫錐', en: 'Doppler & Sonic Boom', category: 'physics', categoryLabel: '⚡ 物理', grade: '高中・趣味聲學', color: '#ea580c', summary: '加速救護車與噴射機！看前方聲波被擠密，衝破 1.0 馬赫炸出 V 字音爆馬赫錐！', tags: ['都卜勒效應', '音爆', '超音速'] },
  { id: 'photoelectric', level: 'senior', file: 'photoelectric.html', emoji: '☀️', title: '愛因斯坦光電效應砲台', en: 'Photoelectric Effect', category: 'physics', categoryLabel: '⚡ 物理', grade: '高中・量子入門', color: '#7c3aed', summary: '發射紅光到紫外光光子轟擊金屬板！親眼見證為何微弱紫光能打出電子、強紅光卻不行！', tags: ['光電效應', '光子', '愛因斯坦'] },
  { id: 'shm-wave', level: 'senior', file: 'shm-wave.html', emoji: '🌊', title: '簡諧運動與圓周投影機', en: 'SHM & Sine Wave', category: 'physics', categoryLabel: '⚡ 物理', grade: '高中・振動與波', color: '#0891b2', summary: '超療癒同步動畫！看轉盤紅點圓周運動如何投影出絲滑的正弦波 y = A sin(ωt)！', tags: ['簡諧運動', '圓周投影', '正弦波'] },
  { id: 'specific-heat', level: 'junior', file: 'specific-heat.html', emoji: '🏖️', title: '比熱實驗：沙灘為何白天燙腳？', en: 'Specific Heat', category: 'physics', categoryLabel: '⚡ 物理', grade: '國中・生活熱學', color: '#d97706', summary: '同時曬海水、沙子與鐵塊！看沙灘白天秒飆高溫吹海風、夜晚降溫吹陸風的比熱秘密！', tags: ['比熱', '海陸風', '溫差'] },

  // ==================== 🌍 地球科學 & 🌱 生物 (+4) ====================
  { id: 'eclipse-sim', level: 'elementary', file: 'eclipse-sim.html', emoji: '🌑', title: '日食與月食天文台', en: 'Solar & Lunar Eclipse', category: 'earth', categoryLabel: '🚀 太空與地科', grade: '國小・國中天文', color: '#0f172a', summary: '轉動月球繞地球公轉，一鍵欣賞日全食鑽石環與月全食「紅月亮血月」地球仰望視角！', tags: ['日全食', '月全食', '血月'] },
  { id: 'plate-tectonics', level: 'junior', file: 'plate-tectonics.html', emoji: '🌋', title: '板塊運動與地震模擬器', en: 'Plate Tectonics', category: 'earth', categoryLabel: '🚀 太空與地科', grade: '國中・台灣地質', color: '#dc2626', summary: '親手推擠板塊造出台灣玉山高山、拉開中洋脊湧出岩漿，或觸發錯動斷層大地震波！', tags: ['板塊運動', '造山', '地震波'] },
  { id: 'cell-microscope', level: 'junior', file: 'cell-microscope.html', emoji: '🔬', title: '虛擬顯微鏡：動植物細胞', en: 'Virtual Microscope', category: 'biology', categoryLabel: '🌱 生物', grade: '國中・顯微觀察', color: '#16a34a', summary: '轉動調節輪把模糊玻片對焦到超高清！切換 40×～400× 比較植物細胞壁、葉綠體與動物細胞！', tags: ['顯微鏡對焦', '植物細胞', '動物細胞'] },
  { id: 'photosynthesis', level: 'elementary', file: 'photosynthesis.html', emoji: '🌿', title: '葉片光合作用工廠', en: 'Photosynthesis Lab', category: 'biology', categoryLabel: '🌱 生物', grade: '國小・國中生物', color: '#10b981', summary: '調配陽光、CO₂ 與水分，看葉綠體工廠狂冒 O₂ 氧氣氣泡並生產葡萄糖！', tags: ['光合作用', '葉綠體', '產氧氣泡'] },

  // ==================== 🚀 進階趣味 STEAM 互動 (+8 → 總計 64!) ====================
  { id: 'rgb-led-mixer', level: 'elementary', file: 'rgb-led-mixer.html', emoji: '🎨', title: 'RGB 混光與 PWM 調光台', en: 'RGB & PWM Mixer', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '國小・Arduino入門', color: '#7c3aed', summary: '拉動紅綠藍三色光混出 1600 萬色，同步看 Arduino analogWrite PWM 方波占空比！', tags: ['光三原色', 'PWM', 'Arduino'] },
  { id: 'transistor-switch', level: 'junior', file: 'transistor-switch.html', emoji: '🎛️', title: '電晶體：小電流控大馬達', en: 'Transistor Amplifier', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '國中・創客電子', color: '#dc2626', summary: '用微弱基極電流 (Ib) 打開電晶體閥門，放大 100 倍電流驅動大馬達全速狂轉！', tags: ['電晶體', '電流放大', '晶片核心'] },
  { id: 'water-cycle', level: 'elementary', file: 'water-cycle.html', emoji: '🌧️', title: '水循環與氣象製造機', en: 'Water Cycle', category: 'earth', categoryLabel: '🚀 太空與地科', grade: '國小・氣象水文', color: '#0284c7', summary: '調高日照溫度看海水蒸發成雲、高山降溫變降雪或傾盆大雨，河流回大海完成水循環！', tags: ['水循環', '蒸發凝結', '降雨降雪'] },
  { id: 'moon-phases', level: 'elementary', file: 'moon-phases.html', emoji: '🌙', title: '月相盈虧與潮汐大潮小潮', en: 'Moon Phases & Tides', category: 'earth', categoryLabel: '🚀 太空與地科', grade: '國小・天文海洋', color: '#1e3a8a', summary: '拉動農曆初一到三十，同步看月亮眉月變滿月與月球引力拉出的海洋大潮／小潮！', tags: ['月相盈虧', '大潮小潮', '萬有引力'] },
  { id: 'heart-circulation', level: 'junior', file: 'heart-circulation.html', emoji: '❤️', title: '心臟跳動與血液循環', en: 'Heart & Circulation', category: 'biology', categoryLabel: '🌱 生物', grade: '國中・人體生理', color: '#ef4444', summary: '從熟睡切換到百米衝刺！看即時心電圖 (ECG) 狂飆、充氧紅血與缺氧藍血雙循環奔跑！', tags: ['心電圖', '肺循環', '體循環'] },
  { id: 'dna-builder', level: 'junior', file: 'dna-builder.html', emoji: '🧬', title: 'DNA 雙股螺旋配對遊戲', en: 'DNA Base Pairing', category: 'biology', categoryLabel: '🌱 生物', grade: '國中・遺傳密碼', color: '#16a34a', summary: '按 A↔T、C↔G 互補規則親手接起整條旋轉中的 DNA 雙股螺旋，解鎖生命複製密碼！', tags: ['DNA', '鹼基配對', '雙股螺旋'] },
  { id: 'bernoulli-wing', level: 'senior', file: 'bernoulli-wing.html', emoji: '🛫', title: '機翼升力與白努利定律', en: 'Bernoulli Airfoil', category: 'physics', categoryLabel: '⚡ 物理', grade: '高中・流體風洞', color: '#0284c7', summary: '調大風洞空速與攻角看飛機產生強大升力起飛，抬太高超過 18° 還會觸發失速亂流！', tags: ['白努利定律', '機翼升力', '失速'] },
  { id: 'bridge-truss', level: 'elementary', file: 'bridge-truss.html', emoji: '🌉', title: '橋樑承重與三角形結構', en: 'Bridge Load Test', category: 'tech', categoryLabel: '⚙️ 生活科技', grade: '國小・結構工程', color: '#ea580c', summary: '開重卡車壓過平板橋、拱橋與三角形桁架橋，超載直接斷橋垮掉，秒懂三角形多穩固！', tags: ['橋樑結構', '三角形', '承重崩塌'] },

  // ==================== 🎵 聲音與音樂聲學合成 (+4 → 5 個) ====================
  { id: 'synth-harmonics', level: 'junior', file: 'synth-harmonics.html', emoji: '🎹', title: '傅立葉泛音合成器', en: 'Fourier Harmonics', category: 'sound', categoryLabel: '🎵 聲音與音樂', grade: '全齡・聲學合成', color: '#7c3aed', summary: '自由調整 1～6 倍泛音滑桿，即時聽見聲音從純淨長笛變成小提琴鋸齒波與電玩方波！', tags: ['傅立葉', '泛音', '即時發聲'] },
  { id: 'beat-drum-pad', level: 'elementary', file: 'beat-drum-pad.html', emoji: '🥁', title: '16 格科學節拍鼓機', en: '16-Step Drum Machine', category: 'sound', categoryLabel: '🎵 聲音與音樂', grade: '全齡・節奏編曲', color: '#ef4444', summary: '純 Web Audio 聲波合成大鼓、小鼓、銅鈸與貝斯！點選 16 格自由編排你的電子節拍！', tags: ['節拍鼓機', 'BPM', '聲波合成'] },
  { id: 'acoustic-beats', level: 'senior', file: 'acoustic-beats.html', emoji: '〰️', title: '聲波拍頻與調音器', en: 'Acoustic Beats', category: 'sound', categoryLabel: '🎵 聲音與音樂', grade: '國高中・聲學干涉', color: '#0891b2', summary: '同時播放兩道極接近的頻率，親耳聽見「嗡—嗡—」拍頻起伏，像調音師一樣消除拍頻！', tags: ['拍頻', '聲波干涉', '吉他調音'] },
  { id: 'chord-harmony', level: 'junior', file: 'chord-harmony.html', emoji: '🎸', title: '和弦共振與利薩如幾何', en: 'Chord Lissajous', category: 'sound', categoryLabel: '🎵 聲音與音樂', grade: '全齡・音樂數學', color: '#a855f7', summary: '彈奏八度、五度、大三度與不協和音程，看利薩如曲線如何揭開和諧的整數比之美！', tags: ['和弦', '畢氏音律', '利薩如'] },

  // ==================== 🚀 太空火箭與天文軌道 (+4) ====================
  { id: 'orbital-slingshot', level: 'senior', file: 'orbital-slingshot.html', emoji: '🛰️', title: '衛星軌道與宇宙速度', en: 'Orbital Mechanics', category: 'earth', categoryLabel: '🚀 太空與地科', grade: '國高中・太空力學', color: '#2563eb', summary: '調整衛星切線速度，體驗墜毀地球、7.9 km/s 圓形軌道與衝破 11.2 km/s 飛向深空！', tags: ['宇宙速度', '人造衛星', '萬有引力'] },
  { id: 'solar-system', level: 'elementary', file: 'solar-system.html', emoji: '🪐', title: '太陽系八大行星運行儀', en: 'Solar System Orrery', category: 'earth', categoryLabel: '🚀 太空與地科', grade: '國小・國中天文', color: '#f59e0b', summary: '啟動太陽系時光機，看八大行星繞日公轉並點選驗證克卜勒第三定律 T² = R³！', tags: ['太陽系', '八大行星', '克卜勒'] },
  { id: 'rocket-launch', level: 'elementary', file: 'rocket-launch.html', emoji: '🚀', title: '多節火箭發射與反作用力', en: 'Rocket Staging', category: 'earth', categoryLabel: '🚀 太空與地科', grade: '國小・太空工程', color: '#dc2626', summary: '3-2-1 點火升空！看牛頓第三定律噴氣推力，第一節燃料燒完自動拋棄減重衝上 100km 太空！', tags: ['多節火箭', '反作用力', '卡門線'] },
  { id: 'gravity-well', level: 'senior', file: 'gravity-well.html', emoji: '🕳️', title: '黑洞重力井與光線彎曲', en: 'Black Hole Lensing', category: 'earth', categoryLabel: '🚀 太空與地科', grade: '高中・廣義相對論', color: '#7c3aed', summary: '發射雷射光束擦過超大質量黑洞，見證時空彎曲重力透鏡與事件視界吞噬奇觀！', tags: ['黑洞', '重力透鏡', '事件視界'] },

  // ==================== 📐 數學幾何、分形與機率 (+4) ====================
  { id: 'fractal-tree', level: 'elementary', file: 'fractal-tree.html', emoji: '🌳', title: '遞迴分形魔法樹', en: 'Fractal Tree', category: 'math', categoryLabel: '📐 數學與藝術', grade: '全齡・分形幾何', color: '#16a34a', summary: '調整分枝角度與遞迴層數 (1～11 層)，用簡單數學規則瞬間長出隨風搖曳的大橡樹與櫻花！', tags: ['分形', '遞迴', '數學藝術'] },
  { id: 'pythagoras-visual', level: 'junior', file: 'pythagoras-visual.html', emoji: '📐', title: '畢氏定理動態面積驗證', en: 'Pythagorean Visual', category: 'math', categoryLabel: '📐 數學與藝術', grade: '國中・幾何直覺', color: '#2563eb', summary: '拉動直角三角形兩股，直觀看見藍色 a² 與綠色 b² 正方形面積精準等於紅色 c²！', tags: ['畢氏定理', '面積證明', '直角三角形'] },
  { id: 'galton-board', level: 'junior', file: 'galton-board.html', emoji: '🎲', title: '高爾頓釘板與常態分布', en: 'Galton Board', category: 'math', categoryLabel: '📐 數學與藝術', grade: '國高中・機率統計', color: '#0284c7', summary: '一口氣倒下 200 顆鋼珠撞擊釘板，親眼見證完全隨機竟自動堆出完美高斯鐘形曲線！', tags: ['高爾頓釘板', '常態分布', '機率'] },
  { id: 'spirograph', level: 'elementary', file: 'spirograph.html', emoji: '🌀', title: '萬花尺齒輪曲線藝術', en: 'Spirograph Art', category: 'math', categoryLabel: '📐 數學與藝術', grade: '全齡・幾何藝術', color: '#ec4899', summary: '調整外圈與內齒輪齒數畫出彩虹幾何曼陀羅，發現最大公因數 (GCD) 如何決定花瓣數！', tags: ['萬花尺', '最大公因數', '曼陀羅'] },

  // ==================== 🤖 AI 機器學習與電腦科學 (+4) ====================
  { id: 'neural-perceptron', level: 'senior', file: 'neural-perceptron.html', emoji: '🧠', title: 'AI 神經元分類器遊樂場', en: 'AI Perceptron', category: 'ai', categoryLabel: '🤖 AI 與資訊', grade: '國高中・AI 入門', color: '#2563eb', summary: '調整權重與偏差值，或點「✨ 自動訓練」看 AI 神經元畫出決策線把貓咪與狗狗完美分開！', tags: ['神經元', '機器學習', '決策邊界'] },
  { id: 'gradient-descent', level: 'senior', file: 'gradient-descent.html', emoji: '⛰️', title: 'AI 梯度下降滾球找最低點', en: 'Gradient Descent', category: 'ai', categoryLabel: '🤖 AI 與資訊', grade: '高中・深度學習', color: '#ef4444', summary: '調整學習率看 AI 小球滾下誤差山谷！太小龜速、太大震盪飛出山谷、剛剛好完美收斂！', tags: ['梯度下降', '學習率', 'AI訓練'] },
  { id: 'binary-counter', level: 'elementary', file: 'binary-counter.html', emoji: '💻', title: '二進位燈泡與 ASCII 轉換器', en: 'Binary 8-Bit Lab', category: 'ai', categoryLabel: '🤖 AI 與資訊', grade: '國小・國中資訊', color: '#f59e0b', summary: '點擊 8 顆二進位燈泡 (128~1) 拼出十進位數字與 ASCII 字母，挑戰隨機目標數字！', tags: ['二進位', 'ASCII', '資訊科技'] },
  { id: 'sorting-race', level: 'junior', file: 'sorting-race.html', emoji: '📊', title: '音樂排序演算法競速', en: 'Musical Sorting Race', category: 'ai', categoryLabel: '🤖 AI 與資訊', grade: '國高中・演算法', color: '#7c3aed', summary: '邊聽清脆音階邊看「氣泡排序 O(N²)」與「快速排序 O(N log N)」把彩虹柱子排得整整齊齊！', tags: ['排序演算法', 'Quick Sort', '音樂視覺'] },

  // ==================== 💯 破百最終章 (+20 → 總計 100 個實驗！) ====================
  { id: 'theremin-synth', level: 'elementary', file: 'theremin-synth.html', emoji: '🛸', title: '隔空特雷門琴', en: 'Theremin Synth', category: 'sound', categoryLabel: '🎵 聲音與音樂', grade: '全齡・觸控演奏', color: '#7c3aed', summary: '按住畫布左右改音高、上下改音量！不用琴鍵也能隔空演奏出科幻太空音樂！', tags: ['特雷門琴', '滑鼠演奏', '即時合成'] },
  { id: 'chladni-patterns', level: 'junior', file: 'chladni-patterns.html', emoji: '✨', title: '聲音駐波：克拉尼沙畫圖形', en: 'Chladni Sand Plates', category: 'sound', categoryLabel: '🎵 聲音與音樂', grade: '全齡・看見聲音', color: '#f59e0b', summary: '調整金屬板共振頻率，看 1600 顆細沙隨著聲音自動震動排列出對稱幾何花紋！', tags: ['克拉尼圖形', '駐波', '波節線'] },
  { id: 'mic-spectrum', level: 'elementary', file: 'mic-spectrum.html', emoji: '🎤', title: '麥克風即時 FFT 頻譜儀', en: 'Live Mic FFT Spectrum', category: 'sound', categoryLabel: '🎵 聲音與音樂', grade: '全齡・聲紋分析', color: '#ec4899', summary: '開啟麥克風對著唱歌或拍手看彩虹頻譜跳動，沒麥克風也能切換內建合成演示！', tags: ['麥克風', 'FFT頻譜', '聲紋'] },
  { id: 'echo-reverb', level: 'elementary', file: 'echo-reverb.html', emoji: '🏔️', title: '山谷回音與聲速測距', en: 'Echo & Sonar', category: 'sound', categoryLabel: '🎵 聲音與音樂', grade: '國小・聲學測距', color: '#0284c7', summary: '對山谷大喊一聲聽見真實延遲回音，學會像蝙蝠和潛水艇一樣用回音算距離！', tags: ['回音延遲', '聲速340', '聲納'] },
  { id: 'pipe-organ', level: 'junior', file: 'pipe-organ.html', emoji: '🎺', title: '空氣柱共振管風琴', en: 'Pipe Organ Resonance', category: 'sound', categoryLabel: '🎵 聲音與音樂', grade: '國高中・管樂聲學', color: '#d97706', summary: '調整管子長度並切換開管／閉管，看管內空氣柱駐波同時聽見低八度的共振變化！', tags: ['空氣柱', '開管閉管', '管樂器'] },
  { id: 'morse-code-sound', level: 'elementary', file: 'morse-code-sound.html', emoji: '📡', title: '摩斯密碼電報機', en: 'Morse Code Telegraph', category: 'sound', categoryLabel: '🎵 聲音與音樂', grade: '全齡・通訊密碼', color: '#2563eb', summary: '輸入任意英文訊息或點一鍵 SOS，即時用「嘀—答—」電報聲與閃光燈拍發出去！', tags: ['摩斯密碼', 'SOS', '電報通訊'] },

  { id: 'servo-pwm', level: 'junior', file: 'servo-pwm.html', emoji: '🦾', title: '伺服馬達角度控制 SG90', en: 'Servo Motor PWM', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '國中・創客機器人', color: '#2563eb', summary: '拖動 0°～180° 轉動機械手臂，即時顯示 500～2500 µs 伺服脈衝寬度與 Arduino 程式碼！', tags: ['伺服馬達', 'SG90', 'PWM脈寬'] },
  { id: 'ultrasonic-radar', level: 'junior', file: 'ultrasonic-radar.html', emoji: '🦇', title: '超音波雷達測距儀 HC-SR04', en: 'Ultrasonic Radar', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '國中・自走車創客', color: '#16a34a', summary: '拖動前方障礙物距離，看綠色雷達掃描畫面用微秒回波時間算出精準公分數！', tags: ['HC-SR04', '雷達掃描', '避障'] },
  { id: 'wheatstone-bridge', level: 'senior', file: 'wheatstone-bridge.html', emoji: '⚖️', title: '惠斯登電橋平衡偵測', en: 'Wheatstone Bridge', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '高中・精密量測', color: '#7c3aed', summary: '調整可變電阻讓中間檢流計歸零 (0.00V)，像電子磅秤一樣破解未知神祕電阻 Rx！', tags: ['惠斯登電橋', '精密量測', '電子秤'] },
  { id: 'fuse-breaker', level: 'elementary', file: 'fuse-breaker.html', emoji: '💥', title: '延長線過載與保險絲跳電', en: 'Overload & Fuse Safety', category: 'electronics', categoryLabel: '🔌 電路與電子', grade: '國小・用電安全', color: '#dc2626', summary: '同時插上吹風機、電鍋與微波爐到 15A 延長線，親眼看電流破表、過載保護跳電救命！', tags: ['延長線過載', '15A上限', '用電安全'] },

  { id: 'gyroscope-spin', level: 'junior', file: 'gyroscope-spin.html', emoji: '🎡', title: '陀螺儀進動與角動量', en: 'Gyroscope & Precession', category: 'physics', categoryLabel: '⚡ 物理', grade: '國高中・轉動力學', color: '#2563eb', summary: '滿速抽轉陀螺看它神奇直立抵抗重力，放手減速後觀察搖晃進動最後倒地！', tags: ['陀螺儀', '角動量', '進動'] },
  { id: 'resonance-bridge', level: 'senior', file: 'resonance-bridge.html', emoji: '🌉', title: '塔科馬共振吊橋實驗', en: 'Resonance Bridge', category: 'physics', categoryLabel: '⚡ 物理', grade: '國高中・機械共振', color: '#ef4444', summary: '調整陣風脈動頻率對準 2.5 Hz 自然頻率，親眼見證微風也能讓鋼鐵吊橋劇烈共振！', tags: ['機械共振', '自然頻率', '塔科馬橋'] },
  { id: 'centripetal-loop', level: 'senior', file: 'centripetal-loop.html', emoji: '🎢', title: '雲霄飛車大迴環向心力', en: 'Loop-the-Loop Coaster', category: 'physics', categoryLabel: '⚡ 物理', grade: '高中・圓周運動', color: '#f59e0b', summary: '調整出發坡道高度挑戰 360° 垂直大迴環，驗證 H ≥ 2.5R 才不會從頂端掉落！', tags: ['雲霄飛車', '向心力', '能量守恆'] },
  { id: 'magnet-levitation', level: 'elementary', file: 'magnet-levitation.html', emoji: '🚄', title: '磁浮列車懸浮實驗', en: 'Maglev Train', category: 'physics', categoryLabel: '⚡ 物理', grade: '國小・磁力科技', color: '#0284c7', summary: '開啟同極相斥讓列車懸浮離地消除輪軌摩擦，啟動直線馬達飆出 500 km/h！', tags: ['磁浮列車', '同極相斥', '零摩擦'] },
  { id: 'mirror-kaleidoscope', level: 'elementary', file: 'mirror-kaleidoscope.html', emoji: '🪞', title: '平面鏡萬花筒反射角', en: 'Mirror Kaleidoscope', category: 'physics', categoryLabel: '⚡ 物理', grade: '全齡・光學塗鴉', color: '#a855f7', summary: '在畫布上隨手畫彩虹線！改變兩面鏡子夾角，即時反射出 4～12 份魔幻萬花筒花紋！', tags: ['萬花筒', '平面鏡反射', '光學藝術'] },

  { id: 'fireworks-flame', level: 'junior', file: 'fireworks-flame.html', emoji: '🎆', title: '煙火焰色反應實驗室', en: 'Flame Test Fireworks', category: 'chemistry', categoryLabel: '🧪 化學', grade: '全齡・化學煙火', color: '#ec4899', summary: '把鈉(黃)、銅(藍綠)、鍶(紅)、鋇(綠)、鉀(紫)射向夜空引爆，綻放真實金屬焰色煙火秀！', tags: ['焰色反應', '跨年煙火', '電子躍遷'] },
  { id: 'carbon-footprint', level: 'junior', file: 'carbon-footprint.html', emoji: '🌍', title: '地球溫室效應與 CO₂ 平衡', en: 'Greenhouse Effect', category: 'earth', categoryLabel: '🚀 太空與地科', grade: '全齡・氣候永續', color: '#ea580c', summary: '調整大氣 CO₂ 濃度 (180～800 ppm)，觀察紅外線熱能被溫室氣體困住與冰川融化！', tags: ['溫室效應', 'CO2', '氣候變遷'] },
  { id: 'predator-prey', level: 'junior', file: 'predator-prey.html', emoji: '🦊', title: '草原生態系：狐狸與兔子', en: 'Predator-Prey Cycle', category: 'biology', categoryLabel: '🌱 生物', grade: '國中・生態平衡', color: '#16a34a', summary: '野放兔子或狐狸！觀察大草原上掠食者與獵物互相牽制的經典生態動態平衡波浪！', tags: ['生態平衡', '食物鏈', '族群消長'] },
  { id: 'game-of-life', level: 'junior', file: 'game-of-life.html', emoji: '👾', title: '康威生命遊戲細胞自動機', en: 'Conway Game of Life', category: 'ai', categoryLabel: '🤖 AI 與資訊', grade: '全齡・人工生命', color: '#0ea5e9', summary: '點擊格子畫細胞或放入飛行滑翔機！看 4 條超簡單規則如何湧現出如活物般的演化！', tags: ['生命遊戲', '細胞自動機', '湧現現象'] },
  { id: 'wave-simulator', level: 'senior', file: 'wave-simulator.html', emoji: '🌊', title: '大浪模擬器：頻譜波浪與色散關係', en: 'Ocean Wave Simulator', category: 'physics', categoryLabel: '⚡ 物理', grade: '國高中・波動與海洋', color: '#0369a1', summary: '平靜海面、颱風大浪、海灘拍岸三組預設 prompt！調風速、浪高、主波長與陡峭度，看幾十個頻譜分量疊加出尖浪頭與白泡沫，驗證長波跑得快的色散關係！', tags: ['波疊加', '色散關係', 'FFT海洋'] },
  { id: 'pid-drone', level: 'senior', file: 'pid-drone.html', emoji: '🚁', title: '無人機 PID 懸停調參挑戰', en: 'Drone PID Controller', category: 'tech', categoryLabel: '⚙️ 生活科技', grade: '高中・機器人控制', color: '#0d9488', summary: '調整 Kp、Ki、Kd 三顆控制旋鈕抵抗強風干擾，讓無人機絲滑精準懸停在綠色目標線！', tags: ['PID控制', '無人機', '機器人工程'] }
];

// Normalize multi-level classification, unified category labels, and safety/hardware metadata
(function () {
  const DANGER_SIM_IDS = new Set([
    'capacitor-boom', 'led-burnout', 'fuse-breaker', 'fireworks-flame', 'combustion-triangle', 'electrolysis-water'
  ]);
  const MIC_IDS = new Set(['mic-spectrum']);
  const UNIFIED_CAT_LABEL = {
    sound: '🎵 聲音與音樂',
    tech: '⚙️ 生活科技',
    electronics: '🔌 電路與電子',
    physics: '⚡ 物理',
    chemistry: '🧪 化學',
    earth: '🚀 太空與地科',
    biology: '🌱 生物',
    math: '📐 數學與藝術',
    ai: '🤖 AI 與資訊'
  };

  window.STEAM_CATALOG.forEach((it) => {
    if (UNIFIED_CAT_LABEL[it.category]) it.categoryLabel = UNIFIED_CAT_LABEL[it.category];
    const g = it.grade || '';
    const lvls = new Set();
    if (g.includes('全齡')) {
      lvls.add('elementary'); lvls.add('junior'); lvls.add('senior');
    } else {
      if (g.includes('國小')) lvls.add('elementary');
      if (g.includes('國中') || g.includes('國高中')) lvls.add('junior');
      if (g.includes('高中') || g.includes('高二') || g.includes('高三') || g.includes('國高中')) lvls.add('senior');
    }
    if (lvls.size === 0 && it.level) lvls.add(it.level);
    it.levels = [...lvls];
    it.needsMic = MIC_IDS.has(it.id);
    it.dangerSim = DANGER_SIM_IDS.has(it.id);
    it.hasAudio = it.category === 'sound';
  });
})();
