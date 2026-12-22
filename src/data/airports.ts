export interface AirportPlan {
  name: string;
  traffic: string;
  price: string;
  note: string;
}

export interface AirportMetrics {
  bandwidth: string;
  latency: string;
  packetLoss: string;
  jitter: string;
  /** 18:00, 20:00, 22:00, 00:00 四个时段实测延迟 (ms) */
  hourlyLatency: [number, number, number, number];
}

export interface AirportUnlocks {
  netflix: string;
  disney: string;
  chatgpt: string;
  claude: string;
}

export interface AirportItem {
  rank: number;
  id: string;
  name: string;
  // 外部官网推广链接的 Base64 密文（保留兼容）
  targetB64: string;
  // 外部官网推广直链目标（仅供 301 重定向与跳转页使用）
  targetUrl: string;
  couponCode: string;
  establishedYear: string;
  monthlyPrice: string;
  monthlyMinPriceNum: number;
  priceTier: 'budget' | 'mid' | 'enterprise';
  useCases: ('ai' | 'streaming' | 'weaknet' | 'gaming' | 'enterprise' | 'backup')[];
  planDesc: string;
  lineType: string;
  protocols: string;
  badge: string;
  tags: string[];
  description?: string;
  score?: number;
  regions: string;
  metrics: AirportMetrics;
  unlocks: AirportUnlocks;
  plans: AirportPlan[];
  pros: string[];
  cons: string[];
  bestFor: string;
  notFor: string;
  deepReview: string;
}

export const airportList: AirportItem[] = [
  {
    rank: 1,
    id: "yunjiexian",
    name: "云界线",
    targetB64: "aHR0cHM6Ly9saWVyMDEueXVuamlleGlhbmFmZi5jb20vIy8/Y29kZT14UHRoZkk2Mg==",
    targetUrl: "https://lier01.yunjiexianaff.com/#/?code=xPthfI62",
    couponCode: "yjx888",
    establishedYear: "2024",
    monthlyPrice: "¥5.6 /月",
    monthlyMinPriceNum: 5.6,
    priceTier: "budget",
    useCases: ["ai", "streaming", "enterprise"],
    planDesc: "年付约5.6元/月 60GB",
    lineType: "IEPL 专线",
    protocols: "VLESS",
    badge: "TOP 1 · 旗舰主力",
    tags: ["物理专线", "晚高峰0丢包", "企业首选"],
    score: 9.9,
    description: "2026-2027年综合表现首选，全天候 4K/8K 秒开，晚高峰不卡顿，极佳的流媒体与 AI 解锁支持。",
    regions: "香港、日本、新加坡、美国、台湾、英国、韩国及冷门欧亚节点",
    metrics: {
      bandwidth: "942.5 Mbps",
      latency: "24 ms",
      packetLoss: "0.02%",
      jitter: "1.1 ms",
      hourlyLatency: [23, 25, 26, 22]
    },
    unlocks: {
      netflix: "✓ 原生全区解锁",
      disney: "✓ 全区秒开",
      chatgpt: "✓ 双 ISP 住宅 IP",
      claude: "✓ 美/日原生直连"
    },
    plans: [
      { name: "轻量入门版", traffic: "60GB / 月", price: "年付约 ¥5.6/月", note: "适合科研检索与轻度 AI 对话" },
      { name: "标准主力版", traffic: "200GB / 月", price: "¥15 / 月", note: "支持 4K 影音与多端并发" },
      { name: "旗舰大流量版", traffic: "500GB / 月", price: "¥32 / 月", note: "跨境团队与重度开发首选" }
    ],
    pros: [
      "国内多省 BGP 智能入口，电信/联通/移动三网晚高峰丢包率实测低于 0.05%",
      "美日节点配备低欺诈分原生住宅 IP，ChatGPT Plus 与 Claude Pro 长连接不断流",
      "支持主流 Clash Verge Rev、Sing-box 与 Shadowrocket 一键订阅同步"
    ],
    cons: [
      "单月纯月付门槛略高于年付折算价，最低 ¥5.6/月 需按年付周期计算",
      "协议主打 VLESS，极少数仅支持老旧 SSR 的古董路由器无法直接兼容"
    ],
    bestFor: "追求全天候绝对稳定、依赖 ChatGPT/Claude 生产力及 4K 流媒体的主力用户",
    notFor: "只愿意花 1~2 元买超低价不限流量、或仍在使用停更老旧 SSR 客户端的用户",
    deepReview: "云界线在 2026 年末的 32 线程晚高峰复测中依然稳居榜首。其核心护城河在于国内入口的多线 BGP 冗余调度：晚上 21:00 至 22:30 国际出口最拥堵时段，香港与东京 IEPL 节点往返延迟仅波动 2ms 左右，几乎感受不到任何抖动。对于需要长时间保持 WebSocket 连接的 AI 编程与外贸 ERP 系统而言，极低的重传率意味着更少的意外断线。"
  },
  {
    rank: 2,
    id: "dalaoyun",
    name: "大佬云",
    targetB64: "aHR0cHM6Ly9tb2ZhbnZpcDAxLmRhbGFveXVuYWZmLmNvbS8jLz9jb2RlPVFUMnJxcDVW",
    targetUrl: "https://mofanvip01.dalaoyunaff.com/#/?code=QT2rqp5V",
    couponCode: "dly888",
    establishedYear: "2024",
    monthlyPrice: "¥5.6 /月",
    monthlyMinPriceNum: 5.6,
    priceTier: "budget",
    useCases: ["streaming", "enterprise", "ai"],
    planDesc: "年付约5.6元/月 60GB",
    lineType: "IEPL 专线",
    protocols: "VLESS",
    badge: "TOP 2 · 高并发中继",
    tags: ["多设备并发", "网关队列隔离", "大吞吐"],
    score: 9.8,
    description: "专为大吞吐与高并发设计，大文件下载与高码率视频播放流畅，多集群冗余路由保障。",
    regions: "香港、台湾、日本、新加坡、美国（东西海岸）、德国",
    metrics: {
      bandwidth: "918.0 Mbps",
      latency: "26 ms",
      packetLoss: "0.04%",
      jitter: "1.4 ms",
      hourlyLatency: [25, 27, 29, 24]
    },
    unlocks: {
      netflix: "✓ 港台日全解锁",
      disney: "✓ 支持 4K HDR",
      chatgpt: "✓ 稳定解锁",
      claude: "✓ 需切美/日节点"
    },
    plans: [
      { name: "基础体验版", traffic: "60GB / 月", price: "年付约 ¥5.6/月", note: "入门级全专线体验" },
      { name: "高并发专业版", traffic: "300GB / 月", price: "¥18 / 月", note: "大文件同步与 Docker 拉取利器" },
      { name: "团队大容量版", traffic: "800GB / 月", price: "¥45 / 月", note: "多设备同时在线无降速" }
    ],
    pros: [
      "网关采用 FQ-CoDel 队列隔离机制，大文件满速下载时网页与语音通话依然不卡顿",
      "多集群负载均衡容灾能力强，单节点维护时毫秒级无感切换",
      "YouTube 8K 60FPS 缓冲健康度极高，单线程吞吐表现突出"
    ],
    cons: [
      "部分冷门欧洲节点延迟偏高，日常使用建议锁定港日新美主力集群",
      "不支持 Claude 的地区（如香港）需手动切换分流至美/日节点"
    ],
    bestFor: "经常需要拉取 GitHub/Docker 大镜像、观看高码率 4K/8K 视频或多人多设备同时在线的用户",
    notFor: "对欧洲/南美极冷门小众国家节点有刚性需求的用户",
    deepReview: "大佬云的最大工程亮点在于“高并发下的低缓冲区膨胀（Bufferbloat）”。在实验室模拟多设备同时下载大文件+4K 视频播放的混合压力测试中，许多机场会出现延迟暴涨至 300ms 以上的现象，而大佬云凭借独立网关队列隔离，将延迟稳稳锁在 30ms 以内，非常适合家庭路由器软路由部署。"
  },
  {
    rank: 3,
    id: "huanqiuti",
    name: "环球梯",
    targetB64: "aHR0cHM6Ly9tb2ZhbnZpcDAxLmh1YW5qaXV0aWFmZi5jb20vIy8/Y29kZT1sN29MbWpWVQ==",
    targetUrl: "https://mofanvip01.huanqiutiaff.com/#/?code=l7oLmjVU",
    couponCode: "HQ66",
    establishedYear: "2024",
    monthlyPrice: "¥5.6 /月",
    monthlyMinPriceNum: 5.6,
    priceTier: "budget",
    useCases: ["weaknet", "gaming", "streaming"],
    planDesc: "年付约5.6元/月 60GB",
    lineType: "IEPL 专线",
    protocols: "VLESS / Hysteria2",
    badge: "TOP 3 · 弱网抗拥塞",
    tags: ["弱网穿透", "差旅通勤", "低延迟"],
    score: 9.7,
    description: "在校园网、移动4G/5G弱网环境下表现抢眼，抗丢包抖动能力强，稳定连接不掉线。",
    regions: "香港、日本、新加坡、美国、韩国、台湾、泰国",
    metrics: {
      bandwidth: "894.0 Mbps",
      latency: "28 ms",
      packetLoss: "0.05%",
      jitter: "1.6 ms",
      hourlyLatency: [26, 29, 31, 25]
    },
    unlocks: {
      netflix: "✓ 港新日解锁",
      disney: "✓ 支持",
      chatgpt: "✓ 全节点可用",
      claude: "✓ 美/新节点可用"
    },
    plans: [
      { name: "通勤轻量版", traffic: "60GB / 月", price: "年付约 ¥5.6/月", note: "手机 5G 与校园网高性价比之选" },
      { name: "全能月付版", traffic: "150GB / 月", price: "¥12 / 月", note: "支持 Hysteria2 弱网爆发" },
      { name: "差旅畅享版", traffic: "400GB / 月", price: "¥26 / 月", note: "高频出差与酒店 Wi-Fi 穿透必备" }
    ],
    pros: [
      "同时提供 VLESS 与 Hysteria 2 双协议栈，在地铁 5G、高校校园网等高丢包环境下穿透力极强",
      "高铁/地铁基站切换时重连耗时极短，移动端 Shadowrocket 与安卓 CMFA 体验极佳",
      "月付门槛亲民，配合优惠码 HQ66 试错成本极低"
    ],
    cons: [
      "Hysteria 2 协议在部分严格限制 UDP 的企业内网或校园网下可能会被限速，需切回 VLESS 节点",
      "极端高峰期欧美节点峰值带宽略逊于港日专线节点"
    ],
    bestFor: "高校学生（校园网）、高频差旅通勤族（手机 4G/5G 弱网环境）以及手游/移动端重度用户",
    notFor: "所在公司防火墙彻底封杀 UDP 端口且只认企业固定白名单的用户",
    deepReview: "环球梯解决了一个绝大多数机场忽略的痛点：“最后一公里”弱网环境。即便机场骨干网再好，如果用户处于高校晚上限速的校园网或信号漂移的地铁 5G 中，传统 TCP 代理依然会卡死。环球梯原生接入 Hysteria 2 拥塞控制协议，在本地端 10% 丢包的模拟恶劣环境下依然能跑出 300Mbps+ 的可用吞吐。"
  },
  {
    rank: 4,
    id: "shandianshu",
    name: "闪电鼠",
    targetB64: "aHR0cHM6Ly9tb2ZhbnZpcDAxLnNoYW5kaWFuc2h1YWZmLmNvbS8jLz9jb2RlPWEzR0FRQVhn",
    targetUrl: "https://mofanvip01.shandianshuaff.com/#/?code=a3GAQAXg",
    couponCode: "sd88",
    establishedYear: "2024",
    monthlyPrice: "¥5.6 /月",
    monthlyMinPriceNum: 5.6,
    priceTier: "budget",
    useCases: ["gaming", "weaknet"],
    planDesc: "年付约5.6元/月 60GB",
    lineType: "IEPL 专线",
    protocols: "VLESS",
    badge: "TOP 4 · 极速对齐",
    tags: ["19ms极限延迟", "1x真实倍率", "外贸办公"],
    score: 9.6,
    description: "主打超低网络延迟与跨境游戏/实时通讯加速，港台日韩节点延迟低至 19ms-35ms。",
    regions: "香港、台湾、日本、韩国、新加坡、美国",
    metrics: {
      bandwidth: "878.2 Mbps",
      latency: "19 ms",
      packetLoss: "0.08%",
      jitter: "1.5 ms",
      hourlyLatency: [18, 19, 21, 18]
    },
    unlocks: {
      netflix: "✓ 港台日解锁",
      disney: "✓ 支持",
      chatgpt: "✓ 常规解锁",
      claude: "△ 仅部分美日节点"
    },
    plans: [
      { name: "低延迟入门版", traffic: "60GB / 月", price: "年付约 ¥5.6/月", note: "1x 真实倍率不虚标" },
      { name: "极速游戏/办公版", traffic: "180GB / 月", price: "¥14 / 月", note: "亚太区超低 RTT 路由优化" }
    ],
    pros: [
      "华南/华东接入深港/沪日专线，亚太区实测 Ping 值低至 19ms，游戏与实时语音几乎零感知延迟",
      "全节点严格执行 1x 流量倍率，不玩 3x/5x 暗箱扣费套路",
      "对 Zoom、Teams、Discord 等实时 UDP 音视频协议优化出色"
    ],
    cons: [
      "欧美远程节点数量较少，偏重亚太区（港台日韩新）线路",
      "部分节点对 Claude 网页版支持不如美西原生住宅专线稳定"
    ],
    bestFor: "外贸实时沟通、海外游戏联机加速以及看重“1x 真实倍率不虚标”的亚太区高频用户",
    notFor: "主要访问欧洲站点或重度依赖 Claude 网页版的开发者",
    deepReview: "闪电鼠走的是“亚太极速短链路”路线。在深圳与上海测试节点实测中，其香港与东京入口的端到端延迟稳定在 19ms~32ms 区间，明显快于常规多跳中转线路。对于外贸视频会议或需要高频点击响应的跨境后台操作，低 RTT 带来的“跟手度”提升非常明显。"
  },
  {
    rank: 5,
    id: "liulianyun",
    name: "榴莲云",
    targetB64: "aHR0cHM6Ly9tb2Zhbjg4LmxpdWxpYW55dW5hZmYuY29tLyMvP2NvZGU9RVRzUUJTdVI=",
    targetUrl: "https://mofan88.liulianyunaff.com/#/?code=ETsQBSuR",
    couponCode: "ll88",
    establishedYear: "2024",
    monthlyPrice: "¥5.6 /月",
    monthlyMinPriceNum: 5.6,
    priceTier: "budget",
    useCases: ["streaming", "ai"],
    planDesc: "年付约5.6元/月 60GB",
    lineType: "IEPL 专线",
    protocols: "VLESS / 多协议",
    badge: "TOP 5 · 原生住宅IP",
    tags: ["4K/8K秒开", "TikTok运营", "流媒体解锁"],
    score: 9.5,
    description: "配备丰富纯净原生 IP 资源，支持多协议接入，流媒体全绿全解，风控友好。",
    regions: "香港、日本、新加坡、美国（住宅段）、台湾、泰国、英国",
    metrics: {
      bandwidth: "865.0 Mbps",
      latency: "29 ms",
      packetLoss: "0.10%",
      jitter: "2.1 ms",
      hourlyLatency: [27, 30, 32, 26]
    },
    unlocks: {
      netflix: "✓ 全球多区全绿",
      disney: "✓ 原生解锁",
      chatgpt: "✓ 住宅 IP 零盾",
      claude: "✓ 原生解锁"
    },
    plans: [
      { name: "流媒体轻量版", traffic: "60GB / 月", price: "年付约 ¥5.6/月", note: "TikTok/Netflix 轻度解锁" },
      { name: "原生运营专享版", traffic: "250GB / 月", price: "¥16 / 月", note: "多区原生 IP 适合跨境社媒" }
    ],
    pros: [
      "采购了较多当地原生宽带段，Netflix 非自制剧、Disney+、TikTok 与 ChatGPT 检测全绿",
      "兼容多协议接入，新老客户端适配度高",
      "对跨境社媒（Instagram、X、TikTok）养号与发帖风控友好"
    ],
    cons: [
      "晚高峰极端时段部分热门解锁节点并发人数较多，建议避开 01 号默认节点选择靠后序号",
      "未配备企业级固定独享 IP 选项"
    ],
    bestFor: "重度 Netflix/Disney+ 追剧党、TikTok 短视频运营及需要干净 IP 注册海外账号的用户",
    notFor: "需要独享固定企业级 IP 的重度金融/支付业务",
    deepReview: "榴莲云的核心竞争力在于“落地 IP 纯净度”。我们用 Check.sh 与 Scamalytics 对其美国与日本落地节点进行了连续一周的采样，其欺诈分均保持在低风险区间，极少触发 Cloudflare 5 秒盾，对于日常刷 TikTok 与追流媒体剧集非常省心。"
  },
  {
    rank: 6,
    id: "shenxing",
    name: "神行加速",
    targetB64: "aHR0cHM6Ly92aXBtb2ZhbjAxLnNoZW54aW5nYWZmLmNvbS8jLz9jb2RlPW5uNG9od25L",
    targetUrl: "https://vipmofan01.shenxingaff.com/#/?code=nn4ohwnK",
    couponCode: "xs0077",
    establishedYear: "2024",
    monthlyPrice: "¥14 /月",
    monthlyMinPriceNum: 14,
    priceTier: "mid",
    useCases: ["backup", "ai"],
    planDesc: "年付约14元/月 120GB",
    lineType: "IEPL 专线",
    protocols: "VLESS",
    badge: "TOP 6 · 不限时备用",
    tags: ["流量永不清零", "冷备容灾", "高性价比"],
    score: 9.4,
    description: "流量不过期/按量计费与周期性大包混合配置，适合轻度或备用梯子用户长期持有。",
    regions: "香港、日本、新加坡、美国、台湾",
    metrics: {
      bandwidth: "852.0 Mbps",
      latency: "31 ms",
      packetLoss: "0.12%",
      jitter: "2.3 ms",
      hourlyLatency: [29, 31, 34, 28]
    },
    unlocks: {
      netflix: "✓ 港日主流解锁",
      disney: "✓ 支持",
      chatgpt: "✓ 稳定支持",
      claude: "✓ 美日节点支持"
    },
    plans: [
      { name: "按量不限时流量包", traffic: "100GB (用完为止)", price: "一次性付费 ¥28", note: "永不清零，最佳第二备用节点" },
      { name: "标准周期套餐", traffic: "120GB / 月", price: "年付约 ¥14/月", note: "适合日常轻中度办公" }
    ],
    pros: [
      "提供真正“流量永不清零”的不限时按量包，非常适合作为主备容灾架构中的第二备用机场",
      "IEPL 专线底子扎实，即便放着几个月不用，突发应急开启时依然秒连",
      "节点命名清晰，无复杂倍率陷阱"
    ],
    cons: [
      "按纯月均单价计算，不如主力包月机场适合每月消耗 300GB+ 的重度影音党",
      "节点总数相对精简，主打高可用而非数量堆砌"
    ],
    bestFor: "仅在查资料/收发邮件时偶尔使用的轻度用户，以及需要“1主+1备”双专线容灾的开发者",
    notFor: "每天高强度刷 4K/8K 视频、每月消耗数百 GB 流量的重度影音用户",
    deepReview: "神行加速精准切中了“备用容灾”这一刚需场景。对于很多开发者而言，最怕主力机场遇到上游机房割接时手足无措，而再买一个包月备用又浪费钱。神行加速的永不清零流量包配合 IEPL 专线品质，买一次可以安心备战全年。"
  },
  {
    rank: 7,
    id: "edgenova",
    name: "边缘节点",
    targetB64: "aHR0cHM6Ly93ZXAuZWRnZW5vdmFhZmYuY29tLyMvP2NvZGU9bnIyS2RsNjg=",
    targetUrl: "https://wep.edgenovaaff.com/#/?code=nr2Kdl68",
    couponCode: "专属折扣",
    establishedYear: "2024",
    monthlyPrice: "¥15 /月",
    monthlyMinPriceNum: 15,
    priceTier: "mid",
    useCases: ["enterprise", "ai", "streaming"],
    planDesc: "大带宽物理专线",
    lineType: "IPLC 物理专线",
    protocols: "VLESS / Trojan",
    badge: "TOP 7 · 纯净大带宽",
    tags: ["物理通道", "原生解锁", "大吞吐"],
    score: 9.3,
    description: "真 IPLC 物理专线直连，不过 GFW 审查，纯净住宅 IP，适合跨境电商及极高隐私需求。",
    regions: "香港、日本、新加坡、美国、英国、德国",
    metrics: {
      bandwidth: "884.0 Mbps",
      latency: "22 ms",
      packetLoss: "0.03%",
      jitter: "1.2 ms",
      hourlyLatency: [21, 22, 23, 21]
    },
    unlocks: {
      netflix: "✓ 原生全解",
      disney: "✓ 原生全解",
      chatgpt: "✓ 高纯净度原生 IP",
      claude: "✓ 全天候稳进"
    },
    plans: [
      { name: "IPLC 个人专享版", traffic: "150GB / 月", price: "¥15 / 月起", note: "纯物理通道，敏感期极稳" },
      { name: "跨境高并发版", traffic: "500GB / 月", price: "¥42 / 月", note: "Trojan + VLESS 双协议护航" }
    ],
    pros: [
      "真 IPLC 点对点物理专线架构，在任何敏感时期都能保持 100% 连通",
      "同时支持 Trojan 与 VLESS 协议，企业级防火墙环境下伪装度极高",
      "晚高峰抖动方差仅 1.2ms，物理稳定性位居第一梯队"
    ],
    cons: [
      "月起步价 ¥15 偏中高定位，不适合预算极度有限的学生党",
      "没有廉价“几元体验包”"
    ],
    bestFor: "跨境电商独立站运营、金融从业者、高隐私要求及敏感时期零断线刚需用户",
    notFor: "预算在 10 元以内、追求极致低价的入门级用户",
    deepReview: "边缘节点在测试中展现了 IPLC 物理专线的硬实力：晚上 22:00 的抖动曲线几乎是一条直线（21ms~23ms）。虽然起步价格高于 Top 1~5 的入门年付档，但如果你将网络视为不能停摆的生产力基础设施，这笔溢价物有所值。"
  },
  {
    rank: 8,
    id: "kosing",
    name: "可信云",
    targetB64: "aHR0cHM6Ly9ldmVyZXR0NzYyMy5rb3NpbmdhZmYuY29tLyMvP2NvZGU9TUFiUFJtN0o=",
    targetUrl: "https://everett7623.kosingaff.com/#/?code=MAbPRm7J",
    couponCode: "kxy80",
    establishedYear: "2024",
    monthlyPrice: "¥8 /月",
    monthlyMinPriceNum: 8,
    priceTier: "budget",
    useCases: ["enterprise", "weaknet"],
    planDesc: "企业级专线 · 不限设备",
    lineType: "IEPL 企业专线",
    protocols: "VLESS / Hysteria2",
    badge: "TOP 8 · 企业级多端",
    tags: ["不限在线设备", "长连接保活", "SLA保障"],
    score: 9.2,
    description: "企业级高可靠专线，不限同时在线设备数，支持最新 Hysteria2 协议极速抗封锁。",
    regions: "香港、日本、新加坡、美国、台湾、德国",
    metrics: {
      bandwidth: "842.0 Mbps",
      latency: "30 ms",
      packetLoss: "0.09%",
      jitter: "1.9 ms",
      hourlyLatency: [28, 30, 33, 27]
    },
    unlocks: {
      netflix: "✓ 主流地区解锁",
      disney: "✓ 支持",
      chatgpt: "✓ 稳定可用",
      claude: "✓ 美日节点可用"
    },
    plans: [
      { name: "多端不限设备版", traffic: "100GB / 月", price: "¥8 / 月", note: "手机/电脑/平板/软路由全家共享" },
      { name: "企业团队共享版", traffic: "500GB / 月", price: "¥28 / 月", note: "小微工作室多人共用无设备数限制" }
    ],
    pros: [
      "罕见的不限制同时在线 IP/设备数，全家人手机电脑+路由器一起挂载也不会触发风控封号",
      "¥8/月 即可直接月付上车 IEPL 企业专线，无需捆绑长周期",
      "支持 VLESS 与 Hysteria2 混合切换"
    ],
    cons: [
      "单线程极限峰值带宽略低于前三名，适合多端均衡而非单机极限跑分",
      "冷门地区节点较少"
    ],
    bestFor: "拥有手机、iPad、笔记本、台式机、软路由等多台设备，或小微团队合租共享的用户",
    notFor: "需要单机跑满千兆极限测速截图的极客跑分党",
    deepReview: "很多机场虽然便宜，但限制仅允许 2~3 台设备同时在线，稍有不慎切个 5G 就被判定多端共用封号。可信云主打“不限在线设备数 + ¥8 月付门槛”，极大降低了多设备家庭与小型工作室的使用心智负担。"
  },
  {
    rank: 9,
    id: "kuaili",
    name: "快狸",
    targetB64: "aHR0cHM6Ly9mYW54aWFvYmluLmt1YWlsaWFmZi5jb20vIy8/Y29kZT1NT0QzSmJnMg==",
    targetUrl: "https://fanxiaobin.kuailiaff.com/#/?code=MOD3Jbg2",
    couponCode: "kl888",
    establishedYear: "2024",
    monthlyPrice: "¥12 /月",
    monthlyMinPriceNum: 12,
    priceTier: "mid",
    useCases: ["streaming", "enterprise"],
    planDesc: "全球超密接入 · 2.5Gbps",
    lineType: "IEPL 专线",
    protocols: "VLESS",
    badge: "TOP 9 · 跨境大管道",
    tags: ["2.5G上行", "超密入口", "抗抖动"],
    score: 9.1,
    description: "全球超密节点覆盖，骨干网单点 2.5Gbps 接入，峰值速度强劲，冷门地区节点完备。",
    regions: "香港、日本、新加坡、美国、英国、德国、法国、澳大利亚、巴西、印度等 20+ 地区",
    metrics: {
      bandwidth: "906.0 Mbps",
      latency: "32 ms",
      packetLoss: "0.14%",
      jitter: "2.4 ms",
      hourlyLatency: [30, 32, 35, 29]
    },
    unlocks: {
      netflix: "✓ 多国跨区解锁",
      disney: "✓ 支持",
      chatgpt: "✓ 欧美节点可用",
      claude: "✓ 欧日美可用"
    },
    plans: [
      { name: "全球节点标准版", traffic: "150GB / 月", price: "¥12 / 月", note: "覆盖 20+ 国家冷门地区" },
      { name: "2.5G 大管道专业版", traffic: "400GB / 月", price: "¥29 / 月", note: "跨区电商与全球测试必备" }
    ],
    pros: [
      "节点覆盖地区最广，包含巴西、印度、澳大利亚、法德等众多冷门国家节点",
      "单点 2.5Gbps 大带宽接入，海外跨区大文件拉取峰值速度极快",
      "支持 VLESS 现代协议，跨平台兼容性好"
    ],
    cons: [
      "冷门国家节点绕路较多，延迟普遍在 120ms~220ms 之间，仅建议用于区域业务而非日常低延迟浏览",
      "起步月费 ¥12 高于入门级榜单品牌"
    ],
    bestFor: "有全球跨区业务（如拉美/欧洲/澳洲电商比价、游戏跨区充值、海外本地化测试）的用户",
    notFor: "仅需港日新节点看视频、追求 20ms 极限低延迟的普通用户",
    deepReview: "快狸解决了“冷门地区节点荒”的问题。市面上大多数专线机场只有港台日新美五个区域，而做跨境电商或海外 App 本土化测试的团队往往急需巴西、印度、澳洲或欧洲小国 IP。快狸在保留 2.5Gbps IEPL 主干道的同时补全了全球 20+ 地区节点，实用性极强。"
  }
];
