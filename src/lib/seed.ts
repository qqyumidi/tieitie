import type { Manufacturer, Template } from "./types";

export const DEMO_USER = {
  username: "demo",
  password: "demo123",
  displayName: "创作者 Demo",
};

/** Brand copy */
export const BRAND = {
  name: "贴贴",
  category: "周边定制",
  slogan: "按你所需，生成专属创意",
};

export const manufacturers: Manufacturer[] = [
  {
    id: "mfr-inkforge",
    name: "InkForge 墨造",
    tagline: "高精度数码印刷，周边定制首选",
    specialty: ["贴纸", "防水覆膜", "异形模切"],
    leadDays: "3-5 天",
    rating: 4.9,
    location: "深圳",
    minOrder: 50,
    description:
      "专注短周期小批量定制，支持专色校样与精细刀模，适合潮玩贴纸与限定周边。",
  },
  {
    id: "mfr-paperatelier",
    name: "Paper Atelier 纸间",
    tagline: "艺术纸张与烫金工艺工作室",
    specialty: ["卡片", "烫金", "压纹"],
    leadDays: "5-7 天",
    rating: 4.8,
    location: "上海",
    minOrder: 30,
    description:
      "擅长特种纸与后道工艺，收藏级卡片、邀请函与品牌周边均可落地。",
  },
  {
    id: "mfr-printlab",
    name: "PrintLab 印研社",
    tagline: "稳定量产与品质管控",
    specialty: ["贴纸", "卡片", "批量交付"],
    leadDays: "7-10 天",
    rating: 4.7,
    location: "东莞",
    minOrder: 100,
    description:
      "适合放量订单，标准流程透明，支持进度同步与分批发货。",
  },
];

export const templates: Template[] = [
  {
    id: "tpl-sticker-circle",
    name: "圆形徽章贴",
    category: "sticker",
    shape: "circle",
    size: "Ø 60mm",
    sizeMm: 60,
    sizeIn: 2.36,
    sizeHint: "约掌心大小",
    description: "经典圆形模切，适合头像与 Logo。",
    bg: "#1a1a1a",
    accent: "#c8a96e",
  },
  {
    id: "tpl-sticker-diecut",
    name: "异形刀模贴",
    category: "sticker",
    shape: "diecut",
    size: "80 × 80mm",
    sizeMm: 80,
    sizeIn: 3.15,
    sizeHint: "约手机镜头区大小",
    description: "星云轮廓刀模，白边乙烯基材，适合角色周边与限定贴纸。",
    bg: "#101218",
    accent: "#8eb8a0",
  },
  {
    id: "tpl-card-portrait",
    name: "竖版收藏卡",
    category: "card",
    shape: "portrait",
    size: "63 × 88mm",
    sizeMm: 88,
    sizeIn: 3.46,
    sizeHint: "标准收藏卡比例",
    description: "标准收藏卡比例，可替换主视觉与标题。",
    bg: "#121214",
    accent: "#d4c4a8",
  },
  {
    id: "tpl-card-square",
    name: "方卡明信片",
    category: "card",
    shape: "square",
    size: "100 × 100mm",
    sizeMm: 100,
    sizeIn: 3.94,
    sizeHint: "约手掌宽度",
    description: "方形构图，适合展览感与品牌留白。",
    bg: "#0f0f10",
    accent: "#9aa4b2",
  },
];

export const AUTH_COOKIE = "tieitie_auth";

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  result: string;
  tags: string[];
  tone: string;
  accent: string;
  image: string;
}

export interface Credential {
  id: string;
  title: string;
  detail: string;
  issuer: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "case-nebula",
    title: "星云旅人限定贴纸组",
    client: "独立插画师 · 阿蓝",
    category: "异形刀模贴",
    summary:
      "从角色线稿到白边乙烯模切，两周内完成三轮样张与 800 套限定发售包装。",
    result: "首发 72 小时售罄，复购咨询转化 38%",
    tags: ["异形模切", "防水覆膜", "小批量"],
    tone: "#141820",
    accent: "#8eb8a0",
    image: "/cases/case-nebula.png",
  },
  {
    id: "case-archive",
    title: "档案馆系列收藏卡",
    client: "品牌「纸间叙事」",
    category: "竖版收藏卡",
    summary:
      "特种纸 + 局部烫金，统一色域校样，保证展会批量与线上小样观感一致。",
    result: "展会现场好评 4.9，返单周期缩短至 5 天",
    tags: ["烫金", "特种纸", "校色"],
    tone: "#181410",
    accent: "#d4c4a8",
    image: "/cases/case-archive.png",
  },
  {
    id: "case-cafe",
    title: "联名咖啡馆方卡套装",
    client: "城市咖啡品牌 · 南岛",
    category: "方卡明信片",
    summary:
      "季节菜单角色化设计，方卡 + 圆形徽章贴组合交付，门店陈列与电商同步上线。",
    result: "单店周边客单价提升 21%",
    tags: ["组合周边", "门店陈列", "统一视觉"],
    tone: "#121614",
    accent: "#c8a96e",
    image: "/cases/case-cafe.png",
  },
];

export const credentials: Credential[] = [
  {
    id: "cred-print",
    title: "印刷合作质量协议",
    detail: "与认证合作厂签署色差容差、交期与售后条款，订单全程可追溯。",
    issuer: "贴贴平台标准",
  },
  {
    id: "cred-eco",
    title: "环保油墨与基材说明",
    detail: "默认推荐低气味油墨与可追溯基材，特殊工艺可按需切换认证材料。",
    issuer: "材料合规指引",
  },
  {
    id: "cred-ip",
    title: "创作者素材使用约定",
    detail: "上传素材默认仅用于本单生产；平台不二次售卖用户原创内容。",
    issuer: "用户协议摘要",
  },
  {
    id: "cred-qc",
    title: "出厂抽检与复样机制",
    detail: "关键节点抽检，异常批次支持复样或补印，进度在订单页同步。",
    issuer: "品质服务承诺",
  },
];

export const trustStats = [
  { label: "累计定制单", value: "12,800+" },
  { label: "创作者好评", value: "4.9" },
  { label: "平均交付", value: "5.2 天" },
  { label: "合作工艺", value: "30+" },
];
