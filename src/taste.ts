export const scenes = ["website", "dashboard", "store", "mobile"] as const;
export type Scene = (typeof scenes)[number];
export const titles = {
  website: ["Website", "品牌官网"],
  dashboard: ["Dashboard", "后台系统"],
  store: ["Store", "电商"],
  mobile: ["Mobile", "移动端"],
};
export const scope = {
  website:
    "Brand websites and landing pages. Prioritize the message, one primary action and a responsive hero. Keep text legible when the image crops.",
  dashboard:
    "Administrative dashboards and data tables. Keep filters, status and row actions discoverable. Align numeric columns and preserve keyboard access.",
  store:
    "Commerce product and collection pages. Keep product imagery, price, variants, availability and purchase action together. Preserve checkout behavior.",
  mobile:
    "Mobile app screens. Account for safe areas, keyboard and narrow screens. Keep frequent actions within reach with at least 44px touch targets.",
};
export const fields = {
  type: [
    "Headings",
    "标题字体",
    "Sans serif",
    "无衬线",
    "Serif",
    "衬线",
    "Set headings in bold sans serif.",
    "Use a contrasting serif for headings, with sans serif for body text.",
  ],
  mode: [
    "Surface",
    "界面明暗",
    "Light",
    "浅色",
    "Dark",
    "深色",
    "Start with light surfaces and dark text.",
    "Use dark surfaces with light text.",
  ],
  accent: [
    "Accent",
    "强调色",
    "Indigo",
    "靛蓝",
    "Terracotta",
    "陶土红",
    "Use indigo for actions and selection.",
    "Use terracotta for actions and selection.",
  ],
  radius: [
    "Corners",
    "圆角",
    "Crisp",
    "方正",
    "Rounded",
    "圆润",
    "Use 3px corners for panels and controls.",
    "Use 20px corners for panels and pill-shaped actions.",
  ],
  space: [
    "Density",
    "信息密度",
    "Compact",
    "紧凑",
    "Spacious",
    "宽松",
    "Start with 12px group gaps and compact rows.",
    "Use 24px group gaps and spacious rows.",
  ],
  edge: [
    "Separation",
    "层次",
    "Outline",
    "描边",
    "Shadow",
    "阴影",
    "Separate panels with 1px strokes.",
    "Use soft elevation in place of visible panel strokes.",
  ],
  cta: [
    "Main action",
    "主按钮",
    "Solid",
    "实心",
    "Outline",
    "线框",
    "Fill primary actions with the accent color.",
    "Outline primary actions with the accent color.",
  ],
  scale: [
    "Title size",
    "标题大小",
    "Quiet",
    "克制",
    "Bold",
    "醒目",
    "Keep heading sizes close to body text.",
    "Emphasize page titles with a large size step.",
  ],
  hero: [
    "Composition",
    "首屏构图",
    "Full bleed",
    "全幅",
    "Split",
    "分栏",
    "Overlay the headline on full-bleed media with sufficient contrast.",
    "Separate hero copy and photography into two columns.",
  ],
  align: [
    "Alignment",
    "文案对齐",
    "Left",
    "左对齐",
    "Center",
    "居中",
    "Left-align hero content.",
    "Center the hero copy and main action as a group.",
  ],
  nav: [
    "Navigation",
    "导航",
    "Menu",
    "菜单",
    "Inline",
    "平铺",
    "Use a clearly labeled compact menu.",
    "Expose key navigation links in the header.",
  ],
  caps: [
    "Eyebrows",
    "小标题",
    "Natural",
    "常规",
    "Uppercase",
    "全大写",
    "Use natural case for section labels.",
    "Use tracked capitals for short Latin section labels.",
  ],
  rail: [
    "Navigation",
    "导航",
    "Sidebar",
    "侧栏",
    "Top bar",
    "顶栏",
    "Place primary navigation in a sidebar.",
    "Use a horizontal top navigation bar.",
  ],
  status: [
    "Status",
    "状态标识",
    "Dot",
    "圆点",
    "Badge",
    "色块",
    "Pair status text with a small colored dot.",
    "Use tinted badges with explicit status text.",
  ],
  grid: [
    "Data rows",
    "表格行",
    "Rules",
    "分隔线",
    "Stripes",
    "间隔色",
    "Separate rows with thin horizontal rules.",
    "Use alternating row backgrounds.",
  ],
  chart: [
    "Trend",
    "趋势图",
    "Line",
    "折线",
    "Bars",
    "柱状",
    "Use a line chart for time series.",
    "Use columns for discrete reporting periods.",
  ],
  product: [
    "Gallery",
    "商品布局",
    "Image left",
    "图左",
    "Image right",
    "图右",
    "Lead with product imagery on the left.",
    "Lead with product information and keep imagery on the right.",
  ],
  variants: [
    "Options",
    "规格",
    "Swatches",
    "色样",
    "Labels",
    "文字",
    "Show color swatches with accessible names and selection rings.",
    "Show named options as text buttons.",
  ],
  price: [
    "Price",
    "价格",
    "Inline",
    "随标题",
    "Separate",
    "独立",
    "Keep price aligned with the product title.",
    "Give price its own prominent row.",
  ],
  crop: [
    "Image",
    "商品图片",
    "Inset",
    "留边",
    "Full bleed",
    "满版",
    "Inset product photography with a uniform gutter.",
    "Run product photography to the panel edges.",
  ],
  dock: [
    "Tab bar",
    "底部导航",
    "Icons",
    "图标",
    "Labeled",
    "图文",
    "Use familiar tab icons with accessible names.",
    "Label each tab icon with concise text.",
  ],
  lead: [
    "Cover",
    "封面",
    "Banner",
    "横幅",
    "Thumbnail",
    "缩略图",
    "Use a wide cover image above the title.",
    "Place a compact thumbnail beside the title.",
  ],
  rows: [
    "List",
    "列表",
    "Plain",
    "平铺",
    "Cards",
    "卡片",
    "Keep list items on one surface with dividers.",
    "Group list items in individual containers.",
  ],
  action: [
    "Quick action",
    "快捷操作",
    "Icon",
    "图标",
    "Text",
    "文字",
    "Use a recognizable icon for saving with an accessible name.",
    "Use an explicit text action for saving.",
  ],
} as const;
export type Field = keyof typeof fields;
const common: Field[] = [
  "type",
  "mode",
  "accent",
  "radius",
  "space",
  "edge",
  "cta",
  "scale",
];
export const orders: Record<Scene, Field[]> = {
  website: [
    "type",
    "hero",
    "mode",
    "align",
    "accent",
    "scale",
    "radius",
    "nav",
    "cta",
    "space",
    "edge",
    "caps",
  ],
  dashboard: [
    "space",
    "rail",
    "status",
    "mode",
    "chart",
    "grid",
    ...common.filter((k) => k !== "space" && k !== "mode"),
  ],
  store: [
    "product",
    "mode",
    "crop",
    "price",
    "variants",
    ...common.filter((k) => k !== "mode"),
  ],
  mobile: ["lead", "rows", "dock", "action", ...common],
};
export type Answer = "a" | "b" | "-";
export type Profile = Partial<Record<Field, Answer>>;
export const validScene = (x: string): x is Scene =>
  scenes.some((s) => s === x);
export function profile(scene: Scene, code: string): Profile {
  return Object.fromEntries(orders[scene].map((k, i) => [k, code[i] || "-"]));
}
export const defaults: Profile = {
  scale: "b",
  align: "a",
  radius: "b",
  caps: "b",
  space: "b",
  status: "b",
  dock: "b",
  action: "b",
};
export function isB(p: Profile, k: Field) {
  return (p[k] && p[k] !== "-" ? p[k] : defaults[k]) === "b";
}
export function tokens(p: Profile) {
  const dark = isB(p, "mode"),
    warm = isB(p, "accent");
  return {
    background: dark ? "#15171f" : "#f5f6fa",
    surface: dark ? "#232630" : "#ffffff",
    ink: dark ? "#f7f8ff" : "#181a22",
    muted: dark ? "#bcc2d1" : "#575f71",
    line: dark ? "#474e60" : "#d6dbe6",
    accent: dark
      ? warm
        ? "#ffab88"
        : "#adb5ff"
      : warm
        ? "#b63812"
        : "#3444cc",
    onAccent: dark ? "#141625" : "#ffffff",
    heading: isB(p, "type")
      ? '"DM Serif Display", Georgia, serif'
      : '"Inter Variable", system-ui, sans-serif',
    weight: isB(p, "type") ? "400" : "780",
    title: isB(p, "scale") ? "2.1em" : "1.4em",
    gap: isB(p, "space") ? "24px" : "12px",
    radius: isB(p, "radius") ? "20px" : "3px",
    buttonRadius: isB(p, "radius") ? "999px" : "3px",
    shadow: isB(p, "edge") ? "0 10px 28px #090b2126" : "none",
    border: isB(p, "edge")
      ? "1px solid transparent"
      : "1px solid var(--tl-line)",
    buttonInk: isB(p, "cta") ? "var(--tl-accent)" : "var(--tl-on-accent)",
    buttonFill: isB(p, "cta") ? "transparent" : "var(--tl-accent)",
  };
}
export function variables(p: Profile) {
  return Object.fromEntries(
    Object.entries(tokens(p)).map(([key, val]) => [
      "--tl-" + key.replace(/[A-Z]/g, (s) => "-" + s.toLowerCase()),
      val,
    ]),
  );
}
export function parseLink(hash: string) {
  const [, scene, code] =
    /^#v1\/(website|dashboard|store|mobile)\/([ab-]{12})$/.exec(hash) ?? [];
  return scene && validScene(scene) ? { scene, code } : undefined;
}
