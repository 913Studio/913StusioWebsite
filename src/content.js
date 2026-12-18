// 網站內容資料。改完後執行 `node build.js` 重新產生 HTML。

// 頁首選單（順序即顯示順序；logo 會插在第 3 個之後）
exports.nav = [
    { label: 'Home', href: 'index.html' },
    { label: 'Arts', href: 'Arts.html' },
    { label: 'Animation', href: 'Animation.html' },
    { label: 'Novel', href: 'Novel.html' },
    { label: 'Teams', href: 'index.html#team' },
    { label: 'Contect Us', href: 'contact.html' },
];

// Animation 頁的影片
exports.videos = [
    { youtube: 'm-JQJbZJHAQ?si=0kmrpLm27m-9G87v', author: 'GoldWind', title: '像素的囚徒', text: '海量的Youtube教學、免費的工具軟體、無盡的精緻素材與神奇的強大AI，喔喔喔！我無敵了！' },
    { youtube: 'wooLNN1CsfY?si=xw6JbVHzo0jbaKmh', author: 'GoldWind', title: 'iPad廣告炎上事件', text: '公說公有理，婆說婆有理，真難下定論。' },
    { youtube: 'YxTg74RVHsg?si=GECi1_Q0gac8V0m-', author: 'GoldWind', title: '夢遊沙漠', text: '一名男子獨自橫越沙漠，等在他面前的是巨大的風暴…' },
    { youtube: 'I0Oj_57ej8s?si=L_A0hKCVlAIivgGw', author: 'GoldWind', title: 'PacMan改', text: 'PacMan從根本上就是一款恐怖遊戲。' },
];

// Arts 頁：篩選按鈕與各篩選下的三欄圖片（路徑相對於 image/）
exports.artFilters = [
    { key: 'all-pic', label: 'All' },
    { key: 'gold', label: 'Gold Wind' },
    { key: 'jack', label: 'Jacky' },
    { key: 'leo', label: 'LanXLeo' },
];
exports.gallery = {
    'all-pic': [
        ['JackAndLeo/jacky3d/back-1.webp', 'JackAndLeo/jacky3d/breakfast.webp', 'JackAndLeo/jacky3d/gun.webp', 'JackAndLeo/jacky3d/street_1.webp', 'JackAndLeo/jacky3d/untitled.webp', 'GoldWind/image/13-2.webp', 'GoldWind/image/24.webp', 'GoldWind/image/09.webp', 'GoldWind/image/02-3.webp', 'JackAndLeo/紅蘿波.webp', 'JackAndLeo/Maya-Hanyang01.webp', 'JackAndLeo/Maya-Hanyang02.webp', 'JackAndLeo/Maya-Hanyang03.webp', 'JackAndLeo/BeegSSR.webp', 'JackAndLeo/Blender-角色建模-國軍.webp', 'JackAndLeo/Maya-NambuDemo02.webp'],
        ['JackAndLeo/Faceless.webp', 'JackAndLeo/躁鬱.webp', 'JackAndLeo/NeverGonnaGiveYouUp.webp', 'GoldWind/image/14-2.webp', 'GoldWind/image/22.webp', 'GoldWind/image/03-2.webp', 'GoldWind/image/05-2.webp', 'JackAndLeo/jacky3d/2d/刺客.webp', 'JackAndLeo/jacky3d/2d/插圖.webp', 'JackAndLeo/jacky3d/2d/班奈狄克·康柏拜區的福爾摩斯.webp', 'JackAndLeo/jacky3d/2d/練習2.webp', 'JackAndLeo/jacky3d/2d/練習4-1.webp', 'JackAndLeo/Maya-NambuPart.jpg'],
        ['JackAndLeo/jacky3d/donuts&milk.webp', 'JackAndLeo/jacky3d/MP3.webp', 'JackAndLeo/jacky3d/tv.webp', 'JackAndLeo/jacky3d/render.webp', 'JackAndLeo/jacky3d/underground.webp', 'JackAndLeo/jacky3d/joystick_ps_2.webp', 'JackAndLeo/jacky3d/motorcycle.webp', 'GoldWind/image/10.webp', 'GoldWind/image/01-2.webp', 'GoldWind/image/gold-wind-cycle.webp', 'GoldWind/image/gold-wind-air-conditioner-cycle.webp', 'GoldWind/image/gold-wind-air-conditioner-cycle-logo.webp', 'GoldWind/image/untitled (1).webp', 'GoldWind/image/untitled (2).webp', 'GoldWind/image/untitled.webp', 'GoldWind/image/test.webp', 'GoldWind/image/color_pallet.webp', 'GoldWind/image/2024-08-06_025536.webp', 'JackAndLeo/Maya-NambuDemo01.webp'],
    ],
    'jack': [
        ['JackAndLeo/jacky3d/back-1.webp', 'JackAndLeo/jacky3d/breakfast.webp', 'JackAndLeo/jacky3d/gun.webp', 'JackAndLeo/jacky3d/street_1.webp', 'JackAndLeo/jacky3d/untitled.webp', 'JackAndLeo/jacky3d/2d/練習4-1.webp'],
        ['JackAndLeo/jacky3d/2d/刺客.webp', 'JackAndLeo/jacky3d/2d/插圖.webp', 'JackAndLeo/jacky3d/2d/班奈狄克·康柏拜區的福爾摩斯.webp', 'JackAndLeo/jacky3d/2d/練習2.webp'],
        ['JackAndLeo/jacky3d/donuts&milk.webp', 'JackAndLeo/jacky3d/MP3.webp', 'JackAndLeo/jacky3d/tv.webp', 'JackAndLeo/jacky3d/render.webp', 'JackAndLeo/jacky3d/underground.webp', 'JackAndLeo/jacky3d/joystick_ps_2.webp', 'JackAndLeo/jacky3d/motorcycle.webp'],
    ],
    'gold': [
        ['GoldWind/image/13-2.webp', 'GoldWind/image/24.webp', 'GoldWind/image/09.webp', 'GoldWind/image/gold-wind-cycle.webp', 'GoldWind/image/gold-wind-air-conditioner-cycle.webp', 'GoldWind/image/gold-wind-air-conditioner-cycle-logo.webp'],
        ['GoldWind/image/14-2.webp', 'GoldWind/image/22.webp', 'GoldWind/image/03-2.webp', 'GoldWind/image/02-3.webp', 'GoldWind/image/test.webp', 'GoldWind/image/color_pallet.webp', 'GoldWind/image/2024-08-06_025536.webp'],
        ['GoldWind/image/10.webp', 'GoldWind/image/01-2.webp', 'GoldWind/image/05-2.webp', 'GoldWind/image/untitled (1).webp', 'GoldWind/image/untitled (2).webp', 'GoldWind/image/untitled.webp'],
    ],
    'leo': [
        ['JackAndLeo/紅蘿波.webp', 'JackAndLeo/Maya-Hanyang01.webp', 'JackAndLeo/Maya-Hanyang02.webp', 'JackAndLeo/BeegSSR.webp'],
        ['JackAndLeo/Faceless.webp', 'JackAndLeo/躁鬱.webp', 'JackAndLeo/Maya-NambuDemo01.webp'],
        ['JackAndLeo/Maya-Hanyang03.webp', 'JackAndLeo/Blender-角色建模-國軍.webp', 'JackAndLeo/NeverGonnaGiveYouUp.webp', 'JackAndLeo/Maya-NambuDemo02.webp', 'JackAndLeo/Maya-NambuPart.jpg'],
    ],
};

// 小說：每個系列一組，章節內文放在 src/novels/<id>.txt
//   內文格式：一行一段（只有「　」全形空白的行＝空一段）；
//   行首寫 [text-shape] 之類可替該段加上 CSS class。
//   excerpt 是 Novel 列表頁顯示的摘要。
exports.novelSeries = [
    {
        key: 'mental_ill',
        name: '心之噩耗',
        subtitle: '原創小說',
        folder: '心之噩耗 全集',
        author: '金風Gold Wind',
        chapters: [
            { id: 'mental_ill01', short: '01 藍眼怪物', title: '心之噩耗 01 藍眼怪物', excerpt: '秦鴞在教室中醒來。 沉寂籠罩著空蕩蕩的教室，冰冷的陽光斜照一排排的桌子，她不禁緊張起來，怎麼沒有人叫她起來去上外堂課？當她拿著鉛筆盒和音樂課本，準備離開教室時，她意識到學校很不對勁：沒有老師上課的聲音；沒有學生死氣沉沉的朗讀聲。一片葉子被風吹到走廊上，可以清楚聽到它在地…' },
            { id: 'mental_ill02', short: '02 無理的要求', title: '心之噩耗 02 無理的要求', excerpt: '四周一片黑暗，不知道過了多久，男生的四肢逐漸恢復知覺，感覺到自己正坐著，頭壓在雙臂上，並且有物體正支撐著他的手臂；他的嘴巴可以自由開闔，沒有毛巾塞在嘴裡；吵雜的聲音逐漸變大，聽起來就像是學生們下課打鬧、嬉戲的聲音。就在男生嘗試理解狀況，一顆球狠狠地砸在他頭上——為什麼他…' },
            { id: 'mental_ill03', short: '03 服從', title: '心之噩耗 03 服從', excerpt: '一股灼熱的感受從胸口爬升到咽喉，接著某種異物直衝喉嚨，從秦鴞的口中傾瀉而出，那夾帶顆粒物的濃稠液體穿過水溝的空隙，在下水道中激起水花。好難受……秦鴞緊緊壓住腹部，身體不由自主地用力抖了一下。我在哪？秦鴞吃力地抬起頭，環顧四周：這裡是熟悉的街景，是從捷運站回家經常走的巷子…' },
            { id: 'mental_ill04', short: '04 放棄', title: '心之噩耗 04 放棄', excerpt: '「嗯嗯！」一聲意義不明的呼喊將秦鴞的意識挽救回來，秦鴞意識到自己正被拖出掃具間，而怪物則是在裡頭痛苦哀號，不停地冒出藍色煙霧。秦鴞趕緊從地上爬起，與男生一同飛奔離去。受到兩次傷害的怪物，移動速度明顯變慢了許多，不過它依舊死命地追逐兩人。 即使兩人沒有言語交流，但是他們…' },
            { id: 'mental_ill05', short: '05 最終的抉擇', title: '心之噩耗 05 最終的抉擇', excerpt: '當秦鴞回過神來，她發現自己正站在街道上，手中抱著與金語涵一起買的電子琴，更令她驚訝的是，眼前站著一位擦拭眼淚的國中女生，那正是曾與她一起玩音樂的學姊：金語涵。 秦鴞震驚得說不出話來，為甚麼她還活著？為什麼她會回到這裡，回到學姊宣佈再也不玩音樂的那一天？ 秦鴞一時間反應不…' },
            { id: 'mental_ill06', short: '06 和解', title: '心之噩耗 終 和解', excerpt: '秦鴞的雙眼終於適應白光，她發現自己正盯著天花板上的日光燈。她想起身察看環境卻感受到一震暈眩感，旁邊似乎有人嚇了一跳，趕緊阻止她的行為。秦鴞瞇起眼睛察看究竟是誰，母親不可能會嚇到，所以是同學嗎？秦鴞眼中模糊的形體終於變得清晰，眼前出現的是再也熟悉不過的身影：金語涵。「語…' },
        ],
    },
    {
        key: 'genshin',
        name: '穿越到提瓦特系列',
        subtitle: '原神二創小說',
        folder: '穿越到提瓦特',
        author: '金風Gold Wind',
        chapters: [
            { id: 'genshin01', short: '序章', title: '3.0版本前穿越到提瓦特 序章 安逸的一天', excerpt: '那是一個炎熱的下午，在某個社區的公寓裡，掛在陽台上的冷氣室外機嗡嗡作響，將涼爽的空氣輸送到密閉的房間，那裡有一台處於開機狀態的電腦，與一位以慵懶姿勢躺在電競椅上的人。雜亂的頭髮，濃厚的黑眼圈，沒有保養而變得坑坑巴巴的臉，瘦弱的雙臂搭配微胖的身軀，雙腿毫無顧忌的左右張...' },
            { id: 'genshin02', short: '第一章', title: '3.0版本前穿越到提瓦特 第一章 那片熟悉又陌生的海灘', excerpt: '陽光柔和的照射大地，海浪規律的拍打沙灘，微風輕柔的吹拂臉頰，男人在如此舒適的環境下幽幽轉醒。刺眼的陽光使的他不得不瞇眼，他轉頭避開直射雙眼的陽光。這時他看見一隻色彩斑斕的麻雀，那胖嘟嘟的小東西用警誡的目光打良著不速之客。男人的腦袋昏昏沉沉，再加上環境如此舒適，他打了個呵...' },
            { id: 'genshin03', short: '第二章', title: '3.0版本前穿越到提瓦特 第二章 這是什麼鬼夢', excerpt: '「班尼特，Switch！「收到！」 班尼特從男人身邊衝出去，朝著巨大的半人馬用力一劈，讓牠痛得大吼，用手上的雙手劍反擊。不過班尼特及時躲過，並往牠身上再補一刀。 事情發生得非常突然，因此這裡有必要好好解釋一下。 男人與班尼特在前往蒙德的路上，突然有一隻半人馬拿著雙手大劍直接...' },
        ],
    },
];
