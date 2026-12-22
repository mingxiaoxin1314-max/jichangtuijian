export interface ComparisonPair {
  slug: string;
  leftId: string;
  rightId: string;
  title: string;
  subtitle: string;
  verdict: string;
  keywords: string;
}

export const comparisonPairs: ComparisonPair[] = [
  {
    slug: "yunjiexian-vs-dalaoyun",
    leftId: "yunjiexian",
    rightId: "dalaoyun",
    title: "2027 云界线 vs 大佬云深度对比：谁是真正 Top 1 IEPL 专线？",
    subtitle: "同为 ¥5.6/月起的旗舰级 IEPL 专线，究竟该选 AI 原生解锁更强的云界线，还是大吞吐并发更稳的大佬云？",
    verdict: "如果你重度依赖 ChatGPT/Claude 原生住宅 IP 与晚高峰极低抖动，首选「云界线」；如果你经常多设备同时拉取大文件、跑软路由或看 8K 高码率视频，「大佬云」的网关队列隔离更具优势。",
    keywords: "云界线vs大佬云, 云界线和大佬云哪个好, 2027机场对比, IEPL专线对比"
  },
  {
    slug: "huanqiuti-vs-shenxing",
    leftId: "huanqiuti",
    rightId: "shenxing",
    title: "2027 环球梯 vs 神行加速评测对比：校园网弱网穿透 vs 永不清零备用",
    subtitle: "两款热门口碑专线机场横向 PK：从协议栈、按量计费灵活度、晚高峰丢包率实测帮你做决定。",
    verdict: "日常手机 5G 通勤或校园网做主力使用，直接选支持 Hysteria2 弱网爆发的「环球梯」（¥5.6/月起）；如果已有主力机场、只想花几十元买个永不清零的冷备容灾节点，「神行加速」的不限时流量包无可替代。",
    keywords: "环球梯vs神行加速, 环球梯怎么样, 神行加速怎么样, 校园网梯子对比, 备用机场推荐"
  },
  {
    slug: "yunjiexian-vs-liulianyun",
    leftId: "yunjiexian",
    rightId: "liulianyun",
    title: "2027 云界线 vs 榴莲云对比：AI 生产力与 TikTok/Netflix 流媒体谁更强？",
    subtitle: "同样主打原生住宅 IP 与 IEPL 专线，深入实测两家在 ChatGPT、Claude 与流媒体解锁上的真实差异。",
    verdict: "综合全能稳定性与三网 BGP 晚高峰抗抖动，「云界线」略胜一筹；若你的核心场景是 TikTok 跨境短视频养号与多区流媒体追剧，「榴莲云」的原生宽带段覆盖更针对性。",
    keywords: "云界线vs榴莲云, 原生住宅IP机场对比, ChatGPT机场对比, TikTok专线推荐"
  },
  {
    slug: "shandianshu-vs-huanqiuti",
    leftId: "shandianshu",
    rightId: "huanqiuti",
    title: "2027 闪电鼠 vs 环球梯对比：19ms 极限游戏低延迟 vs 弱网穿透",
    subtitle: "同价位（¥5.6/月起）的两匹黑马，专注亚太极速短链路与专注弱网抗丢包该如何选？",
    verdict: "固定在家里千兆光纤打外服游戏、开外贸视频会议，选港日 19ms 超低延迟且 1x 真倍率的「闪电鼠」；经常在宿舍校园网、地铁高铁 5G 移动办公，选支持 Hysteria2 的「环球梯」。",
    keywords: "闪电鼠vs环球梯, 低延迟游戏梯子对比, 19ms机场推荐, 校园网梯子"
  },
  {
    slug: "edgenova-vs-yunjiexian",
    leftId: "edgenova",
    rightId: "yunjiexian",
    title: "2027 边缘节点 IPLC vs 云界线 IEPL 对比：物理专线值得多花钱吗？",
    subtitle: "¥15/月起的纯 IPLC 物理专线对比 ¥5.6/月起的旗舰 IEPL 专线，深度拆解性价比与敏感期表现。",
    verdict: "90% 个人日常与 AI 开发场景下，「云界线」的性价比与综合表现已完全溢出；若你是跨境电商独立站团队或对敏感时期 100% 连通有硬性 SLA 要求，「边缘节点」的 IPLC+Trojan 双保险更安心。",
    keywords: "边缘节点vs云界线, IPLC和IEPL机场对比, 物理专线值得买吗, 企业级梯子对比"
  },
  {
    slug: "kosing-vs-kuaili",
    leftId: "kosing",
    rightId: "kuaili",
    title: "2027 可信云 vs 快狸对比：不限设备多端共享 vs 全球 20+ 冷门地区节点",
    subtitle: "两款差异化极强的特色专线机场对比，满足家庭多设备共享与全球跨区电商测试需求。",
    verdict: "家里设备多（手机/平板/电脑/软路由）或小团队合租，选不限同时在线设备数的「可信云」（¥8/月）；需要巴西、印度、澳洲或欧洲小国节点做跨区业务，选覆盖 20+ 地区的「快狸」。",
    keywords: "可信云vs快狸, 不限设备机场推荐, 全球节点梯子对比, 跨境电商机场"
  }
];

