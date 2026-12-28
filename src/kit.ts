import interUrl from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";
import serifUrl from "@fontsource/dm-serif-display/files/dm-serif-display-latin-400-normal.woff2?url";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { Preview } from "./Preview";
import {
  profile,
  scope,
  orders,
  fields,
  tokens,
  variables,
  type Scene,
  type Profile,
  scenes,
  titles,
} from "./taste";
export function documents(scene: Scene, code: string) {
  const p = profile(scene, code);
  const name = "tastelab-" + scene;
  const rules = orders[scene].flatMap((k) =>
    p[k] === "-"
      ? []
      : [`- ${fields[k][0]} — ${fields[k][p[k] === "b" ? 7 : 6]}`],
  );
  const free = orders[scene]
    .filter((k) => p[k] === "-")
    .map((k) => fields[k][0]);
  const design = `# ${titles[scene][0]} design direction

${scope[scene]}

## Chosen preferences

${rules.join("\n") || "No explicit preferences. Preserve existing styles."}

${free.length ? "Open decisions — " + free.join(", ") + ". Values for these in the sample theme are illustrative. Keep existing conventions when available." : ""}
`;
  const v = tokens(p);
  const chosen = [
    p.mode !== "-" &&
      "Text " + v.ink + " on " + v.surface + ", canvas " + v.background + ".",
    p.accent !== "-" &&
      "Accent " +
        v.accent +
        " with foreground " +
        v.onAccent +
        " for filled actions.",
    p.type !== "-" && "Heading " + v.heading + " at weight " + v.weight + ".",
  ].filter(Boolean);
  const skill = `---
name: ${name}
description: Apply the TasteLab ${scene} design profile when implementing or refining ${titles[scene][0].toLowerCase()} UI in this project. Use for visual design and styling only.
---

${design}
## Apply the profile

1. Identify the matching surface and its existing components. Keep explicit user directions, brand constraints and the surrounding design system intact. Scope changes to this surface.
2. Map the choices above to local tokens. If the full kit is available, see [theme.css](assets/theme.css) and [design-tokens.json](assets/design-tokens.json). Keep other design decisions open.
${chosen.map((x) => "   - " + x).join("\n")}
3. Preserve content, semantics and business behavior. Check text contrast, focus visibility and the layout at both narrow and wide widths. If a preference conflicts with legibility, prioritize legibility.
`;
  return {
    name,
    skill,
    design,
    css: theme(p),
    json: JSON.stringify({ scene, preferences: p, values: tokens(p) }, null, 2),
  };
}
function theme(p: Profile) {
  return (
    ":root {\n" +
    Object.entries(variables(p))
      .map(([key, value]) => "  " + key + ": " + value + ";")
      .join("\n") +
    "\n}\n"
  );
}
export function save(blob: Blob, filename: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
export async function download(scene: Scene, code: string) {
  const { name, design, skill, css, json } = documents(scene, code);
  const [{ zipSync, strToU8 }, styles] = await Promise.all([
    import("fflate"),
    import("./preview.css?inline"),
  ]);
  const files: Record<string, Uint8Array> = {};
  const write = (path: string, text: string) => {
    files[name + "/" + path] = strToU8(text);
  };
  write("SKILL.md", skill);
  write("DESIGN.md", design);
  write("assets/theme.css", css);
  write("assets/design-tokens.json", json);
  write(
    "assets/tailwind.css",
    `/* Tailwind CSS v4 — import after tailwindcss */
@import "./theme.css";
@theme inline {
  --color-taste: var(--tl-accent);
  --color-canvas: var(--tl-background);
  --color-ink: var(--tl-ink);
  --color-panel: var(--tl-surface);
  --color-action-text: var(--tl-on-accent);
  --radius-panel: var(--tl-radius);
  --radius-action: var(--tl-button-radius);
  --font-heading: var(--tl-heading);
  --spacing-group: var(--tl-gap);
  --shadow-panel: var(--tl-shadow);
}
`,
  );
  write(
    "examples/preview.css",
    `@font-face{font-family:"Inter Variable";src:url(./inter.woff2);font-weight:100 900}
@font-face{font-family:"DM Serif Display";src:url(./serif.woff2);font-weight:400}
` + styles.default,
  );
  // Render a clean copy so browser extensions cannot add markup to the export.
  const examples = document.createElement("div");
  const root = createRoot(examples);
  flushSync(() =>
    root.render(
      scenes.map((s) =>
        createElement(Preview, { scene: s, p: profile(scene, code), key: s }),
      ),
    ),
  );
  scenes.forEach((s, i) => {
    const el = examples.children[i].cloneNode(true) as HTMLElement;
    el.removeAttribute("aria-hidden");
    el.querySelector(".demo")?.removeAttribute("style");
    write(
      "examples/" + s + ".html",
      `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TasteLab · ${s}</title><link href="../assets/theme.css" rel="stylesheet"><link href="preview.css" rel="stylesheet"><style>body{margin:5vw auto;max-width:960px;background:var(--tl-background)}</style><body>${el.outerHTML}</body></html>`,
    );
  });
  root.unmount();
  const assets: Record<string, string> = {
    "examples/inter.woff2": interUrl,
    "examples/serif.woff2": serifUrl,
    "examples/coast.webp": "./coast.webp",
    "examples/forma.webp": "./forma.webp",
    "licenses/inter.txt": "./licenses/inter.txt",
    "licenses/dm-serif-display.txt": "./licenses/dm-serif-display.txt",
    "licenses/lucide.txt": "./licenses/lucide.txt",
  };
  await Promise.all(
    Object.entries(assets).map(async ([path, url]) => {
      const res = await fetch(url);
      if (!res.ok || res.headers.get("content-type")?.includes("text/html"))
        throw Error(path + " unavailable (" + res.status + ")");
      files[name + "/" + path] = new Uint8Array(await res.arrayBuffer());
    }),
  );
  save(
    new Blob([new Uint8Array(zipSync(files, { level: 3 }))], {
      type: "application/zip",
    }),
    name + ".zip",
  );
}
export function card(scene: Scene, code: string, link: string) {
  const p = profile(scene, code),
    t = tokens(p);
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 760;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = t.background;
  ctx.fillRect(0, 0, 1200, 760);
  ctx.fillStyle = t.accent;
  ctx.font = "bold 38px sans-serif";
  ctx.fillText("✳  TasteLab  /  " + titles[scene][0], 64, 85);
  ctx.fillStyle = t.ink;
  ctx.font = t.weight + " 88px " + t.heading;
  ctx.fillText("My design profile", 60, 205);
  orders[scene].forEach((key, i) => {
    const x = 66 + 280 * (i % 4),
      y = 295 + 126 * Math.floor(i / 4);
    ctx.fillStyle = t.muted;
    ctx.font = "24px sans-serif";
    ctx.fillText(fields[key][0], x, y);
    ctx.fillStyle = t.ink;
    ctx.font = "bold 32px sans-serif";
    ctx.fillText(
      p[key] === "-" ? "Open" : fields[key][p[key] === "a" ? 2 : 4],
      x,
      y + 46,
    );
  });
  ctx.fillStyle = t.accent;
  ctx.font = "25px monospace";
  ctx.fillText(link.replace(/^https?:\/\//, ""), 66, 697, 1060);
  canvas.toBlob((blob) => {
    if (blob) save(blob, "tastelab-" + scene + ".png");
  });
}
