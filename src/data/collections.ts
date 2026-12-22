import type { AirportItem } from './airports';

export interface CollectionScene {
  slug: string;
  badge: string;
  title: string;
  description: string;
  keywords: string;
  intro: string;
  filter: (a: AirportItem) => boolean;
}

export const collectionScenes: CollectionScene[] = [
  {
    slug: "monthly-budget",
    badge: "💰 10元内高性价比专场",
    title: "2027 高性价比月付低门槛专线机场推荐（¥10/月以内）",
    description: "拒绝1元跑路作坊！精选2027年最低仅需¥5.6~¥8/月起的真实IEPL内网专线机场，兼顾低预算与晚高峰0丢包体验。",
    keywords: "便宜机场推荐, 10元以内梯子, 月付机场推荐, 2027高性价比机场, 学生党梯子",
    intro: "预算有限的学生党或轻度科研用户，最怕踩进“1元机场”的公网超售陷阱。以下严选榜单中起步门槛低于 ¥10/月 且经过实验室 32 线程实测验证的真 IEPL 专线服务商。",
    filter: (a) => a.monthlyMinPriceNum <= 10
  },
  {
    slug: "ai-residential-ip",
    badge: "🤖 AI 原生住宅 IP 专场",
    title: "2027 ChatGPT / Claude 专用原生双 ISP 住宅 IP 机场推荐",
    description: "告别 Access Denied 与频繁人机验证！精选配备低欺诈分原生住宅 IP、支持长连接不断流的 AI 生产力专用机场。",
    keywords: "ChatGPT专用机场, Claude梯子推荐, 双ISP住宅IP机场, AI防封号专线, OpenAI梯子",
    intro: "OpenAI 与 Anthropic 对普通数据中心机房 IP 风控极严。以下品牌在美/日/新核心落地节点配备了高纯净度原生住宅宽带，Scamalytics 欺诈分极低，长文本生成稳定不断流。",
    filter: (a) => a.useCases.includes("ai")
  },
  {
    slug: "streaming-4k",
    badge: "🎬 4K/8K 流媒体全解锁专场",
    title: "2027 Netflix / Disney+ / TikTok 4K/8K 流媒体大带宽机场推荐",
    description: "实测单线程高吞吐、全天候秒开 YouTube 4K/8K 60FPS 与原生解锁多区 Netflix 非自制剧的专线机场合集。",
    keywords: "流媒体解锁机场, Netflix梯子推荐, TikTok专线机场, 4K秒开梯子, 8K大带宽机场",
    intro: "看 4K/8K 视频考验的是单连接持续吞吐与原生地区 IP 解锁能力。以下严选晚高峰丢包率低于 0.15% 且多区流媒体全绿解锁的高速专线品牌。",
    filter: (a) => a.useCases.includes("streaming")
  },
  {
    slug: "enterprise-iplc",
    badge: "🏢 企业外贸 & 多端专线专场",
    title: "2027 跨境电商 / 外贸办公与企业级 IPLC/IEPL 物理专线推荐",
    description: "为外贸团队、软路由家庭及高隐私要求场景甄选的高 SLA 物理专线、多设备不限在线与全球超密节点品牌。",
    keywords: "企业级机场推荐, 外贸办公梯子, IPLC物理专线, 不限设备机场, 软路由梯子",
    intro: "跨境办公与团队协同容不得半点断线。以下服务商提供 IPLC 纯物理通道、高并发队列隔离、不限同时在线设备数或全球 20+ 国家冷门节点，适合生产级部署。",
    filter: (a) => a.useCases.includes("enterprise")
  }
];

