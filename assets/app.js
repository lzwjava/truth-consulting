/* Truth Consulting — bilingual one-pager. No dependencies. */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ------------------------------------------------------------------ *
   * Copy
   * ------------------------------------------------------------------ */

  const META = {
    en: {
      title: 'Truth Consulting — Digital Problems, Fixed',
      desc: 'A repair shop for digital problems: phones, computers, software, servers, Wi-Fi, AI — plus myopia, IELTS and visas. Send screens, photos or logs; we diagnose it and fix it. Quoted first, from 30 CNY per problem. If we can\'t fix it, you don\'t pay.',
    },
    zh: {
      title: '求真咨询 Truth Consulting — 数码问题，修到好',
      desc: '一家维修店，只不过修的是问题。手机、电脑、软件、服务器、网络、AI，还有近视、雅思托福、签证与出行。发屏幕、照片或日志过来，我们定位问题并修好。先报价，每个问题 30 元起。修不好，不收钱。',
    },
  };

  const ZH = {
    'a11y.skip': '跳到正文',

    'brand.name': '求真咨询',
    'brand.tag': 'AI、软件、信息问题，欢迎咨询',

    'nav.free': '免费资源',
    'nav.problems': '能修什么',
    'nav.prices': '价格',
    'nav.who': '谁来修',
    'nav.why': '为什么选我们',
    'nav.ask': '怎么开工',
    'nav.cta': '说说哪里不对',

    'hero.badge': '线上维修店——AI、软件、信息有问题，欢迎直接问',
    'hero.t1': '把问题摆出来。',
    'hero.t2': '我们修到好。',
    'hero.sub':
      '手机卡在白苹果，笔记本风扇停不下来？软件装不上，Wi-Fi 每十分钟断一次，服务器凌晨两点挂了？' +
      '把设备、屏幕或者报错发过来——我们找出真正的问题，然后动手修好。' +
      '不是解释几句听起来对的答案，是让它真的能用。',
    'hero.cta1': '微信上发过来',
    'hero.cta2': 'WhatsApp',
    'hero.cta3': '发邮件',
    'hero.p1': '每个问题 30 元起',
    'hero.p2': '先报价',
    'hero.p3': '修不好，不收钱',

    'ticket.label': '编号 0001',
    'ticket.desc': '一个问题进去。<br>修好能用出来。',
    'ticket.note': '文字、照片、共享屏幕 · 当天回复',
    'ticket.stamp': '已付',

    'free.eyebrow': '付费之前，先免费看',
    'free.title': '我们知道的东西，<br>大部分早就免费放出来了。',
    'free.sub': '不用注册，没有付费墙。读、看、问，随你——然后你再决定要不要找个真人。',
    'free.badge': '完全免费',

    'problems.eyebrow': '柜台清单',
    'problems.title': '大家都会带什么来',
    'problems.sub': '大多数人带来的，是搁了几个月、一直在烦人的小毛病。',
    'problems.note':
      '清单没有列全。你的问题不在上面，也算数——带来就是了。' +
      '一半的价值在于把问题说清楚，而这一半是免费的。',

    'prices.eyebrow': '价格',
    'prices.title': '三十块到三千，就这么简单。',
    'prices.sub': '决定价格的就两件事：要花多久，有多难。开工前先给你报价，报多少就付多少。价格以人民币计。',
    'prices.n1.t': '先报价，不搞意外。',
    'prices.n1.d': '复杂活儿先给书面固定报价。如果比预想的简单，就按更低一档收。',
    'prices.n2.t': '广州上门 300 元起。',
    'prices.n2.d':
      '市内交通已含。设备不限：手机、笔记本、服务器、路由、NAS、游戏机、相机、显卡——同一套档位，同一套规则。',
    'prices.n3.t': '修不好，不收钱。',
    'prices.n3.d': '任何档位都一样。没有例外，没有小字。',

    'who.eyebrow': '谁来修',
    'who.title': '我，和我的实习生——每个解决方案都由我把关。',
    'who.sub': '每个诊断和修法，到你手上之前都被检查过。简单交代一下你在跟谁说话：',
    'who.name': '李智维',
    'who.role': '创始人 · 广州',

    'why.eyebrow': '一个合理的问题',
    'why.title': '为什么不用 ChatGPT 直接问？',
    'why.sub': '很多时候确实该问它——查个定义、写个初稿、要段通用代码。我们处理的是它已经失手的那些情况。',
    'why.col1': '聊天机器人',
    'why.col2': '我们',

    'ask.eyebrow': '怎么开工',
    'ask.title': '把问题带来，我们看一眼。',
    'ask.contact.title': '发过来，两分钟的事。',
    'ask.contact.sub': '我们回一个诊断、怎么修，还有一个价格。你决定。',
    'ask.contact.m1': '微信、WhatsApp、腾讯会议、Zoom、Google Meet、电话——你手边开着哪个就用哪个。',
    'ask.contact.m2':
      '以上都支持共享屏幕。共享电脑、手机或平板，我们看到的就是你看到的。',
    'ask.contact.wechat': '微信',
    'ask.contact.whatsapp': 'WhatsApp',
    'ask.contact.phone': '电话',
    'ask.contact.email': '邮箱',
    'ask.contact.qr': '二维码',
    'ask.contact.qrCap': '扫码加我',

    'scope.eyebrow': '服务范围与合规',
    'scope.title': '什么接，什么不接。',

    'footer.legal':
      '求真咨询是广州知微深算信息技术有限公司（Zhiwei DeepComputing）面向个人用户的品牌，由我和我的实习生从广州交付。',
    'footer.course1': 'AI 课程：从神经网络到 Agent',
    'footer.course2': '课程合集：近视、英语、孩子、数字生活',
    'footer.top': '回到顶部 ↑',
  };

  /* ------------------------------------------------------------------ *
   * Data
   * ------------------------------------------------------------------ */

  const FREE = [
    {
      icon: '📚',
      href: 'https://lzwjava.com',
      domain: 'lzwjava.com',
      name: { en: 'Blog & notes', zh: '博客与笔记' },
      stat: '15,000+',
      cap: {
        en: 'notes, plus 400+ original posts.',
        zh: '条笔记，另有 400+ 篇原创文章。',
      },
      cta: { en: 'Read', zh: '去读' },
    },
    {
      icon: '▶️',
      href: 'https://www.youtube.com/channel/UC-jqwnFwWOS4ydgTsQR-9ZQ',
      domain: 'YouTube',
      name: { en: 'YouTube', zh: 'YouTube' },
      stat: '20+',
      cap: {
        en: 'videos: building, fixing, explaining.',
        zh: '个视频：边搭、边修、边讲。',
      },
      cta: { en: 'Watch', zh: '去看' },
    },
    {
      icon: '📡',
      href: 'https://funlive.io/#/lives',
      domain: 'funlive.io',
      name: { en: 'FunLive', zh: 'FunLive 直播' },
      stat: '100+',
      cap: {
        en: 'live sessions and replays — partly free to watch.',
        zh: '场直播和回放，部分免费看。',
      },
      note: { en: 'GitHub login supported', zh: '支持 GitHub 登录' },
      cta: { en: 'Tune in', zh: '去看直播' },
    },
    {
      icon: '🐳',
      href: 'https://weibo.com/zhiweilee',
      domain: 'weibo.com/zhiweilee',
      name: { en: 'Weibo', zh: '微博' },
      stat: '100+',
      cap: {
        en: 'posts, threads and short takes.',
        zh: '条内容、长贴和随手想法。',
      },
      cta: { en: 'Follow', zh: '去关注' },
    },
    {
      icon: '🐙',
      href: 'https://github.com/lzwjava',
      domain: 'github.com/lzwjava',
      name: { en: 'GitHub', zh: 'GitHub' },
      stat: '150+',
      cap: {
        en: 'open-source projects, free to clone.',
        zh: '个开源项目，随便克隆。',
      },
      cta: { en: 'Browse code', zh: '看代码' },
    },
    {
      icon: '💬',
      href: 'https://deepwiki.com/lzwjava/jekyll-ai-blog',
      domain: 'deepwiki.com',
      name: { en: 'DeepWiki', zh: 'DeepWiki' },
      stat: { en: 'Ask', zh: '问它' },
      cap: {
        en: 'the whole blog, as an AI you can question.',
        zh: '整个博客变成一个能追问的 AI。',
      },
      cta: { en: 'Ask it anything', zh: '问到底' },
    },
  ];

  const CATEGORIES = [
    {
      id: 'eyes', icon: '👓',
      name: { en: 'Myopia', zh: '近视' },
      items: [
        { en: 'My prescription went from -3.00 to -4.50 in a year — why?', zh: '一年里度数从 300 涨到 450，为什么？' },
        { en: 'My glasses feel too strong when I work on a screen all day.', zh: '对着屏幕工作一天，眼镜就觉得太冲。' },
        { en: 'I get headaches by 4 pm every day. Is it my glasses?', zh: '每天下午四点就开始头痛，是眼镜的问题吗？' },
        { en: 'How do I measure my own prescription at home without an optometrist?', zh: '不去验光师那儿，怎么在家自测度数？' },
        { en: 'Is -1.50 below full prescription too much, or not enough?', zh: '比足矫低 150 度，是低多了还是不够？' },
        { en: 'Progressives made me dizzy. Was I wearing them wrong?', zh: '渐进片戴得头晕，是我戴的方式不对吗？' },
        { en: "My kid's prescription is climbing fast. What can I actually do?", zh: '孩子度数涨得快，我到底能做什么？' },
        { en: 'How risky is driving with under-corrected glasses, really?', zh: '戴欠矫的眼镜开车，风险到底有多大？' },
        { en: "Everyone says 'just wear your full prescription.' Why do I doubt it?", zh: '所有人都说“就按足矫戴”，我为什么总觉得不对？' },
      ],
    },
    {
      id: 'phones', icon: '📱',
      name: { en: 'Phones', zh: '手机' },
      items: [
        { en: "iPhone stuck on the Apple logo and won't boot.", zh: 'iPhone 卡在白苹果，开不了机。' },
        { en: 'Android in a boot loop after an update.', zh: '安卓升级之后一直重启。' },
        { en: 'Battery drops 30% in an hour with the screen off.', zh: '息屏一小时掉电 30%。' },
        { en: "Storage is full and I can't even update the system.", zh: '存储满了，系统都更新不了。' },
        { en: "Screen was replaced, now Face ID doesn't work.", zh: '换过屏，现在 Face ID 不能用了。' },
        { en: 'How do I move WeChat history to a new phone properly?', zh: '微信聊天记录怎么完整搬到新手机？' },
        { en: 'Notifications only arrive when I open the app.', zh: '只有打开 App 才收到通知。' },
        { en: 'Photos vanished after an update. Are they gone?', zh: '更新后照片不见了，还能找回来吗？' },
        { en: 'What should I check before paying for a second-hand phone?', zh: '买二手手机之前该检查什么？' },
        { en: 'Dual SIM plus roaming: how do I stop burning money?', zh: '双卡加漫游，怎么才能不烧钱？' },
      ],
    },
    {
      id: 'computers', icon: '💻',
      name: { en: 'Computers', zh: '电脑' },
      items: [
        { en: 'Laptop fans are loud and the CPU sits at 90% doing nothing.', zh: '笔记本风扇很响，什么都不干 CPU 就 90%。' },
        { en: 'Windows Update is stuck in a loop.', zh: 'Windows 更新卡在循环里。' },
        { en: "Mac won't boot after an update.", zh: 'Mac 更新之后开不了机。' },
        { en: "Disk is full but I can't find what's eating it.", zh: '磁盘满了，但找不到是什么占的。' },
        { en: 'Dual boot broke the bootloader and now nothing starts.', zh: '双系统把引导弄坏了，现在什么都起不来。' },
        { en: 'What backup setup actually survives a dead laptop?', zh: '什么样的备份方案能扛住笔记本彻底坏掉？' },
        { en: 'How do I migrate ten years of files to a new machine?', zh: '十年的文件怎么迁到新机器？' },
        { en: 'Second-hand ThinkPad: what do I check before buying?', zh: '二手 ThinkPad，买之前该查什么？' },
        { en: 'External monitor not detected, cable is fine.', zh: '外接显示器不识别，线是好的。' },
        { en: 'Can an old laptop work as a home server?', zh: '旧笔记本能当家庭服务器用吗？' },
        { en: "NAS or RAID for family photos — what's the sane setup?", zh: '家庭照片用 NAS 还是 RAID，怎么配才靠谱？' },
      ],
    },
    {
      id: 'devices', icon: '🔌',
      name: { en: 'Other devices', zh: '其他设备' },
      desc: {
        en: 'Not just phones and laptops. If it has a screen, a chip or a cable, there is a decent chance we have already broken and fixed one.',
        zh: '不只是手机和笔记本。只要有屏、有芯片、有根线，大概率我们已经弄坏过一台，又修好了。',
      },
      items: [
        { en: "My tablet won't charge, and the update keeps failing.", zh: '平板不充电了，系统更新还一直失败。' },
        { en: "Kindle stuck on the same book cover and won't sync.", zh: 'Kindle 卡在同一本书的封面上，也同步不了。' },
        { en: 'Smart TV or Android box: apps gone, casting broken, ads everywhere.', zh: '智能电视或电视盒子：应用没了，投屏坏了，广告满天飞。' },
        { en: 'Router or mesh Wi-Fi drops in one room and the app is useless.', zh: '路由器或 Mesh Wi-Fi 在某个房间掉线，App 完全没用。' },
        { en: 'Build a NAS, move the family archive onto it, and make it recoverable.', zh: '搭一台 NAS，把家庭档案搬进去，还要能恢复。' },
        { en: 'Printer or scanner prints nothing, and the driver situation is hopeless.', zh: '打印机或扫描仪什么都不打，驱动的情况一言难尽。' },
        { en: "Smart watch won't pair, or notifications stopped arriving.", zh: '智能手表配不上对，或者通知不来了。' },
        { en: 'Gaming console: storage full, account locked, region weirdness.', zh: '游戏主机：空间满、账号锁、区服各种怪事。' },
        { en: 'Raspberry Pi or a mini PC as a home server — what is the sane build?', zh: '树莓派或迷你主机当家庭服务器——靠谱的配置是什么？' },
        { en: "Camera, dashcam or drone footage won't offload, or the card looks corrupt.", zh: '相机、行车记录仪、无人机素材导不出来，或者卡看起来坏了。' },
        { en: "GPU workstation won't POST, or the driver breaks on every reboot.", zh: 'GPU 工作站点不亮，或者每次重启驱动就崩。' },
        { en: "Projector, capture card or audio interface isn't recognised at all.", zh: '投影仪、采集卡、声卡完全不被识别。' },
      ],
    },
    {
      id: 'software', icon: '🧩',
      name: { en: 'Software & development', zh: '软件与开发' },
      items: [
        { en: 'My dev environment broke after an OS upgrade.', zh: '系统升级后，开发环境就废了。' },
        { en: 'Python venv, conda and pip keep fighting each other.', zh: 'Python 的 venv、conda、pip 天天打架。' },
        { en: "Docker daemon won't start and the error is useless.", zh: 'Docker 守护进程起不来，报错等于没说。' },
        { en: 'I ruined my git history with a bad rebase.', zh: '一次错误的 rebase，把 git 历史搞乱了。' },
        { en: 'Lost commits after reset --hard. Are they recoverable?', zh: 'reset --hard 之后提交丢了，还能找回来吗？' },
        { en: 'CI passes locally and fails on the runner.', zh: '本地 CI 能过，跑到 runner 上就挂。' },
        { en: 'Spring Boot app dies on startup with no clear cause.', zh: 'Spring Boot 一启动就死，看不出原因。' },
        { en: 'A database migration went wrong in production.', zh: '生产环境的数据库迁移出事了。' },
        { en: 'Nginx returns 502 right after deploy.', zh: '一部署完 Nginx 就 502。' },
        { en: 'SSL certificate expired and renewal is failing.', zh: 'SSL 证书过期了，续期一直失败。' },
        { en: "The cron job never runs and I don't know why.", zh: '定时任务从来不跑，不知道为什么。' },
        { en: 'VS Code remote SSH stopped working after an update.', zh: 'VS Code 更新后 remote SSH 连不上了。' },
        { en: 'Kubernetes pod is in CrashLoopBackOff.', zh: 'Kubernetes 的 Pod 一直在 CrashLoopBackOff。' },
        { en: 'Works locally, fails in production. Every time.', zh: '本地好，线上挂。每次都这样。' },
        { en: 'Nobody understands this legacy module. Can it be stabilized?', zh: '没人看得懂这块老代码，能先稳住吗？' },
      ],
    },
    {
      id: 'network', icon: '🌐',
      name: { en: 'Network, accounts & access', zh: '网络、账号与访问' },
      items: [
        { en: 'Wi-Fi drops every ten minutes on one device only.', zh: '只有一台设备每十分钟掉一次 Wi-Fi。' },
        { en: 'DNS resolves nothing on my laptop but works on my phone.', zh: '笔记本上 DNS 什么都不解析，手机上正常。' },
        { en: 'SSH to my server times out.', zh: 'SSH 连服务器超时。' },
        { en: "The build machine can't reach our internal package mirror.", zh: '构建机连不上内网软件源。' },
        { en: 'Self-signed certificate warnings everywhere.', zh: '到处是自签名证书警告。' },
        { en: 'Double NAT and CGNAT are ruining my setup.', zh: '双重 NAT 和 CGNAT 把我的网络搞废了。' },
        { en: 'Two-factor authentication lost — how do I get back in?', zh: '两步验证丢了，怎么找回账号？' },
      ],
    },
    {
      id: 'ai', icon: '🤖',
      name: { en: 'AI, models & local LLMs', zh: 'AI、模型与本地大模型' },
      items: [
        { en: 'CUDA out of memory on a 12 GB card. What actually fits?', zh: '12G 卡报 CUDA 显存不足，到底能跑多大的？' },
        { en: 'Which model size can I run on this GPU, honestly?', zh: '这块显卡老实说能跑多大的模型？' },
        { en: 'Ollama, llama.cpp or vLLM — which one for my case?', zh: 'Ollama、llama.cpp、vLLM，我这种情况该用哪个？' },
        { en: 'Should I fine-tune first, or build RAG first?', zh: '先微调，还是先搭 RAG？' },
        { en: "Loss isn't going down. Is my learning rate wrong?", zh: 'loss 不降，是学习率的问题吗？' },
        { en: 'My agent loops forever and burns tokens.', zh: '我的 agent 一直死循环，疯狂烧 token。' },
        { en: 'How do I evaluate whether fine-tuning helped?', zh: '怎么评估微调到底有没有用？' },
        { en: "PyTorch doesn't detect my GPU at all.", zh: 'PyTorch 根本认不到显卡。' },
        { en: 'Training on H200 versus a 4070 — what actually changes?', zh: '用 H200 训练和用 4070 训练，到底差在哪？' },
        { en: 'How do I keep a local model from leaking my data?', zh: '本地模型怎么才能不泄露我的数据？' },
        { en: "Inference is slow. Prefill, decode, batching — where's my bottleneck?", zh: '推理很慢。prefill、decode、batching，瓶颈到底在哪？' },
      ],
    },
    {
      id: 'learning', icon: '🎓',
      name: { en: 'Learning & career', zh: '学习与职业' },
      items: [
        { en: 'I want to learn AI but have no idea where to start.', zh: '想学 AI，但完全不知道从哪开始。' },
        { en: 'Is my math background too weak for this?', zh: '我的数学底子是不是太差了？' },
        { en: "Is a master's degree worth it at my age?", zh: '我这个年纪读硕士还值吗？' },
        { en: 'How do I prepare for IELTS without wasting six months?', zh: '雅思怎么准备才不白费半年？' },
        { en: 'How do I move from CRUD work to AI engineering?', zh: '怎么从写 CRUD 转到 AI 工程？' },
        { en: 'What should my portfolio actually contain?', zh: '作品集里到底该放什么？' },
      ],
    },
    {
      id: 'english', icon: '🗣',
      name: { en: 'English & exams', zh: '英语与考试' },
      desc: {
        en: 'IELTS, TOEFL — and the boring daily habits that move the score.',
        zh: '雅思、托福——还有那些真正能提分的日常笨功夫。',
      },
      items: [
        { en: "I'm stuck at IELTS 6.0. What actually moves me to 6.5?", zh: '雅思卡在 6 分，怎么才能上 6.5？' },
        { en: 'IELTS or TOEFL — which is easier for a Chinese candidate?', zh: '雅思和托福，中国考生考哪个更容易？' },
        { en: 'IELTS scoring: where exactly do I lose that half band?', zh: '雅思算分，那半分到底丢在哪？' },
        { en: "What's the right answer order in IELTS reading?", zh: '雅思阅读，答题顺序怎么排？' },
        { en: 'Which TOEFL writing topics actually show up?', zh: '托福写作，真正会考的是哪些题？' },
        { en: 'How do I register for IELTS or TOEFL in Guangzhou?', zh: '在广州怎么报名雅思和托福？' },
        { en: 'Can AI grade my IELTS writing, or is it just flattery?', zh: '让 AI 改雅思作文，是真有用还是只会夸我？' },
        { en: 'Why do subtitles make my listening worse?', zh: '看字幕为什么反而听不进去？' },
        { en: 'How many hours does it really take to learn a language?', zh: '学一门语言，到底要多少小时？' },
        { en: 'Is my old English certificate worth anything now?', zh: '以前的英语证书，现在还有用吗？' },
        { en: 'What English habits survive a busy week?', zh: '忙起来以后，哪些英语习惯还留得下？' },
      ],
    },
    {
      id: 'visas', icon: '🛂',
      name: { en: 'Visas & travel', zh: '签证与出行' },
      desc: {
        en: 'Paperwork with real consequences. We read the rules, you keep your trip.',
        zh: '一步错就要重来的那种材料。规则我们看，行程你保住。',
      },
      items: [
        { en: 'Hong Kong: do I need a new permit, or just an endorsement?', zh: '去香港，是要办通行证，还是只要签注？' },
        { en: 'My Hong Kong travel permit is lost. How do I replace it?', zh: '港澳通行证丢了，怎么补办？' },
        { en: 'Guangzhou self-service machines: can I renew an endorsement the same day?', zh: '广州自助机，签注当天能续好吗？' },
        { en: 'US B1/B2 on a Chinese passport: what actually gets you refused?', zh: '中国护照办美国 B1/B2，到底什么情况会被拒？' },
        { en: 'B1/B2 refused under 214(b) — reapply, or switch to F-1?', zh: 'B1/B2 被 214(b) 拒了，是重申还是改走 F-1？' },
        { en: 'HK QMAS (优才): can I apply without a job offer?', zh: '香港优才（QMAS），没有 offer 能申请吗？' },
        { en: 'QMAS scoring: which of the two routes am I actually in?', zh: '优才打分，综合计分和成就计分我该走哪条？' },
        { en: 'Which documents get a QMAS application rejected?', zh: '优才申请一般栽在哪些材料上？' },
        { en: 'Schengen: which country do I apply to, and how early?', zh: '申根签证递哪个国家、要提前多久？' },
        { en: 'Vietnam, Singapore, Philippines on a Chinese passport — e-visa or on arrival?', zh: '中国护照去越南、新加坡、菲律宾，电子签还是落地签？' },
        { en: 'UK worker visa or Canada study permit — is my profile realistic?', zh: '英国工签、加拿大留学签，我的条件现实吗？' },
      ],
    },
    {
      id: 'life', icon: '🌤',
      name: { en: 'Everyday digital life', zh: '日常数字生活' },
      items: [
        { en: 'Which apps are actually worth installing, and which are noise?', zh: '哪些 App 值得装，哪些纯属噪音？' },
        { en: 'What reading and note-taking system survives contact with real life?', zh: '什么样的阅读和笔记系统，在真实生活里活得下来？' },
        { en: 'Family photo backup that still works in ten years?', zh: '家庭照片备份，十年后还能打开的那种？' },
        { en: 'Work laptop, personal laptop, phone — how do I keep files in sync across all three?', zh: '工作电脑、私人电脑、手机，三边文件怎么同步？' },
        { en: 'English cartoons for a toddler — how much, and which ones?', zh: '给幼儿看英语动画，看多少、看哪些？' },
        { en: 'Kindle, EPUB, PDF — can I build one clean reading pipeline?', zh: 'Kindle、EPUB、PDF，能弄成一条干净的阅读流水线吗？' },
        { en: 'How do I stop my phone from eating my evenings?', zh: '怎么才能不让手机吃掉我的晚上？' },
      ],
    },
  ];

  const PRICES = [
    {
      price: '30',
      usd: '≈ $4.2',
      name: { en: 'One problem', zh: '一个问题' },
      desc: {
        en: 'One specific problem: a diagnosis and the fix, in plain words. Text and photos, usually within a day.',
        zh: '一个具体问题：说清楚哪里坏了，怎么修。文字和照片，通常当天回复。',
      },
    },
    {
      price: '50',
      usd: '≈ $7',
      name: { en: 'Quick check', zh: '快速看一眼' },
      desc: {
        en: 'Up to 15 minutes on a call or voice message, one specific issue, screen sharing included.',
        zh: '通话或语音留言最多 15 分钟，一个具体问题，含共享屏幕。',
      },
    },
    {
      price: '100',
      usd: '≈ $14',
      name: { en: 'Standard session', zh: '标准场' },
      featured: true,
      badge: { en: 'Most common', zh: '最多人选' },
      desc: {
        en: '30 minutes live — Tencent Meeting, WeChat call, Zoom, WhatsApp or phone — screen sharing from any device. We stay on it, with text follow-ups, until it works.',
        zh: '实时 30 分钟——腾讯会议、微信通话、Zoom、WhatsApp 或电话——任意设备共享屏幕，之后文字跟进，直到搞定。',
      },
    },
    {
      price: '200',
      usd: '≈ $28',
      name: { en: 'Deep session', zh: '深度场' },
      desc: {
        en: '60 minutes of hands-on fixing, for something that needs digging: logs, configs, trial and error, or rebuilding a whole environment.',
        zh: '60 分钟，适合要深挖的问题：日志、配置、反复试错，或者重建整套环境。',
      },
    },
    {
      price: '300–3000',
      usd: '≈ $42–420',
      name: { en: 'Hard or long', zh: '难活、长活' },
      desc: {
        en: 'Half-day scale work: hardware-level repair, data recovery attempts, GPU and driver surgery, AI and model work, single-board computers, or an on-site visit in Guangzhou.',
        zh: '半天量级的工作：硬件级排查、数据恢复尝试、显卡和驱动的硬仗、AI 与模型、单板机，或广州上门。',
      },
    },
  ];

  const COMPARE = [
    {
      label: { en: 'What it sees', zh: '它看到什么' },
      bot: { en: 'What you typed', zh: '你打出来的字' },
      us: { en: 'Your actual screen, logs, photos, device', zh: '你真实的屏幕、日志、照片、设备' },
    },
    {
      label: { en: 'What you get', zh: '你拿到什么' },
      bot: { en: 'The general case, confidently', zh: '自信地讲一般情况' },
      us: { en: 'Your specific case — diagnosed and fixed', zh: '针对你的情况，定位并修好' },
    },
    {
      label: { en: "When it's wrong", zh: '出错的时候' },
      bot: { en: 'Invents a command or a config key', zh: '编一个命令或配置项' },
      us: { en: 'We verify before you run it', zh: '你先别跑，我们核实过' },
    },
    {
      label: { en: 'Follow-ups', zh: '追问' },
      bot: { en: 'You re-explain from scratch', zh: '你得从头再解释一遍' },
      us: { en: 'We remember the whole session', zh: '整场会话我们都记得' },
    },
    {
      label: { en: 'Stops when', zh: '什么时候停' },
      bot: { en: 'The answer sounds plausible', zh: '说法听起来像那么回事' },
      us: { en: 'It actually works — or you don\u2019t pay', zh: '真的能用——不然不收钱' },
    },
    {
      label: { en: 'Accountability', zh: '责任' },
      bot: { en: 'None', zh: '没有' },
      us: { en: 'A human checks every diagnosis and fix', zh: '每个诊断和修法都由人确认' },
    },
    {
      label: { en: 'Local context', zh: '本地语境' },
      bot: { en: 'Generic', zh: '通用' },
      us: { en: 'Chinese and English, local hardware, local prices, local law', zh: '中英文、本地硬件、本地价格、本地法律' },
    },
  ];

  const WHY = [
    {
      t: { en: 'We see what you see', zh: '我们看到的和你看到的一样' },
      d: {
        en: 'Half of these problems are invisible in a typed description: the exact error, the version string, the menu that isn\u2019t there. Share your screen — seconds of looking beat paragraphs of guessing.',
        zh: '这些问题有一半在文字描述里是看不见的：具体的报错、版本号、那个根本不存在的菜单。共享一下屏幕，看几秒钟胜过猜几段话。',
      },
    },
    {
      t: { en: 'Verification instead of vibes', zh: '靠核对，不靠感觉' },
      d: {
        en: 'Models generate plausible commands. We check that the flag exists, the package name is right, and the path matches your machine — before you paste it into a terminal.',
        zh: '模型会编出很像回事的命令。我们会先确认那个参数真的存在、包名没错、路径对得上你的机器，再让你粘进终端。',
      },
    },
    {
      t: { en: 'We do the boring part', zh: '枯燥的部分我们来做' },
      d: {
        en: 'Reading logs, trying three configurations, walking you through BIOS or a router page, staying on the call while you click.',
        zh: '读日志、试三种配置、一步步带你走 BIOS 或路由器后台、你点的时候我们一直在线上。',
      },
    },
    {
      t: { en: 'One plan, not ten', zh: '给一个方案，不是十个' },
      d: {
        en: 'A chatbot hands you options and leaves the judgment to you. We commit to a diagnosis, do the work, and stay until it actually runs.',
        zh: '聊天机器人给你一堆选项，判断留给你自己做。我们给出一个诊断，动手去做，直到它真的跑起来。',
      },
    },
    {
      t: { en: 'You can push back', zh: '你可以反驳' },
      d: {
        en: 'Say "that\u2019s not it" and we change our mind. A model tends to repeat itself more confidently.',
        zh: '你说一句“不是这个”，我们就改主意。模型往往只是更自信地重复一遍。',
      },
    },
    {
      t: { en: 'AI and models specifically', zh: '尤其是 AI 和模型这块' },
      d: {
        en: 'We have trained small LLMs, served them on consumer GPUs, debugged CUDA and quantization, and built agents that fail in interesting ways.',
        zh: '我们训过小 LLM，在消费级显卡上部署过，调过 CUDA 和量化，也写过各种失败得很精彩的 agent。',
      },
    },
  ];

  const STEPS = [
    {
      t: { en: 'The problem', zh: '问题本身' },
      d: { en: 'What\u2019s broken, or what you want to learn.', zh: '坏了什么，或者你想学什么。' },
    },
    {
      t: { en: 'What you tried', zh: '你试过什么' },
      d: { en: 'What you\u2019ve already tried, so we don\u2019t repeat it.', zh: '你已经试过哪些，免得我们重复一遍。' },
    },
    {
      t: { en: 'One look', zh: '让看一眼' },
      d: { en: 'One photo or screenshot if it helps. It usually does.', zh: '有用的话，一张照片或截图。通常都有用。' },
    },
    {
      t: { en: 'Then a price', zh: '然后有个价' },
      d: { en: 'We reply with a diagnosis, a fix and a price. Then we do it.', zh: '我们回一个诊断、一个修法，还有一个价格。然后就动手。' },
    },
  ];

  const WHO = [
    {
      k: { en: 'Years', zh: '经验' },
      v: {
        en: '12 years of software engineering: mobile (Android, iOS), full stack, cloud, and AI.',
        zh: '12 年软件工程：移动端（Android、iOS）、全栈、云、AI。',
      },
    },
    {
      k: { en: 'Study', zh: '在读' },
      v: {
        en: 'Master\u2019s student in Computer Systems and Engineering at California Science and Technology University (CSTU), online program. Also spent a year at Beijing Forestry University.',
        zh: '加州科技大学（CSTU）计算机系统与工程硕士在读，线上项目；也曾在北京林业大学读过一年。',
      },
    },
    {
      k: { en: 'Models', zh: '模型' },
      v: {
        en: 'Trained small LLMs (nanoGPT, GPT-2 scale) on H200, MI300X and RTX 4070; built agents, RAG pipelines and local inference setups.',
        zh: '在 H200、MI300X、RTX 4070 上训练过小 LLM（nanoGPT、GPT-2 量级）；搭过 agent、RAG 流水线和本地推理环境。',
      },
    },
    {
      k: { en: 'Languages', zh: '语言' },
      v: {
        en: 'Native Chinese, English at IELTS 6.5 — comfortable working in both.',
        zh: '中文母语，英语雅思 6.5——两种语言都能干活。',
      },
    },
    {
      k: { en: 'Shipped', zh: '做过' },
      v: {
        en: 'Open-source projects, a live-streaming platform with 30k users, and hundreds of posts on this blog.',
        zh: '开源项目、一个有 3 万用户的直播平台，还有博客上几百篇文章。',
      },
    },
  ];

  const WHO_LINKS = [
    {
      href: 'https://lzwjava.com/portfolio-zh',
      label: { en: 'Software portfolio', zh: '软件作品集' },
    },
    {
      href: 'https://lzwjava.com/resume-zh',
      label: { en: 'Résumé', zh: '简历' },
    },
    {
      href: 'https://lzwjava.com/ai-portfolio-zh',
      label: { en: 'AI portfolio', zh: 'AI 作品集' },
    },
    {
      href: 'https://lzwjava.com/life-portfolio-zh',
      label: { en: 'Life portfolio', zh: '人生作品集' },
    },
  ];

  const SCOPE = [
    {
      t: { en: 'Mainland China', zh: '中国大陆' },
      d: {
        en: 'Lawful local support only — devices, software, AI and model work, vision and learning questions. No VPNs, no proxies, no circumvention tools, no account or identity workarounds, no unlicensed content.',
        zh: '只做合法的本地支持——设备、软件、AI 与模型、视力和学习问题。不做 VPN、代理、翻墙工具，不做账号或身份规避，不做无授权内容。',
      },
    },
    {
      t: { en: 'Hong Kong, Singapore and overseas', zh: '香港、新加坡及海外' },
      d: {
        en: 'Network, access and cross-border configuration support is available — always within the law of the customer\u2019s jurisdiction.',
        zh: '可以支持网络、访问和跨境配置——但始终遵守客户所在地的法律。',
      },
    },
    {
      t: { en: 'Everywhere', zh: '任何地方' },
      d: {
        en: 'We don\u2019t take work that requires breaking a law, a licence, or someone else\u2019s systems. If a request falls outside this scope, we say so and decline. And we don\u2019t promise outcomes — not a visa, not a score, not a job.',
        zh: '需要违法、违反许可，或者动别人系统的活，我们不接。超出范围，我们会直接说明并拒绝。我们也不承诺结果——签证、分数、工作，都不承诺。',
      },
    },
  ];

  const SCOPE_ALERT = {
    en: 'A note on network work: we do not provide VPNs, proxies, or any tool for bypassing network restrictions, and we don\u2019t help anyone do that in mainland China. Cross-border network and access configuration is offered only to customers in Hong Kong, Singapore and other overseas markets, and only in line with local law.',
    zh: '关于网络工作的说明：我们不提供 VPN、代理，也不提供任何用于绕过网络限制的工具，在中国大陆也不帮任何人做这件事。跨境网络与访问配置只面向香港、新加坡及其他海外市场的客户，并且只在符合当地法律的前提下提供。',
  };

  const TICKER = [
    { en: 'Glasses feel too strong by 4 pm', zh: '熬到下午眼镜就觉得太冲' },
    { en: 'Laptop fans never stop', zh: '笔记本风扇不停转' },
    { en: 'Docker won\u2019t start', zh: 'Docker 起不来' },
    { en: 'git history vanished', zh: 'git 历史没了' },
    { en: 'CUDA out of memory', zh: 'CUDA 显存不足' },
    { en: 'iPhone stuck on the logo', zh: 'iPhone 卡在白苹果' },
    { en: 'Wi-Fi drops every ten minutes', zh: 'Wi-Fi 每十分钟掉一次' },
    { en: 'Nginx 502 after deploy', zh: '部署完 Nginx 502' },
    { en: 'agent loops forever', zh: 'agent 死循环烧 token' },
    { en: 'Kubernetes CrashLoopBackOff', zh: 'Kubernetes 一直 CrashLoopBackOff' },
    { en: 'NAS or RAID for family photos', zh: '家庭照片用 NAS 还是 RAID' },
    { en: 'which model fits this GPU', zh: '这块显卡能跑多大的模型' },
    { en: 'Windows Update stuck', zh: 'Windows 更新卡住' },
    { en: 'where do I even start with AI', zh: 'AI 到底从哪开始学' },
    { en: 'IELTS stuck at band 6', zh: '雅思卡在 6 分' },
    { en: 'B1/B2 refused under 214(b)', zh: 'B1/B2 被 214(b) 拒了' },
    { en: 'QMAS without a job offer', zh: '优才没有 offer 能申吗' },
  ];

  /* ------------------------------------------------------------------ *
   * Render
   * ------------------------------------------------------------------ */

  const t = (v, lang) =>
    typeof v === 'string' ? v : v ? v[lang] || v.en || '' : '';

  function renderMarquee(lang) {
    const group = () =>
      '<div class="marquee-group">' +
      TICKER.map((x) => `<span>${t(x, lang)}</span>`).join('') +
      '</div>';
    $('#marquee').innerHTML = group() + group();
  }

  function renderCategories(lang) {
    $('#category-grid').innerHTML = CATEGORIES.map((c) => `
        <article class="card" data-cat="${c.id}">
          <div class="card-head">
            <span class="card-icon" aria-hidden="true">${c.icon}</span>
            <h3 class="card-title">${t(c.name, lang)}</h3>
            <span class="card-count">${c.items.length}</span>
          </div>
          ${c.desc ? `<p class="card-desc">${t(c.desc, lang)}</p>` : ''}
          <ul>${c.items.map((q) => `<li>${t(q, lang)}</li>`).join('')}</ul>
        </article>`).join('');
  }

  function renderFree(lang) {
    $('#free-grid').innerHTML = FREE.map((f) => `
      <a class="free-item" href="${f.href}" target="_blank" rel="noopener">
        <span class="free-name">
          <span class="free-icon" aria-hidden="true">${f.icon}</span>${t(f.name, lang)}
        </span>
        <span class="free-stat">${t(f.stat, lang)}</span>
        <span class="free-cap">${t(f.cap, lang)}</span>
        ${f.note ? `<span class="free-note">${t(f.note, lang)}</span>` : ''}
        <span class="free-go">${f.domain} <span aria-hidden="true">↗</span></span>
        <span class="sr-only">— ${t(f.cta, lang)}</span>
      </a>`).join('');
  }

  function renderPrices(lang) {
    $('#price-grid').innerHTML = PRICES.map((p) => `
      <article class="price-row${p.featured ? ' featured' : ''}">
        <div class="price-body">
          <h3 class="price-name">
            ${t(p.name, lang)}
            ${p.featured ? `<span class="price-badge">${t(p.badge, lang)}</span>` : ''}
          </h3>
          <p class="price-desc">${t(p.desc, lang)}</p>
        </div>
        <p class="price-num">
          <span class="cur">¥</span>${p.price}<small>CNY</small>
          ${lang === 'en' && p.usd ? `<span class="usd">${p.usd}</span>` : ''}
        </p>
      </article>`).join('');
  }

  function renderWho(lang) {
    $('#who-list').innerHTML = WHO.map((w) => `
      <li><b>${t(w.k, lang)}</b><span>${t(w.v, lang)}</span></li>`).join('');

    $('#who-links').innerHTML = WHO_LINKS.map((l) => `
      <li>
        <a href="${l.href}" target="_blank" rel="noopener">
          <span>${t(l.label, lang)}</span>
          <span class="arrow" aria-hidden="true">↗</span>
        </a>
      </li>`).join('');
  }

  function renderCompare(lang) {
    $('#compare-body').innerHTML = COMPARE.map((r) => `
      <tr>
        <th scope="row">${t(r.label, lang)}</th>
        <td>${t(r.bot, lang)}</td>
        <td class="us">${t(r.us, lang)}</td>
      </tr>`).join('');
  }

  function renderWhy(lang) {
    $('#why-points').innerHTML = WHY.map((w) => `
      <li><strong>${t(w.t, lang)}</strong>${t(w.d, lang)}</li>`).join('');
  }

  function renderSteps(lang) {
    $('#steps').innerHTML = STEPS.map((s) => `
      <div class="step"><h3>${t(s.t, lang)}</h3><p>${t(s.d, lang)}</p></div>`).join('');
  }

  function renderScope(lang) {
    const grid = $('#scope-grid');
    const alert = $('#scope .scope-alert') || document.createElement('p');
    alert.className = 'scope-alert';
    alert.textContent = t(SCOPE_ALERT, lang);
    grid.innerHTML = SCOPE.map((s) => `
      <div class="scope-item"><strong>${t(s.t, lang)}</strong>${t(s.d, lang)}</div>`).join('');
    if (!alert.isConnected) grid.parentNode.appendChild(alert);
  }

  /* ------------------------------------------------------------------ *
   * Static text swap
   * ------------------------------------------------------------------ */

  const defaults = new Map();

  function applyStatic(lang) {
    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (!defaults.has(el)) defaults.set(el, el.innerHTML);
      const en = defaults.get(el);
      const val = lang === 'zh' ? ZH[key] : en;
      if (val != null) el.innerHTML = val;
    });
  }

  /* ------------------------------------------------------------------ *
   * Language control
   * ------------------------------------------------------------------ */

  const STORE = 'truth-consulting-lang';
  let lang = 'en';

  function setLang(next, persist = true) {
    lang = next === 'zh' ? 'zh' : 'en';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const m = META[lang];
    document.title = m.title;
    const d = $('meta[name="description"]');
    if (d) d.setAttribute('content', m.desc);

    applyStatic(lang);
    renderMarquee(lang);
    renderFree(lang);
    renderCategories(lang);
    renderPrices(lang);
    renderWho(lang);
    renderCompare(lang);
    renderWhy(lang);
    renderSteps(lang);
    renderScope(lang);

    $$('.lang-btn').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang))
    );

    if (persist) {
      try { localStorage.setItem(STORE, lang); } catch (_) {}
    }
    reveal();
  }

  function initialLang() {
    try {
      const saved = localStorage.getItem(STORE);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (_) {}
    const nav = (navigator.language || 'en').toLowerCase();
    return nav.startsWith('zh') ? 'zh' : 'en';
  }

  /* ------------------------------------------------------------------ *
   * Interactions
   * ------------------------------------------------------------------ */

  function initEvents() {
    $$('.lang-btn').forEach((b) =>
      b.addEventListener('click', () => setLang(b.dataset.lang))
    );

    const copyBtn = $('#copy-wechat');
    const status = $('#copy-status');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const text = copyBtn.dataset.copy;
        let ok = false;
        try {
          await navigator.clipboard.writeText(text);
          ok = true;
        } catch (_) {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { ok = document.execCommand('copy'); } catch (_) {}
          ta.remove();
        }
        if (status) {
          status.textContent = ok
            ? (lang === 'zh' ? '已复制' : 'Copied')
            : (lang === 'zh' ? '请手动选择' : 'Select it manually');
          setTimeout(() => { status.textContent = ''; }, 2200);
        }
      });
    }

    /* WeChat QR: hover on desktop, tap to toggle on touch */
    const trigger = $('#qr-trigger');
    const qrToggle = $('#qr-toggle');
    if (trigger && qrToggle) {
      const setOpen = (open) => {
        trigger.classList.toggle('is-open', open);
        qrToggle.setAttribute('aria-expanded', String(open));
      };
      qrToggle.addEventListener('click', () => {
        setOpen(!trigger.classList.contains('is-open'));
      });
      document.addEventListener('click', (e) => {
        if (!trigger.contains(e.target) && e.target !== qrToggle) setOpen(false);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && trigger.classList.contains('is-open')) {
          setOpen(false);
          qrToggle.focus();
        }
      });
    }

    const y = $('#year');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------ *
   * Reveal on scroll
   * ------------------------------------------------------------------ */

  let io = null;
  let animateOnce = true;

  function reveal() {
    const targets = $$(
      '.card, .price-row, .pricenote, .step, .why-points li, .scope-item, .who-grid, .table-wrap, .footnote, .contact-card'
    );
    const show = (el) => el.classList.add('in');

    // Animate on first paint only; language switches never hide content.
    if (!animateOnce || !('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(show);
      return;
    }
    animateOnce = false;

    io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { show(en.target); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

    targets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${Math.min(i % 6, 5) * 45}ms`;
      io.observe(el);
    });

    // Safety net: nothing may stay invisible, whatever happens to the observer.
    setTimeout(() => targets.forEach(show), 1400);
  }

  /* ------------------------------------------------------------------ *
   * Boot
   * ------------------------------------------------------------------ */

  function boot() {
    initEvents();
    setLang(initialLang(), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
