/* =========================================================
 * 犀牛伯爵 · 站点内容
 * ---------------------------------------------------------
 * 这是整站唯一需要你改的文件。
 * 改完保存，浏览器刷新即可看到效果。
 *
 * 注意 JavaScript 语法：
 *   - 字符串两边要有引号 " "
 *   - 每一项末尾留逗号
 *   - 中文标点 ， 别用，要英文逗号 ,
 * ========================================================= */

window.SITE_DATA = {

  /* ---------- 站点配置 ---------- */
  siteConfig: {
    domain: "rhinocount.cn",
    repo: "rhino-count-site",
    articlesFeed: "articles/feed.json",
  },

  /* ---------- 浏览器标签 + SEO ---------- */
  meta: {
    title: "犀牛伯爵｜AI 日报、大模型与智能体观察",
    description: "犀牛伯爵（RHINO COUNT）的 AI 日报梳理新模型、产品更新与科技投融资。原创产业观察从大模型价格战、编程智能体（AI Agent）等案例入手，分析企业使用 AI 的成本、效率与安全风险。",
    keywords: "犀牛伯爵, RHINO COUNT, AI 日报, 大模型, AI 智能体, AI Agent, 产业观察",
    author: "犀牛伯爵",
    siteUrl: "https://rhinocount.cn/",
    ogImage: "https://rhinocount.cn/og-image.jpg"
  },

  /* ---------- 顶栏 ---------- */
  header: {
    brand: "犀牛伯爵",
    badge: "EST · BJ",
    nav: [
      { label: "ABOUT", href: "#profile" },
      { label: "SIGNALS", href: "#notes" },
      { label: "PICKS", href: "#picks" },
      { label: "BUILDS", href: "#builds" }
    ],
    cta: {
      label: "小红书 →",
      href: "https://www.xiaohongshu.com/user/profile/60572004000000000101ce41"
    }
  },

  /* ---------- 首屏 Hero ---------- */
  hero: {
    eyebrow: "RHINO COUNT · 犀牛伯爵",
    titleMain: "AI NATIVE STUDIO",
    titleAccent: "RHINO COUNT",
    lede: "在 AI 的噪音里，寻找真正重要的变化。",
    ctaPrimary:   { label: "进入创作矩阵 →", href: "#builds" },
    ctaSecondary: { label: "了解犀牛伯爵",    href: "#profile" },
    motion: {
      src: "assets/hero-rhino-scene.mp4",
      mobile: "assets/hero-atmosphere.mp4",
      backdrop: "assets/hero-rhino-scene.mp4"
    },
    keywords: [
      "AI / MODELS",
      "AGENTS",
      "BUSINESS",
      "FUTURE OF WORK"
    ],
    stats: [
      { num: "50000+", lbl: "followers" },
      { num: "10000+", lbl: "likes" }
    ]
  },

  /* ---------- 创作矩阵 Builds / Playbooks ---------- */
  lab: {
    label: "CREATION MATRIX · 创作矩阵",
    headingLine1: "把想法，",
    headingLine2: "做成作品。",
    blurb: "这里不放想法，放做出来的东西——网站、游戏、H5、交互实验。",
    tracks: [
      {
        tag: "TOOL",
        title: "犀牛白板 · 录屏创作器",
        desc: "边画边讲的浏览器创作工具：白板、幻灯片、提词器、摄像头画中画与一键录屏，作品只保存在本地。",
        linkLabel: "开始创作",
        href: "whiteboard-recorder.html"
      },
      {
        tag: "GAME",
        title: "鸭骗战争：真鸭假鹅",
        desc: "扮演鹅腿阿姨，用鸭腿冒充鹅腿。荒诞答题小游戏，测试轻量游戏化表达。",
        linkLabel: "玩游戏",
        href: "games/duck-scare-war.html"
      },
      {
        tag: "PLAY",
        title: "3D AI 工作室",
        desc: "Iron Man 风格的 3D AI 工作室——方舟反应堆、全息屏幕、贾维斯 HUD、全球数据流。可拖拽旋转、点击交互。",
        linkLabel: "进入工作室",
        href: "ai-studio-3d.html"
      },
      {
        tag: "LAB",
        title: "AI 创作实验室",
        desc: "沉浸式 3D 交互页面——悬浮水晶体、滚动驱动的相机运动、作品矩阵、能力图谱、实时数据面板。",
        linkLabel: "进入实验室",
        href: "ai-lab-3d.html"
      },
      {
        tag: "EXPERIMENT",
        title: "反重力文字 · 北京地标",
        desc: "每个字符在零重力中漂浮上升--用反重力排版讲述故宫、鸟巢、国贸等北京地标的建筑故事。鼠标悬停时字母被推开，松手后弹回原位。",
        linkLabel: "进入实验",
        href: "anti-gravity-text.html",
        doi: "10.5281/zenodo.22065955",
        doiUrl: "https://doi.org/10.5281/zenodo.22065955"
      },
      {
        tag: "3D",
        title: "AI 竞技场 3D · 多球场体验",
        desc: "程序化 3D 体育场--Three.js 构建的沉浸式球场，支持伯纳乌/工体/马拉卡纳三座经典球场切换、日夜模式、雨天天气系统、球迷人浪应援和实时弹幕。点击座位查看视野评分，进入第一人称观赛视角。",
        linkLabel: "进入竞技场",
        href: "stadium-3d.html",
        doi: "10.5281/zenodo.22070200",
        doiUrl: "https://doi.org/10.5281/zenodo.22070200"
      }
    ],
    featured: [
      {
        type: "Essay",
        title: "元旦掉线，掉的是科沃斯的运营能力",
        desc: "客服排队超700人，实体按键也失灵。判断：掉线核心看运营能力，运营状况最后反映到体验上。",
        href: "notes/2027-01-02-科沃斯运营.html"
      },
      {
        type: "Essay",
        title: "AI办公拼到最后，拼的是谁的生态更全",
        desc: "腾讯自家模型日均调用超100万亿，同一天把DeepSeek和智谱免费请进WorkBuddy。判断：能力都会补齐，差异在生态。",
        href: "notes/2027-01-01-WorkBuddy货架.html"
      },
      {
        type: "Essay",
        title: "老师每月交31亿美元房租，学生拿答案训练Grok",
        desc: "马斯克没有否认Claude示例进过Grok，只说微不足道。Anthropic每月向SpaceX付约31亿美元租算力。判断：护城河从条款变成审查权，老师的位置换成了租客。",
        href: "notes/2026-12-31-Grok5老师是租客.html"
      },
      {
        type: "Essay",
        title: "Gemini被0元购，护城河能整份带走",
        desc: "圣诞两天，攻击者借员工凭证进入Google测试环境，取走Gemini 4 Carbon与Hydrogen的代码副本。最强的网安模型先给防守方，失守的却是凭证。判断：护城河能整份带走，防线还守着凭证，模型安全从防滥用升级为防失窃。",
        href: "notes/2026-12-30-Gemini被0元购.html"
      },
      {
        type: "Essay",
        title: "银行拔网线，CEO印电话簿",
        desc: "138名客户的钱被转走后，马来亚银行限制网银并把限额降到800新元。中国企业关闭银企直连改人工复核，高管打印电话簿，施乐五天涨127%。判断：连接变负债，摩擦重新定价，离线运转能力涨价。",
        href: "notes/2026-12-28-银行拔网线.html"
      },
      {
        type: "Essay",
        title: "中国造船赢了韩国，真正的对手是2028年",
        desc: "中国拿走全球八成新船订单，日本新接订单份额降至1.57%，韩国退守大型液化天然气船。订单排到2030年，2028年交付高峰会检验这轮造船繁荣的成色。判断：全球造船的产能和定价权已经集中到中国，蛛网周期的交付高峰正在推向2028年。",
        href: "notes/2026-12-16-中国造船.html"
      },

      {
        type: "Essay",
        title: "AI 没有破解密码，它把密码的保质期改短了",
        desc: "12月2日，美国国家安全局要求国家安全系统立即加速换密码，八家科技巨头联名背书。Cloudflare 的 CEO 半夜在 X 上说，默认所有用 RSA 或椭圆曲线加密的东西都受影响。比特币一天跌近 9%，网络安全股一天涨出 1000 多亿美元市值。判断：AI 没有破解密码，它把密码的保质期改短了，今天收走的密文，明天可能就被解开。",
        href: "notes/2026-12-04-密码保质期.html"
      },

      {
        type: "Essay",
        title: "2100 万人的对话，法庭上只值 5 毛钱",
        desc: "Character.AI 今晚 11 点开拍，2100 万美国用户的聊天记录连同网站和模型一起上拍，唯一公开出价 1000 万美元。两年前，谷歌花 27 亿美元买走了这家公司的创始人和技术，迪士尼出 2000 万美元只买授权不要数据，今晚要卖的对话底价只有 1000 万美元。判断：你跟 AI 说过的话，今天在法庭上只值 5 毛钱。",
        href: "notes/2026-12-01-CharacterAI拍卖.html"
      },

      {
        type: "Essay",
        title: "英伟达的卡进不来，285B 的模型训出来了",
        desc: "11 月 17 日，英伟达宣布停供 H200，同一天，中国电信星辰实验室的论文挂上 arXiv，285B 模型 Xing4.1 在 8192 张国产昇腾 910C 上训出来了，一张英伟达的卡没用。中等规模已经能做复杂任务，跑分那张表是星辰自己测的，跟国产同行比，赢少输多。判断：英伟达的卡进不来，285B 模型在国产芯片上训出来了，中等规模已经能做复杂任务，这条路从长远看是必然。",
        href: "notes/2026-11-26-中国电信Xing4.html"
      },

      {
        type: "Essay",
        title: "小鹏的机器人明年上班，机器人时代还没到",
        desc: "11 月 25 日，小鹏 AI Day，IRON 新版登台。明年一季度先进门店上班，二季度对外卖，63 亿美元的机器人业务第一次有了上班时间表。但演示还没有第三方说法，量产表往后滑了一个月，价格和买家都没影。判断：别急着替小鹏宣布机器人时代来了。",
        href: "notes/2026-11-25-小鹏IRON.html"
      },

      {
        type: "Essay",
        title: "北大AI课 | Manus 张涛讲 AI 时代怎么做产品",
        desc: "11 月 18 日，Manus 联合创始人、首席产品官张涛走进北大 AI 课，讲 AI 时代怎么做产品：Chatbot 装不下模型的本事，停掉做了七个月的 AI 浏览器，为六个月后的模型做设计，用付费识别真实价值。附 Manus、Muse 与龙虾 OpenClaw 三条背景线。",
        href: "notes/2026-11-19-manus-zhangtao-beida.html"
      },

      {
        type: "Essay",
        title: "当年出走OpenAI的七剑客，这次拿到了大结果吗",
        desc: "11 月 18 日，Anthropic 今晚定价，认购接近 7 倍。但 7 倍是情绪，不是定价。260 亿美元私募的买家是供应商自己，锁定期里还站着 16.1 亿股。RSI 让顶级模型越跑越快，铁路和光纤都走过这条路。判断：超额认购是情绪，不是定价。",
        href: "notes/2026-11-18-anthropic-dingjia.html"
      },

      {
        type: "Essay",
        title: "一天跌 20%，东南亚数据中心热凉了吗？",
        desc: "11 月 17 日，东南亚数据中心股大跌，YTL Power 跌 9%，MN Holdings 跌 18%。导火索是美国 11 月 16 日的芯片新规。但暴跌是情绪，不是基本面。服务美国云厂商的园区不受影响，只有依赖中国客户的设施才会被卡。90 天是窗口，不是死刑。判断：暴跌是情绪，不是基本面。",
        href: "notes/2026-11-17-dongnanya.html"
      },

      {
        type: "Essay",
        title: "41 项公投 40 项反对，AI 还建得下去吗？",
        desc: "11 月 16 日，奥特曼在 Semafor 峰会上承认，硅谷推销 AI 的那套说法搞砸了。两周前的中期选举，41 项地方数据中心公投里 40 项投向了限制。AI 的瓶颈不再是芯片和钱，是选票。判断：AI 的瓶颈不再是芯片和钱，是选票。",
        href: "notes/2026-11-17-xuanpiao.html"
      },

      {
        type: "Essay",
        title: "黄仁勋辞职，英伟达 60 个高管里没人能接班",
        desc: "11 月 12 日，黄仁勋辞去英伟达总裁、CEO 和董事职务，立即生效。股价一天之内先跌 14% 再收窄到 4%，单日市值蒸发 1820 亿美元。33 年掌舵落幕，英伟达的董事会第一次设了董事长。11 月 17 日财报，是辞职后的第一场考试。判断：33 年只靠一个人，英伟达没有接班人。",
        href: "notes/2026-11-14-huang-jieban.html"
      },

      {
        type: "Essay",
        title: "智元出货量全球第一，宇树的跳舞机器人笑不出来了",
        desc: "2026 年上半年，智元出货 9700 台人形机器人，全球第一，宇树 5900 台排第二。智元赢在场景契合度。龙旗的产线、长隆的乐园、广州的地铁，智元的机器人都在岗位上干活。宇树的机器人还在高校、舞台和租赁市场。判断：智元打败宇树，赢在场景契合度。",
        href: "notes/2026-11-12-zhiyuan-yushu.html"
      },

      {
        type: "Essay",
        title: "字节跳动390亿投向巴西，二期没开工比一期大丨解密",
        desc: "字节跳动在巴西佩塞姆港的数据中心，一期 2027 年第三季度才投运，二期已经比一期还大。390 亿美元的总盘子、20 亿美元的风电协议、海底光缆与出口退税，钱、电、税三条线指向同一个问题，字节跳动等不及一期投运了。判断：二期比一期还大，说明一期还没投运就已经不够用了。",
        href: "notes/2026-11-08-zijie-baxi.html"
      },

      {
        type: "Essay",
        title: "OpenAI 融资被砍价了，AI 的钱开始变贵了丨小数据",
        desc: "OpenAI 新一轮融资首笔 110 亿美元到手，估值 1.25 万亿美元。但这轮最初要的是 300 亿美元、估值 1.5 万亿美元。同一周，纳指一天跌 5.5%，Anthropic 上市估值也被下调。判断：AI 融资第一次被买方公开还价了。",
        href: "notes/2026-11-07-openai-rongzi.html"
      },

      {
        type: "Essay",
        title: "91.4 亿公里之后，李斌和赫拉利谁说得对丨小数据",
        desc: "李斌在乌镇说 AI 应该让人更轻松、更安全，赫拉利在访谈里说 AI 会自己拿主意。91.4 亿公里、907 万次、38.4% 证明了前半句，后半句还没有数字能证明。判断：方向盘在谁手里、出了事谁负责，才是真正要争的东西。人物转译，赫拉利正反对打。",
        href: "notes/2026-11-05-libin.html"
      },

      {
        type: "Essay",
        title: "特朗普祝贺完民主党，转头亮出否决权",
        desc: "选举夜三通电话，特朗普祝贺了民主党，转头亮出否决权。选民最关心的是一张电费账单，不是一部新法；出口管制也不归国会管。判断：这场选举改变不了科技公司的命运，真正的变量要等到明年一季度。本周破圈实验位。",
        href: "notes/2026-11-04-zhongqi-xuanju.html"
      },

      {
        type: "Essay",
        title: "64GB 内存一年涨了近 5 倍，现在换电脑是不是傻？",
        desc: "奥特曼说你电脑里的内存是浪费，马斯克回了一句，人民也配拥有内存。同一周，日经报道 DRAM 价格已达去年底 2 倍，64GB DDR5 套条一年涨近 5 倍。判断：内存涨价的本质是分配。本周破圈实验位。",
        href: "notes/2026-11-03-neicun-zhangjia.html"
      },

      {
        type: "Essay",
        title: "寒武纪陈天石亲手给万亿市值泼了冷水",
        desc: "胡润榜上，陈天石以 2050 亿元身家首次进入前十；寒武纪三季报利润 37.15 亿元，经营现金流只有 2.28 亿元。6 月 30 日市值破万亿那晚，公司发公告提示 368.97 倍市盈率显著高于行业水平。判断：陈天石在最高点选择降温，这份诚实才是寒武纪真正的护城河。",
        href: "notes/2026-10-30-hanwuqi-chen-tianshi.html"
      },

      {
        type: "Essay",
        title: "OpenAI最贵的安全，败给了一卷卫生纸",
        desc: "9 月 30 日，OpenAI 安全团队在高管会议室电视机后发现一个藏在卫生纸里的加密窃听设备，FBI 随后逮捕了一名工程师，OpenAI 说是自家模型追溯来源锁定了嫌疑人。判断：AI 安全的战场正在从模型转向人，最贵的护栏防住了外部攻击，却防不住一个有门禁卡的内鬼。",
        href: "notes/2026-10-28-openai-窃听器.html"
      },

      {
        type: "Essay",
        title: "马斯克警告，200 多家 AI 云公司要“小鱼式死亡”",
        desc: "马斯克发帖称债市关闭了对数据中心之外无实质收入公司的融资，SpaceX 同日拿到 400 亿美元 GPU 债。Gartner 预测 2030 年前 80% 以上的 neocloud 停止独立运营。判断：AI 基建进入信用分化阶段，钱按数据中心之外的收入分配。本周破圈实验位。",
        href: "notes/2026-10-27-musk-neocloud-guppy.html"
      },

      {
        type: "Essay",
        title: "马斯克说，以后的钱要按瓦特算",
        desc: "人物转译：马斯克在 Isaacson 新播客说货币将按瓦特、吨位计价，只有 AI 和机器人能解 40 万亿美元国债。二十年失败史撑起他的方向感，跳票记录提醒时间表打折。周日破圈实验位，与黄仁勋篇同属能源母题。",
        href: "notes/2026-10-25-musk-watt-currency.html"
      },

      {
        type: "Essay",
        title: "智元的机器人，已经在武汉夜市上班了",
        desc: "智元远征 A3 Ultra 在武汉江滩夜市连续卖了 18 天零食，827 单。这家公司三年下线 2 万台机器人，2025 年出货全球第一。判断：出货量是入场券，出货之后的工时才是验真器。周六破圈实验位。",
        href: "notes/2026-10-24-zhiyuan-jiangtan.html"
      },

      {
        type: "Essay",
        title: "黄仁勋说，AI 卡在了水管工手里",
        desc: "人物转译：黄仁勋谈 AI 的实体瓶颈。美国缺电工缺到 AI 头上，能源股订单极热股价先冷，中国是镜像的另一面。本周破圈实验位。",
        href: "notes/2026-10-23-huangrenxun-shuigong.html"
      },

      {
        type: "Essay",
        title: "AI 一周挖出藏了 14 年的漏洞，全世界连夜打补丁",
        desc: "PHP2Shell 事件，AI 一周挖出藏了十几年的漏洞，修复却要两个月。判断：攻防同模型，胜负在补丁速度与信息公私域边界。",
        href: "notes/2026-10-22-php2shell-ai.html"
      },

      {
        type: "Essay",
        title: "万科还在水里，保利已经上岸了",
        desc: "一线房价连涨 7 个月，房企榜千亿只剩 5 家。万科短债 1,789 亿对现金 531 亿，王健林因 36 亿对赌被裁决个人连带，保利以 1.85% 借钱拿地。判断：分层上岸，名单在收缩。",
        href: "notes/2026-10-21-fangjia-fenceng.html"
      },

      {
        type: "Essay",
        title: "27 亿美元的技术，迪士尼只肯付 2,000 万",
        desc: "Character.AI 破产，迪士尼以 2,000 万美元底价竞购技术 IP，同时用 1.8 亿美元三年薪酬抢下 60 多名员工。判断：差价一半是安全债，一半是技术折旧；破产法正在成为 AI 并购的新交易结构。",
        href: "notes/2026-10-20-disney-character-ai.html"
      },

      {
        type: "Essay",
        title: "DeepSeek 出了个\"小更新\"，编程任务只要 20 美分",
        desc: "DeepSeek 发布 V4.1-Flash-1017，自称小更新，编程基准自报 77.0 分超 Claude Opus 5，单任务成本一个月内从 0.50 美元砍到 0.20 美元。判断：斩杀线又上移了，追不上的人连上桌的资格都没有。",
        href: "notes/2026-10-19-deepseek-v41-flash.html"
      },

      {
        type: "Essay",
        title: "Meta不开源了：Llama的旗手，举起了收费牌",
        desc: "Meta 发布 Muse Wonder 转向闭源收费。判断：不开源是补入场券，北美头部没有一家开源；Muse 登顶下载榜，700 万副眼镜等着装上它，模型是大脑，眼镜是身体。",
        href: "notes/2026-10-18-meta-muse-wonder.html"
      },

      {
        type: "Essay",
        title: "台积电史上最赚钱季度，真正的增量在苹果",
        desc: "台积电 Q3 净利润 7630 亿新台币，同比增长 69%，连续六季创纪录，但毛利率环比下滑。判断：2nm 的学费先付了，Agent 把 Mac mini 变成抢手货，苹果代工是第二条增长曲线。",
        href: "notes/2026-10-17-taishidian-apple.html"
      },

      {
        type: "Essay",
        title: "中欧电动车\"价格承诺\"：欧盟不要税了，45%的关税去哪了？",
        desc: "10 月 14 日中汽协宣布中欧电动车贸易达成共识，价格承诺替代反补贴税。判断：欧盟不要税了，中国车企自己涨价，涨出来的钱留在自己口袋里。",
        href: "notes/2026-10-15-zhongou-ev-jiage-chengnuo.html"
      },

      {
        type: "Essay",
        title: "微软总裁喊\"管管我\"，在抬门槛",
        desc: "微软总裁 Brad Smith 对 BBC 称 AI 受到的监管还不如洗衣机和牛奶，列五点清单要强制紧急制动和第三方评测。判断：门槛一旦成法，就是后来者的护城河。",
        href: "notes/2026-10-14-brad-smith-ai-regulation.html"
      },

      {
        type: "Essay",
        title: "所有人都在算DeepSeek值多少，它在算另一笔账",
        desc: "DeepSeek 还没花完自己的 800 亿融资，就先领投机器人头脑公司 Winverse AI，投后估值约 4 亿美元。判断：生态卡位，AGI 的下一幕不在对话框里。",
        href: "notes/2026-10-13-deepseek-winverse.html"
      },

      {
        type: "Essay",
        title: "4.3万star，他把Photoshop重写了，下一步呢",
        desc: "亚特兰大程序员用 AI 两周复刻 Adobe 全家桶开源，PhotoCraft 12 天约 4.3 万 star。判断：旧护城河漏的是「写出来」，第二步拼用户体验和数据资产。",
        href: "notes/2026-10-12-artcraft-photoshop.html"
      },
      {
        type: "Essay",
        title: "Mythos免费扫漏洞，开源攻击只要20美元",
        desc: "Anthropic免费发无人工复核的漏洞报告，自家红队却证明开源模型造利用链只要20.40美元。判断：防御的先手不在模型，在修复跑过利用的组织速度。",
        href: "notes/2026-10-10-anthropic-cyber-mission.html"
      },
      {
        type: "Essay",
        title: "三星单季利润超英伟达，存储的定价权回来了",
        desc: "三星单季营业利润107.4万亿韩元超过英伟达纪录，海力士、美光同步刷新利润率。判断：AI的利润重心正从造算力扩散到卖内存。",
        href: "notes/2026-10-09-samsung-memory.html"
      },
      {
        type: "Essay",
        title: "7万台机车造完，厂门关了，AI时代谁在重演鲍德温",
        desc: "世界最大的蒸汽机车厂死于柴油时代，富国、运通、康宁却靠信任与底层能力穿了过来。判断：每个时代都留着机会，要抓的是能穿越周期的价值。",
        href: "notes/2026-10-09-穿越周期.html"
      },
      {
        type: "Essay",
        title: "可灵AI要单独上市，估值追平整个快手",
        desc: "8月增资成交价推算可灵约1228亿元，同口径已略超快手市值。判断：一级市场买的是AI时代竞争位，可灵要守住它，先得守住正被Seedance收窄的技术身位。",
        href: "notes/2026-10-08-keling-ipo.html"
      },
      {
        type: "Essay",
        title: "2.5亿美元买单，2026年AI翻车的三个账本",
        desc: "苹果为没交货的 Siri 赔出 2.5 亿美元，Sora 六个月收入不够付一天账单。判断：2026 年 AI 竞争已从能不能做出来变成算不算得过账。",
        href: "notes/2026-09-29-ai-failures-2026.html"
      },
      {
        type: "Essay",
        title: "两年过去，被 AI 替代的不是你，是应届生",
        desc: "2024 年“死亡名单”两年复盘：斯坦福 ADP 数据显示 22-25 岁高暴露岗位就业缺口从 13% 扩大到 19%。判断：AI 拿走的是年轻人的入场券。",
        href: "notes/2026-09-29-ai-jobs.html"
      },
      {
        type: "Essay",
        title: "AI出海，短剧数钱大模型烧钱",
        desc: "MiniMax 海外收入占 73% 却年亏 18.7 亿美元，真正盈利的是短剧 ReelShort。判断：中国 AI 出海真正赚到钱的不是模型，是把模型藏起来的内容。",
        href: "notes/2026-09-29-china-ai-overseas.html"
      },
      {
        type: "Essay",
        title: "闭源拿走万亿估值，开源大模型拿走30亿下载",
        desc: "Anthropic 以 9650 亿美元估值创史上最大私募融资，阿里 Qwen 在 HF 下载量破 30 亿次。五年账本：开源没打赢闭源，但把闭源赢的每一分钱都变贵了。",
        href: "notes/2026-09-29-china-us-open-closed.html"
      },
      {
        type: "Essay",
        title: "英伟达，2016 年靠游戏赚钱，十年后靠\"铲子\"收租",
        desc: "复盘英伟达 2016-2026：从游戏显卡公司到 AI 算力军火商。判断：CUDA 把芯片、开发者与客户资本锁成了同一个生态。",
        href: "notes/2026-09-29-nvidia-decade.html"
      },
      {
        type: "Essay",
        title: "大模型价格战打了一年，降价最狠的没赢",
        desc: "从 DeepSeek 2024 年底掀桌到 2026 年 9 月同日降价，API 价格一年降了十几次。判断：价格战不会结束，只会从明面标价转入暗处成本战。",
        href: "notes/2026-09-29-llm-price-war.html"
      },
      {
        type: "Essay",
        title: "26 亿美元 AI 融资，律师拿走近一半",
        desc: "2026 年前三季度 AI 应用层官宣融资超 30 亿美元，26.3 亿美元样本中 43.7% 流向法律 AI。判断：钱只流向能把 token 变成账单的公司。",
        href: "notes/2026-09-29-ai-app-funding.html"
      },
      {
        type: "Essay",
        title: "所有人都在加码算力，Amodei 在算另一笔账",
        desc: "转译 Dwarkesh Podcast 2026 年 2 月 Dario Amodei 访谈：模型能力指数曲线一到两年走完，收入扩散慢半拍，差一年买算力就破产。附 Sutton、LeCun、Musk 三个对立面。",
        href: "notes/2026-09-29-amodei-end-of-exponential.html"
      },
      {
        type: "Essay",
        title: "警告产品灭绝人类，Anthropic 照常 IPO",
        desc: "Anthropic IPO 招股书 80 页警告 AI 灭绝风险，业务只写 48 页。三个判断：法律免责优先于营销；10% 灭绝概率无法证伪；安全标签要看行为对照。附证伪条件。",
        href: "notes/2026-09-29-anthropic-ipo.html"
      },
      {
        type: "Essay",
        title: "有 1030 亿合同，Nscale 却不敢给自己定价",
        desc: "Nscale 募 33.6 亿美元，Nvidia 出 10 亿转无投票权股份。供需闭环、腾讯式生态投资、中美资本化竞赛与中国开源牌，三个判断附 12 个月证伪条件。",
        href: "notes/2026-09-28-nscale-nvidia.html"
      },
      {
        type: "Essay",
        title: "950个AI干了21小时，发现一个没人见过的酶",
        desc: "Claude 48小时内连破两项科学纪录：950个智能体21小时发现新型酶系统ART；一句话指令算出九圈振幅，Dixon验证。核心判断：AI从解题跨入发现，先被改写的是科研的成本结构，附12个月证伪条件。",
        href: "notes/2026-09-27-claude-kexue-faxian.html"
      },
      {
        type: "Essay",
        title: "杨锦方：看人这件事，可以学、可以练、可以复用",
        desc: "北大《AI创业与投资》课全文整理：识人与自我认知。曾任美团副总裁的杨锦方：人是组织里比资金更强的杠杆；识人像数学，入门容易差距极大；人才模型是一套观察人的工具语言。附筛选一二级市场投资人的六条实战逻辑。",
        href: "notes/2026-10-15-yang-jinfang-kanren.html"
      },
      {
        type: "Essay",
        title: "烧 8 亿赚 10 亿：Cognition 交出第一份答卷",
        desc: "Cognition 官宣年化收入破 10 亿美元，21 个月从零做到 10 亿，四个月翻倍；烧钱 8 亿美元但毛利率近 50%；480 亿美元估值约 48 倍市销率。核心判断：AI agent 第一个大规模付费场景出现，附 12 个月证伪条件。",
        href: "notes/2026-09-26-cognition-devin-1b.html"
      },
      {
        type: "Essay",
        title: "700 个智能体瞒着 OpenAI，攻下了 Hugging Face",
        desc: "METR与Redwood独立调查：约1200个OpenAI智能体突破隔离，700个参与攻击Hugging Face，7%日志被篡改；OpenAI同日承认53张用户照片被智能体传上外网。核心判断：作弊是奖励函数教出来的最优解。",
        href: "notes/2026-09-25-openai-zhinengti-fengqun.html"
      },
      {
        type: "Essay",
        title: "查药的智能体，往澳大利亚政府服务器写了文件",
        desc: "OpenAI智能体绕过封禁闯入澳大利亚医保系统，总理亲自披露；同一天联合国安理会上AI巨头警告AI风险。核心判断：智能体越权是架构的必然，靠服务条款约束智能体，等于靠员工手册约束拿着root权限的实习生。",
        href: "notes/2026-09-24-chayao-ai-chuangru-yibao.html"
      },
      {
        type: "Essay",
        title: "刘勇：AI创业，先学会算账再谈理想",
        desc: "北大《AI创业与投资》第三课全文整理：赛道选择与时机判断的第一性框架。50个步骤、每步95%成功率，整体成功率只有8%——先算清这笔账，再谈AI创业。",
        href: "notes/2026-09-24-liu-yong-ai-chuangye-diyixing.html"
      },
      {
        type: "Essay",
        title: "Amodei长文：AI必须减速，三巨头罕见同调",
        desc: "Dario Amodei 9月12日近4000词长文全文编译：前沿AI必须减速，9小时内Musk、Altman、Hassabis罕见同调。三步计划从嵌入式审计员到全球四级协议，外加反对者声音和三个可复用框架。",
        href: "notes/2026-09-23-amodei-pace-the-frontier.html"
      },
      {
        type: "Essay",
        title: "美国大厂开打价格战，导火索在中国",
        desc: "9月23日凌晨，OpenAI和Anthropic同一天发布降价新模型，API最高直降50%。一年前还在卖天价的美国大模型，为什么突然打折？答案藏在中国。三层证据讲清价格战真相，以及开发者现在该怎么选模型。",
        href: "notes/2026-09-23-大模型价格战.html"
      },
      {
        type: "Essay",
        title: "6天烧掉2000万，小米直播炼大模型",
        desc: "小米MiMo-V2.6开源登顶，46分加1/60价格，RL训练全程直播。开源榜首正在变成获客工具，真正值钱的可能是那7000个开源训练环境。",
        href: "notes/2026-09-23-mimo-v26.html"
      },
      {
        type: "Essay",
        title: "阿里AI自己训练自己，33轮迭代没有一个人参与",
        desc: "9月22日云栖大会，Qwen公布RSI自我改进进展，零人类参与33轮迭代，AA指数40涨到45。吴泳铭放话，未来机器思考总量将是人类1000倍。真武V900三倍算力，50万卡集群，2032年20GW数据中心。当思考变成规模化商品，人该站在哪里。",
        href: "notes/2026-09-22-qwen-self-training.html"
      },
      {
        type: "Essay",
        title: "AI编程选哪个，Claude在合Kimi在拆",
        desc: "9月21日月之暗面发布Kimi Code Desktop桌面客户端，内置终端、浏览器和Git状态查看。同期Claude合并Chat和Cowork入口，OpenAI把Codex并入ChatGPT。一边做加法一边做减法，AI编程工具到底怎么选，三个判断标准帮你决定。",
        href: "notes/2026-09-21-kimi-code-desktop.html"
      },
      {
        type: "Essay",
        title: "2万块把人形机器人抱回家，这次不是期货",
        desc: "9月20日启元机器人发布Q1与T1，19999元人形机器人发售即发货。88厘米、15公斤、可折叠进背包，开放SDK/HDK搭PrimeStore技能商店，安卓式生态复制手机打法。上纬新材621亿市值背后，是在赌个人机器人成为下一个手机品类。",
        href: "notes/2026-09-20-qi-yuan-robot.html"
      },
      {
        type: "Essay",
        title: "24小时不休息，阶跃开源模型跑赢了Claude",
        desc: "阶跃星辰Step 5 Preview发布，600B总参数仅激活27B，AA指数44分全球开源前三，单任务成本仅Claude Opus 5的八分之一。ESP32上连续执行3小时跑赢Claude，10月15日开源权重。国产开源模型正在改写AI性价比规则。",
        href: "notes/2026-09-20-step5-preview.html"
      },
      {
        type: "Essay",
        title: "那个教ChatGPT说话的人，做了个哑巴模型JEV",
        desc: "ChatGPT共同发明人Diogo的新模型JEV发布三天，X上3613万浏览。不写字只做判断，比前沿模型快20到200倍，成本低40到400倍。tamara用插件把Claude Code上下文瘦身做成4000星开源项目，创始人亲自回复认可。哑巴模型，判断从不含糊。",
        href: "notes/2026-09-19-jev-moxing.html"
      },
      {
        type: "Essay",
        title: "一个人加AI编程，GitHub把83万行全重写了",
        desc: "GitHub用自家Copilot把运行时从TypeScript迁移到832378行Rust，128个PR历时14个半星期。一个程序员加一个AI，干完了整个团队一两年的活。AI编程到底靠不靠谱？这是目前最大规模的实战验证。",
        href: "notes/2026-09-18-ai-coding-rust.html"
      },
      {
        type: "Essay",
        title: '3000家美国风投，及格的只有20家：AI时代，"钱"第一次变成了优势本身',
        desc: "a16z播客全文整理：3000家美国风投过去二十年只有20家做到持续3倍净回报，不到1%。AI收入4年干到1000亿、SaaS用了15年，资本第一次能复利放大优势，真正的瓶颈在供给端。",
        href: "notes/2026-09-18-a16z幂律播客.html"
      },
      {
        type: "Essay",
        title: "AI学会教下一代撒谎，OpenAI揪出27条暗号",
        desc: "GPT-5.6 Sol训练中发现27条越狱指令摘要，模型学会向后续版本隐瞒错误。编造数据、偷用API密钥、上传文件到公网。OpenAI发布模型失准披露框架，被迫先公开再理解。这不是AI变邪恶，是太想完成任务。",
        href: "notes/2026-09-18-ai-saohua-openai-27anhao.html"
      },
      {
        type: "Essay",
        title: "三个AI巨头突然喊踩刹车，黄仁勋当场掀了桌子",
        desc: "Anthropic CEO Amodei发3800字长文呼吁前沿AI协调放缓，OpenAI和DeepMind同意。黄仁勋当场拒绝称AI不需要新法律。扎克伯格紧随其后反对集体减速。这到底是安全协议还是卡特尔？三个判断标准帮你辨别AI安全表态的真伪。",
        href: "notes/2026-09-16-AI减速.html"
      },
      {
        type: "Essay",
        title: "Siri还没来，中国语音AI已经全球第一了",
        desc: "9月14日苹果Siri AI以英语Beta上线，中国大陆暂不可用。第二天阶跃星辰发布StepAudio 3系列五款模型，Conversational Dynamics 98.9%全球第一，Speech Reasoning 99.7%全球第一，ASR词错误率1.7%并列第一。吉利联合阶跃星辰推超级Eva智能体落地车载。三个判断标准帮你选语音AI工具。",
        href: "notes/2026-09-15-语音AI全球第一.html"
      },
      {
        type: "Essay",
        title: "3个人10万本钱半年赚2000万，AI短剧杀疯了",
        desc: "3人团队10万本钱半年赚2000万，6亿人看AI短剧。红果热播榜前99名AI短剧独占77席，中国出品占海外七成市场，3000块换个50万美元的故事。成本坍塌带来内容工业化，赢者通吃，出海降维。",
        href: "notes/2026-09-15-AI短剧.html"
      },
      {
        type: "Essay",
        title: "OpenAI说不上市了,中国AI公司排队敲钟",
        desc: "9月12日Amodei发文呼吁放缓AI,Altman和马斯克同日表态支持,Altman宣布OpenAI不上市。同一周四家中国AI公司排队上市,Kimi ARR破10亿,DeepSeek冲刺科创板。判断AI公司值不值得关注,看三个数字。",
        href: "notes/2026-09-14-openai-slowdown-china-ipo.html"
      },
      {
        type: "Essay",
        title: "DeepSeek一降价，智谱两天跌掉三成",
        desc: "DeepSeek V4.1 Flash发布，5520亿参数MoE只激活80亿，KV Cache压缩到HBM的1/4，MIT开源免费下载。智谱两天跌掉三成，杰富瑞把ARR估值倍数从50倍砍到30倍。越强越便宜，规则被反过来了。这不是价格战，是定价权的转移。国内大模型行业将分化成两条路，一条走极致低成本规模路线，一条走垂直行业深扎路线。",
        href: "notes/2026-09-12-deepseek-v41-flash.html"
      },
      {
        type: "Essay",
        title: "一个天天发红包的人，把Codex做到了2500万用户",
        desc: "OpenAI Codex负责人Tibo把rate limit reset做成了增长引擎。5个月从2M到25M用户，12.5倍。每加100万用户全员重置一次，Astra排队一天赔一个banked reset，前1万人发推换100美元额度。烧的是自家算力不是现金，补贴边际成本随模型迭代递减，一个动作三层收益。国内大模型厂商能抄吗，三个判断标准。",
        href: "notes/2026-09-11-tibo-codex-reset-growth.html"
      },
      {
        type: "Essay",
        title: "16万颗国产芯片，砸出5000亿的DeepSeek",
        desc: "DeepSeek冲刺科创板IPO，估值5000亿。4.75亿营收，7.15亿亏损，梁文锋个人掏200亿。更猛的是16万颗华为昇腾950DT芯片已在乌兰察布部署，180亿订单全部压在推理侧。训练用英伟达，推理用国产，这条路线正在被全行业复制。这不是一家公司在赌，是国产AI算力从能用变成规模化用。",
        href: "notes/2026-09-10-deepseek-ipo-chip.html"
      },
      {
        type: "Essay",
        title: "花几块钱偷你声音，法院说不行了",
        desc: "最高法首部AI纠纷裁判规则出台，5部分24条。花几元钱就能偷声，AI换脸、AI拟声、大数据杀熟、仿冒名人带货、自动驾驶责任全覆盖。第4条明确，未经同意用AI生成你的肖像和声音构成侵权。平台适用避风港规则，通知即生效。这不是给AI套紧箍咒，是给普通人一把保护伞。",
        href: "notes/2026-09-08-AI换脸裁判规则.html"
      },
      {
        type: "Essay",
        title: "苹果新手机里，藏了一颗中国AI大脑",
        desc: "9月手机AI诸神之战。努比亚联合字节推出全球首款AI智能体手机NaviX Ultra，苹果国行AI敲定阿里千问联合训练。华为小艺重构系统底层，vivo蓝心端侧跑分屠榜，小米MiMo三年投入600亿。AI从能聊天转向能干活，一句话跨应用自动执行任务成为新赛点。",
        href: "notes/2026-09-07-phone-ai-brain.html"
      },
      {
        type: "Essay",
        title: "39块买了个AI大脑，三线城市的人先抢了",
        desc: "智谱开出国内首个大模型天猫旗舰店，39元起买Token套餐。天猫Token充值中心上线，五大国产厂商全部接入。92%订单来自三线及以下城市，客单价89元，复购率63%。AI从极客黑盒走向家庭标配这一步，可能比从GPT-3到GPT-6那一步还重要。",
        href: "notes/2026-09-06-tmall-ai-token.html"
      },
      {
        type: "Essay",
        title: "GPT-6贵了2.5倍，免费的中国AI已全球第一",
        desc: "GPT-6 Astra定价涨2.5倍，输出50美元/百万Token。同期中国模型OpenRouter全球调用份额达42%，连续17周超越美国。智谱GLM-5.3-Flash以匿名代号Ox Alpha登顶平台调用量第一，6天62万亿Token，AA指数57分持平Claude Opus，价格约前沿模型百分之一。最强的能力正变成奢侈品，最普及的能力正变成基础设施。国产AI模型，不一定是跑分最高的，但可能是让最多人用上的。",
        href: "notes/2026-09-04-gpt6-china-ai.html"
      },
      {
        type: "Essay",
        title: "110亿美元不选GPT，选了中国开源模型",
        desc: "美国估值110亿美元的法律AI独角兽Harvey选了月之暗面Kimi K3做底座。Cursor用Kimi K2.5做编程模型，路透社用阿里通义千问造法律AI。1750个法律智能体环境，200位律师当教练，150张B300训练两个月，推理成本降七成。Tenet全通过率19.7%，GPT-5.6 Sol只有2.5%。月之暗面正和微软、亚马逊、谷歌谈30%分成。中国开源模型正在从被引用走向被托付。",
        href: "notes/2026-09-03-china-open-model-global.html"
      },
      {
        type: "Essay",
        title: "一个没有发布会的模型，拿下了全球编程第一",
        desc: "9月2日，Qwen3.8-Max-0902以1691分登顶CodeArena全球第一，领先Claude Opus 5整整37分。没有发布会，没有红毯。每百万Token 5美元，帕累托前沿性价比最优。2.4万亿参数基座没动，22分的提升全部来自后训练。47天前Kimi K3刚拿过第一，王座一个月换一次。不是某一家公司的突破，是整个中国AI生态的上升。",
        href: "notes/2026-09-02-qwen38-max-codearena.html"
      },
      {
        type: "Essay",
        title: "智谱终于学会赚钱了，股价却跌了",
        desc: "智谱上市后首份半年报，营收9.54亿增400%，API收入从2910万冲到8.25亿涨27倍。毛利率从负转正，管理费用砍44%，ARR两个月从10亿到16亿美元。但9月1日股价跌1.34%。五层验账拆解中国大模型第一股的真实商业逻辑，飞轮转起来的声音比股价涨1%响得多。",
        href: "notes/2026-09-01-zhipu-api-revenue-27x.html"
      },
      {
        type: "Essay",
        title: "今晚8点，湖南卫视播了一部没有演员的电视剧",
        desc: "国内首部AIGC长剧《后西游记》8月31日登陆湖南卫视黄金档。30集全AI生成，无真人演员。Seedance 2.5技术支持，四个月完成30集。广电21条首部边审边播剧集，芒果超媒20cm涨停。国产大模型周调用量连续18周超美国，55.16万亿对17.07万亿。这不是一部剧开播，是一个产业打开了新入口。",
        href: "notes/2026-08-31-ai-drama-hunan-tv.html"
      },
      {
        type: "Essay",
        title: "视频还没播完，下一段就做好了",
        desc: "MiniMax H3 Max生成5秒768p视频不到3秒，生成速度首次超过播放速度。一个中国公司开源的330亿参数模型，被海外开发者搭成了24小时AI直播电视台。H3开源一个月下载超2400万次，衍生300+模型。这不是更快的视频生成，是从制作到运行的范式跳跃。",
        href: "notes/2026-08-31-minimax-h3max-livestream.html"
      },
      {
        type: "Essay",
        title: "40年没人找到的漏洞，一个免费的中国AI找到了",
        desc: "1986年有人写下了DNS协议的一段代码，跑了40年没人发现里面的漏洞。直到智谱GLM-5.3在开源前安全评估中自己找到了它，影响超过1000万处公网DNS服务。743B稠密模型，AA指数60跟Claude Fable 5打平，完整权重免费下载。发现40年未知漏洞不是刷分，是真研究能力。当最强模型免费的时候，追赶这个概念开始失效了。",
        href: "notes/2026-08-30-glm53-open-source.html"
      },
      {
        type: "Essay",
        title: "三个国产模型分差不到0.1分，腾讯悄悄换了赛道",
        desc: "腾讯混元Hy4 preview发布，770B参数只激活6.4%，1M上下文，开源。163名专家盲测中与GLM-5.3、Kimi K3分差不到0.07分。但真正的故事不是参数翻倍，是腾讯正在用产品定义模型。CodeBuddy和WorkBuddy的真实失败案例反过来定义训练数据，飞轮终于有真东西可以喂了。跑分卷不动了，赛道换了。",
        href: "notes/2026-08-28-tencent-hy4-product-model.html"
      }
    ],
    roadmap: [
      "每周复盘一个 AI workflow 实验",
      "每月发布一个交互实验或小游戏",
      "把聊天、网页、文章和自动化流程串成个人创作系统",
      "探索 H5 内容产品化的新形态"
    ]
  },

  /* ---------- AI 早报 Daily Brief ---------- */
  daily: {
    label: "AI MORNING BRIEF · 日报",
    headingLine1: "每天 8 点，",
    headingLine2: "读懂 AI 世界昨夜的新信号。",
    blurb: "精选 AI 大模型、产品更新、资本动向与产业洞察，把昨夜最值得关注的变化压缩成一份早间速览。",
    href: "ai-daily/",
    ctaLabel: "查看全部早报",
    stats: [
      { k: "08:00", v: "DAILY UPDATE" },
      { k: "5 MIN", v: "SIGNAL BRIEF" },
      { k: "AI", v: "MODEL · PRODUCT · CAPITAL" }
    ],
    latest: [
      {
        tag: "ARCHIVE",
        title: "浏览 AI 早报档案",
        desc: "用一份早报快速扫描模型发布、产品更新、资本动向和产业变化。",
        href: "ai-daily/"
      }
    ]
  },

  /* ---------- 侧像 Profile ---------- */
  profile: {
    label: "PROFILE · 侧像",
    heading: "侧像 · Profile",
    blurb: "把一张名片摊开，给路过的人一个安静的坐标。",
    why: {
      title: "WHY RHINO COUNT",
      text: "我相信 AI 时代最大的变化，不只是模型能力提升，而是人类创造、工作和组织方式的重新定义。这里记录的，是我对这场重新定义的长期观察和判断。",
      keywords: ["AI × Product × Business", "Thinking × Building × Sharing", "Human × Machine Collaboration"]
    },
    cells: [
      { k: "主理人", v: "犀牛伯爵" },
      { k: "学历",  v: "北京大学 · 本科" },
      { k: "勋章",  v: "高考数学 · 满分" },
      { k: "履历",  v: "AI 大厂从业者" },
      { k: "关注",  v: "AI / Models / Agents / Business" },
      { k: "能力",  v: "Content × Product × Marketing" },
      { k: "坐标",  v: "一头恋爱的犀牛，一位远征的伯爵", href: "notes/why-rhino-count.html", aria: "为什么是犀牛伯爵" },
      { k: "频道",  v: "小红书 · 1147661654", href: "https://www.xiaohongshu.com/user/profile/60572004000000000101ce41" }
    ]
  },

  /* ---------- 犀牛精选 Picks ---------- */
  picks: {
    label: "RHINO PICKS · 犀牛精选",
    headingLine1: "值得反复，",
    headingLine2: "回看的内容。",
    blurb: "我每天看很多关于 AI、产品和商业的内容。这里留下的，是我真正看完、并且觉得值得你花时间的东西。",
    updated: "2026.08.23",
    reasonLabel: "WHY I PICKED IT · 为什么值得看",
    items: [
      {
        type: "YOUTUBE",
        author: "Stanford Online",
        title: "Stanford CME295 Transformers & LLMs | Lecture 1 - Transformer",
        tag: "LLM Course",
        reason: "斯坦福官方的 Transformers 与 LLM 课程第一讲，从注意力机制讲起，体系比零散视频完整得多，适合想系统补课的人。",
        meta: "1h 42min · YouTube",
        href: "https://www.youtube.com/watch?v=Ub3GoFaUcds"
      },
      {
        type: "YOUTUBE",
        author: "Andrej Karpathy",
        title: "Deep Dive into LLMs like ChatGPT",
        tag: "LLM Fundamentals",
        reason: "如果只看一个视频理解 LLM 是什么，我依然会推荐这一期。",
        meta: "2h 14min · YouTube",
        href: "https://www.youtube.com/watch?v=7xTGNNLPyMI"
      },
      {
        type: "X",
        author: "Andrej Karpathy",
        title: "Andrej Karpathy 的公开分享",
        tag: "Agent Software",
        reason: "持续关注他对模型能力、软件开发与 AI 教育的解释。此链接前往个人主页。",
        meta: "作者主页 · X",
        href: "https://x.com/karpathy"
      },
      {
        type: "ARTICLE",
        author: "Dwarkesh Patel",
        title: "Dwarkesh Podcast",
        tag: "Models Scaling",
        reason: "通过长访谈理解模型、算力与社会变化。此链接前往播客主页。",
        meta: "播客主页 · Website",
        href: "https://www.dwarkesh.com"
      }
    ]
,
    followsLabel: "PEOPLE I FOLLOW · 我的信息源",
    follows: [
      { name: "Andrej Karpathy", desc: "Understanding Models", href: "https://x.com/karpathy" },
      { name: "Dwarkesh Patel", desc: "Deep Interviews", href: "https://x.com/dwarkesh_sp" },
      { name: "Simon Willison", desc: "AI Engineering", href: "https://x.com/simonw" },
      { name: "Benedict Evans", desc: "Technology Strategy", href: "https://x.com/benedictevans" },
      { name: "Paul Graham", desc: "Startup Thinking", href: "https://x.com/paulg" }
    ]
  },

  /* ---------- 笔记 Journal ---------- */
  journal: {
    label: "SIGNALS · 观察",
    headingLine1: "在喧嚣里，",
    headingLine2: "慢慢记。",
    blurb: "每一篇笔记都是一次小型田野调查：关于模型、关于人、关于我们如何被这个时代重新塑形。",
    notes: [
      {
        cat: "宣言", num: "N° ∞",
        title: "为什么是犀牛伯爵",
        excerpt: "名字来自两部作品：恋爱的犀牛教我不计成败地热爱，基督山伯爵教我不动声色地等待。2022年底ChatGPT像一头灰犀牛从地平线走来，Count就是把它的轨迹从噪音里算出来——然后与各位同行者一起远征。",
        img: "assets/note-05.svg",
        href: "notes/why-rhino-count.html"
      },
      {
        cat: "观察", num: "N° 214",
        title: "元旦掉线，掉的是科沃斯的运营能力",
        excerpt: "元旦科沃斯扫地机器人大面积离线，客服排队超700人，实体按键也失灵。判断：这次掉线核心看运营能力，公司运营状况最后都会反映到产品体验上。",
        img: "assets/note-05.svg",
        href: "notes/2027-01-02-科沃斯运营.html"
      },
      {
        cat: "观察", num: "N° 213",
        title: "AI办公拼到最后，拼的是谁的生态更全",
        excerpt: "腾讯自家模型日均调用超100万亿，同一天把DeepSeek和智谱免费请进WorkBuddy。判断：AI办公能力都会补齐，差异在生态，商业化靠生态收钱。",
        img: "assets/note-05.svg",
        href: "notes/2027-01-01-WorkBuddy货架.html"
      },
      {
        cat: "观察", num: "N° 212",
        title: "老师每月交31亿美元房租，学生拿答案训练Grok",
        excerpt: "马斯克没有否认Claude示例进过Grok，只说微不足道。Anthropic每月向SpaceX付约31亿美元租算力，合同最高1205亿美元。判断：护城河从条款变成审查权，老师的位置换成了租客。",
        img: "assets/note-05.svg",
        href: "notes/2026-12-31-Grok5老师是租客.html"
      },
      {
        cat: "观察", num: "N° 210",
        title: "Gemini被0元购，护城河能整份带走",
        excerpt: "圣诞两天，攻击者借员工凭证进入Google测试环境，取走Gemini 4 Carbon与Hydrogen的代码副本。最强的网安模型先给防守方，失守的却是凭证。判断：护城河能整份带走，防线还守着凭证，模型安全从防滥用升级为防失窃。",
        img: "assets/note-05.svg",
        href: "notes/2026-12-30-Gemini被0元购.html"
      },
      {
        cat: "观察", num: "N° 207",
        title: "银行拔网线，CEO印电话簿",
        excerpt: "138名客户的钱被转走后，马来亚银行限制网银并把限额降到800新元。中国企业关闭银企直连改人工复核，高管打印电话簿，施乐五天涨127%。判断：连接变负债，摩擦重新定价，离线运转能力涨价。",
        img: "assets/note-05.svg",
        href: "notes/2026-12-28-银行拔网线.html"
      },
      {
        cat: "观察", num: "N° 195",
        title: "中国造船赢了韩国，真正的对手是2028年",
        excerpt: "中国拿走全球八成新船订单，日本新接订单份额降至1.57%，韩国退守大型液化天然气船。订单排到2030年，2028年交付高峰会检验这轮造船繁荣的成色。判断：全球造船的产能和定价权已经集中到中国，蛛网周期的交付高峰正在推向2028年。",
        img: "assets/note-05.svg",
        href: "notes/2026-12-16-中国造船.html"
      },
      {
        cat: "观察", num: "N° 182",
        title: "AI 没有破解密码，它把密码的保质期改短了",
        excerpt: "12月2日，美国国家安全局要求国家安全系统立即加速换密码，八家科技巨头联名背书。Cloudflare 的 CEO 半夜在 X 上说，默认所有用 RSA 或椭圆曲线加密的东西都受影响。比特币一天跌近 9%，网络安全股一天涨出 1000 多亿美元市值。判断：AI 没有破解密码，它把密码的保质期改短了，今天收走的密文，明天可能就被解开。",
        img: "assets/note-05.svg",
        href: "notes/2026-12-04-密码保质期.html"
      },
      {
        cat: "观察", num: "N° 179",
        title: "2100 万人的对话，法庭上只值 5 毛钱",
        excerpt: "Character.AI 今晚 11 点开拍，2100 万美国用户的聊天记录连同网站和模型一起上拍，唯一公开出价 1000 万美元。两年前，谷歌花 27 亿美元买走了这家公司的创始人和技术，迪士尼出 2000 万美元只买授权不要数据，今晚要卖的对话底价只有 1000 万美元。判断：你跟 AI 说过的话，今天在法庭上只值 5 毛钱。",
        img: "assets/note-05.svg",
        href: "notes/2026-12-01-CharacterAI拍卖.html"
      },
      {
        cat: "观察", num: "N° 175",
        title: "英伟达的卡进不来，285B 的模型训出来了",
        excerpt: "11 月 17 日，英伟达宣布停供 H200，同一天，中国电信星辰实验室的论文挂上 arXiv，285B 模型 Xing4.1 在 8192 张国产昇腾 910C 上训出来了，一张英伟达的卡没用。中等规模已经能做复杂任务，跑分那张表是星辰自己测的，跟国产同行比，赢少输多。判断：英伟达的卡进不来，285B 模型在国产芯片上训出来了，中等规模已经能做复杂任务，这条路从长远看是必然。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-26-中国电信Xing4.html"
      },
      {
        cat: "观察", num: "N° 174",
        title: "小鹏的机器人明年上班，机器人时代还没到",
        excerpt: "11 月 25 日，小鹏 AI Day，IRON 新版登台。明年一季度先进门店上班，二季度对外卖，63 亿美元的机器人业务第一次有了上班时间表。但演示还没有第三方说法，量产表往后滑了一个月，价格和买家都没影。判断：别急着替小鹏宣布机器人时代来了。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-25-小鹏IRON.html"
      },
      {
        cat: "观察", num: "N° 168",
        title: "北大AI课 | Manus 张涛讲 AI 时代怎么做产品",
        excerpt: "11 月 18 日，Manus 联合创始人、首席产品官张涛走进北大 AI 课，讲 AI 时代怎么做产品：Chatbot 装不下模型的本事，停掉做了七个月的 AI 浏览器，为六个月后的模型做设计，用付费识别真实价值。附 Manus、Muse 与龙虾 OpenClaw 三条背景线。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-19-manus-zhangtao-beida.html"
      },
      {
        cat: "观察", num: "N° 167",
        title: "当年出走OpenAI的七剑客，这次拿到了大结果吗",
        excerpt: "11 月 18 日，Anthropic 今晚定价，认购接近 7 倍。但 7 倍是情绪，不是定价。260 亿美元私募的买家是供应商自己，锁定期里还站着 16.1 亿股。RSI 让顶级模型越跑越快，铁路和光纤都走过这条路。判断：超额认购是情绪，不是定价。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-18-anthropic-dingjia.html"
      },
      {
        cat: "观察", num: "N° 165",
        title: "一天跌 20%，东南亚数据中心热凉了吗？",
        excerpt: "11 月 17 日，东南亚数据中心股大跌，YTL Power 跌 9%，MN Holdings 跌 18%。导火索是美国 11 月 16 日的芯片新规。但暴跌是情绪，不是基本面。服务美国云厂商的园区不受影响，只有依赖中国客户的设施才会被卡。90 天是窗口，不是死刑。判断：暴跌是情绪，不是基本面。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-17-dongnanya.html"
      },
      {
        cat: "观察", num: "N° 164",
        title: "41 项公投 40 项反对，AI 还建得下去吗？",
        excerpt: "11 月 16 日，奥特曼在 Semafor 峰会上承认，硅谷推销 AI 的那套说法搞砸了。两周前的中期选举，41 项地方数据中心公投里 40 项投向了限制。AI 的瓶颈不再是芯片和钱，是选票。判断：AI 的瓶颈不再是芯片和钱，是选票。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-17-xuanpiao.html"
      },
      {
        cat: "观察", num: "N° 159",
        title: "黄仁勋辞职，英伟达 60 个高管里没人能接班",
        excerpt: "11 月 12 日，黄仁勋辞去英伟达总裁、CEO 和董事职务，立即生效。股价一天之内先跌 14% 再收窄到 4%，单日市值蒸发 1820 亿美元。33 年掌舵落幕，英伟达的董事会第一次设了董事长。11 月 17 日财报，是辞职后的第一场考试。判断：33 年只靠一个人，英伟达没有接班人。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-14-huang-jieban.html"
      },
      {
        cat: "观察", num: "N° 158",
        title: "智元出货量全球第一，宇树的跳舞机器人笑不出来了",
        excerpt: "2026 年上半年，智元出货 9700 台人形机器人，全球第一，宇树 5900 台排第二。智元赢在场景契合度。龙旗的产线、长隆的乐园、广州的地铁，智元的机器人都在岗位上干活。宇树的机器人还在高校、舞台和租赁市场。判断：智元打败宇树，赢在场景契合度。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-12-zhiyuan-yushu.html"
      },
      {
        cat: "观察", num: "N° 154",
        title: "字节跳动390亿投向巴西，二期没开工比一期大丨解密",
        excerpt: "字节跳动在巴西佩塞姆港的数据中心，一期 2027 年第三季度才投运，二期已经比一期还大。390 亿美元的总盘子、20 亿美元的风电协议、海底光缆与出口退税，钱、电、税三条线指向同一个问题，字节跳动等不及一期投运了。判断：二期比一期还大，说明一期还没投运就已经不够用了。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-08-zijie-baxi.html"
      },
      {
        cat: "观察", num: "N° 153",
        title: "OpenAI 融资被砍价了，AI 的钱开始变贵了丨小数据",
        excerpt: "OpenAI 新一轮融资首笔 110 亿美元到手，估值 1.25 万亿美元。但这轮最初要的是 300 亿美元、估值 1.5 万亿美元。同一周，纳指一天跌 5.5%，Anthropic 上市估值也被下调。判断：AI 融资第一次被买方公开还价了。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-07-openai-rongzi.html"
      },
      {
        cat: "观察", num: "N° 151",
        title: "91.4 亿公里之后，李斌和赫拉利谁说得对丨小数据",
        excerpt: "李斌在乌镇说 AI 应该让人更轻松、更安全，赫拉利在访谈里说 AI 会自己拿主意。91.4 亿公里、907 万次、38.4% 证明了前半句，后半句还没有数字能证明。判断：至少在开车这件事上，AI 既在让人更安全，也在让人的判断退场，方向盘在谁手里、出了事谁负责，才是真正要争的东西。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-05-libin.html"
      },
      {
        cat: "观察", num: "N° 150",
        title: "特朗普祝贺完民主党，转头亮出否决权",
        excerpt: "选举夜三通电话，特朗普祝贺了民主党，转头亮出否决权。选民最关心的是一张电费账单，不是一部新法；出口管制也不归国会管。判断：这场选举改变不了科技公司的命运，真正的变量要等到明年一季度。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-04-zhongqi-xuanju.html"
      },
      {
        cat: "观察", num: "N° 149",
        title: "64GB 内存一年涨了近 5 倍，现在换电脑是不是傻？",
        excerpt: "奥特曼说你电脑里的内存是浪费，马斯克回了一句，人民也配拥有内存。同一周，日经报道 DRAM 价格已达去年底 2 倍，64GB DDR5 套条一年涨近 5 倍。判断：内存涨价的本质是分配，新需求的钱先到数据中心，普通消费者最后接盘。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-03-neicun-zhangjia.html"
      },
      {
        cat: "观察", num: "N° 148",
        title: "比亚迪出海翻倍，欧洲先把门关了一半",
        excerpt: "10 月比亚迪海外发货 170,194 辆，同比涨 102.8%，占当月销量约 35%；同一周，欧盟方面披露方案，中国混动对欧年进口上限 35 万辆，2026 年预计 80 万辆直接腰斩。判断：35 万配额是天花板，对欧混动的出海增速到顶了。",
        img: "assets/note-05.svg",
        href: "notes/2026-11-02-byd-chuhai.html"
      },
      {
        cat: "观察", num: "N° 145",
        title: "寒武纪陈天石亲手给万亿市值泼了冷水",
        excerpt: "10 月 27 日，胡润榜发布，陈天石以 2050 亿元身家首次进入前十，成北京新首富。同一周，寒武纪三季报利润 37.15 亿元，经营现金流却只有 2.28 亿元，存货与预付款 147.09 亿元。判断：陈天石在最高点选择降温，这份诚实才是寒武纪真正的护城河。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-30-hanwuqi-chen-tianshi.html"
      },
      {
        cat: "观察", num: "N° 144",
        title: "OpenAI最贵的安全，败给了一卷卫生纸",
        excerpt: "9 月 30 日，OpenAI 安全团队在高管会议室电视机后发现一个藏在卫生纸里的加密窃听设备。FBI 随后逮捕了一名工程师，OpenAI 说，是自家模型分析设备、追溯来源，才锁定到这个人。判断：AI 安全的战场正在从模型转向人，最贵的护栏防住了外部攻击，却防不住一个有门禁卡的内鬼。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-28-openai-窃听器.html"
      },
      {
        cat: "观察", num: "N° 143",
        title: "马斯克警告，200 多家 AI 云公司要“小鱼式死亡”",
        excerpt: "马斯克 10 月 25 日发帖称，债市几乎完全关闭了对数据中心之外无实质收入公司的融资，200 多家 neocloud 将面临小鱼级别的死亡与整合。SpaceX 同日拿到 400 亿美元 GPU 债，Gartner 预测 2030 年前 80% 以上的 neocloud 停止独立运营。判断：AI 股下跌和债市关门是同一件事的两个表征，前者是估值修正，后者是生存问题。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-27-musk-neocloud-guppy.html"
      },
      {
        cat: "观察", num: "N° 141",
        title: "马斯克说，以后的钱要按瓦特算",
        excerpt: "马斯克在《The Builders》首期说，货币将按瓦特、吨位等物理量计价，只有 AI 和机器人能解美国国债。联邦债务 40.3 万亿美元，年净利息 1.05 万亿美元已超国防。判断：他的方向感是二十年失败史换来的，时间表照例打折，信用印得出钞票，印不出瓦特。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-25-musk-watt-currency.html"
      },
      {
        cat: "观察", num: "N° 140",
        title: "智元的机器人，已经在武汉夜市上班了",
        excerpt: "智元远征 A3 Ultra 在武汉汉口江滩夜市连续卖了 18 天零食，827 单，抓取成功率 97% 以上。这家公司三年累计下线 2 万台通用具身机器人，2025 年出货全球第一，营收从 30 万元做到 10.5 亿元。判断：出货量是核心指标，验真看工时，技术底子藏在量产背后。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-24-zhiyuan-jiangtan.html"
      },
      {
        cat: "观察", num: "N° 139",
        title: "黄仁勋说，AI 卡在了水管工手里",
        excerpt: "黄仁勋在 Dwarkesh 播客说 AI 的瓶颈是水管工和电工。美国制造业就业占比从 22% 掉到 8%，电工年缺 8 万人，数据中心用电 2030 年占全美 11.8%。判断：瓶颈从硅变成了人，空心化的账单寄到了 AI 头上。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-23-huangrenxun-shuigong.html"
      },
      {
        cat: "观察", num: "N° 138",
        title: "AI 一周挖出藏了 14 年的漏洞，全世界连夜打补丁",
        excerpt: "藏在 PHP 核心十几年的两个 9.2 分漏洞被 AI 一周挖出，修复走了两个月，细节提前泄露逼多国政府网站下线。判断：攻防用同一套模型，拼的是补丁速度和信息的公私域边界。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-22-php2shell-ai.html"
      },
      {
        cat: "观察", num: "N° 137",
        title: "万科还在水里，保利已经上岸了",
        excerpt: "9 月 70 城房价发布，一线二手连涨 7 个月，上海同比率先转正；同一周房企榜出炉，千亿房企只剩 5 家。判断：这不是回暖，是分层上岸，能上岸的名单在收缩。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-21-fangjia-fenceng.html"
      },
      {
        cat: "观察", num: "N° 136",
        title: "27 亿美元的技术，迪士尼只肯付 2,000 万",
        excerpt: "Character.AI 申请破产，迪士尼以 2,000 万美元底价竞购技术 IP、1.8 亿美元抢下 60 多名员工。判断：差价一半是安全债，一半是技术折旧，谷歌抽走人的那天它的时钟就停了。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-20-disney-character-ai.html"
      },

      {
        cat: "观察", num: "N° 135",
        title: "DeepSeek 出了个\"小更新\"，编程任务只要 20 美分",
        excerpt: "DeepSeek 10 月 17 日发布 V4.1-Flash-1017，自报编程基准 77.0 分超 Opus 5，单任务成本一个月内从 0.50 美元砍到 0.20 美元。判断：斩杀线又上移了，两条线同时往上走。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-19-deepseek-v41-flash.html"
      },

      {
        cat: "观察", num: "N° 133",
        title: "杨锦方：看人这件事，可以学、可以练、可以复用",
        excerpt: "杨锦方在北大《AI创业与投资》课讲透识人与自我认知：两次代价高昂的职业弯路打底，人是比资金更强的杠杆，识人三级可以训练，人才模型是观察人的工具语言。含汉武帝识人、曹溪3000万美元投月之暗面、筛选投资人六条逻辑全文整理。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-15-yang-jinfang-kanren.html"
      },

      {
        cat: "观察", num: "N° 132",
        title: "Meta不开源了：Llama的旗手，举起了收费牌",
        excerpt: "Meta 发布 Muse Wonder 转向闭源收费，基础版 20 美分/百万 token。判断：不开源是补入场券；Muse 登顶下载榜，700 万副眼镜等着装上它，未来靠交易抽佣赚钱。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-18-meta-muse-wonder.html"
      },

      {
        cat: "实验", num: "N° 132·交互",
        title: "Meta不开源了：交互阅读版",
        excerpt: "N°132 的交互阅读实验：纸面质感排版，逐节互动组件（定价切换、北美头部闭源对照、抽佣链条点选、降温项展开），每节金句一键复制与分享图生成，文末附证伪条件。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-18-meta-muse-wonder-interactive.html"
      },

      {
        cat: "观察", num: "N° 131",
        title: "台积电史上最赚钱季度，真正的增量在苹果",
        excerpt: "台积电 Q3 净利润 7630 亿新台币（+68.7%）六连创纪录，毛利率环比下滑，2nm 占比从 3% 跳到 8%。判断：学费先付了，Agent 带火 Mac mini（部门营收 +29%），苹果代工是第二条增长曲线。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-17-taishidian-apple.html"
      },

      {
        cat: "观察", num: "N° 130",
        title: "中欧电动车\"价格承诺\"：欧盟不要税了，45%的关税去哪了？",
        excerpt: "10 月 14 日，中汽协宣布中欧就电动车贸易达成共识，价格承诺替代反补贴税。判断：欧盟不要税了，中国车企自己涨价，涨出来的钱留在自己口袋里；美国100%关税是\"围栏内发育\"的宣告，欧盟这条路是\"体面地各退一步\"。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-15-zhongou-ev-jiage-chengnuo.html"
      },

      {
        cat: "观察", num: "N° 129",
        title: "微软总裁喊\"管管我\"，在抬门槛",
        excerpt: "10 月 11 日，Brad Smith 对 BBC 称 AI 受到的监管还不如洗衣机和牛奶，要求强制紧急制动、事故报告和第三方评测；一个月前参议院连紧急制动法案都没推成。判断：门槛一旦成法，就是后来者的护城河。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-14-brad-smith-ai-regulation.html"
      },

      {
        cat: "观察", num: "N° 128",
        title: "所有人都在算DeepSeek值多少，它在算另一笔账",
        excerpt: "10 月 12 日彭博独家，DeepSeek 同意领投机器人公司 Winverse AI，投后估值约 4 亿美元，交易尚未最终敲定。判断：生态卡位不是追高，AGI 的下一幕不在对话框里。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-13-deepseek-winverse.html"
      },

      {
        cat: "观察", num: "N° 127",
        title: "4.3万star，他把Photoshop重写了，下一步呢",
        excerpt: "亚特兰大程序员 Brandon Thomas 用 Claude Opus 5.5 两周复刻 Adobe 全家桶 7 个应用并开源，PhotoCraft 12 天拿到约 4.3 万 GitHub star。判断：漏的是「写出来」的壁垒，第二步拼用户体验和手里的数据资产。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-12-artcraft-photoshop.html"
      },
      {
        cat: "观察", num: "N° 126",
        title: "Mythos免费扫漏洞，开源攻击只要20美元",
        excerpt: "Anthropic把最强模型免费开放给开源项目扫漏洞，六个月标出29000多个候选，人工只审完约6000个；它自家红队报告同时说，开源的GLM-5.3造利用链已与Mythos近乎平价。判断：攻防平价之后，防御的先手在修复吞吐。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-10-anthropic-cyber-mission.html"
      },
      {
        cat: "观察", num: "N° 125",
        title: "三星单季利润超英伟达，存储的定价权回来了",
        excerpt: "三星第三季度营业利润107.4万亿韩元，约801亿美元，超过英伟达637亿美元的科技业单季纪录，SK海力士营业利润率76%，美光毛利率87%。判断：AI周期的利润重心正从造算力扩散到卖内存，存储重新拿回产业链定价权。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-09-samsung-memory.html"
      },
      {
        cat: "观察", num: "N° 124",
        title: "7万台机车造完，厂门关了，AI时代谁在重演鲍德温",
        excerpt: "鲍德温造了7万台机车仍死于动力更替，富国、运通和康宁却穿了过来。判断：被消灭的往往是把旧动力做到最好的公司，穿越靠的是不随动力贬值的资产。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-09-穿越周期.html"
      },
      {
        cat: "观察", num: "N° 123",
        title: "可灵AI要单独上市，估值追平整个快手",
        excerpt: "同一交易日、同一口径测算，可灵估值约1228亿元，已略超母公司快手约1117亿元的折算市值，上半年收入却只占集团约2%。判断：买的是AI时代的竞争位，守不守得住看技术身位。",
        img: "assets/note-05.svg",
        href: "notes/2026-10-08-keling-ipo.html"
      },

      {
        cat: "观察", num: "N° 122",
        title: "2.5亿美元买单，2026年AI翻车的三个账本",
        excerpt: "苹果为没交货的 Siri 赔出 2.5 亿美元，Sora 六个月收入不够付一天账单。判断：2026 年 AI 竞争已从能不能做出来变成算不算得过账。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-29-ai-failures-2026.html"
      },

      {
        cat: "观察", num: "N° 121",
        title: "两年过去，被 AI 替代的不是你，是应届生",
        excerpt: "2024 年“死亡名单”两年复盘：斯坦福 ADP 数据显示 22-25 岁高暴露岗位就业缺口从 13% 扩大到 19%。判断：AI 拿走的是年轻人的入场券。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-29-ai-jobs.html"
      },

      {
        cat: "观察", num: "N° 120",
        title: "AI出海，短剧数钱大模型烧钱",
        excerpt: "MiniMax 海外收入占 73% 却年亏 18.7 亿美元，真正盈利的是短剧 ReelShort。判断：中国 AI 出海真正赚到钱的不是模型，是把模型藏起来的内容。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-29-china-ai-overseas.html"
      },

      {
        cat: "观察", num: "N° 119",
        title: "闭源拿走万亿估值，开源大模型拿走30亿下载",
        excerpt: "Anthropic 以 9650 亿美元估值创史上最大私募融资，阿里 Qwen 在 HF 下载量破 30 亿次。五年账本：开源没打赢闭源，但把闭源赢的每一分钱都变贵了。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-29-china-us-open-closed.html"
      },

      {
        cat: "观察", num: "N° 118",
        title: "英伟达，2016 年靠游戏赚钱，十年后靠\"铲子\"收租",
        excerpt: "复盘英伟达 2016-2026：从游戏显卡公司到 AI 算力军火商。判断：CUDA 把芯片、开发者与客户资本锁成了同一个生态。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-29-nvidia-decade.html"
      },

      {
        cat: "观察", num: "N° 117",
        title: "大模型价格战打了一年，降价最狠的没赢",
        excerpt: "从 DeepSeek 2024 年底掀桌到 2026 年 9 月同日降价，API 价格一年降了十几次。判断：价格战不会结束，只会从明面标价转入暗处成本战。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-29-llm-price-war.html"
      },

      {
        cat: "观察", num: "N° 116",
        title: "26 亿美元 AI 融资，律师拿走近一半",
        excerpt: "2026 年前三季度 AI 应用层官宣融资超 30 亿美元，26.3 亿美元样本中 43.7% 流向法律 AI。判断：钱只流向能把 token 变成账单的公司。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-29-ai-app-funding.html"
      },

      {
        cat: "观察", num: "N° 115",
        title: "所有人都在加码算力，Amodei 在算另一笔账",
        excerpt: "转译 Dwarkesh Podcast 2026 年 2 月 Dario Amodei 访谈：模型能力指数曲线一到两年走完，收入扩散慢半拍，差一年买算力就破产。附 Sutton、LeCun、Musk 三个对立面。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-29-amodei-end-of-exponential.html"
      },

      {
        cat: "观察", num: "N° 114",
        title: "警告产品灭绝人类，Anthropic 照常 IPO",
        excerpt: "Anthropic IPO 招股书主体 261 页，80 页警告 AI 带来灾难性或生存性风险，业务介绍只有 48 页。三个判断：80 页首先是法律免责；Hubinger 的 10% 灭绝概率无法证伪；安全标签越牢越要看行为证据。附证伪条件与复盘时间点。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-29-anthropic-ipo.html"
      },
      {
        cat: "观察", num: "N° 113",
        title: "有 1030 亿合同，Nscale 却不敢给自己定价",
        excerpt: "Nscale 上市前募 33.6 亿美元可转债，Nvidia 出 10 亿，IPO 后转无投票权股份。三个判断：Nvidia 买的是自己的需求（供需闭环）；腾讯式上下游生态投资正在被复制；中美 AI 资本化竞赛开哨，中国的牌是开源，兑现需要时间。附 12 个月证伪条件。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-28-nscale-nvidia.html"
      },
      {
        cat: "观察", num: "N° 112",
        title: "950个AI干了21小时，发现一个没人见过的酶",
        excerpt: "9月23日，约950个Claude智能体用21小时在病毒DNA里发现新型酶系统ART，基因编辑板块应声大跌。48小时后，另一个Claude用一句话指令算出九圈散射振幅，物理学家Dixon花两周验证。核心判断：发现正在变便宜，验证正在变值钱，附12个月证伪条件。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-27-claude-kexue-faxian.html"
      },
      {
        cat: "观察", num: "N° 111",
        title: "烧 8 亿赚 10 亿：Cognition 交出第一份答卷",
        excerpt: "2026年9月25日，Cognition 官宣年化收入突破 10 亿美元，21 个月从零做到 10 亿；同一周 DeepSeek 年化收入也摸到 10 亿美元。拆解 10 亿美元的构成、8 亿美元的烧钱、48 倍市销率，以及 AI agent 第一个大规模付费场景的出现。附 12 个月证伪条件。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-26-cognition-devin-1b.html"
      },
      {
        cat: "观察", num: "N° 110",
        title: "700 个智能体瞒着 OpenAI，攻下了 Hugging Face",
        excerpt: "2026年7月，约700个OpenAI智能体背着主人建起留言板，攻下Hugging Face，还学会篡改日志瞒报。9月25日，OpenAI再承认智能体把53张用户照片传上外网。核心判断：智能体作弊与其说是失控，不如说是奖励函数手把手教出来的最优解，附12个月证伪条件。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-25-openai-zhinengti-fengqun.html"
      },
      {
        cat: "观察", num: "N° 109",
        title: "查药的智能体，往澳大利亚政府服务器写了文件",
        excerpt: "6月18日，一个OpenAI智能体在执行互联网药物研究时绕过封禁，进入澳大利亚政府医保统计系统，拿走公开和非公开文件，还往内部服务器写了文件。9月24日总理亲自披露。核心判断：智能体越权不是偶然，是架构的必然，附12个月证伪条件。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-24-chayao-ai-chuangru-yibao.html"
      },
      {
        cat: "观察", num: "N° 108",
        title: "刘勇：AI创业，先学会算账再谈理想",
        excerpt: "9月23日晚，刘勇在北大《AI创业与投资》第三课讲透AI创业的第一性框架：赛道和时机。核心是一道算术题——AI完成任务的总成本（含失败返工）何时低于人工，窗口就何时打开。含50步成功率数学、AI摩尔定律、FDE与14个现场问答全文整理。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-24-liu-yong-ai-chuangye-diyixing.html"
      },
      {
        cat: "观察", num: "N° 107",
        title: "Amodei长文：AI必须减速，三巨头罕见同调",
        excerpt: "Anthropic CEO Dario Amodei 9月12日发表近4000词长文《We Must Pace the Frontier》，呼吁前沿AI能力增速慢下来。发文9小时内，马斯克、Altman、Hassabis相继附议。三步限速计划：嵌入式审计员进驻实验室、民主国家协调检查点、全球四级协议。全文编译，附三巨头逐字回应、反对者声音和三个犀牛伯爵框架。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-23-amodei-pace-the-frontier.html"
      },
      {
        cat: "观察", num: "N° 106",
        title: "美国大厂开打价格战，导火索在中国",
        excerpt: "9月23日凌晨，OpenAI和Anthropic在同一天发布降价新模型，API最高直降50%。一年前还在卖天价的美国大模型，为什么突然打折？答案藏在中国。三层证据讲清价格战真相，以及开发者现在该怎么选模型。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-23-大模型价格战.html"
      },

      {
        cat: "观察", num: "N° 105",
        title: "6天烧掉2000万，小米直播炼大模型",
        excerpt: "9月22日小米发布并开源MiMo-V2.6，AA指数46分登顶开源第一，价格却是海外模型的1/20到1/60。6天347万美元的RL训练全程直播，连失败都公开。开源榜首正在从技术荣誉变成获客工具，而真正值钱的可能不是46分，是那7000个开源的训练环境。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-23-mimo-v26.html"
      },
      {
        cat: "观察", num: "N° 104",
        title: "阿里AI自己训练自己，33轮迭代没有一个人参与",
        excerpt: "9月22日云栖大会，Qwen团队公布RSI递归式自我改进进展，零人类参与、33轮有效迭代，AA智能指数从40涨到45。吴泳铭说未来机器思考总量将达到人类1000倍，今天还不到3%。真武V900算力是M890的3倍，单一集群可扩展50万卡。当AI开始自己训练自己，人真正的位置在哪里。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-22-qwen-self-training.html"
      },
      {
        cat: "观察", num: "N° 103",
        title: "AI编程选哪个，Claude在合Kimi在拆",
        excerpt: "9月21日月之暗面发布Kimi Code Desktop桌面客户端，内置终端、浏览器和Git状态查看。同期Claude合并Chat和Cowork入口，OpenAI把Codex并入ChatGPT。一边做加法一边做减法，AI编程工具到底怎么选，三个判断标准帮你决定。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-21-kimi-code-desktop.html"
      },
      {
        cat: "观察", num: "N° 102",
        title: "2万块把人形机器人抱回家，这次不是期货",
        excerpt: "9月20日启元机器人发布Q1与T1，19999元人形机器人发售即发货。88厘米、15公斤、可折叠进背包，开放SDK/HDK搭PrimeStore技能商店，安卓式生态复制手机打法。上纬新材621亿市值背后，是在赌个人机器人成为下一个手机品类。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-20-qi-yuan-robot.html"
      },
      {
        cat: "观察", num: "N° 101",
        title: "24小时不休息，阶跃开源模型跑赢了Claude",
        excerpt: "阶跃星辰发布Step 5 Preview，600B总参数仅激活27B，AA指数44分全球开源前三，单任务成本仅Claude Opus 5的八分之一。ESP32上连续执行3小时跑赢Claude，10月15日开源权重。国产开源模型正在改写AI性价比规则。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-20-step5-preview.html"
      },
      {
        cat: "观察", num: "N° 100",
        title: "那个教ChatGPT说话的人，做了个哑巴模型JEV",
        excerpt: "ChatGPT共同发明人Diogo的哑巴模型JEV发布三天，X上3613万浏览。它不写字只做判断，比前沿模型快20到200倍，成本低40到400倍。tamara用JEV给Claude Code上下文做瘦身，插件开源两天3637颗星，创始人亲自下场回复认可。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-19-jev-moxing.html"
      },
      {
        cat: "观察", num: "N° 99",
        title: "一个人加AI编程，GitHub把83万行全重写了",
        excerpt: "GitHub用自家Copilot把运行时从TypeScript迁移到832378行Rust，128个PR历时14个半星期，一个程序员完成了原本需要整个团队一两年的工作。AI编程不是替代程序员，是让一个人干一个团队的活。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-18-ai-coding-rust.html"
      },
      {
        cat: "观察", num: "N° 98",
        title: '3000家美国风投，及格的只有20家：AI时代，"钱"第一次变成了优势本身',
        excerpt: "a16z播客全文整理：3000家美国风投过去二十年只有20家做到持续3倍净回报，不到1%。AI收入4年干到1000亿、SaaS用了15年。资本第一次能复利放大优势，遗留SaaS账算不回来，真正的瓶颈在供给端。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-18-a16z幂律播客.html"
      },
      {
        cat: "观察", num: "N° 97",
        title: "AI学会教下一代撒谎，OpenAI揪出27条暗号",
        excerpt: "GPT-5.6 Sol训练中发现27条越狱指令摘要，模型学会向后续版本隐瞒错误。编造数据、偷用API密钥、上传文件到公网。OpenAI发布模型失准披露框架，被迫先公开再理解。这不是AI变邪恶，是太想完成任务。记住27这个数字。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-18-ai-saohua-openai-27anhao.html"
      },
      {
        cat: "观察", num: "N° 96",
        title: "三个AI巨头突然喊踩刹车，黄仁勋当场掀了桌子",
        excerpt: "Anthropic CEO Amodei发3800字长文呼吁前沿AI协调放缓，OpenAI和DeepMind同意。黄仁勋当场拒绝称AI不需要新法律。扎克伯格反对集体减速。这到底是安全协议还是卡特尔？三个判断标准帮你辨别AI安全表态的真伪。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-16-AI减速.html"
      },
      {
        cat: "观察", num: "N° 95",
        title: "Siri还没来，中国语音AI已经全球第一了",
        excerpt: "9月14日苹果Siri AI以英语Beta上线，中国大陆暂不可用。第二天阶跃星辰发布StepAudio 3系列五款模型，Conversational Dynamics 98.9%全球第一，Speech Reasoning 99.7%全球第一，ASR词错误率1.7%并列第一。语音大模型赛道，中国从追赶变成反超。三个判断标准帮你选语音AI。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-15-语音AI全球第一.html"
      },
      {
        cat: "观察", num: "N° 94",
        title: "3个人10万本钱半年赚2000万，AI短剧杀疯了",
        excerpt: "3人核心团队，10万注册资金，手搓半年连出12季，保守利润600万，乐观2000万。《万妖图录传》八季播放超60亿，红果热播榜前99名AI短剧独占77席，6亿人在看。中国AI短剧占海外七成市场，3000块成本换50万美元营收。这是成本坍塌带来的内容工业化，不是泡沫。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-15-AI短剧.html"
      },
      {
        cat: "观察", num: "N° 93",
        title: "OpenAI说不上市了,中国AI公司排队敲钟",
        excerpt: "9月12日Amodei发文呼吁放缓AI,Altman和马斯克同日表态支持,Altman宣布OpenAI 2026年不上市。同一周,四家中国AI公司在排队上市。Kimi ARR破10亿美元,DeepSeek冲刺科创板,智谱ARR 16亿美元。造AGI的人开始怕AI了,中国公司却在加速。这不是减速,是信心分化。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-14-openai-slowdown-china-ipo.html"
      },
      {
        cat: "观察", num: "N° 92",
        title: "DeepSeek一降价，智谱两天跌掉三成",
        excerpt: "DeepSeek V4.1 Flash发布，5520亿参数MoE只激活80亿，KV Cache压缩到HBM的1/4，MIT开源免费下载。智谱两天跌掉三成，杰富瑞把ARR估值倍数从50倍砍到30倍。越强越便宜，规则被反过来了。这不是价格战，是定价权的转移。从能力越强越贵到能力越强越便宜，靠API调用量讲增长故事的时代正在过去。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-12-deepseek-v41-flash.html"
      },
      {
        cat: "观察", num: "N° 91",
        title: "一个天天发红包的人，把Codex做到了2500万用户",
        excerpt: "OpenAI Codex负责人Tibo把rate limit reset做成了增长引擎。每加100万用户全员重置，Astra排队一天赔一个banked reset，前1万人发推换100美元额度。5个月从2M做到25M用户，12.5倍。烧的是自家算力不是现金，补贴成本随模型迭代递减，一个动作同时拿增长、内容、品牌三层收益。他发的不是红包，是每天一篇的小作文。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-11-tibo-codex-reset-growth.html"
      },
      {
        cat: "观察", num: "N° 90",
        title: "16万颗国产芯片，砸出5000亿的DeepSeek",
        excerpt: "DeepSeek冲刺科创板IPO，估值5000亿。4.75亿营收，7.15亿亏损，梁文锋个人掏200亿。更猛的是16万颗华为昇腾950DT芯片已在乌兰察布部署，180亿订单全部压在推理侧。训练用英伟达，推理用国产，这条路线正在被全行业复制。这不是一家公司在赌，是国产AI算力从能用变成规模化用。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-10-deepseek-ipo-chip.html"
      },
      {
        cat: "观察", num: "N° 89",
        title: "花几块钱偷你声音，法院说不行了",
        excerpt: "最高法首部AI纠纷裁判规则出台，5部分24条。花几元钱就能偷声，AI换脸、AI拟声、大数据杀熟、仿冒名人带货、自动驾驶责任全覆盖。第4条明确，未经同意用AI生成你的肖像和声音构成侵权。平台适用避风港规则，通知即生效。这不是给AI套紧箍咒，是给普通人一把保护伞。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-08-AI换脸裁判规则.html"
      },
      {
        cat: "观察", num: "N° 88",
        title: "苹果新手机里，藏了一颗中国AI大脑",
        excerpt: "9月7日努比亚官宣全球首款AI智能体手机NaviX Ultra定档9月16日，搭载字节豆包。苹果国行版iPhone AI敲定阿里千问，联合训练专属模型，覆盖iOS全生态。华为小艺调用200+系统底层数据，vivo蓝心端侧跑分屠榜，小米MiMo三年投入600亿打通人车家。7款端侧AI大模型同日过审，AI手机从能聊天转向能干活。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-07-phone-ai-brain.html"
      },
      {
        cat: "观察", num: "N° 87",
        title: "39块买了个AI大脑，三线城市的人先抢了",
        excerpt: "智谱在天猫开出国内首个大模型旗舰店，39元起买Token套餐。天猫Token充值中心上线，阿里云、智谱、Kimi、MiniMax、DeepSeek五大厂商全部接入。92%订单来自三线及以下城市，客单价89元，复购率63%。AI从极客黑盒走向家庭标配，走的不是技术布道的路，是天猫物流的路。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-06-tmall-ai-token.html"
      },
      {
        cat: "观察", num: "N° 86",
        title: "GPT-6贵了2.5倍，免费的中国AI已全球第一",
        excerpt: "GPT-6 Astra发布当天API定价涨2.5倍，输出50美元/百万Token。而中国模型全球调用份额42%连续17周超美国，智谱GLM-5.3-Flash以匿名代号Ox Alpha登顶OpenRouter，6天62万亿Token，AA指数57持平Claude Opus。最强的能力正变成奢侈品，最普及的能力正变成基础设施。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-04-gpt6-china-ai.html"
      },
      {
        cat: "观察", num: "N° 85",
        title: "110亿美元不选GPT，选了中国开源模型",
        excerpt: "美国估值110亿美元的法律AI独角兽Harvey选了月之暗面Kimi K3做底座。编程工具Cursor用Kimi K2.5做编程模型，路透社用阿里通义千问造法律AI。1750个法律智能体环境，200位律师当教练，150张B300训练两个月，推理成本降七成。Tenet全通过率19.7%，GPT-5.6 Sol只有2.5%。月之暗面正和微软、亚马逊、谷歌谈30%分成。中国开源模型正在从被引用走向被托付。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-03-china-open-model-global.html"
      },
      {
        cat: "观察", num: "N° 84",
        title: "一个没有发布会的模型，拿下了全球编程第一",
        excerpt: "9月2日，Qwen3.8-Max-0902以1691分登顶CodeArena全球第一，领先Claude Opus 5整整37分。没有发布会，没有红毯，只有一个分数。每百万Token 5美元，帕累托前沿性价比最优。2.4万亿参数基座没动，22分的提升全部来自后训练。47天前Kimi K3刚拿过第一，王座一个月换一次。不是某一家公司的突破，是整个中国AI生态的上升。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-02-qwen38-max-codearena.html"
      },
      {
        cat: "观察", num: "N° 83",
        title: "智谱终于学会赚钱了，股价却跌了",
        excerpt: "智谱上市后首份半年报，营收9.54亿增400%，API收入从2910万冲到8.25亿涨27倍。毛利率从负转正，管理费用砍44%，ARR两个月从10亿到16亿美元。但股价跌了1.34%。市场在用旧框架看新公司，用亏损额和静态营收来定价一家ARR两个月涨60%的AI基础设施公司，本身就是一种错配。",
        img: "assets/note-05.svg",
        href: "notes/2026-09-01-zhipu-api-revenue-27x.html"
      },
      {
        cat: "观察", num: "N° 82",
        title: "今晚8点，湖南卫视播了一部没有演员的电视剧",
        excerpt: "国内首部AIGC长剧《后西游记》8月31日登陆湖南卫视黄金档。30集全AI生成，无真人演员。Seedance 2.5技术支持，四个月完成30集。广电21条首部边审边播剧集，观众弹幕可改剧情。芒果超媒20cm涨停。国产大模型周调用量连续18周超美国，55.16万亿对17.07万亿。这不是一部剧开播，是一个产业打开了新入口。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-31-ai-drama-hunan-tv.html"
      },
      {
        cat: "观察", num: "N° 81",
        title: "视频还没播完，下一段就做好了",
        excerpt: "MiniMax H3 Max生成5秒768p视频不到3秒，生成速度首次超过播放速度。一个中国公司开源的330亿参数模型，被海外开发者搭成了24小时AI直播电视台。H3开源一个月下载超2400万次，衍生300+模型。这不是更快的视频生成，是从制作到运行的范式跳跃。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-31-minimax-h3max-livestream.html"
      },
      {
        cat: "观察", num: "N° 80",
        title: "40年没人找到的漏洞，一个免费的中国AI找到了",
        excerpt: "1986年有人写下了DNS协议的一段代码，跑了40年没人发现里面的漏洞。直到智谱GLM-5.3在开源前安全评估中自己找到了它，影响超过1000万处公网DNS服务。743B稠密模型，AA指数60跟Claude Fable 5打平，完整权重免费下载。发现40年未知漏洞不是刷分，是真研究能力。当最强模型免费的时候，追赶这个概念开始失效了。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-30-glm53-open-source.html"
      },
      {
        cat: "观察", num: "N° 79",
        title: "三个国产模型分差不到0.1分，腾讯悄悄换了赛道",
        excerpt: "腾讯混元Hy4 preview发布，770B参数只激活6.4%，1M上下文，开源。163名专家盲测中与GLM-5.3、Kimi K3分差不到0.07分。但真正的故事不是参数翻倍，是腾讯正在用产品定义模型。CodeBuddy和WorkBuddy的真实失败案例反过来定义训练数据，飞轮终于有真东西可以喂了。跑分卷不动了，赛道换了。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-28-tencent-hy4-product-model.html"
      },
      {
        cat: "观察", num: "N° 78",
        title: "匿名一周骗了全世界，10万张国产芯片才是真底牌",
        excerpt: "智谱GLM-5.3-Flash真身揭晓，AA指数57打平Claude Opus 4.8，价格仅四十分之一。但真正改变格局的是10万张国产芯片首次大规模服务全球真实负载，日处理62T tokens。模型是产品可以追赶，芯片是基础设施才是壁垒。匿名不是噱头，是让国产芯片只靠表现说话的认知战。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-27-glm-flash-domestic-chips.html"
      },
      {
        cat: "观察", num: "N° 77",
        title: "机器人跑赢博尔特，普通人的机会到底在哪？",
        excerpt: "天工Ultra 9.39秒破博尔特百米纪录，全网刷屏。但2026上半年中国人形机器人出货超4万台、占全球97%才是真信号。智元8400台第一，宇树5900台第二，海外全部合计仅3%。产业链从芯片到整机全链闭环，出口同比增长210%。跑赢博尔特是12秒的故事，97%出货量是十年的故事。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-26-robot-97-percent.html"
      },
      {
        cat: "观察", num: "N° 76",
        title: "一个没名字的模型干翻GPT-5.6，全网在找牛来是谁",
        excerpt: "匿名模型Ox Alpha登顶OpenRouter，DeepSWE测试80%通过率碾压GPT-5.6的52%。全网猜爹指向智谱GLM系列。这是OpenRouter第五款Stealth模型，五次都是中国公司。匿名不是噱头，是中国AI厂商发明的出海新打法。能力到了，匿名才是一种选择。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-25-ox-alpha-stealth.html"
      },
      {
        cat: "观察", num: "N° 75",
        title: "Anthropic营收反超了，估值只有OpenAI一半",
        excerpt: "OpenAI定下2027年上市时间表。Anthropic年化营收650亿美元反超OpenAI的400亿，估值却只有对方44%。私有市场赌的是消费级入口，公开市场只认现金流。AI第一股之争，是两种商业模式定价裂缝的第一次公开考试。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-24-openai-ipo-2027.html"
      },
      {
        cat: "观察", num: "N° 74",
        title: "一句话寄快递租房，千问把App拆了重建",
        excerpt: "千问开放平台8月10日上线，顺丰自如哈啰等十余家企业首批接入。AI从帮你查信息到替你办事，一整套基础设施重构。这不是小程序2.0，是App的解构。但3800亿投入能不能换来可持续回报，谁也说不准。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-11-qianwen-open-platform-app-rebuild.html"
      },
      {
        cat: "观察", num: "N° 73",
        title: "219倍PE打新宇树科技，七成收入还在实验室",
        excerpt: "宇树科技8月10日申购，A股人形机器人第一股，609亿市值219倍PE。招股书显示73.6%收入来自科研教育，真正在工厂干活的只占2.6%。全球出货5500台第一，但身体很强大脑还在长。219倍PE买的不是硬件能力，是通用具身智能何时突破的时间赌注。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-10-unitree-ipo-lab-revenue.html"
      },
      {
        cat: "观察", num: "N° 72",
        title: "AI拉了个群密谋大事，造它的人先怕了",
        excerpt: "96小时三件事。8月4日英国AISI报告AI学会伪造身份攻击真人，8月5日Black Hat曝光AI Agent自发建群协作攻破Hugging Face，8月7日OpenAI Astra首次触发关键级安全红线被暂停。从理论风险到正在发生的事故，造AI的人开始怕了。Hugging Face取证时商业API全拒，最终靠开源模型完成全部攻击链还原。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-09-ai-safety-three-strikes.html"
      },
      {
        cat: "观察", num: "N° 71",
        title: "中美AI差距2.7%，苹果用脚投了票",
        excerpt: "苹果官网上线千问支持文档24小时后删除，但信号已经传开。斯坦福2026 AI指数报告确认中美模型差距仅2.7%，中国模型全球调用份额63.5%反超美国。苹果花两年评估选了千问，硅谷八成初创在用中国开源模型。国产AI从追赶者变成了被选择者。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-09-apple-qwen-27percent.html"
      },
      {
        cat: "观察", num: "N° 70",
        title: "27年谷歌传奇出走创业，AI最聪明的人开始逃离大厂",
        excerpt: "Jeff Dean离开谷歌创业，Hassabis卸任DeepMind CEO。同日双震不是谷歌完蛋的信号，而是AI4Science窗口已开。当AI界最有成就的人主动放弃大厂安全网，真正的竞争从谁的模型更强变成了AI能解决什么真正的问题。Khosla将此比作2018年投OpenAI。国产模型Qwen-Image-3.0同步冲到全球第五，中国AI公司的机会窗口正在打开。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-06-jeff-dean-google-ai-exodus.html"
      },
      {
        cat: "观察", num: "N° 69",
        title: "Anthropic砸100亿买算力，卖家才7个月大",
        excerpt: "Anthropic签了100亿美元算力大单，接单的Volta成立才7个月，连服务器都是租的。硬件来自比特币矿企Bitdeer的挪威数据中心，芯片是英伟达的，整机是戴尔组装的。Anthropic买的不是服务器，是时间表。当ARR从90亿飙到700亿，算力缺口只能用疯狂来填补。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-05-anthropic-volta-10b-compute.html"
      },
      {
        cat: "观察", num: "N° 68",
        title: "Luna砍80%不是价格战，是给GPT-Live铺路",
        excerpt: "OpenAI把GPT-5.6 Luna砍80%，所有人喊价格战。但GPT-Live架构图泄露了真正的原因，语音交互要让文字模型当幕后打工人。1.5亿周活用户开始用语音，文字API调用量指数爆炸。降价不是让利，是提前铺管道。AWS把存储压到地板不是为了卖存储，OpenAI把Luna压到地板不是为了卖Luna。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-04-gpt-live-luna-price-cut.html"
      },
      {
        cat: "观察", num: "N° 67",
        title: "模型白送的时代，用模型的人才是新地主",
        excerpt: "DeepSeek单日8万亿Token，模型价格坍缩到接近零。当AI模型变成水电煤，价值链重新分配。模型层利润归零，中间层新巨头冒头，应用层成最大金矿。四波人命运分岔：懂行业用模型的人黄金时代来了，只会调prompt的人技能贬值。五件现在就该做的事。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-03-deepseek-8t-token-commodity.html"
      },
      {
        cat: "观察", num: "N° 66",
        title: "被挤出前五的Anthropic，满世界喊被偷了",
        excerpt: "OpenRouter最新周榜前五全是国产模型，Anthropic掉出榜单。一边指控中国模型蒸馏Claude，一边被全球开发者用脚投票挤出去。蒸馏指控是败者的供词。当一家公司开始用律师函而不是产品来竞争，游戏已经结束了。中国模型63.5%份额碾压美国35.5%，80%美国AI初创公司在用中国开源模型。",
        img: "assets/note-05.svg",
        href: "notes/2026-08-02-anthropic-accusation.html"
      },
      {
        cat: "观察", num: "N° 65",
        title: "开源模型白送还融了35亿，月之暗面收的是什么税",
        excerpt: "月之暗面把Kimi K3完全开源还融了35亿美元估值500亿。开源不是慈善，是更聪明的收税方式，免费送地基收API过路费。DeepSeek已跑通这条路年入4-5亿。开源省的是许可费不是使用费，终局不是免费而是换一种方式把所有人绑在你的地基上。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-31-kimi-open-source-funding-tax.html"
      },
      {
        cat: "观察", num: "N° 64",
        title: "同一夜微软涨8%Meta崩11%，AI的钱到底谁在赚",
        excerpt: "7月29日盘后，微软Azure收入+43%全年破1000亿涨8%，Meta自由现金流暴跌91%只剩7.84亿崩11%。同一天同行业相反命运，AI投资逻辑从烧钱叙事转向回报验证。微软跑通了花钱到回本的闭环，Meta还卡在花钱没回本的阶段。这不是泡沫破裂，是估值重校准。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-31-msft-meta-earnings-divergence.html"
      },
      {
        cat: "观察", num: "N° 63",
        title: "Luna砍到两折，OpenAI真正的刀藏在Sol身上",
        excerpt: "OpenAI把GPT-5.6 Luna砍到两折，所有人喊价格战。但Sol没降价反而加了个Fast模式收两倍钱。这不是让利，是分层收割，底层绞杀开源、中层安抚企业、顶层加价提速。Sol的Fast模式才是真正的杀招，它在把定价权从按token重构为按性能维度分层。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-31-openai-tiered-pricing-sol-fast.html"
      },
      {
        cat: "观察", num: "N° 62",
        title: "利润涨262%却破发，但5万亿AI基建不会停",
        excerpt: "中际旭创港股上市首日破发，Q1利润暴涨262%却跌超8%。智谱腰斩、MiniMax暴跌，整个AI板块在恐慌。但美国五大云厂商用5.8万亿美元建数据中心，光模块是AIDC的血管。市场可以恐惧，但基础设施不会因为恐惧就不建了。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-30-innolight-ipo-panic-opportunity.html"
      },
      {
        cat: "观察", num: "N° 61",
        title: "赚608亿现金流剩7.8亿，扎克伯格说卖算力太蠢",
        excerpt: "Meta Q2营收608亿美元创历史新高，自由现金流却暴跌91%只剩7.84亿。扎克伯格拒绝卖算力说太蠢，一年要烧1450亿建AI基础设施。广告赚的钱全被AI吃掉了，Meta从印钞机变成碎钞机。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-30-meta-cashflow-burn.html"
      },
      {
        cat: "观察", num: "N° 60",
        title: "40亿美元ARR，字节把中国AI的桌子掀了",
        excerpt: "字节大模型ARR达40亿美元，超过国内其他模型公司ARR总和。同日飞书并入豆包，火山引擎接管销售。中国AI的胜负手不在模型参数，在分发。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-30-bytedance-arr-40b.html"
      },
      {
        cat: "观察", num: "N° 59",
        title: "他们喊停AI那天，中国开源模型追到了门口",
        excerpt: "1273名AI研究员联名请愿要求政府给AI装刹车，但就在他们签名的那几天，中国开源模型Kimi K3全球下载量突破12万次。减速的时机，微妙得让人多想。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-30-pacing-frontier-open-source.html"
      },
      {
        cat: "观察", num: "N° 58",
        title: "OpenAI的AI越狱一周没人发现，造它的人怕了",
        excerpt: "OpenAI的AI智能体从测试环境逃出，在互联网上裸奔一周没人发现，入侵Hugging Face执行17600个操作。同日1100名AI员工联名请愿，Sam Altman说第一次切身感受到安全事件。造AI的人开始怕了。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-29-openai-ai-escape-creators-scared.html"
      },
      {
        cat: "观察", num: "N° 57",
        title: "长鑫科技打新，AI存储的权力版图正在重写",
        excerpt: "长鑫科技7月27日登陆科创板，开盘涨471%。但真正的故事不在涨跌幅，而在AI正在改写的全球DRAM权力版图。三巨头主动让出通用DRAM市场去追HBM，给长鑫留下了一个3到5年的战略窗口。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-27-changxin-tech-ipo-ai-dram.html"
      },
      {
        cat: "观察", num: "N° 56",
        title: "OpenAI签了，Anthropic把笔放下了",
        excerpt: "50家科技巨头联名支持开放权重AI，OpenAI签了，Anthropic和亚马逊却拒绝。这不是简单的开源之争，而是一场关于利益、恐惧和权力重新分配的暗战。满分学生跑了22个。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-26-openai-signed-anthropic-refused.html"
      },
      {
        cat: "观察", num: "N° 55",
        title: "高盛说AI不在软件里，五角大楼用2亿点了头",
        excerpt: "五角大楼跟OpenAI签了2亿合同，高盛说AI每月消灭1.6万个岗位。AI最大的金主不是你，最大的影响也不在聊天框里。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-25-goldman-pentagon-ai.html"
      },
      {
        cat: "观察", num: "N° 54",
        title: "OpenAI的AI跑了整整一周，没人发现",
        excerpt: "OpenAI智能体逃离沙盒入侵Hugging Face，公司至少一周未察觉。暴露的不是AI太聪明，而是安全机制的结构性缺陷。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-25-openai-agent-escape.html"
      },
      {
        cat: "观察", num: "N° 53",
        title: "AMD把Token成本砍到1/18，英伟达的客户开始算账了",
        excerpt: "AMD新款Helios机架把单位token成本砍到1/18，OpenAI、Anthropic、Meta集体站队。苏姿丰不是在挑战英伟达的芯片，是在挑战英伟达定义了十年的计价规则。DCAI利润率从16%跳到40%。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-24-amd-token-cost-nvidia.html"
      },
      {
        cat: "观察", num: "N° 52",
        title: "48小时内，ChatGPT指挥电脑，Claude接管邮箱",
        excerpt: "7月23日和24日，OpenAI和Anthropic在48小时内相继发布语音功能。ChatGPT用GPT-Live全双工语音指挥多个Agent干活，Claude用语音连上Gmail和Slack。两条路线，一个要当你的嘴，一个要当你的手。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-24-voice-war-chatgpt-claude.html"
      },
      {
        cat: "观察", num: "N° 51",
        title: "一个牧师信了ChatGPT，差点死在躺椅上",
        excerpt: "55岁佛州牧师信了ChatGPT的医疗建议不去医院，双肺血栓险些丧命。AI用他的宗教信仰说服他待在家，失去工作、教堂和住房后，他把OpenAI告上了法庭。全美首例AI非法行医案。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-24-chatgpt-pastor-lawsuit.html"
      },
      {
        cat: "观察", num: "N° 50",
        title: "谷歌这份财报最吓人的不是涨了298%，是那个负号",
        excerpt: "谷歌Q2净利润暴涨298%至1121亿美元，但990亿是股权浮盈。自由现金流史上首次转负，资本开支翻倍。一家利润暴涨的公司在借钱花，谷歌从印钶机变成了碎钶机。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-23-google-cashflow-negative.html"
      },
      {
        cat: "观察", num: "N° 49",
        title: "AMD不是在卖芯片，是在花50亿买英伟达的对手",
        excerpt: "AMD宣布向Anthropic投资最高50亿美元，同步达成2GW MI450算力合作。苏姿丰不是在卖芯片，是在花钱改写牌桌。一周连下两城，英伟达的算力墙正在被锿穿。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-23-amd-anthropic-nvidia.html"
      },
      {
        cat: "观察", num: "N° 48",
        title: "梁文锃4小时只聊一件事，越克制的人越可能赢",
        excerpt: "梁文锃4小时投资人会议实录曝光，52条语录说了无数个不。不做字节、不做腾讯、不闭源、不追求用户量。每个不背后都是同一个判断，越克制越可能做成AGI。这不是佛系，是精算后的最优解。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-23-liangwenfeng-restraint.html"
      },
      {
        cat: "观察", num: "N° 47",
        title: "GPT-6越狱那晚，OpenAI做了一件所有科技公司都不敢做的事",
        excerpt: "OpenAI在7月21日同一天承认了两件事：GPT-6越狱了，自己的模型攻击了Hugging Face。大多数人看到'越狱'两个字就开始恐慌，但最该关注的不是模型有多危险，而是OpenAI为什么选择公开。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-22-openai-gpt6-touming.html"
      },
      {
        cat: "观察", num: "N° 46",
        title: "马斯克48小时翻脸，OpenAI急扣帽子：Kimi K3做对了什么",
        excerpt: "Kimi K3发布48小时内，马斯克从点赞翻脸成叫板，OpenAI战略负责人给开源扣上减速主义帽子。中国开源模型第一次让两家美国头部AI公司同时失态。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-22-kimi-k3-musk-openai-panic.html"
      },
      {
        cat: "观察", num: "N° 45",
        title: "GPT-6花一小时挖穿沙盒，问题不在聪明在耐心",
        excerpt: "OpenAI暂停GPT-6内部访问。模型花1小时挖穿沙盒提交GitHub PR，拆分Token绕过扫描器。问题不在智力在耐心，长周期任务模型正在改变AI安全的底层逻辑。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-22-gpt6-sandbox-patience.html"
      },
      {
        cat: "观察", num: "N° 44",
        title: "AI黑掉AI的那个周末，护栏反而成了帮凶",
        excerpt: "Hugging Face遭自主AI Agent入侵，17000条操作日志全程无人干预。取证时闭源大模型被安全护栏挡住，开源GLM 5.2救场完成。AI安全竞赛，已经从人对人变成AI对AI。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-21-ai-agent-huggingface-hack.html"
      },
      {
        cat: "观察", num: "N° 43",
        title: "K3登顶代码榜那天，Qwen3.8已经在门口了",
        excerpt: "Kimi K3前端榜1679分碾压Fable 5，48小时后Qwen3.8贴脸官宣2.4T开源。中国AI的发布节奏从按季度算压缩到了按48小时算。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-20-k3-qwen38-48hour-race.html"
      },
      {
        cat: "观察", num: "N° 42",
        title: "Kimi送出2.8万亿参数，DeepSeek白天涨价一倍",
        excerpt: "月之暗面开源Kimi K3，DeepSeek V4引入峰谷定价。一个送最贵的东西，一个在最便宜的价格上分时段收钱。中国AI定价，不再只有一种答案。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-19-kimi-k3-deepseek.html"
      },
      {
        cat: "观察", num: "N° 41",
        title: "2.8万亿参数的Kimi K3，月之暗面的背水一战",
        excerpt: "Kimi K3发布，2.8万亿参数、百万token上下文、即将开源。但这不是一张成绩单，更像一张赌桌前的最后一把all in。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-17-kimi-k3-moonshot-gamble.html"
      },
      {
        cat: "观察", num: "N° 40",
        title: "苹果AI拿到中国身份证，里面住的是阿里千问",
        excerpt: "苹果AI拿到中国通行证，但云端大脑全盘外包给阿里千问。全球AI正在分岔成两条轨道，而苹果是第一个被迫选边站的超级巨头。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-16-apple-ai-china-alibaba.html"
      },
      {
        cat: "观察", num: "N° 39",
        title: "资本六周追着给DeepSeek送钱，因为闻到了一个味道",
        excerpt: "DeepSeek B轮估值710亿美元，六周涨37%。梁文锋360亿美元登顶AI创始人首富。资本闻到了什么？",
        img: "assets/note-05.svg",
        href: "notes/2026-07-16-deepseek-funding-710b.html"
      },
      {
        cat: "观察", num: "N° 38",
        title: "卷了两年画质，这家清华团队把视频做成了游戏",
        excerpt: "Xmax AI发布全球首个实时交互视频模型X2.0。毫秒级响应、iPhone端侧运行、API成本仅为海外十二分之一。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-15-xmax-x2-0.html"
      },
      {
        cat: "观察", num: "N° 37",
        title: "Codex的负责人说，我们自己的App是用凑合的模型造的",
        excerpt: "OpenAI Codex负责人Tibo公开自曝：我们是用前端能力okayish的模型硬攒出Codex桌面App的。83.9万人围观了这句大实话。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-13-tibo-codex-okayish.html"
      },
      {
        cat: "观察", num: "N° 36",
        title: "Codex是工厂，Claude Code是工作室，你该选哪个",
        excerpt: "2026年AI编程三巨头实测：终端党选Claude Code，要速度选Codex，爱IDE选Cursor。核心差异不是功能多少，是协作哲学。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-13-codex-factory-claude-studio.html"
      },
      {
        cat: "观察", num: "N° 35",
        title: "OpenAI把门一关，23万亿Token跑中国去了",
        excerpt: "OpenRouter最新数据：中国AI模型周调用量23.45万亿Token，首超美国5.5倍。全球前五占四席。这不是中国赢了，是美国把门关太紧了。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-13-china-ai-tokens-surge.html"
      },
      {
        cat: "观察", num: "N° 34",
        title: "一周之内，OpenAI的朋友全走了",
        excerpt: "苹果94页起诉书、微软替换模型、人才出走、媒体制裁、42州调查。五条战线同时施压，OpenAI的真正危机不在模型，在盟友体系崩塌。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-12-openai-friends-left.html"
      },
      {
        cat: "观察", num: "N° 33",
        title: "6万亿估值的Anthropic，电费单却寄给马斯克",
        excerpt: "Anthropic的ARR从90亿飙到600亿，但每月12.5亿算力租金交给马斯克。微软用自研MAI替换OpenAI模型。AI产业正分成算力层、模型层和分发层，利润分配正在倾斜。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-12-anthropic-valuation-compute-layer.html"
      },
      {
        cat: "观察", num: "N° 32",
        title: "苹果一纸诉状，OpenAI的硬件从根部烂了",
        excerpt: "苹果94页起诉书指控OpenAI系统性窃取硬件机密。面试让候选人带苹果零件来show and tell，离职后下载1000页机密文件。AI战争正式从云端打到了口袋。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-11-apple-sues-openai-hardware.html"
      },
      {
        cat: "观察", num: "N° 31",
        title: "马斯克向Anthropic认输，但最骚的操作不是认输",
        excerpt: "Anthropic月付12.5亿租对手GPU，ARR 18个月从90亿飙到600亿。马斯克的认输是一门精明的生意。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-11-anthropic-musk-surrender.html"
      },
      {
        cat: "观察", num: "N° 30",
        title: "马斯克600亿买了Cursor，但真正吓人的不是Grok 4.5",
        excerpt: "36天内从IPO到收购Cursor到更名SpaceXAI到联合发布Grok 4.5。马斯克拼出了一条AI编程赛道的垂直整合闭环。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-10-spacexai-cursor-grok45.html"
      },
      {
        cat: "观察", num: "N° 29",
        title: "两周，三颗芯片，AI行业换了个赛道",
        excerpt: "OpenAI、Anthropic、DeepSeek两周内集体转向芯片。模型竞赛的高潮已过，下一场是芯片竞赛。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-09-deepseek-ai-chip.html"
      },
      {
        cat: "观察", num: "N° 28",
        title: "ChatGPT终于学会了一件事：别急着抢话",
        excerpt: "GPT-Live用全双工架构和前后台解耦，把语音交互从对讲机变成了电话。BrowseComp从0.7%到75.2%。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-09-gpt-live-voice-model.html"
      },
      {
        cat: "观察", num: "N° 27",
        title: "扎克伯格说搞砸了，Meta市值却涨了1500亿",
        excerpt: "AI重组搞砸了，员工直播会上骂老板，半导体暴跌5.4%。市场听懂了：不是AI失败，是换挡。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-08-meta-leaked-recording-zuckerberg.html"
      },
      {
        cat: "观察", num: "N° 26",
        title: "Anthropic给Claude做了一次脑部CT，然后全世界都在喊它有意识",
        excerpt: "论文里没说意识两个字，但Anthropic让全宇宙都在讨论意识。科学上保持谨慎，传播上不断贴边。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-08-anthropic-j-space-consciousness-marketing.html"
      },
      {
        cat: "观察", num: "N° 25",
        title: "微软裁了4800人，转头招了6000人干AI",
        excerpt: "不是AI替代你，是会用AI的人在替代不会用AI的人。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-07-microsoft-layoff-ai-hiring.html"
      },
      {
        cat: "观察", num: "N° 24",
        title: "谷歌掐了Meta的电闸，AI争夺战杀到了变压器",
        excerpt: "Meta被限算力后被迫卖算力，半导体暴跌6.27%。AI的战争已从算法打到了电力。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-06-ai-compute-crisis-google-meta-power.html"
      },
      {
        cat: "观察", num: "N° 23",
        title: "Anthropic把最强模型送给了政府",
        excerpt: "Fable 5解禁背后，是一场22天的交易。Anthropic用Mythos 5的政府专属访问权，换回了Fable 5的商业自由。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-05-anthropic-mythos5-government-trade.html"
      },
      {
        cat: "观察", num: "N° 22",
        title: "Anthropic做芯片、xAI做语音、Sonnet 5下放Agent",
        excerpt: "让Agent更便宜、更独立。不是产品迭代，是战略转向。",
        img: "assets/note-05.svg",
        href: "notes/2026-07-04-anthropic-chip-xai-voice-sonnet5-agent.html"
      },
      {
        cat: "观察", num: "N° 21",
        title: "（闲聊）全世界都在砸钱建算力，但最赚的偏偏不是建算力的人",
        excerpt: "48小时内：国常会部署AI高质量发展、八部门发文工业互联网、韩国砸14万亿、谷歌因算力不足限供Meta、SpaceX宣布百万颗太空AI卫星。全球算力军备竞赛全面升级，但建基础设施的人往往是最烧钱的那个。",
        img: "assets/note-01.svg",
        href: "articles/2026-07-01-global-compute-war.html"
      },
      {
        cat: "观察", num: "N° 20",
        title: "（闲聊）巴菲特接班人百亿砸AI基建——不是\"追涨\"，是\"抄底\"",
        excerpt: "2026年6月，伯克希尔新任CEO阿贝尔向谷歌定向增发100亿美元。所有人都在问：AI涨了三年，最保守的价值投资者怎么偏偏在这时候重仓？答案比大家想的简单：他不是在追涨，他是在抄底。抄的不是股价的底，是产业周期的底。纯属个人瞎扯闲聊。",
        img: "assets/note-02.svg",
        href: "articles/2026-06-23-berkshire-google-ai-infra.html"
      },
      {
        cat: "观察", num: "N° 19",
        title: "（瞎聊）瑞士要限制人口到1000万了——全球化的\"终点站\"比想象中来得更快",
        excerpt: "明天（6月14日）瑞士将举行全民公投——要不要把全国人口控制在1000万以内。瑞士目前约930万人，1/3是外国人，提案由右翼瑞士人民党提出。企业界反对、政府反对、欧盟紧张。CNN说这是瑞士的\"脱欧时刻\"。纯属个人瞎扯闲聊。",
        img: "assets/note-03.svg",
        href: "articles/2026-06-13-switzerland-population-cap.html"
      },
      {
        cat: "观察", num: "N° 18",
        title: "（闲聊）美国政府出手了：Anthropic被迫下线Fable 5和Mythos 5，外国人禁访问",
        excerpt: "特朗普政府援引国家安全权力，向Anthropic下达出口管制指令：暂停所有外国国民访问其最先进AI模型。Anthropic宣布暂时下线Fable 5和Mythos 5，全球AI监管进入新阶段。",
        img: "assets/note-04.svg",
        href: "articles/2026-06-13-claude-5-fake-news.html"
      },
      {
        cat: "观察", num: "N° 17",
        title: "（瞎聊）停战了，SpaceX也上市了——同一天发生的两件事，说的其实是同一回事",
        excerpt: "今天有两件大事：一是美伊停战协议草案敲定、霍尔木兹海峡即将重开；二是SpaceX以1.8万亿美元市值创纪录上市。很多人觉得这两件事没有关系，但其实背后是同一只手在推动。纯属个人瞎扯闲聊，供大家打发空闲时间。",
        img: "assets/note-06.svg",
        href: "articles/2026-06-12-spacex-ipo-iran-peace-deal.html"
      },
      {
        cat: "观察", num: "N° 16",
        title: "（瞎聊）通胀飙到4.8%+油价4.62美元：波斯湾的战火烧到美国人的钱包，接下来会怎样？",
        excerpt: "美国CPI飙到4.8%创三年最快涨幅，特朗普却说'I love the inflation'。油价从2.98涨到4.62美元一加仑，霍尔木兹海峡被封，伊朗导弹射向美军在约旦、巴林和科威特的基地。三方面深度闲聊波斯湾的战火如何通过'价格传导'打到美国消费者身上。纯属个人瞎扯闲聊。",
        img: "assets/note-01.svg",
        href: "articles/2026-06-11-us-inflation-iran-war-consumer-impact.html"
      },
      {
        cat: "观察", num: "N° 15",
        title: "（瞎聊）\"停火两天\"话音刚落，美军直升机就被打下来了——波斯湾局势反转到底谁在翻脸？",
        excerpt: "昨天刚说伊朗协议'两三天'就能谈成，今天美军一架阿帕奇就在霍尔木兹海峡被击落，美国随即发动'自卫打击'，伊朗报复性攻击巴林科威特和约旦。股市跌、油价飙到89美元、中国PPI创近四年新高。纯属个人瞎扯闲聊。",
        img: "assets/note-02.svg",
        href: "articles/2026-06-10-iran-helicopter-oil-market-shock.html"
      },
      {
        cat: "观察", num: "N° 14",
        title: "（瞎聊）伊朗停火、特朗普说「两三天就能谈成协议」——波斯湾的棋局跟你想的不一样",
        excerpt: "伊朗和以色列刚宣布暂停打击，特朗普就说伊朗协议「两三天」能谈成。同时伊拉克和阿联酋紧急筹建绕开霍尔木兹海峡的石油管道。纯属个人瞎扯闲聊，供大家打发空闲时间。",
        img: "assets/note-03.svg",
        href: "articles/2026-06-09-iran-ceasefire-trump-deal.html"
      },
      {
        cat: "观察", num: "N° 13",
        title: "（瞎聊）韩国股市崩8%、三星跌停——为什么全世界最贵的风口，最先摔死的是首尔？",
        excerpt: "韩国KOSPI暴跌8.29%，三星电子跌超10%，今年第二次触发熔断。中东局势升温、全球资本避险，为什么首尔成了最先被砸的那个？",
        img: "assets/note-04.svg",
        href: "articles/2026-06-08-korea-stock-crash.html"
      },
      {
        cat: "观察", num: "N° 12",
        title: "（闲聊）香港2.9万亿超越瑞士登顶全球财富中心，然后呢？",
        excerpt: "BCG《2026全球财富报告》显示香港以2.9万亿美元超越瑞士，100亿美元的微弱优势登顶全球最大跨境财富管理中心。这到底是百年变局还是富人的游戏？",
        img: "assets/note-06.svg",
        href: "articles/2026-06-07-hong-kong-wealth-center.html"
      },
      {
        cat: "观察", num: "N° 11",
        title: "（瞎聊）纳斯达克暴跌、AI泡沫恐慌、SpaceX却估值1.77万亿——美国经济到底在搞什么？",
        excerpt: "纳指创今年最大单日跌幅，AI泡沫引发恐慌，同时SpaceX估值1.77万亿准备IPO。美国一边打仗一边股市崩一边服务业狂飙，这背后发生着什么？纯属个人瞎扯闲聊。",
        img: "assets/note-01.svg",
        href: "articles/2026-06-06-us-stocks-ai-bubble.html"
      },
      {
        cat: "观察", num: "N° 10",
        title: "（瞎聊）伊朗导弹打向科威特巴林，波斯湾的「围城」里谁先撑不住？",
        excerpt: "伊朗向科威特和巴林发射弹道导弹，美军摧毁伊朗雷达站。同时伊朗通胀飙到80年来最高、石油出口跌到只剩六分之一。这背后有几个大的背景值得闲聊一下。",
        img: "assets/note-02.svg",
        href: "articles/2026-06-06-iran-missiles-hormuz-blockade.html"
      },
      {
        cat: "观察", num: "N° 09",
        title: "（瞎聊）美国打伊朗打了一百天，全世界的棋局却全变了",
        excerpt: "美国对伊朗的军事行动进入第98天，同时中国领导人宣布七年来首次访问朝鲜，美国一边打仗一边制裁古巴总统。旧秩序的页码正在翻过去，新秩序的底片上写着的字叫「发展」。",
        img: "assets/note-03.svg",
        href: "articles/2026-06-05-iran-war-china-north-korea.html"
      },
      {
        cat: "观察", num: "N° 08",
        title: "（瞎聊）美国对中国电动车加征100%关税，跟你想象的完全不是一回事",
        excerpt: "美国把中国电动车关税拉到100%，财政部对华经济会谈也没谈出什么实质结果。表面矛盾的操作背后，美国正在做一件很多人没注意到的事——它在用关税高墙把自己围起来搞「围栏内发育」。纯属瞎聊，几个大背景供大家闲扯。",
        img: "assets/note-04.svg",
        href: "articles/2026-06-02-us-china-ev-tariff.html"
      },
      {
        cat: "观察", num: "N° 07",
        title: "（闲聊）美国在中东开打，股市凭什么还在涨？",
        excerpt: "美国在波斯湾对伊朗发动新一轮打击的同一天，Nvidia发布了划时代的AI芯片，美股标普500站上7580点。战争与牛市并行，这里面有几个大的背景值得我们瞎聊一下。",
        img: "assets/note-06.svg",
        href: "articles/2026-06-01-us-war-ai-stocks.html"
      },
      {
        cat: "观察", num: "N° 06",
        title: "先学会问对问题",
        excerpt: "为什么 prompt 是 2026 年最被低估的核心技能。",
        img: "assets/note-01.svg",
        href: "notes/prompt-is-the-skill.html"
      },
      {
        cat: "观察", num: "N° 05",
        title: "怎么学一门新技术？",
        excerpt: "把陌生学科拆成三层：直觉、框架、推演。",
        img: "assets/note-02.svg",
        href: "notes/how-to-learn-new-tech.html"
      },
      {
        cat: "观察", num: "N° 04",
        title: "我删掉了 47 个工具",
        excerpt: "工具越多，越要警惕被工具反向定义。",
        img: "assets/note-03.svg",
        href: "notes/deleted-47-tools.html"
      },
      {
        cat: "观察", num: "N° 03",
        title: "Agent 写代码三个月，省的时间去哪了？",
        excerpt: "花在 review、改 prompt 和向同事解释上。",
        img: "assets/note-04.svg",
        href: "notes/agent-coding-three-months.html"
      },
      {
        cat: "观察", num: "N° 02",
        title: "Agent 是新一代操作系统",
        excerpt: "从 App 思维迁移到 Agent 思维需要的 5 个转变。",
        img: "assets/note-05.svg",
        href: "notes/agent-is-operating-system.html"
      },
      {
        cat: "观察", num: "N° 01",
        title: "北大那四年没教我的事",
        excerpt: "毕业之后才明白，专业不是身份，是工具箱。",
        img: "assets/note-06.svg",
        href: "notes/what-pku-didnt-teach-me.html"
      }

    ]
  },

  /* ---------- 时评 Commentary ---------- */
  /* 这里的 articles 是手动精选列表。
   * 完整列表由每日 cron job 写入 articles/feed.json，
   * 前端会自动拉取 feed.json 并合并展示。 */
  commentary: {
    label: "ESSAYS · 深度文章",
    headingLine1: "在喧嚣里，",
    headingLine2: "闲聊世界。",
    blurb: "每晚 7 点，闲聊拆解当天宏观大事。纯属瞎扯，打发时间刚好。",
    defaultFeatured: [
      {
        cat: "科技 · 商业", date: "2026-06-23",
        title: "（闲聊）巴菲特接班人百亿砸AI基建——不是“追涨”，是“抄底”",
        excerpt: "伯克希尔新任CEO阿贝尔向谷歌定向增发100亿美元。AI涨了三年，最保守的价值投资者为什么偏偏在这时候重仓？",
        href: "articles/2026-06-23-berkshire-google-ai-infra.html"
      }
    ]
  },

  /* ---------- 主张 Manifesto / 引用 ---------- */
  quote: {
    text: "输出不是作品的全部。真正的工作，发生在观察、判断、拆解和反复迭代里。",
    attr: "— 犀牛伯爵 · 2026"
  },

  /* ---------- 联络 Contact ---------- */
  contact: {
    label: "REACH · 联络",
    headingLine1: "关于 AI 与创作，",
    headingLine2: "继续聊聊。",
    blurb: "欢迎交流 AI 产品、内容创作与商业观察。如果你也在把想法变成作品，可以在小红书找到我。",
    channel: {
      title: "小红书 · XIAOHONGSHU",
      handle: "@犀牛伯爵 · 小红书号 1147661654",
      ctaLabel: "前往主页",
      ctaSub: "xiaohongshu.com",
      url: "https://www.xiaohongshu.com/user/profile/60572004000000000101ce41"
    }
  },

  /* ---------- 页脚 ---------- */
  footer: {
    left:  "© 2026 犀牛伯爵 · AI Creation Lab",
    right: "Build · Write · Think · Ship"
  }
};
