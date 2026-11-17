(function (global) {
  const QUESTIONS = [
    {
      id: 1,
      aisle: "AISLE 01 · 入口冷风区",
      scene: "凌晨 01:40 · 玻璃自动门向两侧滑开",
      text: "推门走进深夜便利店，冷气混着关东煮的热气扑面而来，你的第一反应是？",
      options: [
        { key: "A", text: "先站定两秒，深吸一口“人间烟火气”，瞬间觉得被接住了", scores: { attachment: 2, intuition: 2, defense: 0, impulse: 1 }, archetype: "collector" },
        { key: "B", text: "习惯性先扫一眼店员和角落监控，确认此刻店里安不安静", scores: { attachment: 0, intuition: 1, defense: 3, impulse: 0 }, archetype: "observer" },
        { key: "C", text: "直奔最亮的那排饮料冷柜，先挑一瓶握在手里才有安全感", scores: { attachment: 1, intuition: 0, defense: 1, impulse: 3 }, archetype: "drifter" },
        { key: "D", text: "先不急着拿篮子，打算像巡视领地一样从第一排慢慢逛到最后", scores: { attachment: 1, intuition: 3, defense: 1, impulse: 1 }, archetype: "alchemist" }
      ]
    },
    {
      id: 2,
      aisle: "AISLE 02 · 透明饮料冷柜",
      scene: "冷柜玻璃上挂着细密的水珠",
      text: "面对整面发光的饮料墙，哪一排最先勾住你的视线？",
      options: [
        { key: "A", text: "最上层平时没人注意的冷门进口气泡水，瓶身像藏着某种暗号", scores: { attachment: 0, intuition: 3, defense: 1, impulse: 1 }, archetype: "alchemist" },
        { key: "B", text: "中间那排从小喝到大的经典盒装牛奶或乌龙茶，永远不会出错", scores: { attachment: 3, intuition: 0, defense: 2, impulse: 0 }, archetype: "scavenger" },
        { key: "C", text: "贴着“季节限定”粉色标签的新品果酒，就算踩雷也想试试", scores: { attachment: 1, intuition: 1, defense: 0, impulse: 3 }, archetype: "drifter" },
        { key: "D", text: "最底下一排安静的矿泉水，越透明无味越让人心安", scores: { attachment: 0, intuition: 1, defense: 3, impulse: 1 }, archetype: "watcher" }
      ]
    },
    {
      id: 3,
      aisle: "AISLE 03 · 临期5折折扣区",
      scene: "黄色“半价清仓”贴纸在灯光下格外醒目",
      text: "你在临期区看到一件你曾经很想买、但当时没舍得下手的东西，只剩最后2小时保质期，你会？",
      options: [
        { key: "A", text: "毫不犹豫放进篮子，哪怕现在吃不完，也想替当时的自己圆个场", scores: { attachment: 3, intuition: 1, defense: 0, impulse: 2 }, archetype: "collector" },
        { key: "B", text: "拿起来看了看日期又放回去，有些东西错过了最佳赏味期就算了", scores: { attachment: 0, intuition: 1, defense: 3, impulse: 0 }, archetype: "observer" },
        { key: "C", text: "仔细检查配料表和包装完好度，确定还值得才用半价带走", scores: { attachment: 1, intuition: 2, defense: 2, impulse: 0 }, archetype: "watcher" },
        { key: "D", text: "突然笑出声：原来我现在已经没那么想要它了，轻松转身离开", scores: { attachment: 0, intuition: 2, defense: 1, impulse: 3 }, archetype: "drifter" }
      ]
    },
    {
      id: 4,
      aisle: "AISLE 04 · 无名角落货架",
      scene: "货架最深处孤零零摆着一个牛皮纸无标盲盒",
      text: "看到这个牛皮纸无标盲盒，上面只贴了一张手写便利贴“仅售给有缘人”，你的脑海里会浮现什么念头？",
      options: [
        { key: "A", text: "说不定里面装的正是我最近一直在找的答案，心动想拆", scores: { attachment: 1, intuition: 3, defense: 0, impulse: 2 }, archetype: "alchemist" },
        { key: "B", text: "大概率是店员清库存的营销小把戏，欣赏一下创意就好", scores: { attachment: 0, intuition: 1, defense: 3, impulse: 0 }, archetype: "observer" },
        { key: "C", text: "好奇是谁写下了这张纸条，背后一定有一段没讲完的故事", scores: { attachment: 3, intuition: 2, defense: 0, impulse: 1 }, archetype: "collector" },
        { key: "D", text: "摇一摇听声音猜里面是什么，猜完满足地放回原位", scores: { attachment: 1, intuition: 2, defense: 1, impulse: 2 }, archetype: "drifter" }
      ]
    },
    {
      id: 5,
      aisle: "AISLE 05 · 关东煮热汤区",
      scene: "热汤锅正咕嘟咕嘟冒着白烟",
      text: "关东煮锅里只剩最后两块吸饱了汤汁的白萝卜，旁边一位陌生人也同时伸出了夹子，你会？",
      options: [
        { key: "A", text: "礼貌笑笑，主动往后退半步：“你先夹吧，我看看别的”", scores: { attachment: 1, intuition: 0, defense: 3, impulse: 0 }, archetype: "watcher" },
        { key: "B", text: "正好每人一块，顺口说一句“最后两块刚好一人一个”", scores: { attachment: 1, intuition: 2, defense: 0, impulse: 3 }, archetype: "drifter" },
        { key: "C", text: "其实很想吃但还是让了，心里默默给自己的克制扣一分", scores: { attachment: 3, intuition: 1, defense: 2, impulse: 0 }, archetype: "scavenger" },
        { key: "D", text: "飞快瞄准旁边被忽略的魔芋丝或鱼豆腐，说不定那才是隐藏美味", scores: { attachment: 0, intuition: 3, defense: 1, impulse: 2 }, archetype: "alchemist" }
      ]
    },
    {
      id: 6,
      aisle: "AISLE 06 · 深夜背景音",
      scene: "天花板音响传来熟悉的旋律",
      text: "店里突然开始播放一首你几年前单曲循环过无数遍的老歌，此时你会？",
      options: [
        { key: "A", text: "脚步瞬间慢下来，像被拉回某个夏夜或冬天的站台", scores: { attachment: 3, intuition: 1, defense: 0, impulse: 1 }, archetype: "collector" },
        { key: "B", text: "心里微微震了一下，但表面假装专心看手里的薯片成分表", scores: { attachment: 2, intuition: 1, defense: 3, impulse: 0 }, archetype: "scavenger" },
        { key: "C", text: "跟着旋律在心里哼两句，觉得连夜班都变得像电影片段", scores: { attachment: 1, intuition: 3, defense: 0, impulse: 2 }, archetype: "alchemist" },
        { key: "D", text: "感叹一句“这店长歌单真不错”，然后继续挑夜宵", scores: { attachment: 0, intuition: 1, defense: 1, impulse: 3 }, archetype: "watcher" }
      ]
    },
    {
      id: 7,
      aisle: "AISLE 07 · 鲜食保温柜",
      scene: "暖光灯照着刚出炉的蛋挞和炸鸡",
      text: "经过鲜食保温柜时，店员顺口问了一句：“刚烤好的葡式蛋挞，最后一个，要不要带走？”你会？",
      options: [
        { key: "A", text: "“要！”深夜里被人温柔投喂的邀请，根本没法拒绝", scores: { attachment: 1, intuition: 1, defense: 0, impulse: 3 }, archetype: "drifter" },
        { key: "B", text: "先礼貌说“不用啦谢谢”，走出两步又有点后悔刚才太客气", scores: { attachment: 3, intuition: 0, defense: 2, impulse: 0 }, archetype: "scavenger" },
        { key: "C", text: "笑着问店员：“那你觉得配热美式还是配冰牛奶更好吃？”", scores: { attachment: 1, intuition: 3, defense: 0, impulse: 2 }, archetype: "collector" },
        { key: "D", text: "摇摇头说自己已经选好别的了，不被计划外的热情打乱节奏", scores: { attachment: 0, intuition: 1, defense: 3, impulse: 0 }, archetype: "observer" }
      ]
    },
    {
      id: 8,
      aisle: "AISLE 08 · 靠窗杂志架",
      scene: "窗外偶尔有夜班公交车驶过",
      text: "站在靠窗杂志架旁，如果只能翻开其中一本书度过这十分钟，你会拿哪本？",
      options: [
        { key: "A", text: "《城市失物招领处》——记录陌生人遗落物品背后的记忆", scores: { attachment: 3, intuition: 2, defense: 0, impulse: 0 }, archetype: "collector" },
        { key: "B", text: "《凌晨三点的独立书店与怪味甜品》——专门挖掘冷门奇遇", scores: { attachment: 0, intuition: 3, defense: 0, impulse: 2 }, archetype: "alchemist" },
        { key: "C", text: "《极简独居生活指南》——教人如何干净利落地整理房间与心事", scores: { attachment: 0, intuition: 1, defense: 3, impulse: 1 }, archetype: "watcher" },
        { key: "D", text: "一本画风奇特的无字漫画，不用动脑就能看得很开心", scores: { attachment: 1, intuition: 2, defense: 1, impulse: 3 }, archetype: "drifter" }
      ]
    },
    {
      id: 9,
      aisle: "AISLE 09 · 暴雨突发门廊",
      scene: "玻璃窗外突然落下密集的雨点",
      text: "外面下起急雨而你没带伞，伞架上只剩最后一把价格翻倍的透明长柄伞，你会？",
      options: [
        { key: "A", text: "果断买下，淋雨狼狈和花钱买体面之间，我选后者", scores: { attachment: 0, intuition: 1, defense: 2, impulse: 2 }, archetype: "observer" },
        { key: "B", text: "干脆坐在靠窗高脚凳上再待二十分钟，等雨小一点顺便发发呆", scores: { attachment: 1, intuition: 2, defense: 0, impulse: 3 }, archetype: "watcher" },
        { key: "C", text: "先咬咬牙买下，心里暗暗记住下次出门一定要看天气预报", scores: { attachment: 2, intuition: 0, defense: 2, impulse: 0 }, archetype: "scavenger" },
        { key: "D", text: "觉得“在深夜便利店躲雨”本身就很浪漫，甚至希望雨多下五分钟", scores: { attachment: 2, intuition: 3, defense: 0, impulse: 2 }, archetype: "collector" }
      ]
    },
    {
      id: 10,
      aisle: "AISLE 10 · 零食补给货架",
      scene: "你决定顺手给“明天的自己”带一份小零食",
      text: "在零食区为明天的自己挑选补给时，你最看重什么标准？",
      options: [
        { key: "A", text: "独立小包装、热量低、放包里随时能拿出来续命的实用款", scores: { attachment: 0, intuition: 1, defense: 3, impulse: 0 }, archetype: "watcher" },
        { key: "B", text: "名字好听或者包装配色好看的糖果，明天看到心情会变亮", scores: { attachment: 1, intuition: 3, defense: 0, impulse: 2 }, archetype: "alchemist" },
        { key: "C", text: "以前和某个人一起吃过的同款零食，留着像一个温暖的锚点", scores: { attachment: 3, intuition: 1, defense: 0, impulse: 0 }, archetype: "scavenger" },
        { key: "D", text: "随便抓一包顺眼的，明天的烦恼和快乐都交给明天的自己决定", scores: { attachment: 0, intuition: 1, defense: 0, impulse: 3 }, archetype: "drifter" }
      ]
    },
    {
      id: 11,
      aisle: "AISLE 11 · 收银台前",
      scene: "你把篮子放到台面上，扫码器发出清脆的“嘀”声",
      text: "来到收银台结账，店员抬头看了你一眼，你最希望他对你说的第一句话是？",
      options: [
        { key: "A", text: "“辛苦啦，今天这几样刚好有隐藏满减，送你一颗薄荷糖。”", scores: { attachment: 1, intuition: 2, defense: 0, impulse: 2 }, archetype: "alchemist" },
        { key: "B", text: "什么都不用多问，只需要高效结账、递给我小票和袋子就好", scores: { attachment: 0, intuition: 0, defense: 3, impulse: 1 }, archetype: "observer" },
        { key: "C", text: "“外面风大，关东煮汤帮你多装了一点，趁热喝。”", scores: { attachment: 3, intuition: 1, defense: 0, impulse: 1 }, archetype: "scavenger" },
        { key: "D", text: "“你挑的这个冷门单品超好吃！我也经常半夜吃这个。”", scores: { attachment: 1, intuition: 3, defense: 0, impulse: 2 }, archetype: "collector" }
      ]
    },
    {
      id: 12,
      aisle: "AISLE 12 · 离店玻璃门",
      scene: "塑料袋在手里轻轻晃动，城市依然安静",
      text: "拎着东西走出便利店的那一刻，你觉得今晚这趟短途出走最大的收获是？",
      options: [
        { key: "A", text: "确认了自己依然是个很容易被微小细节打动的人", scores: { attachment: 3, intuition: 2, defense: 0, impulse: 1 }, archetype: "collector" },
        { key: "B", text: "把白天的嘈杂关在了门外，重新拿回了一点属于自己的秩序感", scores: { attachment: 0, intuition: 1, defense: 3, impulse: 0 }, archetype: "watcher" },
        { key: "C", text: "发现原来不按计划乱逛，也能撞见意想不到的好东西", scores: { attachment: 0, intuition: 3, defense: 0, impulse: 3 }, archetype: "drifter" },
        { key: "D", text: "虽然还是有些没想明白的事，但至少胃和心里都暖了一点", scores: { attachment: 2, intuition: 1, defense: 1, impulse: 1 }, archetype: "scavenger" }
      ]
    }
  ];

  const ARCHETYPES = {
    collector: {
      id: "collector",
      title: "深夜情绪集邮家",
      tagline: "你把每一段未说完的心事，都小心贴上了保鲜膜",
      expiring: {
        emoji: "🍙",
        name: "【半价】写着旧日期的芥末金枪鱼饭团",
        code: "EXP 仅剩 03:00",
        desc: "你货架上的“临期执念”，是那些明明已经过了最佳赏味期、却因为承载过某段回忆而一直舍不得丢掉的关系或遗憾。你总想再等一个“万一”，其实它只是提醒你曾经认真爱过、认真期待过。"
      },
      hidden: {
        emoji: "🍵",
        name: "【镇店】只卖给夜归人的焙茶牛乳",
        code: "SSR · 隐秘配方",
        desc: "你身上最被低估的“隐藏神仙单品”，是极高浓度的共情力与细节记忆力。别人眼里的日常碎片，到你手里都能酿成温柔的诗意——和你相处久了的人，很难不依赖你给的情绪安全感。"
      },
      note: "旧小票不用每张都夹在日记本里，留出一点货架空间，明天的新鲜面包才放得下。",
      lucky: "把通讯录里一个很久没联系但总想点开的名字，轻轻归档。"
    },
    alchemist: {
      id: "alchemist",
      title: "货架角落炼金师",
      tagline: "别人按销量买单，你专挑角落里发光的冷门宝藏",
      expiring: {
        emoji: "🥫",
        name: "【临期】未拆封的“等以后再说”灵感罐头",
        code: "EXP 倒计时 12H",
        desc: "你的“临期执念”，是脑海里囤了太多“等我准备好了再开始”的完美计划。因为太想把事情做到独特又惊艳，反而让不少绝妙念头在货架上慢慢积了灰。"
      },
      hidden: {
        emoji: "🍋",
        name: "【镇店】海盐青柠薄荷跳跳糖气泡水",
        code: "SSR · 灵感限定",
        desc: "你的“隐藏神仙单品”，是把枯燥生活点石成金的奇思妙想。无论身处多普通的环境，你总能找到别人看不见的有趣角度，这种轻盈的创造力是你最稀缺的超能力。"
      },
      note: "别等包装完美才拆封，有些点子现在咬一口，就已经足够清脆好喝了。",
      lucky: "今天做一件毫无实用价值、但让你自己觉得很好玩的小事。"
    },
    observer: {
      id: "observer",
      title: "冷柜玻璃观察员",
      tagline: "看似冷静克制，其实内心早把整家店扫描了三遍",
      expiring: {
        emoji: "☕️",
        name: "【临期】凉透了的“必须体面”无糖黑咖啡",
        code: "EXP 即将过期",
        desc: "你的“临期执念”，是习惯性把所有情绪先过滤一遍、非要等自己足够体面冷静才肯示人。你把防线守得很稳，但也常常在深夜独自消化本可以分担一半的疲惫。"
      },
      hidden: {
        emoji: "🎧",
        name: "【镇店】隔音降噪薄荷润喉糖",
        code: "SSR · 清醒特调",
        desc: "你的“隐藏神仙单品”，是关键时刻绝不掉链子的定力与边界感。当周围人都在情绪内耗或盲目跟风时，你能一眼看穿本质，替自己和身边人稳住局面。"
      },
      note: "偶尔在便利店门口踩进一格小水洼也没关系，没人会因为你皱眉而扣你的分。",
      lucky: "允许自己今天对一件小事说“我不想解释，我就想这样”。"
    },
    scavenger: {
      id: "scavenger",
      title: "温柔遗憾拾荒者",
      tagline: "总是先替别人留出位置，最后才悄悄照顾自己",
      expiring: {
        emoji: "🥟",
        name: "【临期】没能说出口的“其实我也想要”煎饺",
        code: "EXP 仅剩 01:30",
        desc: "你的“临期执念”，是那些当时为了照顾别人感受而咽回去的委屈和愿望。你总以为退一步海阔天空，却忘了那些没被满足的小期待，会在心里悄悄发酵。"
      },
      hidden: {
        emoji: "🧣",
        name: "【镇店】恒温37度红豆暖手杯",
        code: "SSR · 治愈常驻",
        desc: "你的“隐藏神仙单品”，是润物细无声的可靠与真诚。你不爱张扬，但只要是你承诺的事、你放在心上的人，永远都能得到最踏实的回应。"
      },
      note: "下一次关东煮锅里只剩最后一块萝卜时，如果真的想吃，请理直气壮地夹进自己碗里。",
      lucky: "买一样只讨好自己、不需要分享给任何人的小礼物。"
    },
    drifter: {
      id: "drifter",
      title: "微醺霓虹漫游者",
      tagline: "没有固定购物清单，今晚的风吹到哪排就逛到哪排",
      expiring: {
        emoji: "🍦",
        name: "【临期】快要融化的“三分钟热度”海盐冰淇淋",
        code: "EXP 正在融化",
        desc: "你的“临期执念”，是对新鲜感散去后的那一点小失落——明明昨天还很上头的人或事，今天突然就觉得索然无味，让你偶尔怀疑自己是不是太容易抽离。"
      },
      hidden: {
        emoji: "🎆",
        name: "【镇店】随时能开盖的柚子味快乐喷雾",
        code: "SSR · 幸运加成",
        desc: "你的“隐藏神仙单品”，是极强的自我修复力与当下感知力。你很少被沉重的过去绑架，总能在一场雨、一首歌或一顿夜宵里迅速满血复活。"
      },
      note: "三分钟热度不是缺点，你只是比别人更快尝到了生活不同货架上的甜头。",
      lucky: "不看导航，换一条平时没走过的小路回家。"
    },
    watcher: {
      id: "watcher",
      title: "凌晨两点守望者",
      tagline: "在喧嚣世界里给自己留了一张靠窗的高脚凳",
      expiring: {
        emoji: "📓",
        name: "【临期】写满待办事项的“自我苛责”便签纸",
        code: "EXP 超时预警",
        desc: "你的“临期执念”，是总觉得自己还可以更自律、更高效，哪怕已经到了凌晨两点，心里还在盘点今天哪件事没有做到满分。"
      },
      hidden: {
        emoji: "🕯️",
        name: "【镇店】木质雪松味深夜白噪音香薰",
        code: "SSR · 秩序之光",
        desc: "你的“隐藏神仙单品”，是在混乱时代里极其珍贵的内在秩序与长期主义。你清楚自己要什么，不慌不忙地攒着劲，时间最后一定会站在你这边。"
      },
      note: "便利店24小时营业是为了给人歇脚，不是让你24小时连轴转。",
      lucky: "今晚提前半小时放下手机，听着窗外声音安心发呆。"
    }
  };

  const DIMENSION_LABELS = [
    { key: "attachment", name: "执念留恋度", desc: "念旧与未竟感" },
    { key: "intuition", name: "宝藏直觉力", desc: "冷门嗅觉与灵感" },
    { key: "defense", name: "温柔边界感", desc: "克制与自我保护" },
    { key: "impulse", name: "深夜松弛感", desc: "即兴与自洽程度" }
  ];

  global.SOUL_MART_DATA = {
    QUESTIONS,
    ARCHETYPES,
    DIMENSION_LABELS
  };
})(window);
